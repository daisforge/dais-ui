/**
 * АВТОГЕНЕРИРОВАНО из generators/table-token-states — НЕ ПРАВИТЬ РУКАМИ.
 * Перегенерация из корня: npm run table-colors:palette
 *
 * Модель: каждый цвет таблицы = семантический токен темы × состояние
 * (rest / hover / hover2 / active / hoverActive). Расчёт в OKLCH идёт при
 * генерации, здесь — только готовые непрозрачные цвета. Подробности:
 * generators/table-token-states/README.md.
 * Значения с пометкой «временно» подставлены вместо токенов, у которых в
 * темах пока неверный цвет (generators/table-token-states/INTEGRATION-STATUS.md,
 * «Открытые вопросы»).
 *
 * Над каждым ключом: токен темы · состояние — что этим цветом красится.
 * Все комментарии этого файла пишет генератор (emit-table-colors.ts).
 */

export const TABLE_COLOR_THEMES = ['light', 'dark', 'betaCoreLight', 'betaCoreDark', 'highContrastLight', 'highContrastDark'] as const;

export type TableColorTheme = (typeof TABLE_COLOR_THEMES)[number];

export const TABLE_STATE_COLORS = {
  /** surface-solid-card · rest — фон ячейки */
  bgCell: {
    light: '#FFFFFF',
    dark: '#060A0C',
    betaCoreLight: '#FFFFFF',
    betaCoreDark: '#060A0D',
    highContrastLight: '#FFFFFF',
    highContrastDark: '#060A0D',
  },
  /** surface-solid-card · hover — строка под курсором */
  bgRowHovered: {
    light: '#F5F7F9',
    dark: '#0C1013',
    betaCoreLight: '#F4F7F9',
    betaCoreDark: '#0C1013',
    highContrastLight: '#F5F7F9',
    highContrastDark: '#0C1014',
  },
  /** surface-accent-minor · rest — шапка, итоговая строка */
  bgHeader: {
    light: '#ECF6FC',
    dark: '#071A26',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** surface-accent-minor · rest — шапка в фокусе */
  bgHeaderHasFocus: {
    light: '#ECF6FC',
    dark: '#071A26',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** surface-accent-minor · rest — групповая шапка */
  bgGroupHeader: {
    light: '#ECF6FC',
    dark: '#071A26',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** surface-accent-minor · hover — шапка под курсором */
  bgHeaderHovered: {
    light: '#E0EFF8',
    dark: '#0B212F',
    betaCoreLight: '#E2F1FD',
    betaCoreDark: '#11212D',
    highContrastLight: '#D3EAFC',
    highContrastDark: '#122534',
  },
  /** surface-accent-minor · hover — групповая шапка под курсором */
  bgGroupHeaderHovered: {
    light: '#E0EFF8',
    dark: '#0B212F',
    betaCoreLight: '#E2F1FD',
    betaCoreDark: '#11212D',
    highContrastLight: '#D3EAFC',
    highContrastDark: '#122534',
  },
  /** surface-accent-minor · active — шапка и служебная зона при выделении */
  selectionServiceActiveBg: {
    light: '#D1E9F8',
    dark: '#09314B',
    betaCoreLight: '#D2EBFB',
    betaCoreDark: '#0A3248',
    highContrastLight: '#ABD9F4',
    highContrastDark: '#073751',
  },
  /** surface-accent-minor · hoverActive — выделенная шапка под курсором */
  bgHeaderSelectedHovered: {
    light: '#C5E2F4',
    dark: '#0E3955',
    betaCoreLight: '#C5E4F8',
    betaCoreDark: '#0F3A52',
    highContrastLight: '#9ED2F0',
    highContrastDark: '#0C3F5B',
  },
  /** surface-accent-minor · rest — отмеченная строка; выбранная строка (highlightActiveType = row) */
  selectionCheckboxBg: {
    light: '#ECF6FC',
    dark: '#071A26',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** surface-accent-minor · rest — служебные колонки в покое */
  selectionServiceBg: {
    light: '#ECF6FC',
    dark: '#071A26',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** surface-accent-minor · hover — отмеченная строка под курсором; выбранная строка под курсором; выбранная строка с нажатым чекбоксом */
  bgSelectedRowHovered: {
    light: '#E0EFF8',
    dark: '#0B212F',
    betaCoreLight: '#E2F1FD',
    betaCoreDark: '#11212D',
    highContrastLight: '#D3EAFC',
    highContrastDark: '#122534',
  },
  /** surface-accent-minor · hover2 — выбранная строка с нажатым чекбоксом под курсором */
  bgSelectedRowActiveHovered: {
    light: '#D4E8F4',
    dark: '#102838',
    betaCoreLight: '#D6EAFA',
    betaCoreDark: '#162836',
    highContrastLight: '#C7E3F9',
    highContrastDark: '#172C3D',
  },
  /** surface-accent-minor · hover — служебные колонки строки под курсором */
  bgServiceRowHovered: {
    light: '#E0EFF8',
    dark: '#0B212F',
    betaCoreLight: '#E2F1FD',
    betaCoreDark: '#11212D',
    highContrastLight: '#D3EAFC',
    highContrastDark: '#122534',
  },
  /** surface-accent-minor · hoverActive — выделенная служебная зона под курсором */
  selectionServiceActiveHoveredBg: {
    light: '#C5E2F4',
    dark: '#0E3955',
    betaCoreLight: '#C5E4F8',
    betaCoreDark: '#0F3A52',
    highContrastLight: '#9ED2F0',
    highContrastDark: '#0C3F5B',
  },
  /** surface-solid-card · active — активная ячейка, выделенные колонка/строка на белом */
  selectionActiveBg: {
    light: '#E2F1FB',
    dark: '#082436',
    betaCoreLight: '#E0F2FB',
    betaCoreDark: '#052536',
    highContrastLight: '#C3E4F5',
    highContrastDark: '#032C41',
  },
  /** surface-solid-card · active — заливка диапазона Glide на белом */
  accentLight: {
    light: '#E2F1FB',
    dark: '#082436',
    betaCoreLight: '#E0F2FB',
    betaCoreDark: '#052536',
    highContrastLight: '#C3E4F5',
    highContrastDark: '#032C41',
  },
  /** surface-accent-minor · active — активная ячейка в отмеченной строке */
  selectionActiveCheckboxBg: {
    light: '#D1E9F8',
    dark: '#09314B',
    betaCoreLight: '#D2EBFB',
    betaCoreDark: '#0A3248',
    highContrastLight: '#ABD9F4',
    highContrastDark: '#073751',
  },
  /** surface-solid-card · hoverActive — выделение в строке под курсором (= выделение) */
  selectionActiveHoveredBg: {
    light: '#D6EAF7',
    dark: '#0C2C40',
    betaCoreLight: '#D3EBF8',
    betaCoreDark: '#092D40',
    highContrastLight: '#B6DDF1',
    highContrastDark: '#06344B',
  },
  /** surface-accent-minor · hoverActive — выделение в отмеченной строке под курсором */
  selectionActiveCheckboxHoveredBg: {
    light: '#C5E2F4',
    dark: '#0E3955',
    betaCoreLight: '#C5E4F8',
    betaCoreDark: '#0F3A52',
    highContrastLight: '#9ED2F0',
    highContrastDark: '#0C3F5B',
  },
  /** data-yellow-light · rest — редактируемая ячейка */
  bgEditableCell: {
    light: '#FFF6E5',
    dark: '#211807',
    betaCoreLight: '#FFF5E7',
    betaCoreDark: '#211607',
    highContrastLight: '#FEEBD1',
    highContrastDark: '#271906',
  },
  /** data-yellow-light · hover — редактируемая ячейка под курсором */
  bgEditableCellHovered: {
    light: '#FDEFD3',
    dark: '#291F0B',
    betaCoreLight: '#FDEDD6',
    betaCoreDark: '#291D0B',
    highContrastLight: '#FCE3C1',
    highContrastDark: '#2F200A',
  },
  /** data-yellow-light · active — редактируемая ячейка в диапазоне выделения */
  bgEditableCellActive: {
    light: '#E2E9E4',
    dark: '#1E2F32',
    betaCoreLight: '#E0E9E5',
    betaCoreDark: '#1A2E31',
    highContrastLight: '#C2D5D2',
    highContrastDark: '#15343D',
  },
  /** data-yellow-light · hoverActive — редактируемая ячейка в выделении под курсором */
  bgEditableCellActiveHovered: {
    light: '#D9E1DB',
    dark: '#24373A',
    betaCoreLight: '#D6E1DC',
    betaCoreDark: '#203639',
    highContrastLight: '#B8CECA',
    highContrastDark: '#1A3C46',
  },
  /** data-yellow-light · hover2 — редактируемая ячейка выбранной строки под курсором */
  bgEditableCellRowActiveHovered: {
    light: '#FAE8C2',
    dark: '#312610',
    betaCoreLight: '#FAE5C6',
    betaCoreDark: '#312410',
    highContrastLight: '#F9DBB1',
    highContrastDark: '#38270F',
  },
  /** data-blue-light · rest — успешно сохранённая ячейка */
  editedSuccessfullyCellColor: {
    light: '#EDF8FF',
    dark: '#0A1924',
    betaCoreLight: '#EFF8FF',
    betaCoreDark: '#0C1A24',
    highContrastLight: '#E0F1FE',
    highContrastDark: '#0D1E2B',
  },
  /** data-blue-light · hover — сохранённая ячейка под курсором */
  editedSuccessfullyCellHoverColor: {
    light: '#E0F2FD',
    dark: '#0F202D',
    betaCoreLight: '#E2F1FD',
    betaCoreDark: '#11212D',
    highContrastLight: '#D3EAFC',
    highContrastDark: '#122534',
  },
  /** data-blue-light · active — сохранённая ячейка в диапазоне выделения */
  editedSuccessfullyCellActiveColor: {
    light: '#D2EBFB',
    dark: '#0B3049',
    betaCoreLight: '#D2EBFB',
    betaCoreDark: '#0A3248',
    highContrastLight: '#ABD9F4',
    highContrastDark: '#073751',
  },
  /** data-blue-light · hoverActive — сохранённая ячейка в выделении под курсором */
  editedSuccessfullyCellActiveHoverColor: {
    light: '#C5E4F8',
    dark: '#103853',
    betaCoreLight: '#C5E4F8',
    betaCoreDark: '#0F3A52',
    highContrastLight: '#9ED2F0',
    highContrastDark: '#0C3F5B',
  },
  /** data-blue-light · hover2 — сохранённая ячейка выбранной строки под курсором */
  editedSuccessfullyCellRowActiveHoverColor: {
    light: '#D3EBFA',
    dark: '#142736',
    betaCoreLight: '#D6EAFA',
    betaCoreDark: '#162836',
    highContrastLight: '#C7E3F9',
    highContrastDark: '#172C3D',
  },
  /** surface-transparent-positive · rest — ячейка со статусом positive */
  bgCellPositive: {
    light: '#E3F3E6',
    dark: '#0A2814',
    betaCoreLight: '#E4F3E7',
    betaCoreDark: '#0B2816',
    highContrastLight: '#CBE6D0',
    highContrastDark: '#0A301A',
  },
  /** surface-transparent-positive · hover — positive под курсором */
  bgCellPositiveHovered: {
    light: '#D7EDDC',
    dark: '#0F301A',
    betaCoreLight: '#D9EDDD',
    betaCoreDark: '#10301C',
    highContrastLight: '#C0E0C6',
    highContrastDark: '#0F3820',
  },
  /** surface-transparent-positive · active — positive в выделении */
  bgCellPositiveActive: {
    light: '#C9E6E5',
    dark: '#0B3C3D',
    betaCoreLight: '#C8E7E5',
    betaCoreDark: '#093D3D',
    highContrastLight: '#9CD1D1',
    highContrastDark: '#054048',
  },
  /** surface-transparent-positive · hoverActive — positive в выделении под курсором */
  bgCellPositiveActiveHovered: {
    light: '#BDDFDE',
    dark: '#104445',
    betaCoreLight: '#BBE0DE',
    betaCoreDark: '#0E4545',
    highContrastLight: '#8FCACA',
    highContrastDark: '#094851',
  },
  /** surface-transparent-positive · hover2 — positive в выбранной строке под курсором */
  bgCellPositiveRowActiveHovered: {
    light: '#CCE7D2',
    dark: '#143820',
    betaCoreLight: '#CEE7D3',
    betaCoreDark: '#153822',
    highContrastLight: '#B5DABC',
    highContrastDark: '#144026',
  },
  /** surface-negative-minor · rest — ячейка со статусом negative */
  bgCellNegative: {
    light: '#FFE0E3',
    dark: '#4A0D13',
    betaCoreLight: '#FEDFDE',
    betaCoreDark: '#480B11',
    highContrastLight: '#F8C0BF',
    highContrastDark: '#560C14',
  },
  /** surface-negative-minor · hover — negative под курсором */
  bgCellNegativeHovered: {
    light: '#FDD6DA',
    dark: '#551218',
    betaCoreLight: '#FBD5D4',
    betaCoreDark: '#531016',
    highContrastLight: '#F5B6B5',
    highContrastDark: '#621119',
  },
  /** surface-negative-minor · active — negative в выделении */
  bgCellNegativeActive: {
    light: '#E2D6E3',
    dark: '#3F263C',
    betaCoreLight: '#DFD5DE',
    betaCoreDark: '#3A2639',
    highContrastLight: '#BEB4C5',
    highContrastDark: '#2E2D45',
  },
  /** surface-negative-minor · hoverActive — negative в выделении под курсором */
  bgCellNegativeActiveHovered: {
    light: '#DBCDDC',
    dark: '#482D45',
    betaCoreLight: '#D8CCD7',
    betaCoreDark: '#432D42',
    highContrastLight: '#B7ACBE',
    highContrastDark: '#35344F',
  },
  /** surface-negative-minor · hover2 — negative в выбранной строке под курсором */
  bgCellNegativeRowActiveHovered: {
    light: '#FACCD1',
    dark: '#60171D',
    betaCoreLight: '#F8CBCA',
    betaCoreDark: '#5E151B',
    highContrastLight: '#F1ACAB',
    highContrastDark: '#6E161E',
  },
  /** surface-transparent-warning · rest — ячейка со статусом warning */
  bgCellWarning: {
    light: '#FEECE1',
    dark: '#371B0B',
    betaCoreLight: '#FBEAE0',
    betaCoreDark: '#32190A',
    highContrastLight: '#F4D6C3',
    highContrastDark: '#3C1D0A',
  },
  /** surface-transparent-warning · hover — warning под курсором */
  bgCellWarningHovered: {
    light: '#FBE3D4',
    dark: '#412110',
    betaCoreLight: '#F7E1D4',
    betaCoreDark: '#3B1F0F',
    highContrastLight: '#F0CDB7',
    highContrastDark: '#46230E',
  },
  /** surface-transparent-warning · active — warning в выделении */
  bgCellWarningActive: {
    light: '#E1E0E1',
    dark: '#2F3235',
    betaCoreLight: '#DCDFDF',
    betaCoreDark: '#283134',
    highContrastLight: '#BBC5C8',
    highContrastDark: '#20363F',
  },
  /** surface-transparent-warning · hoverActive — warning в выделении под курсором */
  bgCellWarningActiveHovered: {
    light: '#D1DAE2',
    dark: '#363A3D',
    betaCoreLight: '#CAD9E3',
    betaCoreDark: '#2F393C',
    highContrastLight: '#B2BDC1',
    highContrastDark: '#263E48',
  },
  /** surface-transparent-warning · hover2 — warning в выбранной строке под курсором */
  bgCellWarningRowActiveHovered: {
    light: '#F8DAC7',
    dark: '#4B2715',
    betaCoreLight: '#F3D8C8',
    betaCoreDark: '#452514',
    highContrastLight: '#ECC4AB',
    highContrastDark: '#502A13',
  },
  /** surface-info-minor · rest — ячейка со статусом info */
  bgCellInfo: {
    light: '#CFECFF',
    dark: '#0C283B',
    betaCoreLight: '#D3EBFF',
    betaCoreDark: '#09283D',
    highContrastLight: '#AAD6FA',
    highContrastDark: '#07304A',
  },
  /** surface-info-minor · hover — info под курсором */
  bgCellInfoHovered: {
    light: '#C1E5FD',
    dark: '#113045',
    betaCoreLight: '#C6E4FD',
    betaCoreDark: '#0E3047',
    highContrastLight: '#9DCFF7',
    highContrastDark: '#0B3854',
  },
  /** surface-info-minor · active — info в выделении */
  bgCellInfoActive: {
    light: '#B8E0FB',
    dark: '#0D3C5C',
    betaCoreLight: '#B9E0FB',
    betaCoreDark: '#073D5C',
    highContrastLight: '#83C5F1',
    highContrastDark: '#044062',
  },
  /** surface-info-minor · hoverActive — info в выделении под курсором */
  bgCellInfoActiveHovered: {
    light: '#ABD9F8',
    dark: '#124467',
    betaCoreLight: '#ACD9F8',
    betaCoreDark: '#0C4567',
    highContrastLight: '#75BEED',
    highContrastDark: '#08486D',
  },
  /** surface-info-minor · hover2 — info в выбранной строке под курсором */
  bgCellInfoRowActiveHovered: {
    light: '#B4DEFA',
    dark: '#16384F',
    betaCoreLight: '#B9DDFA',
    betaCoreDark: '#133851',
    highContrastLight: '#90C8F4',
    highContrastDark: '#10405F',
  },
  /** text-primary · rest — текст ячеек */
  textDark: {
    light: '#13181BF5',
    dark: '#F2F5F8F5',
    betaCoreLight: '#14191DF5',
    betaCoreDark: '#F3F7FAF5',
    highContrastLight: '#14191DF5',
    highContrastDark: '#F3F7FAF5',
  },
  /** text-primary · rest — текст шапки */
  textHeader: {
    light: '#13181BF5',
    dark: '#F2F5F8F5',
    betaCoreLight: '#14191DF5',
    betaCoreDark: '#F3F7FAF5',
    highContrastLight: '#14191DF5',
    highContrastDark: '#F3F7FAF5',
  },
  /** text-primary · rest — текст выделенной шапки */
  textHeaderSelected: {
    light: '#13181BF5',
    dark: '#F2F5F8F5',
    betaCoreLight: '#14191DF5',
    betaCoreDark: '#F3F7FAF5',
    highContrastLight: '#14191DF5',
    highContrastDark: '#F3F7FAF5',
  },
  /** text-primary · rest — текст групповой шапки */
  textGroupHeader: {
    light: '#13181BF5',
    dark: '#F2F5F8F5',
    betaCoreLight: '#14191DF5',
    betaCoreDark: '#F3F7FAF5',
    highContrastLight: '#14191DF5',
    highContrastDark: '#F3F7FAF5',
  },
  /** outline-solid-primary · rest — сетка */
  borderColor: {
    light: '#D5DFE6',
    dark: '#23292D',
    betaCoreLight: '#CFDBE4',
    betaCoreDark: '#20272C',
    highContrastLight: '#8997A0',
    highContrastDark: '#535F67',
  },
  /** outline-accent · rest — рамка выделения и редактора */
  accentColor: {
    light: '#0B7ECB',
    dark: '#199AF0',
    betaCoreLight: '#0087CD',
    betaCoreDark: '#1F9EEB',
    highContrastLight: '#005481',
    highContrastDark: '#23A1EE',
  },
  /** outline-accent · rest — индикатор скрытых столбцов */
  hiddenColumnsIndicatorColor: {
    light: '#0B7ECB',
    dark: '#199AF0',
    betaCoreLight: '#0087CD',
    betaCoreDark: '#1F9EEB',
    highContrastLight: '#005481',
    highContrastDark: '#23A1EE',
  },
  /** surface-negative · rest — рамка ячейки с ошибкой */
  errorOutlineColor: {
    light: '#FF293E',
    dark: '#FF293E',
    betaCoreLight: '#F81C42',
    betaCoreDark: '#F81C42',
    highContrastLight: '#DA0035',
    highContrastDark: '#DA0035',
  },
  /** surface-solid-card · rest — затухание на белом блоке */
  fadeWhite: {
    light: '#FFFFFF',
    dark: '#060A0C',
    betaCoreLight: '#FFFFFF',
    betaCoreDark: '#060A0D',
    highContrastLight: '#FFFFFF',
    highContrastDark: '#060A0D',
  },
  /** background-primary · rest — затухание на сером блоке */
  fadeGray: {
    light: '#F2F5F8',
    dark: '#060A0C',
    betaCoreLight: '#F3F7FA',
    betaCoreDark: '#060A0D',
    highContrastLight: '#E9EFF3',
    highContrastDark: '#060A0D',
  },
  /** text-secondary · rest — чистый вид: текст шапки, групповой и выделенной шапки */
  textHeaderClean: {
    light: '#485056B0',
    dark: '#D5DFE69E',
    betaCoreLight: '#475158B0',
    betaCoreDark: '#CFDBE49E',
    highContrastLight: '#475157',
    highContrastDark: '#D2DDE6AF',
  },
  /** surface-transparent-primary · rest — зебра: строка с чётным индексом */
  bgZebraRow: {
    light: '#F4F7F9',
    dark: '#15181A',
    betaCoreLight: '#F3F6F8',
    betaCoreDark: '#14181B',
    highContrastLight: '#E7EDF1',
    highContrastDark: '#181C1F',
  },
  /** surface-transparent-primary · hover — зебра: строка с чётным индексом под курсором */
  bgZebraRowHovered: {
    light: '#EAEFF3',
    dark: '#1C1F21',
    betaCoreLight: '#E9EEF1',
    betaCoreDark: '#1A1F22',
    highContrastLight: '#DDE5EA',
    highContrastDark: '#1F2327',
  },
  /** surface-transparent-primary · active — зебра: выделенные ячейки строки с чётным индексом */
  bgZebraRowActive: {
    light: '#D8EAF6',
    dark: '#142F41',
    betaCoreLight: '#D5EAF4',
    betaCoreDark: '#103041',
    highContrastLight: '#B1D6EA',
    highContrastDark: '#0D354A',
  },
  /** surface-transparent-primary · hoverActive — зебра: выделенные ячейки строки с чётным индексом под курсором */
  bgZebraRowActiveHovered: {
    light: '#CCE3F2',
    dark: '#19374B',
    betaCoreLight: '#C9E3EF',
    betaCoreDark: '#15384B',
    highContrastLight: '#A5CFE5',
    highContrastDark: '#123D54',
  },
} as const;

export type TableStateColorKey = keyof typeof TABLE_STATE_COLORS;

/**
 * Настройки формулы состояний для каждой темы. Нужны, чтобы прямо в
 * браузере посчитать hover и выделение для цвета, который задал
 * потребитель (например, свой цвет статусной ячейки): такого цвета в
 * палитре выше нет. Считает их функция fillStates (theming/fill-states.ts).
 *
 * - mode — светлая тема или тёмная: от этого зависит, темнеет цвет при
 *   hover или светлеет;
 * - stepFactor — во сколько раз увеличить шаг hover (в тёмных темах шаг
 *   больше, иначе разница незаметна глазу);
 * - cardHex — обычный фон ячейки: полупрозрачный цвет сначала
 *   смешивается с ним и становится непрозрачным;
 * - primaryHex — серый цвет темы, который задаёт направление hover для
 *   белых и серых цветов (у них нет своего оттенка);
 * - selectionHex — полупрозрачная заливка выделения, которая
 *   накладывается на цвет ячейки, когда она выделена.
 */
export const TABLE_FILL_PARAMS = {
  light: { mode: 'light', stepFactor: 1, cardHex: '#FFFFFFFF', primaryHex: '#F2F5F8', selectionHex: '#118CDF1F' },
  dark: { mode: 'dark', stepFactor: 1.2, cardHex: '#060A0C', primaryHex: '#13181B', selectionHex: '#118CDF33' },
  betaCoreLight: { mode: 'light', stepFactor: 1, cardHex: '#FFFFFF', primaryHex: '#F3F7FA', selectionHex: '#0090DA1F' },
  betaCoreDark: { mode: 'dark', stepFactor: 1.2, cardHex: '#060A0D', primaryHex: '#14191D', selectionHex: '#0090DA33' },
  highContrastLight: { mode: 'light', stepFactor: 1, cardHex: '#FFFFFF', primaryHex: '#E9EFF3', selectionHex: '#0890D63E' },
  highContrastDark: { mode: 'dark', stepFactor: 1.2, cardHex: '#060A0D', primaryHex: '#171D22', selectionHex: '#00537D76' },
} as const;
