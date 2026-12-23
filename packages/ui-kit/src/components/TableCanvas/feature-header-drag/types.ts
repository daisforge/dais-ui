export interface HeaderMove {
  readonly sourceKey: string;
  readonly targetKey: string;
  readonly side: 'before' | 'after';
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
  /** Допустимые места для конкретных источников. Без записи доступны все соседи. */
  rules?: Readonly<
    Record<
      string,
      {
        before?: readonly string[];
        after?: readonly string[];
      }
    >
  >;
  /** Дополнительная проверка перед показом линии и перестановкой. */
  canDrop?: (move: HeaderMove) => boolean;
  /** Уведомление о выполненной перестановке. Управлять колонками снаружи не требуется. */
  onMove?: (move: HeaderMove) => void;
}
