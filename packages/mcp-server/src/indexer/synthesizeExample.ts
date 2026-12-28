import { ts } from 'ts-morph';

import type { InheritedPropRecord, PropRecord } from '../types.js';

function readTypeBranches(text: string): readonly ts.TypeNode[] {
  const source = ts.createSourceFile(
    'placeholder.ts',
    `type Value = ${text};`,
    ts.ScriptTarget.Latest,
    // Без родителей узел не знает свой файл, и getText() у элемента кортежа падает.
    true,
  );
  const [alias] = source.statements;
  if (!alias || !ts.isTypeAliasDeclaration(alias)) return [];
  const { type } = alias;
  return ts.isUnionTypeNode(type) ? type.types : [type];
}

function isArrayType(type: ts.TypeNode): boolean {
  return (
    ts.isArrayTypeNode(type) ||
    (ts.isTypeOperatorNode(type) &&
      type.operator === ts.SyntaxKind.ReadonlyKeyword &&
      ts.isArrayTypeNode(type.type))
  );
}

// DateType и CalendarValueType — алиасы sdds-finai: дата, а у второго ещё и
// диапазон; одиночная дата подходит обоим.
const DATE_TYPE_NAMES = new Set(['Date', 'DateType', 'CalendarValueType']);

function isDateType(type: ts.TypeNode): boolean {
  if (ts.isIntersectionTypeNode(type)) return type.types.some(isDateType);
  if (ts.isParenthesizedTypeNode(type)) return isDateType(type.type);
  return (
    ts.isTypeReferenceNode(type) &&
    ts.isIdentifier(type.typeName) &&
    DATE_TYPE_NAMES.has(type.typeName.text)
  );
}

/** Дату и кортеж компонент читает сразу (`value.getTime()`, `const [from, to] = value`): `{}` и `[]` роняют рендер. */
function placeholderForNode(type: ts.TypeNode): string | undefined {
  if (isDateType(type)) return 'new Date()';
  if (!ts.isTupleTypeNode(type)) return undefined;
  const items = type.elements.map((element) => {
    const item = ts.isNamedTupleMember(element) ? element.type : element;
    return placeholderForType(item.getText(type.getSourceFile()));
  });
  return `[${items.join(', ')}]`;
}

/** Грубая эвристика значения-заглушки по тексту типа — не точный резолвер, а стартовая точка для агента. */
function placeholderForType(typeText: string | undefined): string {
  const t = (typeText || '').replace(/\s*\|\s*undefined/g, '').trim();

  const literalMatch = t.match(/^"([^"]*)"/);
  if (literalMatch) return `"${literalMatch[1]}"`;

  if (t === 'boolean') return 'true';
  if (t === 'number') return '0';
  const branches = readTypeBranches(t);
  const [first] = branches;
  const exact = first && placeholderForNode(first);
  if (exact) return exact;
  if (branches.some(isArrayType)) return '[]';
  if (branches.some((type) => type.kind === ts.SyntaxKind.StringKeyword))
    return "'значение'";
  if (/=>/.test(t)) return '() => {}';
  if (t.includes('ReactNode')) return "'Контент'";
  // Строка — не ReactElement: компонент читает target.props и падает (TooltipBeta).
  if (t.includes('ReactElement')) return '<span>Контент</span>';
  return '{}';
}

/**
 * Синтетический `<Component requiredProp={...} />` из обязательных пропсов —
 * стартовая заготовка для агента. Вычисляется для каждого
 * компонента (в отличие от examples[], которые есть только там, где нашлась
 * curated-стори или реальное JSX-вхождение — см. collectUsageExamples.ts и
 * TASKS.md T3) и кладётся в отдельное поле ComponentRecord.minimalUsage, а не
 * в examples[], чтобы агент не путал плейсхолдер с проверенным кодом и не
 * тратил вызов get_component_examples на строку, уже выводимую из
 * importStatement.
 */
export function synthesizeMinimalUsage(
  record: {
    name: string;
    apiKind?: 'namespace';
    props?: PropRecord[];
    inheritedProps?: InheritedPropRecord[];
    compoundParts?: { name: string }[];
  },
  readFullTypes: (names: ReadonlySet<string>) => PropRecord[],
): string {
  if (record.apiKind === 'namespace') {
    const part =
      record.compoundParts?.find((p) => p.name === 'Container') ??
      record.compoundParts?.[0];
    return part
      ? `<${record.name}.${part.name} />`
      : `// ${record.name}: объект с компонентами`;
  }
  const requiredProps = [
    ...(record.props || []),
    ...(record.inheritedProps || []),
  ].filter((p) => p.required);
  // Отображаемый тип может терять суффикс массива из-за лимита ответа MCP.
  const clipped = new Set(
    requiredProps.filter((p) => p.type.endsWith('…')).map((p) => p.name),
  );
  const fullTypes = new Map(
    readFullTypes(clipped).map((p) => [p.name, p.type]),
  );

  const attrs = requiredProps
    .map((p) => {
      // FetcherFunc — именованный callback, результат которого читает TableContract.
      const value =
        record.name === 'TableContract' && p.name === 'fetcher'
          ? "async () => new Response('{}')"
          : placeholderForType(fullTypes.get(p.name) ?? p.type);
      return `${p.name}={${value}}`;
    })
    .join(' ');

  const openTag = attrs ? `<${record.name} ${attrs}>` : `<${record.name}>`;

  // У compound-компонента самозакрывающийся `<ModalDF />` — не минимальный
  // пример, а неработающий: весь контент живёт в частях. Перечисляем реально
  // найденные части, но НЕ выдумываем их вложенность (какая часть внутри
  // какой — знает только пример из get_component_examples).
  const parts = record.compoundParts || [];
  if (parts.length > 0) {
    const partNames = parts.map((p) => `${record.name}.${p.name}`).join(', ');
    return `${openTag}\n  {/* части: ${partNames} */}\n</${record.name}>`;
  }

  return attrs ? `<${record.name} ${attrs} />` : `<${record.name} />`;
}
