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

export interface HeaderTarget {
  readonly header: HeaderLocation;
  readonly side: 'before' | 'after' | 'inside';
  readonly indicator?: 'level' | 'branch' | 'header';
}

export interface HeaderDrop {
  readonly item: HeaderDragItem;
  readonly target: HeaderTarget;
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
  /** Вызывается один раз при захвате. Верните ключи листьев текущего блока, 'header' для одного узла с onDrop или null для отказа. */
  resolveDrag?: (source: HeaderLocation) => readonly string[] | 'header' | null;
  /** Синхронно выбирает стандартную цель или заголовок под мышью. null убирает индикатор и запрещает перенос. */
  resolveTarget?: (context: {
    item: HeaderDragItem;
    hover: HeaderLocation;
    candidate: HeaderTarget | null;
    pointer: { xRatio: number; yRatio: number };
    bounds: { x: number; y: number; width: number; height: number };
  }) => HeaderTarget | null;
  /** Уведомление о внутренней перестановке. При onDrop таблица не меняет порядок. */
  onMove?: (move: AppliedHeaderMove) => void;
  /** Передаёт применение приложению. Новый порядок или дерево поступает через columnConfig. */
  onDrop?: (event: HeaderDrop) => void;
}
