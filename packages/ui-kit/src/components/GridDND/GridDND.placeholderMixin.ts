import { outlineAccent, surfaceTransparentAccent } from '@ui-kit/tokens';
import { css } from 'styled-components';

/*
 * Публичный миксин на styled-components: потребители подмешивают его в свои
 * плейсхолдеры, поэтому до major-версии он остаётся sc-шаблоном. Сам GridDND
 * берёт эти стили из GridDND.module.css — совпадение проверяет GridDND.test.tsx.
 */
/**
 * @deprecated Используйте класс `GridDNDClassNames.placeholder`
 * (`grid-dnd__placeholder`). Будет удалён в следующей major-версии.
 */
export const gridItemPlaceholderMixin = css`
  background-color: ${() => surfaceTransparentAccent};
  border-radius: 16px;
  outline: 1px solid ${() => outlineAccent};
`;
