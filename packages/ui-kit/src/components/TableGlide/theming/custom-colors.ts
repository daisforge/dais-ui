import type { GlideSizeConfig, SIZE } from '../constants';
import { fontMetrics, fontStyles } from '../fonts';
import { getTokens } from '../tokens';
import type { ActiveTheme } from './activeTheme.type';
import {
  TABLE_STATE_COLORS as GENERATED_STATE_COLORS,
  type TableStateColorKey,
} from './table-colors.generated';

// Конкретные оттенки меняются между версиями палитры. В теме потребителя
// фиксируем имена цветов, а их значения оставляем строками.
const TABLE_STATE_COLORS: {
  readonly [Key in TableStateColorKey]: {
    readonly [Theme in ActiveTheme]: string;
  };
} = GENERATED_STATE_COLORS;

export type ThemeCustoms = ReturnType<typeof getCustomColors> & {
  rowSize: SIZE;
  activeSizes: GlideSizeConfig;
};

/**
 * Наши цвета таблицы, которых нет в стандартной теме Glide Data Grid:
 * состояния выделения и подсветки строк, редактируемые, сохранённые и
 * статусные ячейки, рамка ошибки, а также цвета содержимого ячеек и шрифты.
 *
 * Названия состояний в именах ключей:
 *  - без суффикса — покой;
 *  - Hovered / HoverColor — под курсором;
 *  - Active — ячейка в выделении;
 *  - ActiveHovered — в выделении и под курсором;
 *  - RowActiveHovered — в выбранной строке под курсором
 *    (highlightActiveType='row').
 *
 * Значения берутся из палитры таблицы (table-colors.generated.ts) — руками
 * их не правят: палитру пересчитывает npm run table-colors:palette.
 * Эта же команда генерирует JSDoc цветовых полей.
 */
