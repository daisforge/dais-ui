import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { LinkButton } from '@ui-kit/components/LinkButton';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { IconLightbulbOutline } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import {
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
} from 'react';

import { label, testId } from './constants';
import type { UsefulKnowledgeButtonProps } from './types';
import styles from './UsefulKnowledgeButton.module.css';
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
      className,
      style,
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
    const hasMargins = marginRight !== undefined || marginLeft !== undefined;
    // Число React, как и styled-components раньше, переводит в пиксели
    const margins = { marginRight, marginLeft };

    if (compact) {
      const tooltip = (
        <Tooltip
          text={label}
          trigger="hover"
          target={
            <EmbedIconButton
              view="accent"
              size={size === 's' ? 'm' : 's'}
              aria-label={label}
              data-test-id={testId}
              {...rest}
              ref={setRef}
              className={mCls(styles.compactButton, className)}
              style={style}
              type="button"
              disabled={disabled}
              data-size={size}
              onClick={handleClick}
              onKeyDown={onKeyDown}
            >
              {icon}
            </EmbedIconButton>
          }
        />
      );

      if (!hasMargins) return tooltip;

      return (
        <div className={styles.compactTooltipWrapper} style={margins}>
          {tooltip}
        </div>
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
      <LinkButton
        view="accent"
        size={size}
        role="button"
        aria-disabled={disabled || undefined}
        data-test-id={testId}
        {...rest}
        className={className}
        // style потребителя перекрывает отступы из пропсов: в sc-версии
        // отступы задавал класс, а инлайн-стиль сильнее класса
        style={hasMargins ? { ...margins, ...style } : style}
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
