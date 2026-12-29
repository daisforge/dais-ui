import type { CSSProperties } from 'react';

type CssVariables = Record<`--${string}`, string>;

/** Значения от данных (цвет оценки, размер числа) уходят в CSS-переменные. */
export const cssVariables = (variables: CssVariables): CSSProperties => ({
  ...variables,
});
