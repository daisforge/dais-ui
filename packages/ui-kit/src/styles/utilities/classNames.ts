export const cls = {
  /**
   * Полоса прокрутки проекта — замена `getDefaultScrollbar()` и
   * `getCustomScrollbar()`. Параметры — CSS-переменные:
   * `--df-scrollbar-width`, `--df-scrollbar-height` (по умолчанию `10px`),
   * `--df-scrollbar-border-radius`, `--df-scrollbar-firefox-width`
   * (`thin` | `auto`, как `isThin`), `--df-scrollbar-thumb-color`,
   * `--df-scrollbar-thumb-color-hover`, `--df-scrollbar-track-color`,
   * `--df-scrollbar-track-color-hover`.
   */
  scrollbar: 'df-scrollbar',
  /** Модификатор `scrollbar` для тёмной подложки — как `theme: 'dark'` */
  scrollbarDark: 'df-scrollbar--dark',
  /**
   * Затухающий градиент внизу прокручиваемого блока — замена
   * `BlockGradientScrollMixin`. Отступы — переменные `--block-gradient-top`,
   * `--block-gradient-right`, `--block-gradient-bottom`,
   * `--block-gradient-left` (`BLOCK_GRADIENT_VAR_*`).
   */
  blockGradientScroll: 'df-block-gradient-scroll',
  /** Модификатор `blockGradientScroll` — как `variant: 'gray'` */
  blockGradientScrollGray: 'df-block-gradient-scroll--gray',
  /**
   * Пульсация подсветки цели тура — замена `tourPulseMixin()`. Параметры —
   * переменные `--df-tour-pulse-*`: `border-color`, `border-color-fade`,
   * `shadow-color`, `shadow-color-fade`, `background-color`, `inset`,
   * `border-radius`, `duration`, `timing-function`, `iteration-count`,
   * `pointer-events` (по умолчанию `none`, как `pointerEventsNone: true`).
   */
  tourPulse: 'df-tour-pulse',
  /** Обрезка текста в одну строку с многоточием — замена `truncateTextCss()` */
  truncateText: 'df-truncate-text',
  /**
   * Обрезка текста в несколько строк — замена `truncateTextCss({ lines })`.
   * Число строк — переменная `--df-truncate-text-lines` (по умолчанию 2).
   */
  truncateTextLines: 'df-truncate-text-lines',
  /** Скрывает элемент визуально, оставляя его доступным для скринридеров — замена `visuallyHiddenCss` */
  visuallyHidden: 'df-visually-hidden',
} as const;
