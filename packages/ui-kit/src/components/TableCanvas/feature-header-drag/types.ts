/** Реальная часть шапки. Путь содержит ключи предков от корня. */
export interface HeaderDragLocation {
  readonly key: string;
  readonly kind: 'leaf' | 'group';
  readonly path: readonly string[];
  readonly leafKeys: readonly string[];
}

export interface HeaderDragItem {
  readonly source: HeaderDragLocation;
  readonly leafKeys: readonly string[];
  readonly headerOnly: boolean;
}

/** Ссылка на конкретный фрагмент группы, если её заголовок повторяется. */
export type HeaderDragRef = string | { key: string; leafKey: string };

/** Независимые настройки состава, снимка и приглушения на время одного жеста. */
export interface HeaderDragSelection {
  /** Ключи переносимых листьев. По умолчанию берётся вся ветвь с её связями. */
  leafKeys?: readonly string[];
  /** Снимок ручки, ветви или выбранных заголовков одного уровня. */
  preview?: 'header' | 'branch' | readonly HeaderDragRef[];
  /** Области приглушения. Пустой массив оставляет таблицу без приглушения. */
  dimmed?: readonly {
    from: HeaderDragRef;
    to: HeaderDragRef;
    scope: 'level' | 'branch' | 'columns';
  }[];
}

/** Длина линии задаётся в координатах заголовков. Обе границы входят в диапазон. */
export type HeaderDragLine =
  | {
      edge: 'top' | 'bottom';
      span?: 'cell' | 'table' | { from: HeaderDragRef; to: HeaderDragRef };
    }
  | {
      edge: 'left' | 'right';
      span?:
        | 'cell'
        | 'branch'
        | 'header'
        | { from: HeaderDragRef; to: HeaderDragRef };
    };

/** Единственное событие применения при переданном onDrop. */
export interface HeaderDragDrop {
  readonly item: HeaderDragItem;
  readonly target: HeaderDragDropTarget;
}

/** Цель приложения. Без anchor линия идёт по соответствующей границе шапки. */
export type HeaderDragDropTarget =
  | HeaderDragTarget
  | {
      kind: 'custom';
      action: string;
      anchor?: HeaderDragRef;
      line: HeaderDragLine;
    }
  | {
      kind: 'outside';
      /** Только 'hide' добавляет к превью красную обводку и перечёркнутый глаз. Само скрытие выполняет приложение в onDrop. */
      action: string;
      /** Подпись внешнего действия. Для действий кроме 'hide' показывается рядом с превью. */
      label?: string;
    };

export interface HeaderDragTarget {
  readonly kind: 'header';
  readonly header: HeaderDragLocation;
  readonly side: 'before' | 'after' | 'inside';
  readonly indicator?: 'level' | 'branch' | 'header';
}

export interface HeaderDragMove {
  readonly sourceKey: string;
  readonly targetKey: string;
  readonly side: 'before' | 'after';
  readonly item: HeaderDragItem;
  readonly origin: 'header' | 'sidebar';
}

export interface HeaderDragAppliedMove extends HeaderDragMove {
  readonly previousOrder: readonly string[];
  readonly nextOrder: readonly string[];
}

/** Вставка перед заголовком или после него без изменения иерархии. */
export interface HeaderDragReorderTarget extends HeaderDragTarget {
  readonly side: HeaderDragMove['side'];
}

/** Положение указателя и предложение таблицы при выборе места вставки. */
export interface HeaderDragTargetContext {
  /** Состав переноса с учётом связанных колонок. */
  item: HeaderDragItem;
  /** Реальный заголовок под мышью и ближайшие края шапки. */
  hit: {
    kind: 'header' | 'outside';
    header?: HeaderDragLocation;
    edges: readonly HeaderDragLine['edge'][];
  };
  /** Штатная вставка на уровне захвата. Вложение выбирает только приложение. */
  candidate: HeaderDragReorderTarget | null;
  /** Положение внутри ячейки от 0 до 1. */
  pointer: { xRatio: number; yRatio: number };
  /** Координаты и размеры заголовка под указателем. Вне шапки все значения равны нулю. */
  bounds: { x: number; y: number; width: number; height: number };
}

