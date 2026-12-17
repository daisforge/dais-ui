export const GridDNDClassNames = {
  gridItemWrapper: 'grid-dnd__item-wrapper',
  gridItem: 'grid-dnd__item',
  dragHandle: 'grid-dnd__drag-handle',
  noDrag: 'grid-dnd__no-drag',
  /**
   * Оформление плейсхолдера места под карточку — замена
   * `gridItemPlaceholderMixin`. Стили приходят вместе с CSS GridDND.
   */
  placeholder: 'grid-dnd__placeholder',
} as const;

export const fallbackRowHeight = 248;
export const fallbackCols = 6;
