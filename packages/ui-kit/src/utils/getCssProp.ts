import { css, CSSObject, FlattenSimpleInterpolation } from 'styled-components';

/**
 * Хелпер для обработки css-пропа
 *
 * @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии.
 */
export const getCssProp = (
  cssProp?: string | CSSObject | FlattenSimpleInterpolation,
) =>
  cssProp
    ? css`
        && {
          ${cssProp}
        }
      `
    : undefined;
