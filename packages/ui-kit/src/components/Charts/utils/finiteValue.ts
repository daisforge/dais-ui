/** Возвращает число для точки графика. Пустое или бесконечное значение означает пропуск ряда. */
export function finite(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}
