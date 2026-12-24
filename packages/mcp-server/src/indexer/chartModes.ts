import type {
  ChartModes,
  FeatureRecord,
  PropRecord,
  TypeRecord,
} from '../types.js';

/**
 * Режимы карточки графика из ветвей её публичного объединения пропсов.
 *
 * Плоский список пропсов (get_component_props) у карточки с режимами теряет
 * связь «режим → тип данных»: `variant` и `data` в нём необязательны, а тип
 * `data` — объединение всех вариантов. Агенту нужна обратная картина: для
 * выбранного режима — ровно те пропсы, с которыми карточка соберётся.
 */

/** Пропсы ветви загрузки и ошибки: там `loadState` обязателен, а данные можно не передавать. */
const LOAD_STATE_PROP = 'loadState';

const STRING_LITERAL_UNION_RE = /^"[^"]*"(?:\s*\|\s*"[^"]*")*$/;

/** Значения строкового литерального типа: `"pair"` → [pair], `"change" | "scale"` → [change, scale]. */
function literalValues(type: string): string[] | undefined {
  const text = type.replace(/\s*\|\s*undefined$/, '').trim();
  if (!STRING_LITERAL_UNION_RE.test(text)) return undefined;
  return [...text.matchAll(/"([^"]*)"/g)].map((m) => m[1] ?? '');
}

/** Основные ветви — где данные переданы: `loadState` в них необязателен или отсутствует. */
function mainBranches(branches: PropRecord[][]): PropRecord[][] {
  return branches.filter(
    (props) => !props.find((p) => p.name === LOAD_STATE_PROP)?.required,
  );
}

/**
 * Проп-переключатель: обязателен в каждой основной ветви, его тип — строковые
 * литералы, и наборы значений разных ветвей не пересекаются.
 */
function findSwitch(
  branches: PropRecord[][],
): { prop: string; values: string[][] } | undefined {
  const [first, ...rest] = branches;
  if (!first || rest.length === 0) return undefined;
  for (const candidate of first) {
    const values = branches.map((props) => {
      const prop = props.find((p) => p.name === candidate.name);
      return prop?.required ? literalValues(prop.type) : undefined;
    });
    const all = values.flatMap((v) => v ?? []);
    if (values.every(Boolean) && new Set(all).size === all.length) {
      return { prop: candidate.name, values: values as string[][] };
    }
  }
  return undefined;
}

/**
 * Режимы карточки. У карточки с одной основной ветвью — одна запись без
 * `value`. Если основных ветвей несколько, а переключателя нет, сборка
 * падает: такую форму пропсов инструмент графиков описать не умеет, и тихо
 * отдать агенту плоский список значило бы вернуть ту проблему, ради которой
 * режимы и считаются.
 */
export function buildChartModes(
  name: string,
  branches: PropRecord[][] | undefined,
  flatProps: PropRecord[],
): ChartModes {
  const main = mainBranches(branches?.length ? branches : [flatProps]);
  if (main.length === 0) {
    throw new Error(`${name}: нет ветви пропсов с необязательным loadState`);
  }
  if (main.length === 1) {
    return { modes: [{ props: main[0] ?? [], types: [] }] };
  }

  const found = findSwitch(main);
  if (!found) {
    throw new Error(
      `${name}: ${main.length} ветви пропсов без общего пропа-переключателя со строковыми литералами`,
    );
  }

  const modes = main.flatMap((props, i) =>
    (found.values[i] ?? []).map((value) => ({
      value,
      props: [
        ...props
          .filter((p) => p.name === found.prop)
          .map((p) => ({ ...p, type: JSON.stringify(value), required: true })),
        ...props.filter((p) => p.name !== found.prop),
      ],
      types: [],
    })),
  );
  return { prop: found.prop, modes };
}

/** Режимы в порядке фич карточки в метаконфиге, остальные — по алфавиту. */
export function sortModesByFeatures(
  modes: ChartModes,
  features: readonly FeatureRecord[],
): ChartModes {
  const order = features.map((f) => f.feature.toLowerCase());
  const rank = (value: string | undefined) => {
    const i = order.indexOf((value ?? '').toLowerCase());
    return i === -1 ? order.length : i;
  };
  return {
    ...modes,
    modes: [...modes.modes].sort(
      (a, b) =>
        rank(a.value) - rank(b.value) ||
        (a.value ?? '').localeCompare(b.value ?? ''),
    ),
  };
}

/** Глубина раскрытия типов данных режима: тип пропа → его поля → их поля. */
const MODE_TYPES_DEPTH = 3;

const TYPE_NAME_RE = /\b[A-Z][A-Za-z0-9_]*\b/g;

function referencedTypes(
  text: string,
  types: Readonly<Record<string, TypeRecord>>,
): string[] {
  return [...new Set(text.match(TYPE_NAME_RE) ?? [])].filter((n) =>
    Object.prototype.hasOwnProperty.call(types, n),
  );
}

/**
 * Типы, которые нужны, чтобы собрать данные режима: названные в его пропсах
 * и все, на которые они ссылаются, до MODE_TYPES_DEPTH уровней.
 *
 * Общие типы карточек (`ChartCardAccent`, `ChartPeriodSelectProps`, размеры и
 * т.п.) исключаются: это типы пропсов, общих для всех карточек, и агент
 * получит их через get_type, если они понадобятся. Список не хардкодится —
 * общими считаются пропсы, которые есть в каждом режиме каждой карточки.
 */
export function attachModeTypes(
  cards: { name: string; chartModes: ChartModes }[],
  types: Readonly<Record<string, TypeRecord>>,
): Map<string, ChartModes> {
  const allModes = cards.flatMap((c) => c.chartModes.modes);
  const [firstMode, ...otherModes] = allModes;
  const sharedPropNames = new Set(
    (firstMode?.props ?? [])
      .map((p) => p.name)
      .filter((n) =>
        otherModes.every((m) => m.props.some((p) => p.name === n)),
      ),
  );
  const sharedTypes = new Set(
    allModes.flatMap((m) =>
      m.props
        .filter((p) => sharedPropNames.has(p.name))
        .flatMap((p) => referencedTypes(p.type, types)),
    ),
  );

  return new Map(
    cards.map(({ name, chartModes }) => [
      name,
      {
        ...chartModes,
        modes: chartModes.modes.map((mode) => {
          const found: string[] = [];
          let frontier = mode.props
            .filter((p) => !sharedPropNames.has(p.name))
            .flatMap((p) => referencedTypes(p.type, types));
          for (let depth = 0; depth < MODE_TYPES_DEPTH; depth += 1) {
            const next: string[] = [];
            for (const typeName of frontier) {
              if (!sharedTypes.has(typeName) && !found.includes(typeName)) {
                found.push(typeName);
                next.push(
                  ...referencedTypes(types[typeName]?.definition ?? '', types),
                );
              }
            }
            frontier = next;
          }
          return { ...mode, types: found };
        }),
      },
    ]),
  );
}
