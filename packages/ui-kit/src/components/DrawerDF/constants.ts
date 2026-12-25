/** Отступ панели от края экрана, px (проп offset атома Drawer) */
export const drawerOffset = 16;

/*
 * Смещение кнопки закрытия влево от панели. Те же значения — в
 * DrawerDF.module.css (--drawer-close-button-left): по ним считается
 * maxWidth панели, чтобы кнопка не уходила за край экрана
 */
export const drawerOffsetCloseBtn = {
  multiply: '-64px',
  default: '-52px',
};