/** Настройки columnsControl.reorderingHeader. Без onDrop порядком управляет таблица. */
export type HeaderDragConfig = {
  /** Временно отключает перенос, сохраняя порядок. */
  enable?: boolean;
  /** Задержка появления превью без движения (200 мс). При движении перенос начинается сразу. */
  startDelayMs?: number;
  /** Автопрокрутка у боковых краёв. По умолчанию включена. */
  autoScroll?: boolean;
  /** Включать в снимок дочерние заголовки (branch) или только родителя (header). */
  preview?: 'branch' | 'header';
  /** Масштаб снимка от 0,25 до 1. По умолчанию 0,85. */
  previewScale?: number;
  /** Доля фона поверх переносимых колонок от 0 до 1. По умолчанию 0,6. */
  dimming?: number;
  /** Линия вставки на уровне цели, на всю ветвь или на всю шапку. */
  indicator?: 'level' | 'branch' | 'header';
  /**
   * Неразрывные блоки соседних конечных колонок. Таблица дополняет выбор
   * из `resolveDrag` до целого блока. Вставить колонку между его частями нельзя.
   * Чтобы брать блок только за одну ручку, используйте `canDrag`.
   */
  linkedColumns?: readonly (readonly string[])[];
  /**
   * Ключи колонок и групп, которые нельзя захватить. Запрет распространяется
   * на всех предков, а для участника `linkedColumns` или пары KeyText — на весь блок.
   * Если запретить саму группу, её детей по-прежнему можно брать отдельно.
   *
   * Например, в «Финансы → Продажи → План, Факт» значение `['salesPlan']`
   * убирает ручки у «Плана», «Продаж» и «Финансов». «Факт» остаётся доступен.
   * Если план и факт связаны, обе ручки недоступны.
   *
   * Позиция не фиксируется. Соседа можно вставить до или после такой колонки,
   * если это разрешают `rules` и `canDrop`. Вложение внутрь заблокированной группы запрещено.
   */
  disabledKeys?: readonly string[];
  /**
   * Можно ли начать перенос за конкретную ручку в шапке или списке.
   * При `false` ручка исчезает, но колонка может перемещаться с группой или связкой.
   * Проверяется при отрисовке и повторно во время жеста. Не отменяет `disabledKeys`.
   */
  canDrag?: (key: string) => boolean;
  /**
   * Допустимые места для цели `kind: 'header'`. Ключ записи — ключ источника,
   * в массивах — ключи целей. Если запись есть, разрешены только перечисленные
   * сочетания стороны и цели. Без записи действуют общие ограничения.
   */
  rules?: Readonly<
    Record<
      string,
      {
        before?: readonly string[];
        after?: readonly string[];
        inside?: readonly string[];
      }
    >
  >;
  /**
   * Проверяет обычную вставку после `rules` в шапке и правой панели.
   * Может вызываться многократно, в том числе при отпускании. При `false`
   * линия не появится и `onReject` не вызовется. Для `custom` и `outside`
   * проверяйте допустимость в `resolveTarget`.
   */
  canDrop?: (
    move: Omit<HeaderDragMove, 'side'> & { side: HeaderDragTarget['side'] },
  ) => boolean;
  /** Один раз при попытке отпустить над явно отклонённой целью. Для null и Esc не вызывается. */
  onReject?: (event: { item: HeaderDragItem; reason: string }) => void;
} & (
  | {
      /** Выбирает листья и оформление при захвате. `{ preview: 'header' }` меняет только снимок. `null` отменяет жест. */
      resolveDrag?: (source: HeaderDragLocation) => HeaderDragSelection | null;
      /** Вставка до или после заголовка, `null` для отмены либо `reject` для отказа с причиной. */
      resolveTarget?: (
        context: HeaderDragTargetContext,
      ) => HeaderDragReorderTarget | { kind: 'reject'; reason: string } | null;
      /** После перестановки таблицей передаёт прежний и новый порядок, а также источник (`header` или `sidebar`). */
      onMove?: (move: HeaderDragAppliedMove) => void;
      onDrop?: never;
    }
  | {
      /**
       * При захвате выбирает листья, превью и области приглушения. Строка `'header'`
       * берёт группу без детей, объект `{ preview: 'header' }` меняет только снимок.
       * Верните `null`, чтобы отменить захват.
       */
      resolveDrag?: (
        source: HeaderDragLocation,
      ) => HeaderDragSelection | 'header' | null;
      /**
       * При движении и отпускании выбирает цель для `onDrop`. Верните `candidate`
       * для штатной вставки, цель с `inside` для вложения, `custom` для своей линии
       * или `outside` для действия за краем. `null` запрещает вставку без сообщения,
       * `reject` передаёт причину в `onReject` при отпускании.
       */
      resolveTarget?: (
        context: HeaderDragTargetContext,
      ) => HeaderDragDropTarget | { kind: 'reject'; reason: string } | null;
      /**
       * При отпускании над разрешённой целью передаёт приложению захват и цель.
       * Таблица сама не меняет порядок. Примените действие через `columnConfig`
       * сразу или после подтверждения. Нельзя сочетать с `onMove`.
       */
      onDrop: (event: HeaderDragDrop) => void;
      onMove?: never;
    }
);
