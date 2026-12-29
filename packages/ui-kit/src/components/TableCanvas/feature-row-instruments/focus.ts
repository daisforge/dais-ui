import type { GridSelection } from '@daisforge/glide-data-grid';

import { hasOwnEscape } from '../feature-overlays/canvas/core/hooks/useEscapeClose';

const FOCUSABLE_ACTION =
  'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function getSelectedCell(selection: GridSelection) {
  if (selection.current) return selection.current.cell;
  const row = selection.rows.last();
  return row === undefined ? undefined : ([0, row] as const);
}

export function isPanelShortcut(event: KeyboardEvent) {
  return (
    event.key === 'F10' &&
    event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    !event.repeat &&
    !event.defaultPrevented
  );
}

export function ownsEscape(
  target: Element,
  host: HTMLElement,
  opened: boolean,
) {
  // У Dropdown своё управление клавиатурой, в том числе для подменю.
  if (
    opened &&
    target.closest('[role="tree"], [role="combobox"][aria-expanded="true"]')
  )
    return true;
  const dialog = host.querySelector('[role="dialog"]');
  return hasOwnEscape(target, dialog?.contains(target) ? dialog : host);
}

export function movePanelFocus(event: KeyboardEvent, panel: HTMLDivElement) {
  if (
    event.key !== 'Tab' ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    !(event.target instanceof HTMLElement) ||
    !panel.contains(event.target)
  ) {
    return false;
  }

  const controls = getFocusableActions(panel);
  const index = controls.indexOf(event.target);
  const next = controls[index + (event.shiftKey ? -1 : 1)];
  if (!next) return false;
  event.preventDefault();
  event.stopPropagation();
  next.focus({ preventScroll: true });
  return true;
}

function getFocusableActions(panel: HTMLDivElement) {
  return Array.from(
    panel.querySelectorAll<HTMLElement>(FOCUSABLE_ACTION),
  ).filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
  );
}

export function focusPanel(
  panel: HTMLDivElement,
  preferred: HTMLButtonElement | null,
) {
  const controls = getFocusableActions(panel);
  const button =
    preferred && controls.includes(preferred) ? preferred : controls[0];
  (button ?? panel).focus({ preventScroll: true });
}
