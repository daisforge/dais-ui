import type {
  InheritedPropRecord,
  PropRecord,
  RuntimeIndex,
} from '../types.js';
import { isOkComponent, ToolError } from '../types.js';
import { apiDocumentationLink } from './getDocumentation.js';
import { findComponent } from './shared.js';

export interface GetComponentPropsArgs {
  name?: string;
  part?: string;
}

interface ConditionalPropsPayload {
  propVariants?: string[];
  propVariantsOmitted?: true;
  documentation?: ReturnType<typeof apiDocumentationLink>;
}

interface CompoundPartPropsPayload extends ConditionalPropsPayload {
  name: string;
  part: string;
  propsTypeName?: string;
  rawType?: string;
  isGeneric?: true;
  props: PropRecord[];
  warning?: string;
}

interface ComponentPropsPayload extends ConditionalPropsPayload {
  name: string;
  propsTypeName?: string;
  rawType?: string;
  isGeneric?: true;
  props: PropRecord[];
  inheritedProps: InheritedPropRecord[];
  atomicBase?: string;
  atomicDataMissing?: true;
  /** Эта запись — ещё и compound-часть другого компонента (см. TASKS.md T12); props здесь и у get_component_props({name: component, part}) синхронизированы. */
  compoundPartOf?: { component: string; part: string };
  dataVersionNotice?: string;
  warning?: string;
}

function conditionalPropsWarning(
  { propVariants, propVariantsOmitted, documentation }: ConditionalPropsPayload,
  publicName: string,
  importPath: string,
  warning: string | undefined,
): string | undefined {
  if (!propVariants && !propVariantsOmitted) return warning;
  const documentationNotice = documentation
    ? 'См. страницу API по вызову из documentation. '
    : '';
  const notice = propVariants
    ? 'propVariants — ветви объединения только с различающимися полями. ' +
      'Сочетания и обязательность этих полей определяются внутри каждой ветви. ' +
      'Общие поля перечислены в props и, если есть, inheritedProps.'
    : `Ветви объединения превышают бюджет индекса. Сочетания полей не раскрыты. ${documentationNotice}Полный контракт — в JSX-сигнатурах ${publicName} из "${importPath}".`;
  return warning ? `${notice} ${warning}` : notice;
}

/**
 * Пустой props[] у generic-типа — не факт "у компонента нет пропсов", а
 * иногда деградация индексера (структурный резолв генерика не прошёл
 * эвристики безопасности, см. tryExtractGenericProps в parseComponent.ts,
 * и откатился на сырой текст типа). Без явного сигнала агент, полагающийся
 * только на MCP, не может отличить одно от другого и рискует придумать
 * пропсы по общему паттерну (реальный кейс — FormMask до фикса индексера).
 */
function genericEmptyPropsWarning(
  isGeneric: boolean | undefined,
  propsLength: number,
  openProps?: boolean,
): string | undefined {
  if (openProps)
    return 'Публичный тип допускает произвольные ключи. Индекс перечисляет известные поля; это не закрытый контракт и не гарантия проверки произвольных JSX-пропсов.';
  if (!isGeneric || propsLength > 0) return undefined;
  return (
    'Пропсы не резолвлены (сложный generic-тип) — пустой props[] не значит, ' +
    'что у компонента их нет. Проверь rawType в этом же ответе, попробуй ' +
    'get_component_examples, а для компонентов с wrappedBy/atomicBase — ' +
    'get_component_props по этому имени.'
  );
}

export function getComponentProps(
  index: RuntimeIndex,
  { name, part }: GetComponentPropsArgs = {},
): CompoundPartPropsPayload | ComponentPropsPayload | ToolError {
  const record = findComponent(index, name);
  if (!record) {
    return new ToolError(`Компонент "${name}" не найден.`);
  }
  if (!isOkComponent(record)) {
    return new ToolError(record.error);
  }

  if (part) {
    const compoundPart = (record.compoundParts || []).find(
      (p) => p.name.toLowerCase() === part.toLowerCase(),
    );
    if (!compoundPart) {
      return new ToolError(
        `Compound-часть "${part}" не найдена у "${record.name}". Доступные: ${
          (record.compoundParts || []).map((p) => p.name).join(', ') || '(нет)'
        }`,
      );
    }
    const compoundPartProps = compoundPart.props || [];
    const conditionalProps = {
      propVariants: compoundPart.propVariants,
      propVariantsOmitted: compoundPart.propVariantsOmitted,
      documentation:
        compoundPart.propVariants || compoundPart.propVariantsOmitted
          ? apiDocumentationLink(record)
          : undefined,
    };
    return {
      name: record.name,
      part: compoundPart.name,
      propsTypeName: compoundPart.typeName,
      ...conditionalProps,
      rawType: compoundPart.rawType,
      isGeneric: compoundPart.isGeneric || undefined,
      props: compoundPartProps,
      warning: conditionalPropsWarning(
        conditionalProps,
        `${record.name}.${compoundPart.name}`,
        record.importPath,
        genericEmptyPropsWarning(
          compoundPart.isGeneric,
          compoundPartProps.length,
          compoundPart.openProps,
        ),
      ),
    };
  }

  const props = record.props || [];
  const conditionalProps = {
    propVariants: record.propVariants,
    propVariantsOmitted: record.propVariantsOmitted,
    documentation:
      record.propVariants || record.propVariantsOmitted
        ? apiDocumentationLink(record)
        : undefined,
  };
  return {
    name: record.name,
    propsTypeName: record.propsTypeName,
    ...conditionalProps,
    rawType: record.rawType,
    isGeneric: record.isGeneric || undefined,
    props,
    inheritedProps: record.inheritedProps || [],
    atomicBase: record.atomicBase,
    atomicDataMissing: record.atomicDataMissing || undefined,
    compoundPartOf: record.compoundPartOf,
    dataVersionNotice: index.dataVersionNotice,
    warning: conditionalPropsWarning(
      conditionalProps,
      record.name,
      record.importPath,
      genericEmptyPropsWarning(
        record.isGeneric,
        props.length,
        record.openProps,
      ),
    ),
  };
}
