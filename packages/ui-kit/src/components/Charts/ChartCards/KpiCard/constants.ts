/*
 * Размеры KpiCard. Литералы с теми же значениями — в KpiCard.module.css,
 * совпадение проверяет KpiCard.styles.test.
 */

export const kpiCardWidth = 250;
export const kpiCardHeight = (compact: boolean) => (compact ? 120 : 250);

/** Круглая кнопка в шапке XS. Её высота задаёт первую строку шапки. */
export const compactOpenSize = 28;
/** Круглая кнопка в подвале S. */
export const openSize = 32;
/** Межстрочный интервал заголовка XS, токен bodySBold. */
export const compactTitleLine = 18;
/** Высота бейджа периода из ChartCardHeading, s.x12. */
export const periodBadgeHeight = 24;
/** Сила свечения кнопки в S, когда у показателя есть значение. */
export const openGlow = 0.6;
