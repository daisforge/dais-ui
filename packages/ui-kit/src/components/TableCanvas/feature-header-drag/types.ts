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
  | { kind: 'outside'; action: string; label?: string };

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
  /** Неразрывные блоки соседних листьев. При захвате любого участника переносится весь блок. */
  linkedColumns?: readonly (readonly string[])[];
  /** Эти заголовки и содержащие их группы нельзя взять. */
  disabledKeys?: readonly string[];
  /** Можно ли показать ручку и начать перенос за этот заголовок. */
  canDrag?: (key: string) => boolean;
  /** Допустимые места для конкретных источников. Без записи доступны все соседи. */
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
  /** Дополнительная проверка перед показом линии и перестановкой. */
  canDrop?: (
    move: Omit<HeaderDragMove, 'side'> & { side: HeaderDragTarget['side'] },
  ) => boolean;
  /** Вычисляет состав при захвате. При замене функции во время жеста её результат проверяется заново. Объект задаёт состав и оформление, 'header' берёт один узел с onDrop, null отменяет жест. */
  resolveDrag?: (
    source: HeaderDragLocation,
  ) => HeaderDragSelection | 'header' | null;
  /** Синхронно выбирает стандартную цель или заголовок под мышью. null убирает индикатор и запрещает перенос. */
  resolveTarget?: (context: {
    item: HeaderDragItem;
    hit: {
      kind: 'header' | 'outside';
      header?: HeaderDragLocation;
      edges: readonly HeaderDragLine['edge'][];
    };
    candidate: HeaderDragTarget | null;
    pointer: { xRatio: number; yRatio: number };
    bounds: { x: number; y: number; width: number; height: number };
  }) => HeaderDragDropTarget | { kind: 'reject'; reason: string } | null;
  /** Один раз при попытке отпустить над явно отклонённой целью. Для null и Esc не вызывается. */
  onReject?: (event: { item: HeaderDragItem; reason: string }) => void;
} & (
  | {
      /** Таблица применила перестановку. Можно сохранить порядок или отправить аналитику. */
      onMove?: (move: HeaderDragAppliedMove) => void;
      onDrop?: never;
    }
  | {
      /** Приложение само применяет перенос и передаёт новый columnConfig. */
      onDrop: (event: HeaderDragDrop) => void;
      onMove?: never;
    }
);
