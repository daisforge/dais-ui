import { Button } from '@ui-kit/components/Button';
import styled, {
  css,
  CSSObject,
  FlattenSimpleInterpolation,
} from 'styled-components';

import { ButtonProps } from './control-block-button.types';

export interface StyledButtonProps {
  $buttonStyles?: string | CSSObject | FlattenSimpleInterpolation;
}

/*
 * Статические стили кнопки — в ControlBlock.module.css. `buttonStyles` —
 * произвольный CSS из конфига кнопки: статически его не собрать, поэтому его
 * применяет тонкая обёртка на styled-components. styled() заодно отбрасывает
 * $-пропсы, и они не доходят до атома.
 *
 * `&&` удваивает класс: порядок статического CSS чанка и стилей
 * styled-components не гарантирован, а buttonStyles должен перекрывать CSS
 * атома, как в sc-версии.
 */
export const StyledButton: React.ComponentType<
  ButtonProps & StyledButtonProps
> = styled(Button)<StyledButtonProps>`
  ${({ $buttonStyles }) =>
    $buttonStyles &&
    css`
      && {
        ${$buttonStyles}
      }
    `}
`;
