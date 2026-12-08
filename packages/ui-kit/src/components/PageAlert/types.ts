import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

/**
 * Вид алерта. Задаёт фон и иконку: у статусных видов они фиксированы,
 * у `custom` иконки нет, а фон — изображение из `backgroundImage`.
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
   * URL фонового изображения. Используется только при `view="custom"`.
   */
  backgroundImage?: string;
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
