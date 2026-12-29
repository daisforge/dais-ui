import React, { CSSProperties, useCallback, useMemo, useRef } from 'react';

import { TableDropdownWithCustomClickOutside } from '../../components/TableDropdown';
import { useContextMenu } from '../../contexts';
import { viewportToContainerPosition } from '../../utils';
import { CONTEXT_MENU_OFFSET } from '../constants';
import styles from './ContextMenu.module.css';

type CssVariables = Record<`--${string}`, string>;

export interface ContextMenuProps {
  /**
   * Контейнер, в который рендерится меню (тот же, что у renderInContainer).
   * Если передан — position от грида считается в viewport и переводится в координаты контейнера.
   * Так меню корректно показывается при таблице не у верхнего края (блок сверху, модалка, аккордеон).
   */
  containerEl?: HTMLElement | null;
}

export const ContextMenu = ({ containerEl }: ContextMenuProps) => {
  const {
    isOpen,
    items,
    position,
    close,
    onItemSelect,
    offset,
    open,
    ...restDropDownProps
  } = useContextMenu();

  const portalRef = useRef<HTMLDivElement | null>(null);

  const displayPosition = useMemo(() => {
    if (!position) return null;
    if (containerEl) {
      return viewportToContainerPosition(position.x, position.y, containerEl);
    }
    return position;
  }, [position, containerEl]);

  // Стабильный ref-колбэк. Инлайн-стрелка пересоздаётся каждый рендер, и React
  // зовёт её заново (старую с null, новую с узлом) — повторный btn.click()
  // тогглит уже открытый Dropdown в закрытое (лишний ре-рендер от селектинга
  // или async-обновления items ронял меню). useCallback => клик только на маунт.
  const cbRef = useCallback((btn: HTMLButtonElement | null) => {
    btn?.click();
  }, []);

  if (!isOpen || !position || !displayPosition) return null;

  // Точка клика и высота ячейки непрерывны: правила модуля читают их из
  // переменных
  const anchorVariables: CssVariables = {
    '--table-context-menu-x': `${displayPosition.x}px`,
    '--table-context-menu-y': `${displayPosition.y}px`,
  };
  const triggerVariables: CssVariables = {
    '--table-context-menu-trigger-height': `${position.height ?? 0}px`,
  };
  const anchorStyle: CSSProperties = { ...anchorVariables };
  const triggerStyle: CSSProperties = { ...triggerVariables };

  return (
    items && (
      <div
        className={styles.menuContainer}
        style={anchorStyle}
        data-testid="table-context-menu"
      >
        <div
          ref={portalRef}
          className={styles.menuPortal}
          style={{ zIndex: restDropDownProps.zIndex ?? 1000 }}
        />
        <TableDropdownWithCustomClickOutside
          key={`${displayPosition.x}-${displayPosition.y}`}
          items={items}
          portal={portalRef}
          offset={offset ?? CONTEXT_MENU_OFFSET}
          onItemSelect={onItemSelect}
          closeOnOverlayClick={false}
          isOpen={isOpen}
          onClose={close}
          {...restDropDownProps}
        >
          {/* Кнопка невидима (visibility: hidden) и не попадает в дерево
              доступности: это только якорь Dropdown под ячейкой. Подпись
              некому прочитать, а новый атрибут изменил бы разметку меню */}
          {/* eslint-disable-next-line jsx-a11y-x/control-has-associated-label */}
          <button
            ref={cbRef}
            className={styles.hiddenTrigger}
            style={triggerStyle}
            type="button"
            tabIndex={-1}
          />
        </TableDropdownWithCustomClickOutside>
      </div>
    )
  );
};
