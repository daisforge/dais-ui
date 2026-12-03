import { css } from 'styled-components';

// При клике фокус может получить как область графика, так и вложенный слой SVG.
export const chartPointerFocus = css`
  .recharts-wrapper:focus:not(:focus-visible),
  .recharts-wrapper *:focus:not(:focus-visible),
  [role='application']:focus:not(:focus-visible),
  [role='slider']:focus:not(:focus-visible) {
    outline: none;
  }
`;
