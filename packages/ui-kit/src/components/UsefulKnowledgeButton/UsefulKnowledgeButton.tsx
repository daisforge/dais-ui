import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { IconLightbulbOutline } from '@ui-kit/icons';
import { forwardRef } from 'react';

import { label, testId } from './constants';
import { StyledButton } from './styled';
import type { UsefulKnowledgeButtonProps } from './types';
import { useUsefulKnowledgeContent } from './useUsefulKnowledgeContent';

export const UsefulKnowledgeButton = forwardRef<
  HTMLButtonElement,
  UsefulKnowledgeButtonProps
>(({ contentId, compact, size = 's', onClick, ...buttonProps }, ref) => {
  const { visible, openModal } = useUsefulKnowledgeContent(contentId);

  if (!visible) return null;

  const button = (
    <StyledButton
      aria-label={compact ? label : undefined}
      data-test-id={testId}
      {...buttonProps}
      ref={ref}
      type="button"
      $size={size}
      $compact={compact}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) openModal();
      }}
    >
      <IconLightbulbOutline size={size === 's' ? 's' : 'xs'} color="inherit" />
      {!compact && (
        <BodyS as="span" bold>
          {label}
        </BodyS>
      )}
    </StyledButton>
  );

  return compact ? (
    <Tooltip text={label} trigger="hover" target={button} />
  ) : (
    button
  );
});

UsefulKnowledgeButton.displayName = 'UsefulKnowledgeButton';
