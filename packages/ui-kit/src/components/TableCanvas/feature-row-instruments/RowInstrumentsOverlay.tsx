import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { PopoverBeta } from '@ui-kit/components/PopoverBeta';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { IconDotsVerticalCenteredOutline } from '@ui-kit/icons';
import { type SyntheticEvent, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import { useHeaderContext } from '../contexts';
import { hideRowServiceKeysHandler } from '../data/hideServiceKeysHanlder';
import { isEscapeInProgress } from '../feature-overlays/canvas/core/hooks/useEscapeClose';
import { POPOVER_Z_INDEX } from '../feature-overlays/constants';
import { getCheckboxMetricsByRowSize } from '../feature-select-row/checkbox-metrics';
import type { ObjectForExtending } from '../types';
import type { InteractionProps } from './anchor';
import { focusPanel } from './focus';
import { RowInstrumentsMenu } from './renderMenu';
import { RowInstrumentContent } from './RowInstrumentContent';
import {
  RowInstrumentsActions,
  RowInstrumentsPanel,
  RowWindowPortal,
} from './styled';
import type {
  RowInstrument,
  RowInstrumentButtonProps,
  RowInstrumentsConfig,
} from './types';
import { useRowInstrumentsInteraction } from './useRowInstrumentsInteraction';

const menuNavigationKeys = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'PageUp',
  'PageDown',
  'Home',
  'End',
]);

const stopPropagation = (event: SyntheticEvent) => event.stopPropagation();

