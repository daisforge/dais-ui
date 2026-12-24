export interface ChartPeriodSelectProps {
  /** Доступное название выбора периода. */
  label: string;
  /** Выбранный диапазон данных. */
  value: string;
  options: readonly { value: string; label: string }[];
  /** Приложение обновляет данные карточки при выборе диапазона. */
  onChange: (value: string) => void;
}
