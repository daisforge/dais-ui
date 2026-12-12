import type {
  ChartModeRecord,
  ComponentRecord,
  ExampleRecord,
  FeatureRecord,
  PropRecord,
  RuntimeIndex,
} from '../types.js';
import { CHART_CATEGORY, isOkComponent, ToolError } from '../types.js';
import { findFeature } from './shared.js';

export interface GetChartGuideArgs {
  card?: string;
  mode?: string;
  section?: 'common';
}

export interface ChartGuideLink {
  tool: 'get_chart_guide';
  arguments: GetChartGuideArgs;
}

type ChartCard = ComponentRecord & {
  chartModes: NonNullable<ComponentRecord['chartModes']>;
};

export function isChartCard(record: ComponentRecord): record is ChartCard {
  return (
    record.category === CHART_CATEGORY &&
    Boolean(record.chartModes?.modes.length)
  );
}

export function listChartCards(index: RuntimeIndex): ChartCard[] {
  return Object.values(index.components)
    .filter(isOkComponent)
    .filter(isChartCard)
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

export function chartGuideLink(args: GetChartGuideArgs = {}): ChartGuideLink {
  return { tool: 'get_chart_guide', arguments: args };
}

export function cardChartGuide(
  index: RuntimeIndex,
  record: ComponentRecord,
): ChartGuideLink | undefined {
  return index.charts && isChartCard(record)
    ? chartGuideLink({ card: record.name })
    : undefined;
}

function modeValues(card: ChartCard): string[] {
  return card.chartModes.modes.flatMap((m) => (m.value ? [m.value] : []));
}

export function chartModeSummary(record: ComponentRecord) {
  if (!isChartCard(record) || !record.chartModes.prop) return undefined;
  return { prop: record.chartModes.prop, values: modeValues(record) };
}

const CARD_SIZES = ['xs', 's', 'm', 'l'];

/** size может быть union-литералом или ссылкой на тип (например KpiCardSize). */
function cardSizes(
  index: RuntimeIndex,
  card: ChartCard,
  modes = card.chartModes.modes,
): string[] {
  const sizeTypes = modes.flatMap((mode) => {
    const size = mode.props.find((prop) => prop.name === 'size');
    return size?.type.split('|').map((part) => part.trim()) ?? [];
  });
  const sizes = new Set(
    sizeTypes.flatMap((part) => {
      const definition =
        index.types[`${card.name}.${part}`]?.definition ??
        index.types[part]?.definition ??
        part;
      return [...definition.matchAll(/['"](xs|s|m|l)['"]/g)].map(
        (match) => match[1],
      );
    }),
  );
  return CARD_SIZES.filter((size) => sizes.has(size));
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

function gridNote(sizes: string[]): string {
  const slotSizes = sizes.filter((size) => size !== 'xs');
  const sameSize = slotSizes.length
    ? ` Для размеров ${slotSizes.join(', ')} type элемента равен size карточки.`
    : '';
  const xsPair = sizes.includes('xs')
    ? ' Две карточки size="xs" друг под другом занимают один слот type: "s".'
    : '';
  return `В дашборде на GridDND добавьте элемент { id, type } в items и верните карточку для этого id в функции-ребёнке.${sameSize}${xsPair} Куда ставить по роли карточки — get_chart_guide() → grid.`;
}

const NEXT_STEPS_COMMON =
  'get_chart_guide({ section: "common" }) — общие настройки карточек (период, акцент, точность, загрузка, данные из API) и правила текста; достаточно одного вызова на задачу.';

const NEXT_STEPS_CARD =
  `${NEXT_STEPS_COMMON} ` +
  'get_type({ name }) — общие типы карточек (ChartCardAccent, ChartPeriodSelectProps и др.); ' +
  'get_component_examples({ name: "GridDND" }) — пример дашборда на сетке.';

const TABLE_ROW_RE = /^\|.*\|$/;
const TABLE_SEPARATOR_RE = /^\|[\s:|-]+\|$/;

/**
 * Убирает из таблиц Markdown выравнивающие пробелы и длинные разделители.
 * Prettier выравнивает столбцы для Storybook, а агенту отступы не нужны:
 * в обзоре они занимали около 900 символов из лимита 20 000. Текст ячеек
 * не меняется.
 */
export function compactTables(markdown: string): string {
  return markdown
    .split('\n')
    .map((line) => {
      if (!TABLE_ROW_RE.test(line)) return line;
      const compact = line.replace(/ {2,}\|/g, ' |');
      return TABLE_SEPARATOR_RE.test(compact)
        ? compact.replace(/-{3,}/g, '---')
        : compact;
    })
    .join('\n');
}

function guideOverview(index: RuntimeIndex) {
  return {
    selection: compactTables(index.charts?.selectionGuide ?? ''),
    grid: compactTables(index.charts?.gridGuide ?? ''),
    cards: listChartCards(index).map((card) => {
      const modes = modeValues(card);
      return {
        name: card.name,
        chooseWhen: card.chooseWhen ?? card.hint ?? card.description,
        ...(modes.length ? { modes } : {}),
        sizes: cardSizes(index, card),
      };
    }),
    nextSteps:
      'get_chart_guide({ card, mode }) — пропсы, типы данных и пример выбранной карточки в выбранном режиме. ' +
      `${NEXT_STEPS_COMMON} ` +
      'Несколько карточек на экране размещайте в GridDND. Откройте get_component_examples({ name: "GridDND", title: "Дашборд карточек графиков в сетке" }).',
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

/**
 * Раздел «Коротко» из общих настроек. Полный раздел common агент открывал
 * в 5 из 15 прогонов A/B, поэтому главное приходит в каждом ответе по
 * карточке, а полный раздел остаётся отдельным вызовом.
 */
function commonBrief(guide: string | undefined): string | undefined {
  const heading = '\n## Коротко\n';
  const start = guide?.indexOf(heading) ?? -1;
  if (!guide || start === -1) return undefined;
  const body = guide.slice(start + heading.length);
  const end = body.indexOf('\n## ');
  return (end === -1 ? body : body.slice(0, end)).trim() || undefined;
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
  const example = mode.value
    ? firstExample(feature?.stories)
    : (firstExample(card.examples) ?? {
        title: 'Минимальный пример',
        code: card.minimalUsage,
      });
  const brief = commonBrief(index.charts?.commonPropsGuide);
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
    grid: gridNote(cardSizes(index, card, [mode])),
    ...(brief ? { commonBrief: brief } : {}),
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
  { card: cardName, mode, section }: GetChartGuideArgs = {},
) {
  if (section === 'common') {
    if (cardName !== undefined || mode !== undefined) {
      return new ToolError('section используется без card и mode.');
    }
    return {
      commonProps: compactTables(index.charts?.commonPropsGuide ?? ''),
      ...(index.charts?.textRules ? { textRules: index.charts.textRules } : {}),
      dataVersionNotice: index.dataVersionNotice,
    };
  }

  if (cardName === undefined) {
    return mode === undefined
      ? guideOverview(index)
      : new ToolError('Чтобы выбрать mode, укажите имя карточки в card.');
  }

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
      mode !== undefined
        ? `У ${card.name} нет режимов, mode "${mode}" не используется.`
        : undefined,
    );
  }

  if (mode === undefined) return modeChoice(index, card);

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