export function RowInstrumentsOverlay<RowType extends ObjectForExtending>({
  config,
  ...props
}: Omit<InteractionProps<RowType>, 'rowKeyGetter'> & {
  config: RowInstrumentsConfig<RowType>;
}) {
  const {
    anchor,
    interaction,
    keyboardFocus,
    menuRevision,
    opened,
    panelRef,
    portalRef,
  } = useRowInstrumentsInteraction({
    ...props,
    rowKeyGetter: config.rowKeyGetter,
  });
  const { rowSize } = useHeaderContext();
  const { cellWidth, cellHeight } = getCheckboxMetricsByRowSize(rowSize);
  const instrument =
    anchor &&
    config.getRowInstrument({
      row: hideRowServiceKeysHandler(anchor.row),
      rowIdx: anchor.rowIdx,
      rowKey: anchor.rowKey,
    });
  const items = instrument?.items?.filter((item) => !item.hidden);
  const hasActions = !!instrument && (!items || items.length > 0);
  const windowType = items ? 'menu' : instrument?.renderContent && 'popover';
  const previousWindow = useRef(windowType);
  useLayoutEffect(() => {
    if (
      opened &&
      (instrument?.disabled || previousWindow.current !== windowType)
    ) {
      interaction.current?.windowReplaced();
    }
    previousWindow.current = windowType;
  }, [opened, instrument?.disabled, interaction, windowType]);

  const events = useRef<RowInstrument | null>(null);
  useLayoutEffect(() => {
    events.current = instrument ?? null;
  });
  useLayoutEffect(() => {
    if (!opened) return undefined;
    const owner = events.current;
    owner?.onOpen?.();
    return () => owner?.onClose?.();
  }, [opened]);

  useLayoutEffect(() => {
    if (!hasActions && anchor) interaction.current?.panelMissing();
    const preferred = keyboardFocus.current;
    keyboardFocus.current = undefined;
    if (preferred && panelRef.current) {
      focusPanel(panelRef.current, preferred === true ? undefined : preferred);
    }
  }, [anchor, hasActions, interaction, keyboardFocus, opened, panelRef]);

  if (!anchor || !instrument || !hasActions) return null;
  const { activation, placement } = anchor;
  // Позиционирование окна опирается на размеры кнопки, а не всей строки.
  const buttonHeight = Math.min(placement.rowHeight, cellHeight);
  const inset = (placement.rowHeight - buttonHeight) / 2;
  const actionsStyle = {
    top: placement.rowTop + inset,
    height: buttonHeight,
    '--row-instrument-hit-inset': `${-inset}px`,
  };
  const validateAction = (event: SyntheticEvent) => {
    if (interaction.current?.canInteract(activation)) return;
    event.preventDefault();
    event.stopPropagation();
  };
  const onOpenChange = (next: boolean) =>
    interaction.current?.requestOpen(activation, next);
  return (
    <>
      <RowWindowPortal ref={portalRef} />
      {createPortal(
        <RowInstrumentsPanel
          key={activation}
          $showTopBorder={placement.rowTop === 0}
          ref={panelRef}
          role="group"
          aria-label="Инструменты строки"
          aria-keyshortcuts="Alt+F10"
          data-row-instruments=""
          tabIndex={-1}
          style={{
            left: placement.x,
            top: placement.y,
            height: placement.height,
            width: Math.min(cellWidth, placement.maxWidth),
            backgroundColor: props.background,
          }}
          onPointerDownCapture={validateAction}
          onPointerDown={stopPropagation}
          onPointerUp={stopPropagation}
          onKeyDownCapture={validateAction}
          onKeyDown={(event) => {
            if (opened && event.key === 'Escape') event.stopPropagation();
            // Dropdown уже обработал клавишу. Не даём браузеру прокрутить
            // скроллер таблицы, но не мешаем элементам в портале списка.
            if (
              items &&
              event.target instanceof Node &&
              event.currentTarget.contains(event.target) &&
              menuNavigationKeys.has(event.key)
            ) {
              event.preventDefault();
            }
          }}
          onClickCapture={validateAction}
        >
          <RowInstrumentsActions style={actionsStyle}>
            <InstrumentControl
              key={items ? menuRevision : undefined}
              instrument={instrument}
              items={items}
              opened={opened}
              onOpenChange={onOpenChange}
              portalRef={portalRef}
              rowSize={rowSize}
              clearForRowAction={props.clearForRowAction}
            />
          </RowInstrumentsActions>
        </RowInstrumentsPanel>,
        props.scroller,
      )}
    </>
  );
}
function InstrumentControl({
  instrument,
  items,
  opened,
  onOpenChange,
  portalRef,
  rowSize,
  clearForRowAction,
}: {
  instrument: RowInstrument;
  items: RowInstrument['items'];
  opened: boolean;
  onOpenChange: (opened: boolean) => void;
  portalRef: React.RefObject<HTMLDivElement>;
  rowSize: 'small' | 'medium' | 'big';
  clearForRowAction: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => onOpenChange(false);
  const {
    disabled,
    label = 'Действия строки',
    icon: Icon = IconDotsVerticalCenteredOutline,
  } = instrument;
  const size = rowSize === 'big' ? 'm' : 's';
  const iconSize: 's' | 'xs' = rowSize === 'big' ? 's' : 'xs';
  const iconProps = {
    size: iconSize,
    color: 'inherit',
  };
  const menuRole = items ? 'tree' : undefined;
  const buttonProps: RowInstrumentButtonProps['buttonProps'] = {
    ref: buttonRef,
    type: 'button',
    disabled,
    'aria-label': label,
    'aria-haspopup': instrument.renderContent ? 'dialog' : menuRole,
    'aria-expanded': instrument.onClick ? undefined : opened,
    onClick: instrument.onClick
      ? (event) => {
          if (disabled) return;
          clearForRowAction();
          instrument.onClick(event);
        }
      : undefined,
  };
  const button = instrument.renderButton ? (
    instrument.renderButton({ buttonProps, opened, size })
  ) : (
    <EmbedIconButton
      {...buttonProps}
      size={size}
      stretching="filled"
      view="secondary"
    >
      {instrument.renderIcon ? (
        instrument.renderIcon(iconProps)
      ) : (
        <Icon {...iconProps} />
      )}
    </EmbedIconButton>
  );

  if (disabled) return button;
  if (items) {
    return (
      <RowInstrumentsMenu
        items={items}
        dropdownProps={instrument.dropdownProps}
        portalRef={portalRef}
        onOpenChange={onOpenChange}
      >
        {button}
      </RowInstrumentsMenu>
    );
  }
  if (instrument.renderContent) {
    const popover = instrument.popoverProps;
    return (
      <PopoverBeta
        portal={portalRef}
        opened={opened}
        onToggle={(next) => {
          // PopoverBeta слушает Escape и во вложенных окнах. Закрытием по
          // Escape управляет обработчик таблицы с учётом текущего фокуса.
          if (next || !isEscapeInProgress()) onOpenChange(next);
        }}
        target={button}
        trigger="click"
        outsideClick
        zIndex={POPOVER_Z_INDEX}
        placement={popover?.placement ?? 'bottom-end'}
        offset={popover?.offset ?? 4}
        hasTail={popover?.hasTail ?? false}
        flip={popover?.flip ?? true}
        shift={popover?.shift ?? true}
        resizable={popover?.resizable}
      >
        {opened && (
          <RowInstrumentContent
            close={close}
            portalRef={portalRef}
            renderContent={instrument.renderContent}
          />
        )}
      </PopoverBeta>
    );
  }
  return (
    <Tooltip
      usePortal
      frame={portalRef}
      trigger="hover"
      text={label}
      target={button}
    />
  );
}
