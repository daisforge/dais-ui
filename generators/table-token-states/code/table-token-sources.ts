/**
 * Исходные данные для генератора table-token-states.ts: настройки шести тем, семантические токены
 * с hex по темам и карта цветов таблицы — какой токен и в каком состоянии стоит за каждым ключом кода.
 *
 * Источники hex: CSS тем @salutejs/sdds-themes 0.79.1 (light, dark; значения сверены с 0.83.0),
 * @salutejs-ds/sdds_finai_beta_core 0.1.0 (betaCoreLight, betaCoreDark; пара таблицы data-*-soft по запросу Beta от 26.10) и
 * highContrastLight, highContrastDark: новая контрастная тема FinAI по правилам OKLCH от Beta Core (27.10.2026,
 * hc-rules/hc_final.py, решения 38-52); в пакете sdds_finai_high_contrast 0.1.2 тёмная была заглушкой обычной тёмной.
 * Редактируемую и сохранённую ячейку в beta core и контрастной таблица красит парой data-yellow-soft / data-blue-soft
 * (решение 63 от 28.10, старые имена data-*-on-light в beta удаляются): имя по темам в поле names.
 *
 * С версии 1.7 (03.11.2026) все 19 токенов во всех шести темах сверены с темами SDDS из PR 3368
 * (plasma.sberdevices.ru/pr/pr-3368/sdds-finai-storybook, тенанты default, beta_core, high_contrast): совпадают все 123 значения.
 * По сравнению с 1.6 изменились три: light data-yellow-light #FFE4AE → #FFF6E5, betaCoreLight data-yellow #E9A431 → #C88700,
 * betaCoreDark outline-solid-primary #262626 → #20272C.
 *
 * ЧЕРНОВИК ПРИВЯЗКИ: пары «токен + состояние» сверяются с дизайнером по списку table-tokens-list.md.
 */
import {
  type CellTokens,
  type SourceToken,
  type TableColorMap,
  type ThemeSettings,
  type ThemeValues,
} from './table-token-states';

/** hex по темам: light, dark, betaCoreLight, betaCoreDark, highContrastLight, highContrastDark. */
const v = (
  light: string | null,
  dark: string | null,
  betaCoreLight: string | null,
  betaCoreDark: string | null,
  highContrastLight: string | null = null,
  highContrastDark: string | null = null,
): ThemeValues => ({
  light,
  dark,
  betaCoreLight,
  betaCoreDark,
  highContrastLight,
  highContrastDark,
});

export const THEME_SETTINGS: ThemeSettings = {
  light: { mode: 'light' },
  dark: { mode: 'dark' },
  betaCoreLight: { mode: 'light' },
  betaCoreDark: { mode: 'dark' },
  highContrastLight: {
    mode: 'light',
    stepFactor: 1,
    note: 'множитель шага 1 (решения 48 и 55 от 27.10)',
  },
  highContrastDark: {
    mode: 'dark',
    stepFactor: 1.2,
    note: 'множитель шага 1,2, как у Beta Dark (решение 55г от 27.10)',
  },
};

const src = <T extends Record<string, SourceToken>>(tokens: T) => tokens;

/** Имя токена по темам: в beta core и контрастной таблица берёт пару data-*-soft, в обычной теме data-*-light. */
const NAMES = (beta: string, hc: string): SourceToken['names'] => ({
  betaCoreLight: beta,
  betaCoreDark: beta,
  highContrastLight: hc,
  highContrastDark: hc,
});

