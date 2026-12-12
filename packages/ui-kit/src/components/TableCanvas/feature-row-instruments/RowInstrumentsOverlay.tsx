import type { ReactNode, SyntheticEvent } from 'react';
import { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';

import { hideRowServiceKeysHandler } from '../data/hideServiceKeysHanlder';
import type { ObjectForExtending } from '../types';
import type { InteractionProps } from './anchor';
import { focusPanel } from './focus';
import { RowInstrumentsMenu } from './renderMenu';
import {
  RowInstrumentsActions,
  RowInstrumentsPanel,
  RowInstrumentsPopupHost,
} from './styled';
import type { RowInstrumentsConfig } from './types';
import { useRowInstrumentsInteraction } from './useRowInstrumentsInteraction';

const stopPropagation = (event: SyntheticEvent) => event.stopPropagation();

function hasActionContent(node: ReactNode): boolean {
  if (Array.isArray(node)) return node.some(hasActionContent);
  return node != null && typeof node !== 'boolean' && node !== '';
}

export function RowInstrumentsOverlay<RowType extends ObjectForExtending>({
  config,
  ...props
}: InteractionProps<RowType> & { config: RowInstrumentsConfig<RowType> }) {
  const { anchor, interaction, keyboardFocus, opened, panelRef, portalRef } =
    useRowInstrumentsInteraction({
      ...props,
      rowKeyGetter: config.rowKeyGetter ?? props.rowKeyGetter,
    });

  let actions: ReactNode;
  if (anchor) {
    const { activation, row, rowIdx, rowKey } = anchor;
    const rowProps = { row: hideRowServiceKeysHandler(row), rowIdx, rowKey };
    const onOpenChange = (isOpen: boolean) =>
      interaction.current?.requestOpen(activation, isOpen);

    if (config.renderActions) {
      actions = config.renderActions({
        ...rowProps,
        portalRef,
        opened,
        onOpenChange,
      });
    } else {
      const menu = config.getRowDropdownConfig(rowProps);
      const items = menu.items.filter((item) => !item.hidden);
      if (items.length > 0) {
        actions = (
          <RowInstrumentsMenu
            {...menu}
            items={items}
            portalRef={portalRef}
            onOpenChange={onOpenChange}
          />
        );
      }
    }
  }

  const hasActions = hasActionContent(actions);
  const validateAction = (event: SyntheticEvent) => {
    if (anchor && interaction.current?.canInteract(anchor.activation)) return;
    event.preventDefault();
    event.stopPropagation();
  };

  useLayoutEffect(() => {
    if (!hasActions && anchor) interaction.current?.panelMissing();
    const preferred = keyboardFocus.current;
    keyboardFocus.current = undefined;
    if (preferred && panelRef.current) {
      focusPanel(panelRef.current, preferred === true ? undefined : preferred);
    }
  }, [anchor, hasActions, interaction, keyboardFocus, opened, panelRef]);

  return (
    <>
      <RowInstrumentsPopupHost ref={portalRef} />
      {anchor &&
        hasActions &&
        createPortal(
          <RowInstrumentsPanel
            key={anchor.activation}
            ref={panelRef}
            role="group"
            aria-label="Инструменты строки"
            aria-keyshortcuts="Alt+F10"
            data-row-instruments=""
            tabIndex={-1}
            style={{
              left: anchor.placement.x,
              top: anchor.placement.y,
              height: anchor.placement.height,
              maxWidth: anchor.placement.maxWidth,
            }}
            onPointerDownCapture={validateAction}
            onPointerDown={stopPropagation}
            onPointerUp={stopPropagation}
            onKeyDownCapture={validateAction}
            onKeyDown={(event) => {
              // Сначала Escape обрабатывает вложенный список, затем останавливаем всплытие.
              if (opened && event.key === 'Escape') event.stopPropagation();
            }}
            onClickCapture={validateAction}
          >
            <RowInstrumentsActions>{actions}</RowInstrumentsActions>
          </RowInstrumentsPanel>,
          props.scroller,
        )}
    </>
  );
}
