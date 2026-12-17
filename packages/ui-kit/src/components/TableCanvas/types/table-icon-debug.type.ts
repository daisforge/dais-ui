/** Опциональная запись диагностики иконок ячеек в память страницы. */
export interface TableIconDebugConfig {
  /** Начать наблюдение с первого draw этой таблицы. */
  icons: boolean;
  /** Подпись экземпляра в window.tableCanvasDebug.list(). */
  label?: string;
}
