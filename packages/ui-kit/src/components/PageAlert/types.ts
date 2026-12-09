import type {
  HTMLAttributes,
  MouseEvent,
  ReactElement,
  ReactNode,
} from 'react';

/**
 * Вид алерта. Задаёт фон и иконку: у статусных видов они фиксированы,
 * у `custom` иконки нет, а фон — изображение из `image`.
 */
export type PageAlertView =
  | 'info'
  | 'positive'
  | 'negative'
  | 'warning'
  | 'custom';

/**
 * Пропсы PageAlert. Нужен `title`, `description` или оба.
 * Остальные атрибуты `div` передаются корню.
 */
export type PageAlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /**
   * Вид алерта: задаёт фон и иконку.
   * @default 'info'
   */
  view?: PageAlertView;
  /**
   * Обработчик клика по кнопке закрытия. Если передан — кнопка показывается.
   * Алерт сам не скрывается: показом управляет приложение.
   */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Декоративный фон для `view="custom"`. URL заполняет баннер через Image
   * с центрированной обрезкой. React-элемент отображается со своими пропсами.
   */
  image?: string | ReactElement;
  /** Дополнительный CSS-класс слоя фона рядом с `pageAlertClassNames.image`. */
  imageClassName?: string;
} & (
    | {
        /** Заголовок. Нужен заголовок, описание или оба. */
        title: ReactNode;
        /** Описание. Нужен заголовок, описание или оба. */
        description?: ReactNode;
      }
    | {
        /** Заголовок. Нужен заголовок, описание или оба. */
        title?: ReactNode;
        /** Описание. Нужен заголовок, описание или оба. */
        description: ReactNode;
      }
  );
