import { cls } from './classNames';
import styles from './utilities.module.css';

// styles && cls — это cls: объект CSS-модуля всегда есть, а локальных классов
// в нём нет. Но vite помечает CSS-модули как модули без побочных эффектов и
// выбрасывает из сборки импорт, значения которого не используются, — вместе со
// стилями. Ссылка на объект модуля держит CSS в чанке

/**
 * Публичные утилитарные CSS-классы — замена sc-миксинов `getCustomScrollbar`,
 * `getDefaultScrollbar`, `BlockGradientScrollMixin`, `tourPulseMixin`,
 * `truncateTextCss` и `visuallyHiddenCss`. Стили подключаются вместе с
 * импортом объекта. Имена стабильные: их можно указывать в `className` и в
 * селекторах своего CSS. Параметры миксинов — CSS-переменные на элементе
 * (или его предке), список — в описании поля.
 *
 * @example
 * ```tsx
 * import { utilityClassNames } from '@daisforge/ui';
 *
 * <div
 *   className={utilityClassNames.scrollbar}
 *   style={{ '--df-scrollbar-width': '6px' } as React.CSSProperties}
 * >
 *   …
 * </div>
 *
 * <span className={utilityClassNames.truncateText}>Длинный текст</span>
 * ```
 */
export const utilityClassNames: typeof cls = styles && cls;
