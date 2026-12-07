/**
 * Настройки кнопки для открытия контента сервиса «Полезно знать».
 * Название в дизайне — PoleznoZnat.
 */
export interface UsefulKnowledgeOptions {
  /**
   * Идентификатор контента, согласованный с сервисом «Полезно знать», например my-tasks-list.
   */
  contentId: string;
  /**
   * Показывает только иконку с подсказкой.
   * @default false
   */
  compact?: boolean;
}