export const getCustomColors = (activeTheme: ActiveTheme) => ({
  /**
   * Цвета содержимого ячеек: текст, бейджи, кнопки, цвета данных.
   * Пример: theme.tokens.textSecondary
   */
  tokens: getTokens(activeTheme),
  /**
   * Шрифты строкой, как в CSS (размер, начертание, семейство).
   * Пример: theme.fonts.bodyS
   */
  fonts: fontStyles,
  /**
   * Размеры тех же шрифтов числами — для расчёта раскладки на canvas.
   */
  fontMetrics,

  // Редактируемая (жёлтая) ячейка во всех состояниях
  /**
   * Редактируемая ячейка.
   *
   * HEX в базовой палитре
   *
   * - Light `#FFF6E5`
   * - Dark `#211807`
   * - Beta Light `#FFF5E7`
   * - Beta Dark `#211607`
   * - HC Light `#FEEBD1`
   * - HC Dark `#271906`
   */
  bgEditableCell: TABLE_STATE_COLORS.bgEditableCell[activeTheme],
  /**
   * Редактируемая ячейка под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#FDEFD3`
   * - Dark `#291F0B`
   * - Beta Light `#FDEDD6`
   * - Beta Dark `#291D0B`
   * - HC Light `#FCE3C1`
   * - HC Dark `#2F200A`
   */
  bgEditableCellHovered: TABLE_STATE_COLORS.bgEditableCellHovered[activeTheme],
  /**
   * Редактируемая ячейка в диапазоне выделения.
   *
   * HEX в базовой палитре
   *
   * - Light `#E2E9E4`
   * - Dark `#1E2F32`
   * - Beta Light `#E0E9E5`
   * - Beta Dark `#1A2E31`
   * - HC Light `#C2D5D2`
   * - HC Dark `#15343D`
   */
  bgEditableCellActive: TABLE_STATE_COLORS.bgEditableCellActive[activeTheme],
  /**
   * Редактируемая ячейка в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#D9E1DB`
   * - Dark `#24373A`
   * - Beta Light `#D6E1DC`
   * - Beta Dark `#203639`
   * - HC Light `#B8CECA`
   * - HC Dark `#1A3C46`
   */
  bgEditableCellActiveHovered:
    TABLE_STATE_COLORS.bgEditableCellActiveHovered[activeTheme],

  /**
   * Редактируемая ячейка выбранной строки под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#FAE8C2`
   * - Dark `#312610`
   * - Beta Light `#FAE5C6`
   * - Beta Dark `#312410`
   * - HC Light `#F9DBB1`
   * - HC Dark `#38270F`
   */
  bgEditableCellRowActiveHovered:
    TABLE_STATE_COLORS.bgEditableCellRowActiveHovered[activeTheme],

  // Фон строки, отмеченной чекбоксом, и фон выбранной строки в покое
  /**
   * Отмеченная строка; выбранная строка (highlightActiveType = row).
   *
   * HEX в базовой палитре
   *
   * - Light `#ECF6FC`
   * - Dark `#071A26`
   * - Beta Light `#EFF8FF`
   * - Beta Dark `#0C1A24`
   * - HC Light `#E0F1FE`
   * - HC Dark `#0D1E2B`
   */
  selectionCheckboxBg: TABLE_STATE_COLORS.selectionCheckboxBg[activeTheme],
  // Выбранная строка с нажатым чекбоксом под курсором — самая тёмная ступень
  /**
   * Выбранная строка с нажатым чекбоксом под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#D4E8F4`
   * - Dark `#102838`
   * - Beta Light `#D6EAFA`
   * - Beta Dark `#162836`
   * - HC Light `#C7E3F9`
   * - HC Dark `#172C3D`
   */
  bgSelectedRowActiveHovered:
    TABLE_STATE_COLORS.bgSelectedRowActiveHovered[activeTheme],
  // Выделенная ячейка; выделенная ячейка в отмеченной чекбоксом строке
  /**
   * Активная ячейка, выделенные колонка/строка на белом.
   *
   * HEX в базовой палитре
   *
   * - Light `#E2F1FB`
   * - Dark `#082436`
   * - Beta Light `#E0F2FB`
   * - Beta Dark `#052536`
   * - HC Light `#C3E4F5`
   * - HC Dark `#032C41`
   */
  selectionActiveBg: TABLE_STATE_COLORS.selectionActiveBg[activeTheme],
  /**
   * Активная ячейка в отмеченной строке.
   *
   * HEX в базовой палитре
   *
   * - Light `#D1E9F8`
   * - Dark `#09314B`
   * - Beta Light `#D2EBFB`
   * - Beta Dark `#0A3248`
   * - HC Light `#ABD9F4`
   * - HC Dark `#073751`
   */
  selectionActiveCheckboxBg:
    TABLE_STATE_COLORS.selectionActiveCheckboxBg[activeTheme],
  // Служебные колонки (нумерация, чекбокс): в покое и рядом с выделением
  /**
   * Служебные колонки в покое.
   *
   * HEX в базовой палитре
   *
   * - Light `#ECF6FC`
   * - Dark `#071A26`
   * - Beta Light `#EFF8FF`
   * - Beta Dark `#0C1A24`
   * - HC Light `#E0F1FE`
   * - HC Dark `#0D1E2B`
   */
  selectionServiceBg: TABLE_STATE_COLORS.selectionServiceBg[activeTheme],
  /**
   * Шапка и служебная зона при выделении.
   *
   * HEX в базовой палитре
   *
   * - Light `#D1E9F8`
   * - Dark `#09314B`
   * - Beta Light `#D2EBFB`
   * - Beta Dark `#0A3248`
   * - HC Light `#ABD9F4`
   * - HC Dark `#073751`
   */
  selectionServiceActiveBg:
    TABLE_STATE_COLORS.selectionServiceActiveBg[activeTheme],
  // Красная рамка ячейки с ошибкой
  /**
   * Рамка ячейки с ошибкой.
   *
   * HEX в базовой палитре
   *
   * - Light `#FF293E`
   * - Dark `#FF293E`
   * - Beta Light `#F81C42`
   * - Beta Dark `#F81C42`
   * - HC Light `#DA0035`
   * - HC Dark `#DA0035`
   */
  errorOutlineColor: TABLE_STATE_COLORS.errorOutlineColor[activeTheme],

  // Строка под курсором (hoverEffects.row): обычные ячейки
  /**
   * Строка под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#F5F7F9`
   * - Dark `#0C1013`
   * - Beta Light `#F4F7F9`
   * - Beta Dark `#0C1013`
   * - HC Light `#F5F7F9`
   * - HC Dark `#0C1014`
   */
  bgRowHovered: TABLE_STATE_COLORS.bgRowHovered[activeTheme],
  // …и служебные колонки (нумерация, чекбокс) в этой строке
  /**
   * Служебные колонки строки под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#E0EFF8`
   * - Dark `#0B212F`
   * - Beta Light `#E2F1FD`
   * - Beta Dark `#11212D`
   * - HC Light `#D3EAFC`
   * - HC Dark `#122534`
   */
  bgServiceRowHovered: TABLE_STATE_COLORS.bgServiceRowHovered[activeTheme],
  // Отмеченная чекбоксом строка под курсором: темнеет целиком, а не серым
  /**
   * Отмеченная строка под курсором; выбранная строка под курсором; выбранная строка с нажатым чекбоксом.
   *
   * HEX в базовой палитре
   *
   * - Light `#E0EFF8`
   * - Dark `#0B212F`
   * - Beta Light `#E2F1FD`
   * - Beta Dark `#11212D`
   * - HC Light `#D3EAFC`
   * - HC Dark `#122534`
   */
  bgSelectedRowHovered: TABLE_STATE_COLORS.bgSelectedRowHovered[activeTheme],

  // Выделение под курсором: ячейка, ячейка отмеченной строки, служебная
  // колонка, выделенная шапка
  /**
   * Выделение в строке под курсором (= выделение).
   *
   * HEX в базовой палитре
   *
   * - Light `#D6EAF7`
   * - Dark `#0C2C40`
   * - Beta Light `#D3EBF8`
   * - Beta Dark `#092D40`
   * - HC Light `#B6DDF1`
   * - HC Dark `#06344B`
   */
  selectionActiveHoveredBg:
    TABLE_STATE_COLORS.selectionActiveHoveredBg[activeTheme],
  /**
   * Выделение в отмеченной строке под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#C5E2F4`
   * - Dark `#0E3955`
   * - Beta Light `#C5E4F8`
   * - Beta Dark `#0F3A52`
   * - HC Light `#9ED2F0`
   * - HC Dark `#0C3F5B`
   */
  selectionActiveCheckboxHoveredBg:
    TABLE_STATE_COLORS.selectionActiveCheckboxHoveredBg[activeTheme],
  /**
   * Выделенная служебная зона под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#C5E2F4`
   * - Dark `#0E3955`
   * - Beta Light `#C5E4F8`
   * - Beta Dark `#0F3A52`
   * - HC Light `#9ED2F0`
   * - HC Dark `#0C3F5B`
   */
  selectionServiceActiveHoveredBg:
    TABLE_STATE_COLORS.selectionServiceActiveHoveredBg[activeTheme],
  /**
   * Выделенная шапка под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#C5E2F4`
   * - Dark `#0E3955`
   * - Beta Light `#C5E4F8`
   * - Beta Dark `#0F3A52`
   * - HC Light `#9ED2F0`
   * - HC Dark `#0C3F5B`
   */
  bgHeaderSelectedHovered:
    TABLE_STATE_COLORS.bgHeaderSelectedHovered[activeTheme],

  // Успешно сохранённая (голубая) ячейка во всех состояниях
  /**
   * Успешно сохранённая ячейка.
   *
   * HEX в базовой палитре
   *
   * - Light `#EDF8FF`
   * - Dark `#0A1924`
   * - Beta Light `#EFF8FF`
   * - Beta Dark `#0C1A24`
   * - HC Light `#E0F1FE`
   * - HC Dark `#0D1E2B`
   */
  editedSuccessfullyCellColor:
    TABLE_STATE_COLORS.editedSuccessfullyCellColor[activeTheme],
  /**
   * Сохранённая ячейка под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#E0F2FD`
   * - Dark `#0F202D`
   * - Beta Light `#E2F1FD`
   * - Beta Dark `#11212D`
   * - HC Light `#D3EAFC`
   * - HC Dark `#122534`
   */
  editedSuccessfullyCellHoverColor:
    TABLE_STATE_COLORS.editedSuccessfullyCellHoverColor[activeTheme],
  /**
   * Сохранённая ячейка в диапазоне выделения.
   *
   * HEX в базовой палитре
   *
   * - Light `#D2EBFB`
   * - Dark `#0B3049`
   * - Beta Light `#D2EBFB`
   * - Beta Dark `#0A3248`
   * - HC Light `#ABD9F4`
   * - HC Dark `#073751`
   */
  editedSuccessfullyCellActiveColor:
    TABLE_STATE_COLORS.editedSuccessfullyCellActiveColor[activeTheme],
  /**
   * Сохранённая ячейка в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#C5E4F8`
   * - Dark `#103853`
   * - Beta Light `#C5E4F8`
   * - Beta Dark `#0F3A52`
   * - HC Light `#9ED2F0`
   * - HC Dark `#0C3F5B`
   */
  editedSuccessfullyCellActiveHoverColor:
    TABLE_STATE_COLORS.editedSuccessfullyCellActiveHoverColor[activeTheme],
  /**
   * Сохранённая ячейка выбранной строки под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#D3EBFA`
   * - Dark `#142736`
   * - Beta Light `#D6EAFA`
   * - Beta Dark `#162836`
   * - HC Light `#C7E3F9`
   * - HC Dark `#172C3D`
   */
  editedSuccessfullyCellRowActiveHoverColor:
    TABLE_STATE_COLORS.editedSuccessfullyCellRowActiveHoverColor[activeTheme],

  // Статусные ячейки (positive / negative / warning / info) во всех состояниях
  /**
   * Ячейка со статусом positive.
   *
   * HEX в базовой палитре
   *
   * - Light `#E3F3E6`
   * - Dark `#0A2814`
   * - Beta Light `#E4F3E7`
   * - Beta Dark `#0B2816`
   * - HC Light `#CBE6D0`
   * - HC Dark `#0A301A`
   */
  bgCellPositive: TABLE_STATE_COLORS.bgCellPositive[activeTheme],
  /**
   * Positive под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#D7EDDC`
   * - Dark `#0F301A`
   * - Beta Light `#D9EDDD`
   * - Beta Dark `#10301C`
   * - HC Light `#C0E0C6`
   * - HC Dark `#0F3820`
   */
  bgCellPositiveHovered: TABLE_STATE_COLORS.bgCellPositiveHovered[activeTheme],
  /**
   * Positive в выделении.
   *
   * HEX в базовой палитре
   *
   * - Light `#C9E6E5`
   * - Dark `#0B3C3D`
   * - Beta Light `#C8E7E5`
   * - Beta Dark `#093D3D`
   * - HC Light `#9CD1D1`
   * - HC Dark `#054048`
   */
  bgCellPositiveActive: TABLE_STATE_COLORS.bgCellPositiveActive[activeTheme],
  /**
   * Positive в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#BDDFDE`
   * - Dark `#104445`
   * - Beta Light `#BBE0DE`
   * - Beta Dark `#0E4545`
   * - HC Light `#8FCACA`
   * - HC Dark `#094851`
   */
  bgCellPositiveActiveHovered:
    TABLE_STATE_COLORS.bgCellPositiveActiveHovered[activeTheme],
  /**
   * Positive в выбранной строке под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#CCE7D2`
   * - Dark `#143820`
   * - Beta Light `#CEE7D3`
   * - Beta Dark `#153822`
   * - HC Light `#B5DABC`
   * - HC Dark `#144026`
   */
  bgCellPositiveRowActiveHovered:
    TABLE_STATE_COLORS.bgCellPositiveRowActiveHovered[activeTheme],
  /**
   * Ячейка со статусом negative.
   *
   * HEX в базовой палитре
   *
   * - Light `#FFE0E3`
   * - Dark `#4A0D13`
   * - Beta Light `#FEDFDE`
   * - Beta Dark `#480B11`
   * - HC Light `#F8C0BF`
   * - HC Dark `#560C14`
   */
  bgCellNegative: TABLE_STATE_COLORS.bgCellNegative[activeTheme],
  /**
   * Negative под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#FDD6DA`
   * - Dark `#551218`
   * - Beta Light `#FBD5D4`
   * - Beta Dark `#531016`
   * - HC Light `#F5B6B5`
   * - HC Dark `#621119`
   */
  bgCellNegativeHovered: TABLE_STATE_COLORS.bgCellNegativeHovered[activeTheme],
  /**
   * Negative в выделении.
   *
   * HEX в базовой палитре
   *
   * - Light `#E2D6E3`
   * - Dark `#3F263C`
   * - Beta Light `#DFD5DE`
   * - Beta Dark `#3A2639`
   * - HC Light `#BEB4C5`
   * - HC Dark `#2E2D45`
   */
  bgCellNegativeActive: TABLE_STATE_COLORS.bgCellNegativeActive[activeTheme],
  /**
   * Negative в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#DBCDDC`
   * - Dark `#482D45`
   * - Beta Light `#D8CCD7`
   * - Beta Dark `#432D42`
   * - HC Light `#B7ACBE`
   * - HC Dark `#35344F`
   */
  bgCellNegativeActiveHovered:
    TABLE_STATE_COLORS.bgCellNegativeActiveHovered[activeTheme],
  /**
   * Negative в выбранной строке под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#FACCD1`
   * - Dark `#60171D`
   * - Beta Light `#F8CBCA`
   * - Beta Dark `#5E151B`
   * - HC Light `#F1ACAB`
   * - HC Dark `#6E161E`
   */
  bgCellNegativeRowActiveHovered:
    TABLE_STATE_COLORS.bgCellNegativeRowActiveHovered[activeTheme],
  /**
   * Ячейка со статусом warning.
   *
   * HEX в базовой палитре
   *
   * - Light `#FEECE1`
   * - Dark `#371B0B`
   * - Beta Light `#FBEAE0`
   * - Beta Dark `#32190A`
   * - HC Light `#F4D6C3`
   * - HC Dark `#3C1D0A`
   */
  bgCellWarning: TABLE_STATE_COLORS.bgCellWarning[activeTheme],
  /**
   * Warning под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#FBE3D4`
   * - Dark `#412110`
   * - Beta Light `#F7E1D4`
   * - Beta Dark `#3B1F0F`
   * - HC Light `#F0CDB7`
   * - HC Dark `#46230E`
   */
  bgCellWarningHovered: TABLE_STATE_COLORS.bgCellWarningHovered[activeTheme],
  /**
   * Warning в выделении.
   *
   * HEX в базовой палитре
   *
   * - Light `#E1E0E1`
   * - Dark `#2F3235`
   * - Beta Light `#DCDFDF`
   * - Beta Dark `#283134`
   * - HC Light `#BBC5C8`
   * - HC Dark `#20363F`
   */
  bgCellWarningActive: TABLE_STATE_COLORS.bgCellWarningActive[activeTheme],
  /**
   * Warning в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#D1DAE2`
   * - Dark `#363A3D`
   * - Beta Light `#CAD9E3`
   * - Beta Dark `#2F393C`
   * - HC Light `#B2BDC1`
   * - HC Dark `#263E48`
   */
  bgCellWarningActiveHovered:
    TABLE_STATE_COLORS.bgCellWarningActiveHovered[activeTheme],
  /**
   * Warning в выбранной строке под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#F8DAC7`
   * - Dark `#4B2715`
   * - Beta Light `#F3D8C8`
   * - Beta Dark `#452514`
   * - HC Light `#ECC4AB`
   * - HC Dark `#502A13`
   */
  bgCellWarningRowActiveHovered:
    TABLE_STATE_COLORS.bgCellWarningRowActiveHovered[activeTheme],
  /**
   * Ячейка со статусом info.
   *
   * HEX в базовой палитре
   *
   * - Light `#CFECFF`
   * - Dark `#0C283B`
   * - Beta Light `#D3EBFF`
   * - Beta Dark `#09283D`
   * - HC Light `#AAD6FA`
   * - HC Dark `#07304A`
   */
  bgCellInfo: TABLE_STATE_COLORS.bgCellInfo[activeTheme],
  /**
   * Info под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#C1E5FD`
   * - Dark `#113045`
   * - Beta Light `#C6E4FD`
   * - Beta Dark `#0E3047`
   * - HC Light `#9DCFF7`
   * - HC Dark `#0B3854`
   */
  bgCellInfoHovered: TABLE_STATE_COLORS.bgCellInfoHovered[activeTheme],
  /**
   * Info в выделении.
   *
   * HEX в базовой палитре
   *
   * - Light `#B8E0FB`
   * - Dark `#0D3C5C`
   * - Beta Light `#B9E0FB`
   * - Beta Dark `#073D5C`
   * - HC Light `#83C5F1`
   * - HC Dark `#044062`
   */
  bgCellInfoActive: TABLE_STATE_COLORS.bgCellInfoActive[activeTheme],
  /**
   * Info в выделении под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#ABD9F8`
   * - Dark `#124467`
   * - Beta Light `#ACD9F8`
   * - Beta Dark `#0C4567`
   * - HC Light `#75BEED`
   * - HC Dark `#08486D`
   */
  bgCellInfoActiveHovered:
    TABLE_STATE_COLORS.bgCellInfoActiveHovered[activeTheme],
  /**
   * Info в выбранной строке под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#B4DEFA`
   * - Dark `#16384F`
   * - Beta Light `#B9DDFA`
   * - Beta Dark `#133851`
   * - HC Light `#90C8F4`
   * - HC Dark `#10405F`
   */
  bgCellInfoRowActiveHovered:
    TABLE_STATE_COLORS.bgCellInfoRowActiveHovered[activeTheme],

  // Зебра (appearance.zebra): чётная строка во всех состояниях
  /**
   * Зебра: строка с чётным индексом.
   *
   * HEX в базовой палитре
   *
   * - Light `#F4F7F9`
   * - Dark `#15181A`
   * - Beta Light `#F3F6F8`
   * - Beta Dark `#14181B`
   * - HC Light `#E7EDF1`
   * - HC Dark `#181C1F`
   */
  bgZebraRow: TABLE_STATE_COLORS.bgZebraRow[activeTheme],
  /**
   * Зебра: строка с чётным индексом под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#EAEFF3`
   * - Dark `#1C1F21`
   * - Beta Light `#E9EEF1`
   * - Beta Dark `#1A1F22`
   * - HC Light `#DDE5EA`
   * - HC Dark `#1F2327`
   */
  bgZebraRowHovered: TABLE_STATE_COLORS.bgZebraRowHovered[activeTheme],
  /**
   * Зебра: выделенные ячейки строки с чётным индексом.
   *
   * HEX в базовой палитре
   *
   * - Light `#D8EAF6`
   * - Dark `#142F41`
   * - Beta Light `#D5EAF4`
   * - Beta Dark `#103041`
   * - HC Light `#B1D6EA`
   * - HC Dark `#0D354A`
   */
  bgZebraRowActive: TABLE_STATE_COLORS.bgZebraRowActive[activeTheme],
  /**
   * Зебра: выделенные ячейки строки с чётным индексом под курсором.
   *
   * HEX в базовой палитре
   *
   * - Light `#CCE3F2`
   * - Dark `#19374B`
   * - Beta Light `#C9E3EF`
   * - Beta Dark `#15384B`
   * - HC Light `#A5CFE5`
   * - HC Dark `#123D54`
   */
  bgZebraRowActiveHovered:
    TABLE_STATE_COLORS.bgZebraRowActiveHovered[activeTheme],

  // Текст шапки в «чистом» виде (appearance.variant = 'clean')
  /**
   * Чистый вид: текст шапки, групповой и выделенной шапки.
   *
   * HEX в базовой палитре
   *
   * - Light `#485056B0`
   * - Dark `#D5DFE69E`
   * - Beta Light `#475158B0`
   * - Beta Dark `#CFDBE49E`
   * - HC Light `#475157`
   * - HC Dark `#D2DDE6AF`
   */
  textHeaderClean: TABLE_STATE_COLORS.textHeaderClean[activeTheme],
  // Фон итоговой строки: тот же токен, что у шапки, но свой ключ — в чистом
  // виде шапка белеет, а итоговая строка по решению дизайнера остаётся голубой
  /**
   * Фон итоговой строки.
   *
   * HEX в базовой палитре
   *
   * - Light `#ECF6FC`
   * - Dark `#071A26`
   * - Beta Light `#EFF8FF`
   * - Beta Dark `#0C1A24`
   * - HC Light `#E0F1FE`
   * - HC Dark `#0D1E2B`
   */
  bgSummaryRow: TABLE_STATE_COLORS.bgHeader[activeTheme],

  // Цвет плавного затухания у края при прокрутке (без состояний)
  /**
   * Затухание на белом блоке.
   *
   * HEX в базовой палитре
   *
   * - Light `#FFFFFF`
   * - Dark `#060A0C`
   * - Beta Light `#FFFFFF`
   * - Beta Dark `#060A0D`
   * - HC Light `#FFFFFF`
   * - HC Dark `#060A0D`
   */
  fadeWhite: TABLE_STATE_COLORS.fadeWhite[activeTheme],
  /**
   * Затухание на сером блоке.
   *
   * HEX в базовой палитре
   *
   * - Light `#F2F5F8`
   * - Dark `#060A0C`
   * - Beta Light `#F3F7FA`
   * - Beta Dark `#060A0D`
   * - HC Light `#E9EFF3`
   * - HC Dark `#060A0D`
   */
  fadeGray: TABLE_STATE_COLORS.fadeGray[activeTheme],
});
