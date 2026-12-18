import styles from './TableCanvasContainer.module.css';

const cls = {
  /**
   * Полоса прокрутки в стиле таблицы — замена `scrollbarStyles`. Цвет линий
   * трека — переменная `--table-outer-border-color` (`OUTER_BORDER_COLOR_VAR`).
   */
  scrollbar: 'df-table-canvas-scrollbar',
  /** Полноэкранный контейнер с оверлеем — замена `fullScreenStyles` */
  fullScreen: 'df-table-canvas-full-screen',
} as const;

// styles && cls — это cls: объект CSS-модуля всегда есть. Классы объявлены
// глобальными в модуле контейнера, его локальные значения здесь не нужны. Но
// vite помечает CSS-модули как модули без побочных эффектов и выбрасывает из
// сборки импорт, значения которого не используются, — вместе со стилями.
// Ссылка на объект модуля держит CSS рядом с объектом классов

/**
 * Публичные CSS-классы TableCanvas — замена sc-констант `scrollbarStyles` и
 * `fullScreenStyles`. Стили подключаются вместе с импортом объекта. Имена
 * стабильные: их можно указывать в `className` и в селекторах своего CSS.
 *
 * @example
 * ```tsx
 * import { tableCanvasUtilityClassNames } from '@daisforge/ui/components/TableCanvas';
 *
 * <div className={tableCanvasUtilityClassNames.scrollbar}>…</div>
 * ```
 */
export const tableCanvasUtilityClassNames: typeof cls = styles && cls;
