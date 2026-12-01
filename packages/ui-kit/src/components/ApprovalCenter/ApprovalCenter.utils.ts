import {
  HistoryAction,
  HistoryDay,
  HistoryItem,
  TabVariant,
} from './ApprovalCenter.types';
import { APPROVAL_CENTER_TAB } from './constants';

export function isTabVariant(tab: string): tab is TabVariant {
  return (
    tab === APPROVAL_CENTER_TAB.LIFE_CYCLE ||
    tab === APPROVAL_CENTER_TAB.HISTORY
  );
}

export function isNotNullOrUndefined<T>(
  value: T | null | undefined,
): value is T {
  return value !== null && value !== undefined;
}

export function isNonEmptyArray<T>(value: unknown): value is [T, ...T[]] {
  return Array.isArray(value) && value.length > 0;
}

export function groupByDay(items: HistoryItem[]): HistoryDay[] {
  const dayFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  });

  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const now = new Date();

  const groups = new Map<
    string,
    {
      id?: HistoryItem['id'];
      status: HistoryItem['status'];
      title: string;
      time: string;
      content?: HistoryItem['content'];
      open?: HistoryItem['open'];
    }[]
  >();

  for (const item of items) {
    const date = new Date(item.actionDate);

    const isToday =
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate();

    const day = isToday ? 'Сегодня' : dayFormatter.format(date);
    const time = timeFormatter.format(date);

    const formattedItem = {
      id: item.id,
      status: item.status,
      title: item.actionTitle,
      time,
      content: item.content,
      open: item.open,
    };

    let actions = groups.get(day);

    if (actions === undefined) {
      actions = [];
      groups.set(day, actions);
    }

    actions.push(formattedItem);
  }

  return Array.from(groups, ([date, actions]) => ({
    date,
    actions,
  }));
}

/**
 * Добавляет пунктам истории ключи для рендера. Без `id` одинаковые записи
 * получают порядковый номер, иначе ключи повторятся и React перепутает пункты
 */
export function withHistoryActionKeys(actions: HistoryAction[]) {
  const keyCounts = new Map<string, number>();

  return actions.map((action) => {
    const baseKey = action.id ?? `${action.time}-${action.title}`;
    const count = keyCounts.get(baseKey) ?? 0;

    keyCounts.set(baseKey, count + 1);

    return { action, key: count === 0 ? baseKey : `${baseKey}-${count}` };
  });
}
