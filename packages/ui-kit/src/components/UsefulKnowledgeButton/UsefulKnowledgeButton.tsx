import { Tooltip } from '@ui-kit/components/Tooltip';
import { IconLightbulbOutline } from '@ui-kit/icons';
import {
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
} from 'react';

import { label, testId } from './constants';
import { CompactButton, CompactTooltipWrapper, TextButton } from './styled';
import type { UsefulKnowledgeButtonProps } from './types';
import { useUsefulKnowledgeContent } from './useUsefulKnowledgeContent';

export const UsefulKnowledgeButton = forwardRef<
  HTMLElement,
  UsefulKnowledgeButtonProps
>(
  (
    {
      contentId,
      compact,
      size = 's',
      onClick,
      onKeyDown,
      disabled,
      marginRight,
      marginLeft,
      ...rest
    },
    ref,
  ) => {
    const { visible, openModal } = useUsefulKnowledgeContent(contentId);

    // Обычный вид — <a>, компактный — <button>: ref принимает общий тип,
    // поэтому передаём его атомам колбэком.
    const setRef = useCallback(
      (node: HTMLElement | null) => {
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    if (!visible) return null;

    const handleClick = (event: MouseEvent<HTMLElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) openModal();
    };

    const icon = (
      <IconLightbulbOutline size={size === 's' ? 's' : 'xs'} color="inherit" />
    );
    const margins = { $marginRight: marginRight, $marginLeft: marginLeft };

    if (compact) {
      const tooltip = (
        <Tooltip
          text={label}
          trigger="hover"
          target={
            <CompactButton
              view="accent"
              size={size === 's' ? 'm' : 's'}
              aria-label={label}
              data-test-id={testId}
              {...rest}
              ref={setRef}
              type="button"
              disabled={disabled}
              $size={size}
              onClick={handleClick}
              onKeyDown={onKeyDown}
            >
              {icon}
            </CompactButton>
          }
        />
      );

      if (marginRight === undefined && marginLeft === undefined) return tooltip;

      return (
        <CompactTooltipWrapper {...margins}>{tooltip}</CompactTooltipWrapper>
      );
    }

    // LinkButton всегда рендерит <a> без href: Enter и пробел браузер не
    // превращает в клик, поэтому делаем это сами, как у нативной кнопки.
    const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || disabled) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;

      event.preventDefault();
      if (!event.repeat) event.currentTarget.click();
    };

    return (
      <TextButton
        view="accent"
        size={size}
        role="button"
        aria-disabled={disabled || undefined}
        data-test-id={testId}
        {...rest}
        {...margins}
        ref={setRef}
        text={label}
        contentLeft={icon}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      />
    );
  },
);

UsefulKnowledgeButton.displayName = 'UsefulKnowledgeButton';
