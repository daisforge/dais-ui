import { Button } from '@ui-kit/components/Button';
import { LinkButton } from '@ui-kit/components/LinkButton';
import styled, { css } from 'styled-components';

import type { LinkButtonProps, StyledButtonProps } from './types';

/*
 * Статические стили кнопок — в MassActions.module.css. Устаревший
 * `buttonStyles` MassActionsButton — произвольный CSS от потребителя:
 * статически его не собрать, поэтому до удаления пропа его применяет тонкая
 * обёртка на styled-components. styled() заодно отбрасывает $-пропсы, и они
 * не доходят до атома.
 *
 * `&&&` утраивает класс: у LinkButton в модуле удвоенный класс поверх атома,
 * а порядок статического CSS чанка и стилей styled-components не
 * гарантирован. buttonStyles должен перекрывать стили модуля, как в
 * sc-версии перекрывал отступы StyledLinkButton.
 */
const buttonStylesCss = ({ $buttonStyles }: StyledButtonProps) =>
  $buttonStyles &&
  css`
    &&& {
      ${$buttonStyles}
    }
  `;

export const StyledButtonWithDropdown = styled(Button)<StyledButtonProps>`
  ${buttonStylesCss}
`;

// ComponentProps<typeof LinkButton> несёт ref типа LegacyRef (со строкой), а
// ref styled-обёртки строку не принимает. MassActionsButton передаёт пропсы
// как LinkButtonProps, поэтому тип обёртки приводится к ним, как и раньше
export const StyledLinkButtonWithDropdown = styled(
  LinkButton,
)<StyledButtonProps>`
  ${buttonStylesCss}
` as React.ComponentType<LinkButtonProps & StyledButtonProps>;
