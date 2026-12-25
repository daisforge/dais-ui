/** Реальная часть шапки. Путь содержит ключи предков от корня. */
export interface HeaderLocation {
  readonly key: string;
  readonly kind: 'leaf' | 'group';
  readonly path: readonly string[];
  readonly leafKeys: readonly string[];
}

export interface HeaderDragItem {
  readonly source: HeaderLocation;
  readonly leafKeys: readonly string[];
  readonly headerOnly: boolean;
}

/** Ссылка на конкретный фрагмент группы, если её заголовок повторяется. */
export type HeaderRef = string | { key: string; leafKey: string };

/** Независимые настройки состава, снимка и приглушения на время одного жеста. */
export interface HeaderDragSelection {
  /** Ключи переносимых листьев. По умолчанию берётся вся ветвь с её связями. */
  leafKeys?: readonly string[];
  /** Снимок ручки, ветви или выбранных заголовков одного уровня. */
  preview?: 'header' | 'branch' | readonly HeaderRef[];
  /** Области приглушения. Пустой массив оставляет таблицу без приглушения. */
  dimmed?: readonly {
    from: HeaderRef;
    to: HeaderRef;
    scope: 'level' | 'branch' | 'columns';
  }[];
}

/** Длина линии задаётся в координатах заголовков. Обе границы входят в диапазон. */
export type HeaderLine =
  | {
      edge: 'top' | 'bottom';
      span?: 'cell' | 'table' | { from: HeaderRef; to: HeaderRef };
    }
  | {
      edge: 'left' | 'right';
      span?: 'cell' | 'branch' | 'header' | { from: HeaderRef; to: HeaderRef };
    };

/** Единственное событие применения при переданном onDrop. */
export interface HeaderDrop {
  readonly item: HeaderDragItem;
  readonly target: HeaderDropTarget;
}

/** Цель приложения. Без anchor линия идёт по соответствующей границе шапки. */
export type HeaderDropTarget =
  | HeaderTarget
  | { kind: 'custom'; action: string; anchor?: HeaderRef; line: HeaderLine }
  | { kind: 'outside'; action: string; label?: string };

export interface HeaderTarget {
  readonly kind?: 'header';
  readonly header: HeaderLocation;
  readonly side: 'before' | 'after' | 'inside';
  readonly indicator?: 'level' | 'branch' | 'header';
}

export interface HeaderMove {
  readonly sourceKey: string;
  readonly targetKey: string;
  readonly side: 'before' | 'after';
  readonly item: HeaderDragItem;
  readonly origin: 'header' | 'sidebar';
}

export interface AppliedHeaderMove extends HeaderMove {
  readonly previousOrder: readonly string[];
  readonly nextOrder: readonly string[];
}

/** Включает перенос мышью за иконку заголовка. Пустой объект оставляет порядок под управлением таблицы. */
export interface HeaderDragConfig {
  /** Временно отключает перенос, сохраняя порядок. */
  enabled?: boolean;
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
    move: Omit<HeaderMove, 'side'> & { side: HeaderTarget['side'] },
  ) => boolean;
  /** Вычисляет состав при захвате. При замене функции во время жеста её результат проверяется заново. Объект уточняет состав и оформление, 'header' берёт один узел с onDrop, null отменяет жест. */
  resolveDrag?: (
    source: HeaderLocation,
  ) => readonly string[] | HeaderDragSelection | 'header' | null;
  /** Синхронно выбирает стандартную цель или заголовок под мышью. null убирает индикатор и запрещает перенос. */
  resolveTarget?: (context: {
    item: HeaderDragItem;
    /** Под краем шапки или за пределами таблицы ячейка может отсутствовать. */
    hover?: HeaderLocation;
    hit: {
      kind: 'header' | 'outside';
      header?: HeaderLocation;
      edges: readonly HeaderLine['edge'][];
      yRatio: number;
    };
    candidate: HeaderTarget | null;
    pointer: { xRatio: number; yRatio: number };
    bounds: { x: number; y: number; width: number; height: number };
  }) => HeaderDropTarget | { kind: 'reject'; reason: string } | null;
  /** Один раз при попытке отпустить над явно отклонённой целью. Для null и Esc не вызывается. */
  onReject?: (event: { item: HeaderDragItem; reason: string }) => void;
  /** Уведомление о внутренней перестановке. При onDrop таблица не меняет порядок. */
  onMove?: (move: AppliedHeaderMove) => void;
  /** Передаёт применение приложению. Новый порядок или дерево поступает через columnConfig. */
  onDrop?: (event: HeaderDrop) => void;
}