/** Семантические токены, от которых считается таблица. Имена — как в CSS темы. */
export const SEMANTIC = src({
  surfaceSolidCard: {
    name: 'surface-solid-card',
    values: v(
      '#FFFFFFFF',
      '#060A0C',
      '#FFFFFF',
      '#060A0D',
      '#FFFFFF',
      '#060A0D',
    ),
  },
  surfaceSolidPrimary: {
    name: 'surface-solid-primary',
    values: v('#F2F5F8', '#13181B', '#F3F7FA', '#14191D', '#E9EFF3', '#171D22'),
  },
  backgroundPrimary: {
    name: 'background-primary',
    values: v('#F2F5F8', '#060A0C', '#F3F7FA', '#060A0D', '#E9EFF3', '#060A0D'),
  },
  surfaceAccentMinor: {
    name: 'surface-accent-minor',
    values: v(
      '#ECF6FCFF',
      '#071A26FF',
      '#EFF8FF',
      '#0C1A24',
      '#E0F1FE',
      '#0D1E2B',
    ),
  },
  surfaceAccent: {
    name: 'surface-accent',
    values: v('#199AF0', '#199AF0', '#1F9EEB', '#1F9EEB', '#0073B1', '#0073B1'),
  },
  outlineAccent: {
    name: 'outline-accent',
    values: v('#0B7ECB', '#199AF0', '#0087CD', '#1F9EEB', '#005481', '#23A1EE'),
  },
  outlineSolidPrimary: {
    name: 'outline-solid-primary',
    values: v('#D5DFE6', '#23292D', '#CFDBE4', '#20272C', '#8997A0', '#535F67'),
  },
  surfaceNegative: {
    name: 'surface-negative',
    values: v('#FF293E', '#FF293E', '#F81C42', '#F81C42', '#DA0035', '#DA0035'),
  },
  // выделение: полупрозрачная акцентная заливка, накладывается на цвет покоя (макет «Выделение ячеек»)
  // в контрастной заливки по правилу подложек: в светлой выделение и статусы 24 %, в тёмной (k 1,25) выделение 46 %, статусы 25 %
  surfaceTransparentAccent: {
    name: 'surface-transparent-accent',
    values: v(
      '#118CDF1F',
      '#118CDF33',
      '#0090DA1F',
      '#0090DA33',
      '#0890D63E',
      '#00537D76',
    ),
  },
  // статусные заливки: в макете positive и warning — полупрозрачные surface-transparent-*, negative — surface-negative-minor
  surfaceTransparentPositive: {
    name: 'surface-transparent-positive',
    values: v(
      '#1A9E321F',
      '#1A9E3233',
      '#21A0381F',
      '#21A03833',
      '#29983E3E',
      '#16A14140',
    ),
  },
  surfaceTransparentWarning: {
    name: 'surface-transparent-warning',
    values: v(
      '#FA5F051F',
      '#FA5F0533',
      '#E154001F',
      '#E1540033',
      '#D256083E',
      '#E157013F',
    ),
  },
  // минорные статусные заливки — есть во всех шести темах
  surfacePositiveMinor: {
    name: 'surface-positive-minor',
    values: v('#9EFAAF', '#0A2B10', '#AFFFB1', '#0F2D11', '#71F17A', '#103613'),
  },
  surfaceNegativeMinor: {
    name: 'surface-negative-minor',
    values: v('#FFE0E3', '#4A0D13', '#FEDFDE', '#480B11', '#F8C0BF', '#560C14'),
  },
  surfaceWarningMinor: {
    name: 'surface-warning-minor',
    values: v('#FEE2D2', '#3D1D0A', '#FEE1D6', '#3C1C0F', '#F8C4B0', '#492110'),
  },
  surfaceInfoMinor: {
    name: 'surface-info-minor',
    values: v('#CFECFF', '#0C283B', '#D3EBFF', '#09283D', '#AAD6FA', '#07304A'),
  },
  // редактирование: в beta core и контрастной пара data-yellow-soft / data-blue-soft (поле names, решение 63).
  // light: amber-100 #FFF6E5, как просил дизайнер (в sdds-themes 0.78.0-0.83.0 стояло amber-150 #FFE4AE, исправлено в PR SDDS 3368).
  // beta: data-yellow-soft amber/100 #FFF5E7 и amber/950 #211607, data-blue-soft blue/100 #EFF8FF и blue/950 #0C1A24 (есть в PR SDDS 3368)
  dataYellowLight: {
    name: 'data-yellow-light',
    names: NAMES('data-yellow-soft', 'data-yellow-soft'),
    values: v('#FFF6E5', '#211807', '#FFF5E7', '#211607', '#FEEBD1', '#271906'),
  },
  dataBlueLight: {
    name: 'data-blue-light',
    names: NAMES('data-blue-soft', 'data-blue-soft'),
    values: v('#EDF8FF', '#0A1924', '#EFF8FF', '#0C1A24', '#E0F1FE', '#0D1E2B'),
  },
  dataYellow: {
    name: 'data-yellow',
    values: v('#F3A912', '#A16B00', '#C88700', '#9A6700', '#C88700', '#9A6700'),
  },
  textPrimary: {
    name: 'text-primary',
    values: v(
      '#13181BF5',
      '#F2F5F8F5',
      '#14191DF5',
      '#F3F7FAF5',
      '#14191DF5',
      '#F3F7FAF5',
    ),
    hover: v(
      '#13181B93',
      '#F2F5F893',
      '#151A1E93',
      '#F4F8FA93',
      '#151A1E93',
      '#F4F8FA93',
    ),
    active: v(
      '#13181BC4',
      '#F2F5F8C4',
      '#151A1EC4',
      '#F4F8FAC4',
      '#151A1EC4',
      '#F4F8FAC4',
    ),
  },
});

