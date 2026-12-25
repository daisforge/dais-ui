/** Ширина карточки состава по размеру, px. Литералы — в CompositionCard.module.css. */
export const compositionWidths = { s: 250, m: 510 };
/** Высота карточки состава, px. */
export const compositionHeight = 250;
/** Высота графика под шапкой при однострочном заголовке, px. */
export const chartBodyHeight = 186;

export const wideCompositionPlotWidth = 298;

// Колонка итога в M всегда одной ширины, растянутая карточка расширяет только график.
export const wideTotalsWidth =
  compositionWidths.m - 32 - wideCompositionPlotWidth;

/** Ширина графика в карточке M по ширине области под шапкой. */
export const widePlotWidth = (bodyWidth: number) =>
  Math.max(wideCompositionPlotWidth, bodyWidth - wideTotalsWidth);
