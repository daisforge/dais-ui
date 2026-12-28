import { ReactNode } from 'react';

import type { HeaderDragConfig } from '../feature-header-drag/types';
import { DomMetadata } from '../types/additional.type';

/**
 * Данные о раскрытии промежутка по двойному клику на индикаторе скрытых столбцов.
 * Приходят во внешний колбэк, чтобы потребитель мог отреагировать на автораскрытие
 * (например, дозагрузить данные раскрытых колонок или залогировать событие).
 */
export type HiddenColumnsIndicatorExpandInfo = {
  /** Ключи скрытых столбцов, которые раскрываются (весь промежуток за линией). */
  keys: string[];
  /** Видимый сосед слева от линии. undefined, если линия у левого края таблицы. */
  leftKey?: string;
  /** Видимый сосед справа от линии. undefined, если линия у правого края таблицы. */
  rightKey?: string;
};

export type ColumnsControlApplyMode = 'confirm' | 'instant';

export type ColumnsControlConfig = {
  enable: boolean;
  /**
   * @default enable
   */
  hiding?: boolean;
  /**
   * @default enable
   */
  pinning?: boolean;
  /**
   * @default enable
   */
  reorderingAside?: boolean;
  /**
   * При enable: true явное true включает перенос колонок и групп с превью.
   * Объект задаёт правила, false отключает перенос в шапке.
   * Если поле пропущено, сохраняется прежний перенос отдельных колонок.
   */
  reorderingHeader?: boolean | HeaderDragConfig;
  onReorderingHeader?: (params: {
    newOrder: string[];
    sourceKey: string;
    targetKey: string;
  }) => void;

  columnsLabel?: Record<
    string,
    ReactNode | ((isHidden: boolean, isPinned: boolean) => ReactNode)
  >;

  /**
   * Виртуализация списка колонок в правом сайдбаре: в DOM держатся только
   * видимые строки списка. false — отключить полностью; { minCount } —
   * включать, когда строк в списке не меньше порога.
   * @default { minCount: 30 }
   */
  virtualization?: boolean | { minCount?: number };

  /** Порядок при первом рендере. По умолчанию берётся из orderForReset или columnConfig. */
  orderDefault?: string[];
  /**
   * Порядок по кнопке «Сбросить порядок». Если поле пропущено, сброс использует
   * orderDefault или порядок из columnConfig. Когда orderDefault отсутствует,
   * orderForReset задаёт также начальный порядок.
   */
  orderForReset?: string[];

  pinnedDefault?: string[];
  disablePinning?: string[];

  hiddenDefault?: string[];
  disableHiding?: string[];
  /**
   * Скрытые столбцы под управлением снаружи: пара [значение, сеттер], как у
   * useState. Таблица показывает и прячет столбцы по значению, а свитчи в
   * правом сайдбаре, индикатор скрытых столбцов, меню закрепления и сеттеры
   * в onConfirm пишут через переданный сеттер. Таблица при этом не
   * пересоздаётся, прокрутка, выделение и настройки столбцов сохраняются.
   *
   * Когда hiddenState передан, hiddenDefault не читается. При hiding: false
   * скрытие выключено целиком: все столбцы видны, значение hiddenState не
   * применяется. По умолчанию hiding равен enable, поэтому без enable: true
   * скрытие тоже не работает.
   *
   * Сеттер должен принимать и значение, и функцию от прежнего значения, как
   * сеттер из useState: таблица меняет список функцией. Если состояние лежит
   * в сторе, нужна обёртка, которая это умеет.
   *
   * Если скрыть столбец, по которому отсортированы строки, сортировка
   * снимается.
   *
   * Столбец с парой key/text обозначается исходным ключом из columnConfig,
   * таблица сама скроет оба столбца пары. Сама таблица тоже пишет в значение
   * только исходный ключ, поэтому скрытие пары снимается одним ключом. Второй
   * ключ пары без исходного пару не скрывает, поэтому список из onConfirm.hidden,
   * где у пары оба ключа, тоже снимается одним исходным ключом. В режиме
   * показа только ключа на экране виден столбец второго ключа, но скрывать
   * его всё равно нужно исходным ключом.
   *
   * Массив держите в useState, а не создавайте заново на каждом рендере.
   * Не копируйте hidden из onConfirm обратно в hiddenState: состояние уже
   * обновлено через сеттер. В режиме confirm изменение hiddenState при
   * открытой панели сбрасывает её неприменённые правки скрытия.
   * Свои столбцы меняйте функциональным сеттером, тогда скрытие, сделанное
   * пользователем в сайдбаре, сохранится. Если показ зависит от режима
   * редактирования, меняйте оба состояния в одном обработчике:
   *
   * @example
   * const [hidden, setHidden] = useState(['comment']);
   * const toggleEdit = () => {
   *   setEditOn(!editOn);
   *   setHidden((prev) =>
   *     editOn
   *       ? [...new Set([...prev, 'comment'])]
   *       : prev.filter((key) => key !== 'comment'),
   *   );
   * };
   */
  hiddenState?: [string[], React.Dispatch<React.SetStateAction<string[]>>];
  /**
   * Индикатор скрытых столбцов: синяя полосатая линия в шапке на границе, за
   * которой скрыты столбцы. Двойной клик по линии раскрывает весь промежуток,
   * ресайз на этой границе работает как обычно.
   * @default hiding
   */
  hiddenColumnsIndicator?: boolean;
  /**
   * Уведомление о раскрытии промежутка двойным кликом по индикатору скрытых
   * столбцов. Само раскрытие (снятие скрытия) обёртка делает сама; колбэк нужен,
   * чтобы внешний потребитель мог подписаться на это событие и узнать, какие
   * столбцы раскрылись и между какими видимыми колонками стояла линия.
   */
  onHiddenColumnsIndicatorExpand?: (
    info: HiddenColumnsIndicatorExpandInfo,
  ) => void;

  /**
   * Как применяются изменения из панели настройки колонок (правый сайдбар).
   * - `confirm` — панель копит изменения локально, внизу кнопки «Отменить» и
   *   «Применить»; в таблицу и в `onConfirm` изменения уходят по кнопке.
   * - `instant` — кнопок нет, каждое действие (свитч видимости, пин, перенос,
   *   «открепить все» и т.п.) сразу меняет таблицу, а `onConfirm` вызывается
   *   после каждого такого действия с тем же контрактом, что и по кнопке.
   *   onConfirm придёт, только если сеттер записал ровно то, что передала
   *   панель: если сеттер отказал или записал другое значение, onConfirm не
   *   вызывается.
   * @default 'confirm'
   */
  applyMode?: ColumnsControlApplyMode;

  onConfirm?: (
    params: {
      pinned: string[];
      order: string[];
      hidden: string[];
      changed: { pinned?: 'pinned'; order?: 'order'; hidden?: 'hidden' };
    },
    setters: {
      setColumnsOrder: (value: React.SetStateAction<string[]>) => void;
      setPinnedCols: (value: React.SetStateAction<string[]>) => void;
      setHiddenCols: (value: React.SetStateAction<string[]>) => void;
    },
  ) => void;
  /**
   * DomMetadata для кнопок закрепления столбцов
   */
  pinDomMetadata?: DomMetadata;
  /**
   * DomMetadata для свитчеров скрытия/показа столбцов
   */
  switchDomMetadata?: DomMetadata;
};
