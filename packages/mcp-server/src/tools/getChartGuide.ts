import type {
  ChartModeRecord,
  ComponentRecord,
  ExampleRecord,
  FeatureRecord,
  PropRecord,
  RuntimeIndex,
} from '../types.js';
import { isOkComponent, ToolError } from '../types.js';
import { findFeature } from './shared.js';

export interface GetChartGuideArgs {
  card?: string;
  mode?: string;
}

type ChartCard = ComponentRecord & {
  chartModes: NonNullable<ComponentRecord['chartModes']>;
};

/** Карточки графиков индекса — компоненты с режимами, в порядке имён. */
export function listChartCards(index: RuntimeIndex): ChartCard[] {
  return Object.values(index.components)
    .filter(isOkComponent)
    .filter((c): c is ChartCard => Boolean(c.chartModes))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

/** Инструмент нужен, только если в индексе есть и карточки, и руководство. */
export function hasChartGuide(index: RuntimeIndex): boolean {
  return Boolean(index.charts) && listChartCards(index).length > 0;
}

function literalValues(type: string | undefined): string[] {
  return [...(type ?? '').matchAll(/"([^"]*)"/g)].map((m) => m[1] ?? '');
}

function modeValues(card: ChartCard): string[] {
  return card.chartModes.modes.flatMap((m) => (m.value ? [m.value] : []));
}

/** Размеры — из типа пропа size основной ветви: `"s" | "m" | "l" | undefined`. */
function cardSizes(card: ChartCard): string[] {
  const size = card.chartModes.modes[0]?.props.find((p) => p.name === 'size');
  return literalValues(size?.type);
}

const STORYBOOK_LINK_RE = /\]\(\?path=/;

/**
 * Абзацы текста фичи режима: без заголовков и без абзацев-ссылок на
 * Storybook. Адресов Storybook в ответах нет — агент работает с пакетом,
 * а не с документацией сайта.
 */
function featureNotes(feature: FeatureRecord | undefined): string[] {
  return (feature?.docs ?? '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith('#') && !STORYBOOK_LINK_RE.test(p))
    .filter((p) => p !== feature?.summary);
}

function firstExample(
  examples: readonly ExampleRecord[] | undefined,
): { title: string; code: string } | undefined {
  const example =
    examples?.find((e) => e.type === 'full-code') ?? examples?.[0];
  return example
    ? { title: example.displayName || example.exportName, code: example.code }
    : undefined;
}

function describeProp({
  name,
  type,
  required,
  description,
  default: defaultValue,
}: PropRecord): PropRecord {
  return {
    name,
    type,
    required,
    description,
    ...(defaultValue ? { default: defaultValue } : {}),
  };
}

function gridNote(card: ChartCard): string {
  const sizes = cardSizes(card);
  const kpiPair = sizes.includes('xs')
    ? ' Две карточки size="xs" друг под другом занимают один слот type: "s".'
    : '';
  return (
    `Добавьте элемент { id, type } в items GridDND и верните карточку для этого id в функции-ребёнке. ` +
    `type элемента равен size карточки (${sizes.join(', ')}).${kpiPair} ` +
    'Куда ставить по роли карточки — get_chart_guide() → grid.'
  );
}

const NEXT_STEPS_CARD =
  'get_type({ name }) — общие типы карточек (ChartCardAccent, ChartPeriodSelectProps и др.); ' +
  'get_component_examples({ name: "GridDND" }) — пример дашборда на сетке.';

function guideOverview(index: RuntimeIndex) {
  return {
    selection: index.charts?.selectionGuide ?? '',
    grid: index.charts?.gridGuide ?? '',
    cards: listChartCards(index).map((card) => {
      const modes = modeValues(card);
      return {
        name: card.name,
        chooseWhen: card.chooseWhen ?? card.hint ?? card.description,
        ...(modes.length ? { modes } : {}),
        sizes: cardSizes(card),
      };
    }),
    nextSteps:
      'get_chart_guide({ card, mode }) — пропсы, типы данных и пример выбранной карточки в выбранном режиме.',
  };
}

function modeChoice(index: RuntimeIndex, card: ChartCard) {
  return {
    card: card.name,
    importStatement: card.importStatement,
    chooseWhen: card.chooseWhen,
    modeProp: card.chartModes.prop,
    modes: card.chartModes.modes.map((m) => ({
      mode: m.value,
      summary: findFeature(index, card.name, m.value)?.summary,
    })),
    nextSteps: `Выберите режим по форме данных: get_chart_guide({ card: ${JSON.stringify(
      card.name,
    )}, mode }).`,
  };
}

function modeDetails(
  index: RuntimeIndex,
  card: ChartCard,
  mode: ChartModeRecord,
  warning?: string,
) {
  const feature = mode.value
    ? findFeature(index, card.name, mode.value)
    : undefined;
  const example = firstExample(feature?.stories) ??
    firstExample(card.examples) ?? {
      title: 'Минимальный пример',
      code: card.minimalUsage,
    };
  return {
    card: card.name,
    ...(mode.value ? { mode: mode.value } : {}),
    ...(warning ? { warning } : {}),
    importStatement: card.importStatement,
    props: mode.props.map(describeProp),
    types: Object.fromEntries(
      mode.types.flatMap((name) => {
        const record = index.types[name];
        return record ? [[name, record.definition]] : [];
      }),
    ),
    example,
    notes: [
      ...(feature?.summary ? [feature.summary] : []),
      ...featureNotes(feature),
      ...(card.gotchas ?? []),
    ],
    grid: gridNote(card),
    dataVersionNotice: index.dataVersionNotice,
    nextSteps: NEXT_STEPS_CARD,
  };
}

/**
 * Руководство по графикам: выбор карточки по форме данных, режим, пропсы и
 * данные выбранного режима, место в сетке дашборда. Связку «выбор → режим →
 * данные → сетка» отдаёт один инструмент: по общим инструментам она
 * дробилась на 4–5 вызовов и разные страницы документации.
 */
export function getChartGuide(
  index: RuntimeIndex,
  { card: cardName, mode }: GetChartGuideArgs = {},
) {
  if (!cardName) return guideOverview(index);

  const cards = listChartCards(index);
  const card = cards.find(
    (c) => c.name.toLowerCase() === cardName.toLowerCase(),
  );
  if (!card) {
    return new ToolError(
      `Карточка "${cardName}" не найдена. Карточки графиков: ${cards
        .map((c) => c.name)
        .join(', ')}.`,
    );
  }

  const values = modeValues(card);
  if (values.length === 0) {
    const [only] = card.chartModes.modes;
    if (!only) return new ToolError(`У карточки ${card.name} нет пропсов.`);
    return modeDetails(
      index,
      card,
      only,
      mode
        ? `У ${card.name} нет режимов, mode "${mode}" не используется.`
        : undefined,
    );
  }

  if (!mode) return modeChoice(index, card);

  const found = card.chartModes.modes.find(
    (m) => m.value?.toLowerCase() === mode.toLowerCase(),
  );
  if (!found) {
    return new ToolError(
      `У ${card.name} нет режима "${mode}". Режимы (${
        card.chartModes.prop
      }): ${values.join(', ')}.`,
    );
  }
  return modeDetails(index, card, found);
}
