interface AxisDatum {
  id: string;
  label: string;
  isFuture?: boolean;
}

const shortMonths = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

export const axisFontSize = 12;

interface AxisLabel {
  at: number;
  text: string;
  mark: 'current' | 'selected' | 'hover' | 'ordinary';
  future: boolean;
}

function monthIndex(label: string) {
  const word = label.trim().toLowerCase().split(/\s+/).pop() ?? '';
  return shortMonths.indexOf(word.replace(/\.$/, ''));
}

/** Выбирает подписи, которые помещаются на оси, с учётом текущего и выбранного периодов. */
export function getAxisLabels(
  data: readonly AxisDatum[],
  spacing: number,
  currentId: string | undefined,
  selectedId: string | undefined,
  hoveredId: string | undefined,
) {
  const count = data.length;
  const current = data.findIndex(({ id }) => id === currentId);
  const selected = data.findIndex(({ id }) => id === selectedId);
  const hovered = data.findIndex(({ id }) => id === hoveredId);
  const longest = data.reduce(
    (length, { label }) => Math.max(length, label.length),
    1,
  );
  const minimumSpacing = longest * axisFontSize * 0.62 + 8;
  const fits = spacing >= minimumSpacing;
  const months = data.map(({ label }) => monthIndex(label));
  const candidates: AxisLabel[] = [];

  const appendPeriod = (at: number) => {
    const datum = data[at];
    if (!datum) return;
    let mark: AxisLabel['mark'] = 'ordinary';
    if (at === selected) mark = 'selected';
    else if (at === current) mark = 'current';
    else if (!fits && at === hovered) mark = 'hover';
    candidates.push({ at, text: datum.label, mark, future: !!datum.isFuture });
  };

  if (fits) {
    data.forEach((_datum, index) => appendPeriod(index));
  } else if (months.every((month) => month >= 0)) {
    const groups: { start: number; end: number; quarter: number }[] = [];
    months.forEach((month, index) => {
      const quarter = Math.floor(month / 3) + 1;
      const previous = groups[groups.length - 1];
      if (
        previous?.quarter === quarter &&
        month > (months[previous.end] ?? -1)
      ) {
        previous.end = index;
      } else {
        groups.push({ start: index, end: index, quarter });
      }
    });

    [selected, hovered].forEach(appendPeriod);
    const containsCurrent = ({ start, end }: (typeof groups)[number]) =>
      current >= start && current <= end;
    groups.sort(
      (a, b) => Number(containsCurrent(b)) - Number(containsCurrent(a)),
    );
    groups.forEach((group) => {
      const { start, end, quarter } = group;
      if ([selected, hovered].some((index) => index >= start && index <= end))
        return;
      candidates.push({
        at: Math.floor((start + end) / 2),
        text: `${quarter} кв.`,
        mark: containsCurrent(group) ? 'current' : 'ordinary',
        future: data.slice(start, end + 1).every(({ isFuture }) => isFuture),
      });
    });
  } else {
    const step = Math.max(1, Math.ceil(minimumSpacing / Math.max(1, spacing)));
    let anchor = count - 1;
    if (current >= 0) anchor = current;
    if (selected >= 0) anchor = selected;
    [selected, current].forEach(appendPeriod);
    for (let index = 0; index < count; index += 1) {
      if ((index - anchor) % step === 0) appendPeriod(index);
    }
  }

  // Сначала размещаем выбранные и текущие подписи, потом остальные без пересечений.
  const taken: { from: number; to: number }[] = [];
  return candidates.filter(({ at, text, mark }) => {
    if (!text) return false;
    const half =
      (text.length * axisFontSize * (mark === 'ordinary' ? 0.55 : 0.6)) / 2 + 2;
    const from = at * spacing - half;
    const to = at * spacing + half;
    if (taken.some((range) => from < range.to && to > range.from)) return false;
    taken.push({ from, to });
    return true;
  });
}
