import { chartBodyHeight } from '@ui-kit/components/Charts/shared/CompositionCard/constants';

/** Строка легенды S и зазор между строками, px. Литералы — в ShareBarsCard.module.css. */
export const legendRow = 16;
export const legendGap = 2;
/**
 * Высота над легендой S, px: число 38, строка пояснения 16, полоса 22
 * вплотную к строке пояснения и отступ легенды 4. Строка пояснения считается
 * всегда, чтобы выбор части не перестраивал легенду, а полоса стояла на одной
 * высоте во всех карточках при любом числе частей.
 */
const aboveLegendHeight = 38 + 16 + 22 + 4;

/** Одна колонка легенды S, если все части помещаются по высоте, иначе две. */
export const legendColumns = (count: number, bodyHeight: number) =>
  count * (legendRow + legendGap) - legendGap <= bodyHeight - aboveLegendHeight
    ? 1
    : 2;

/**
 * Зазор между строками легенды S, px. Добавку высоты растянутой карточки
 * получают зазоры, строки и полоса остаются прежними. Зазор растёт, только
 * пока легенда помещается по высоте.
 */
export function legendRowGap(count: number, bodyHeight: number) {
  const columns = legendColumns(count, bodyHeight);
  const rows = Math.ceil(count / columns);
  if (rows < 2) return legendGap;
  const height = rows * (legendRow + legendGap) - legendGap;
  // Под легендой в две колонки оставлено поле под стрелку, s.x16.
  const arrowRoom = columns === 2 ? 32 : 0;
  const spare = bodyHeight - aboveLegendHeight - arrowRoom - height;
  const extra = Math.min(bodyHeight - chartBodyHeight, spare);
  return legendGap + Math.max(0, Math.floor(extra / rows));
}

/** Колонки строки полос M, px. Литералы — в ShareBarsCard.module.css. */
export const columnNameWidth = 104;
export const amountWidth = 34;
/** Строка полос M и строка скелетона, px. */
export const rowHeight = 28;

/**
 * Шаг строк полос M, px. Добавку высоты растянутой карточки делят между
 * строками поровну: полосы и текст прежние, растут промежутки.
 */
export const rowPitch = (count: number, bodyHeight: number) =>
  rowHeight +
  Math.floor(Math.max(0, bodyHeight - chartBodyHeight) / Math.max(1, count));
