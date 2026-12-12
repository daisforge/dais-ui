import type { CSSProperties, HTMLAttributes, MouseEventHandler } from 'react';

/**
 * Кнопка для открытия контента сервиса «Полезно знать».
 * Название в дизайне — PoleznoZnat.
 */
export type UsefulKnowledgeButtonProps = {
  /** Идентификатор контента, согласованный с сервисом «Полезно знать». */
  contentId: string;
  /**
   * Показывает только лампочку с подсказкой.
   * @default false
   */
  compact?: boolean;
  /**
   * Размер кнопки. Высота — 40, 32 или 24 px для s, xs и xxs соответственно.
   * @default 's'
   */
  size?: 's' | 'xs' | 'xxs';
  /** Дополнительный отступ справа. Число задаёт отступ в пикселях. */
  marginRight?: CSSProperties['marginRight'];
  /** Дополнительный отступ слева. Число задаёт отступ в пикселях. */
  marginLeft?: CSSProperties['marginLeft'];
  /**
   * Вызывается перед запросом на открытие контента.
   * Для отмены открытия вызовите event.preventDefault().
   */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Блокирует кнопку.
   * @default false
   */
  disabled?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick'>;
