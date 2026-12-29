import { css, CSSObject, FlattenSimpleInterpolation } from 'styled-components';

/*
 * Остаётся на styled-components: число значений в mainBlockElementsWidth не
 * ограничено, и правило nth-child на каждое статически не собрать. Результат
 * уходит в $css Box вместе с устаревшим $css из mainBlockProps, а Box
 * остаётся на styled-components до major-версии
 */
export const getCssStyle = (
  widthsProp: string | undefined,
  $css: CSSObject | string | FlattenSimpleInterpolation | undefined,
) => {
  if (!widthsProp && !$css) {
    return undefined;
  }
  const widths = widthsProp && {
    $css: widthsProp
      .split(' ')
      .map((s, i) => ({
        [`& > *:nth-child(${i + 1})`]: {
          width: s,
        },
      }))
      .reduce((acc, curr) => ({ ...acc, ...curr }), {}),
  };

  return css`
    ${() => widths && widths.$css};
    ${() => $css && $css};
  `;
};
