import { PopoverBeta } from '@ui-kit/components/PopoverBeta';
import React, {
  type ReactNode,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';

import { useTableResizeObserver } from '../../contexts';
import { ColumnFilterContent } from '../../feature-filtering/header-filter-button/column-filter-content';
import type { ColumnConfig, ObjectForExtending } from '../../types';
import { viewportToContainerPosition } from '../../utils';
import { POPOVER_Z_INDEX } from '../constants';
import { getPopoverBehavior, useTablePopover } from '../context';
import { getFilterPlacement } from '../utils';
import styles from './PopoverContainer.module.css';

type AnchorCssVariables = Record<`--popover-anchor-${string}`, string>;

/**
 * Якорь поповера на месте canvas-элемента. Без размера якорь занимает 1px.
 * С `passThrough` клики проходят сквозь якорь на canvas.
 */
const PopoverAnchor = ({
  x,
  y,
  width,
  height,
  passThrough,
  children,
}: {
  x: number;
  y: number;
  width?: number | undefined;
  height?: number | undefined;
  passThrough?: boolean;
  children: ReactNode;
}) => {
  const cssVariables: AnchorCssVariables = {
    '--popover-anchor-x': `${x}px`,
    '--popover-anchor-y': `${y}px`,
    '--popover-anchor-width': `${width ?? 1}px`,
    '--popover-anchor-height': `${height ?? 1}px`,
  };
  return (
    <div
      className={styles.anchor}
      style={{ ...cssVariables }}
      data-pass-through={passThrough || undefined}
    >
      {children}
    </div>
  );
};

/**
 * Главный компонент поповера в таблице.
 * Рендерится внутри основного контейнера таблицы (через renderInContainer).
 *
 * Управляется через TablePopoverContext:
 * - open({ position, contentType: 'filter', contentData: columnConfig })
 * - open({ position, anchorSize, contentType: 'custom', render, behavior, sourceKey }): контент рисует тот, кто открыл
 * - close()
 *
 * position приходит в viewport-координатах (после absoluteBounds для header).
 * Если передан containerEl, то переводим в координаты контейнера (как ContextMenu/тултип).
 */
export const PopoverInTable = <
  R extends ObjectForExtending = ObjectForExtending,
  SR = unknown,
>({
  containerEl,
}: {
  /** Контейнер, в который рендерится поповер (тот же, что у renderInContainer). Нужен для перевода viewport -> container-relative и поиска trigger-кнопки. */
  containerEl?: HTMLElement | null;
} = {}) => {
  const { state, close } = useTablePopover();
  const { isOpen, position, anchorSize, contentType, contentData, render } =
    state;

  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<'bottom-start' | 'bottom-end'>(
    'bottom-start',
  );
  useLayoutEffect(() => {
    if (!content || !position) return undefined;
    const updatePlacement = () => {
      const viewportRight = content.ownerDocument.documentElement.clientWidth;
      const right = Math.min(
        containerEl?.getBoundingClientRect().right ?? viewportRight,
        viewportRight,
      );
      setPlacement(
        getFilterPlacement(
          position.x,
          content.getBoundingClientRect().width,
          right,
        ),
      );
    };
    updatePlacement();
    const observer = new ResizeObserver(updatePlacement);
    observer.observe(content);
    const viewport = content.ownerDocument.defaultView;
    viewport?.addEventListener('resize', updatePlacement);
    return () => {
      observer.disconnect();
      viewport?.removeEventListener('resize', updatePlacement);
    };
  }, [containerEl, content, position]);

  const displayPosition = useMemo(() => {
    if (!position || !containerEl) return position;
    return viewportToContainerPosition(position.x, position.y, containerEl);
  }, [position, containerEl]);

  // Размер таблицы изменился (окно, полный экран): якорь сдвинулся, закрываем.
  useTableResizeObserver(() => {
    if (isOpen && getPopoverBehavior(state)?.closeOnTableResize) {
      close();
    }
  });

  if (
    !isOpen ||
    !position ||
    !contentType ||
    contentType === 'filter-chip' ||
    !displayPosition
  ) {
    return null;
  }

  // Свой контент (Popover на canvas): якорь размером с элемент или ячейку,
  // рисует его тот, кто открыл, через render.
  if (contentType === 'custom') {
    if (!render) return null;
    return (
      <PopoverAnchor
        x={displayPosition.x}
        y={displayPosition.y}
        width={anchorSize?.width}
        height={anchorSize?.height}
        passThrough
      >
        {render({ close })}
      </PopoverAnchor>
    );
  }

  if (
    !contentData ||
    typeof contentData !== 'object' ||
    !('columnConfig' in contentData)
  ) {
    return null;
  }
  const columnConfig = contentData.columnConfig as ColumnConfig<R, SR>;

  return (
    <PopoverAnchor
      x={displayPosition.x}
      y={displayPosition.y}
      width={anchorSize?.width}
      height={anchorSize?.height}
      passThrough
    >
      <PopoverBeta
        className={styles.popover}
        opened
        shift // Важно: без shift поповер может триггерить ресайзы или region-changed контейнера таблицы, что приводит к автозакрытию (заметно при открытии поповера в последнем столбце)
        target={
          <button
            className={styles.hiddenTrigger}
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            data-popover-trigger
          />
        }
        onToggle={(isOpen) => {
          if (!isOpen) {
            // Закрытие инициировано floating-ui (клик мимо / Esc). Помечаем как
            // outsidePress, чтобы повторный клик по той же иконке фильтра не
            // переоткрывал поповер, а оставлял его закрытым (toggle).
            close({ outsidePress: true, sourceKey: state.sourceKey });
          }
        }}
        zIndex={POPOVER_Z_INDEX}
        placement={placement}
        hasTail={false}
      >
        <div
          className={styles.content}
          ref={setContent}
          data-custom-filter={
            columnConfig.filtering?.component === 'custom' || undefined
          }
        >
          <ColumnFilterContent
            key={state.sourceKey ?? columnConfig.key}
            columnConfig={columnConfig}
            onClose={() => close({ sourceKey: state.sourceKey })}
            popoverIsOpen={isOpen}
          />
        </div>
      </PopoverBeta>
    </PopoverAnchor>
  );
};