/** Фон ячейки, surface-solid-primary и заливка выделения — из той же таблицы, отдельно ничего передавать не нужно. */
export const CELL: CellTokens = {
  card: SEMANTIC.surfaceSolidCard,
  primary: SEMANTIC.surfaceSolidPrimary,
  selection: SEMANTIC.surfaceTransparentAccent,
};

/**
 * Цвета таблицы: ключ как в glide-colors.ts / custom-colors.ts → семантический токен + состояние.
 * Состояния заливки: rest — токен; hover — +δ по лучу; active — выделение, наложение
 * surface-transparent-accent на цвет покоя; hoverActive = +1δ по лучу от цвета выделения (hover на выделении
 * показывается; макет «Выделение ячеек» здесь ошибался, правится 18.09); hover2 = +2δ по лучу от покоя
 * (второй шаг hover) — выбранная строка под курсором.
 *
 * Выбранная строка (highlightActiveType = 'row', в макете «Выделение ячеек» — выбор строки с раскрытием
 * деталей), решение 07.10. Наличие чекбокса у строки ничего не меняет, только нажатый чекбокс:
 *   обычная ячейка                        selectionCheckboxBg          (surface-accent-minor × rest, как отмеченная)
 *   обычная ячейка под курсором           bgSelectedRowHovered         (× hover)
 *   чекбокс нажат                         bgSelectedRowHovered         (× hover — на одну ступень глубже, не на две)
 *   чекбокс нажат, под курсором           bgSelectedRowActiveHovered   (× hover2)
 *   цветная ячейка (жёлтая, статусная…)   её …Hovered / fillStates(hex).hover — свой hover, без наложения
 *   цветная ячейка под курсором           её …RowActiveHovered / fillStates(hex).hover2
 *   служебная зона (№, чекбокс)           selectionServiceActiveBg, под курсором selectionServiceActiveHoveredBg
 *   шапка над колонкой активной ячейки    selectionServiceActiveBg, под курсором bgHeaderSelectedHovered
 * Активная ячейка красится как её строка, сверху рамка. Наложение выделения (× active) — только у
 * выделенной области: диапазон, колонка, строка по номеру.
 */
