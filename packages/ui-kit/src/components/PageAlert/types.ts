import type {
  HTMLAttributes,
  MouseEvent,
  ReactElement,
  ReactNode,
} from 'react';

/**
 * Вид алерта. Задаёт фон и иконку: у статусных видов они фиксированы.
 * У `custom` и `newYear` иконки нет: фон `custom` — изображение из `image`,
 * у `newYear` — встроенная новогодняя иллюстрация.
 */
export type PageAlertView =
  'info' | 'positive' | 'negative' | 'warning' | 'custom' | 'newYear';

/**
 * Источник картинки фона. Массив источников рисуется как `<picture>`:
 * браузер берёт первый источник, чей `media` совпал. Источник без `media`
 * — запасной, ставьте его последним.
 */
export type PageAlertImageSource = {
  /** Медиа-запрос, например `(min-width: 1281px)`. */
  media?: string;
  /** Значение `srcset`: URL или URL с дескриптором, например `banner.webp 2x`. */
  srcSet: string;
};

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
   * Показ алерта. Если передан, алерт сам задаёт на `html` переменную
   * `--global-page-alert-height`: 48px у открытого, 0px у закрытого — по ней
   * приложение сдвигает контент. Смена анимируется, после закрытия алерт
   * не рендерится. Без `opened` переменная не задаётся, а показом
   * управляет приложение.
   */
  opened?: boolean;
  /**
   * Обработчик клика по кнопке закрытия. Если передан — кнопка показывается.
   * Алерт сам не скрывается: показом управляет приложение — через `opened`
   * или удалением из разметки.
   */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Декоративный фон для `view="custom"`. URL заполняет баннер через Image
   * с центрированной обрезкой. Массив источников выбирает картинку по
   * медиа-запросам через `<picture>` и заполняет баннер так же.
   * React-элемент отображается со своими пропсами.
   */
  image?: string | PageAlertImageSource[] | ReactElement;
  /** Дополнительный CSS-класс слоя фона рядом с `pageAlertClassNames.image`. */
  imageClassName?: string;
  /**
   * Падающий снег поверх иллюстрации. Только для `view="newYear"`, у
   * остальных видов игнорируется. Падает около минуты после показа и
   * останавливается. При `prefers-reduced-motion: reduce` снег неподвижен.
   * @default true
   */
  snow?: boolean;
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
    | {
        view: 'newYear';
        /**
         * Заголовок. У `newYear` по умолчанию — поздравление команды FinAI,
         * переданный заголовок его заменяет.
         */
        title?: ReactNode;
        /** Описание. */
        description?: ReactNode;
      }
  );
