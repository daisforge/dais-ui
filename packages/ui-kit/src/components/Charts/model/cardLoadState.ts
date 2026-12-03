/** Состояние загрузки данных аналитической карточки. */
export type ChartCardLoadState = 'ready' | 'loading' | 'error';

export interface ChartCardLoadOptions {
  /** Управляемое состояние карточки. @default 'ready' */
  loadState?: ChartCardLoadState;
  /** Действие кнопки «Обновить» в состоянии error. */
  onRetry?: () => void;
}

export type ChartCardPendingState = {
  /** Для загрузки или ошибки данные можно не передавать. */
  loadState: Exclude<ChartCardLoadState, 'ready'>;
};

/** Сохраняет соответствие варианта и данных для карточек с несколькими вариантами. */
export type ChartCardPropsWithLoadState<
  Props extends ChartCardLoadOptions,
  DataKeys extends keyof Props,
> = Props extends unknown
  ?
      | Props
      | (Omit<Props, DataKeys | 'loadState'> &
          Partial<Pick<Props, DataKeys>> &
          ChartCardPendingState)
  : never;