export const TABLE_COLORS: TableColorMap<keyof typeof SEMANTIC> = {
  // фон ячейки и строка под курсором
  bgCell: { source: 'surfaceSolidCard', state: 'rest', paints: 'фон ячейки' },
  bgRowHovered: {
    source: 'surfaceSolidCard',
    state: 'hover',
    paints: 'строка под курсором',
  },

  // шапка
  bgHeader: {
    source: 'surfaceAccentMinor',
    state: 'rest',
    paints: 'шапка, итоговая строка',
  },
  bgHeaderHasFocus: {
    source: 'surfaceAccentMinor',
    state: 'rest',
    paints: 'шапка в фокусе',
  },
  bgGroupHeader: {
    source: 'surfaceAccentMinor',
    state: 'rest',
    paints: 'групповая шапка',
  },
  bgHeaderHovered: {
    source: 'surfaceAccentMinor',
    state: 'hover',
    paints: 'шапка под курсором',
  },
  bgGroupHeaderHovered: {
    source: 'surfaceAccentMinor',
    state: 'hover',
    paints: 'групповая шапка под курсором',
  },
  selectionServiceActiveBg: {
    source: 'surfaceAccentMinor',
    state: 'active',
    paints: 'шапка и служебная зона при выделении',
  },
  bgHeaderSelectedHovered: {
    source: 'surfaceAccentMinor',
    state: 'hoverActive',
    paints: 'выделенная шапка под курсором',
  },

  // отмеченная строка и служебные колонки
  selectionCheckboxBg: {
    source: 'surfaceAccentMinor',
    state: 'rest',
    paints: 'отмеченная строка; выбранная строка (highlightActiveType = row)',
  },
  selectionServiceBg: {
    source: 'surfaceAccentMinor',
    state: 'rest',
    paints: 'служебные колонки в покое',
  },
  bgSelectedRowHovered: {
    source: 'surfaceAccentMinor',
    state: 'hover',
    paints:
      'отмеченная строка под курсором; выбранная строка под курсором; выбранная строка с нажатым чекбоксом',
  },
  bgSelectedRowActiveHovered: {
    source: 'surfaceAccentMinor',
    state: 'hover2',
    paints: 'выбранная строка с нажатым чекбоксом под курсором',
  },
  bgServiceRowHovered: {
    source: 'surfaceAccentMinor',
    state: 'hover',
    paints: 'служебные колонки строки под курсором',
  },
  selectionServiceActiveHoveredBg: {
    source: 'surfaceAccentMinor',
    state: 'hoverActive',
    paints: 'выделенная служебная зона под курсором',
  },

  // выделение = наложение surface-transparent-accent на подложку: на белом #E2F1FB (light), на отмеченной строке #D1E9F8
  selectionActiveBg: {
    source: 'surfaceSolidCard',
    state: 'active',
    paints: 'активная ячейка, выделенные колонка/строка на белом',
  },
  accentLight: {
    source: 'surfaceSolidCard',
    state: 'active',
    paints: 'заливка диапазона Glide на белом',
  },
  selectionActiveCheckboxBg: {
    source: 'surfaceAccentMinor',
    state: 'active',
    paints: 'активная ячейка в отмеченной строке',
  },
  selectionActiveHoveredBg: {
    source: 'surfaceSolidCard',
    state: 'hoverActive',
    paints: 'выделение в строке под курсором (= выделение)',
  },
  selectionActiveCheckboxHoveredBg: {
    source: 'surfaceAccentMinor',
    state: 'hoverActive',
    paints: 'выделение в отмеченной строке под курсором',
  },

  // редактирование — токены data-yellow-light / data-blue-light (в beta их нет)
  bgEditableCell: {
    source: 'dataYellowLight',
    state: 'rest',
    paints: 'редактируемая ячейка',
  },
  bgEditableCellHovered: {
    source: 'dataYellowLight',
    state: 'hover',
    paints: 'редактируемая ячейка под курсором',
  },
  bgEditableCellActive: {
    source: 'dataYellowLight',
    state: 'active',
    paints: 'редактируемая ячейка в диапазоне выделения',
  },
  bgEditableCellActiveHovered: {
    source: 'dataYellowLight',
    state: 'hoverActive',
    paints: 'редактируемая ячейка в выделении под курсором',
  },
  bgEditableCellRowActiveHovered: {
    source: 'dataYellowLight',
    state: 'hover2',
    paints: 'редактируемая ячейка выбранной строки под курсором',
  },
  editedSuccessfullyCellColor: {
    source: 'dataBlueLight',
    state: 'rest',
    paints: 'успешно сохранённая ячейка',
  },
  editedSuccessfullyCellHoverColor: {
    source: 'dataBlueLight',
    state: 'hover',
    paints: 'сохранённая ячейка под курсором',
  },
  editedSuccessfullyCellActiveColor: {
    source: 'dataBlueLight',
    state: 'active',
    paints: 'сохранённая ячейка в диапазоне выделения',
  },
  editedSuccessfullyCellActiveHoverColor: {
    source: 'dataBlueLight',
    state: 'hoverActive',
    paints: 'сохранённая ячейка в выделении под курсором',
  },
  editedSuccessfullyCellRowActiveHoverColor: {
    source: 'dataBlueLight',
    state: 'hover2',
    paints: 'сохранённая ячейка выбранной строки под курсором',
  },

  // ячейки, окрашенные статусом — потребитель задаёт bgCell через themeOverride; четыре стандартных заливки
  // (в выбранной строке цветная ячейка в покое красится своим …Hovered, под курсором — …RowActiveHovered)
  bgCellPositive: {
    source: 'surfaceTransparentPositive',
    state: 'rest',
    paints: 'ячейка со статусом positive',
  },
  bgCellPositiveHovered: {
    source: 'surfaceTransparentPositive',
    state: 'hover',
    paints: 'positive под курсором',
  },
  bgCellPositiveActive: {
    source: 'surfaceTransparentPositive',
    state: 'active',
    paints: 'positive в выделении',
  },
  bgCellPositiveActiveHovered: {
    source: 'surfaceTransparentPositive',
    state: 'hoverActive',
    paints: 'positive в выделении под курсором',
  },
  bgCellPositiveRowActiveHovered: {
    source: 'surfaceTransparentPositive',
    state: 'hover2',
    paints: 'positive в выбранной строке под курсором',
  },
  bgCellNegative: {
    source: 'surfaceNegativeMinor',
    state: 'rest',
    paints: 'ячейка со статусом negative',
  },
  bgCellNegativeHovered: {
    source: 'surfaceNegativeMinor',
    state: 'hover',
    paints: 'negative под курсором',
  },
  bgCellNegativeActive: {
    source: 'surfaceNegativeMinor',
    state: 'active',
    paints: 'negative в выделении',
  },
  bgCellNegativeActiveHovered: {
    source: 'surfaceNegativeMinor',
    state: 'hoverActive',
    paints: 'negative в выделении под курсором',
  },
  bgCellNegativeRowActiveHovered: {
    source: 'surfaceNegativeMinor',
    state: 'hover2',
    paints: 'negative в выбранной строке под курсором',
  },
  bgCellWarning: {
    source: 'surfaceTransparentWarning',
    state: 'rest',
    paints: 'ячейка со статусом warning',
  },
  bgCellWarningHovered: {
    source: 'surfaceTransparentWarning',
    state: 'hover',
    paints: 'warning под курсором',
  },
  bgCellWarningActive: {
    source: 'surfaceTransparentWarning',
    state: 'active',
    paints: 'warning в выделении',
  },
  bgCellWarningActiveHovered: {
    source: 'surfaceTransparentWarning',
    state: 'hoverActive',
    paints: 'warning в выделении под курсором',
  },
  bgCellWarningRowActiveHovered: {
    source: 'surfaceTransparentWarning',
    state: 'hover2',
    paints: 'warning в выбранной строке под курсором',
  },
  bgCellInfo: {
    source: 'surfaceInfoMinor',
    state: 'rest',
    paints: 'ячейка со статусом info',
  },
  bgCellInfoHovered: {
    source: 'surfaceInfoMinor',
    state: 'hover',
    paints: 'info под курсором',
  },
  bgCellInfoActive: {
    source: 'surfaceInfoMinor',
    state: 'active',
    paints: 'info в выделении',
  },
  bgCellInfoActiveHovered: {
    source: 'surfaceInfoMinor',
    state: 'hoverActive',
    paints: 'info в выделении под курсором',
  },
  bgCellInfoRowActiveHovered: {
    source: 'surfaceInfoMinor',
    state: 'hover2',
    paints: 'info в выбранной строке под курсором',
  },

  // текст, обводки, акцент — пока из темы (правило для «чернил» отдельно)
  textDark: { source: 'textPrimary', state: 'rest', paints: 'текст ячеек' },
  textHeader: { source: 'textPrimary', state: 'rest', paints: 'текст шапки' },
  textHeaderSelected: {
    source: 'textPrimary',
    state: 'rest',
    paints: 'текст выделенной шапки',
  },
  textGroupHeader: {
    source: 'textPrimary',
    state: 'rest',
    paints: 'текст групповой шапки',
  },
  borderColor: {
    source: 'outlineSolidPrimary',
    state: 'rest',
    paints: 'сетка',
  },
  accentColor: {
    source: 'outlineAccent',
    state: 'rest',
    paints: 'рамка выделения и редактора',
  },
  hiddenColumnsIndicatorColor: {
    source: 'outlineAccent',
    state: 'rest',
    paints: 'индикатор скрытых столбцов',
  },
  errorOutlineColor: {
    source: 'surfaceNegative',
    state: 'rest',
    usage: 'outline',
    paints: 'рамка ячейки с ошибкой',
  },

  // затухание при скролле — статично
  fadeWhite: {
    source: 'surfaceSolidCard',
    state: 'rest',
    usage: 'static',
    paints: 'затухание на белом блоке',
  },
  fadeGray: {
    source: 'backgroundPrimary',
    state: 'rest',
    paints: 'затухание на сером блоке',
  },
};
