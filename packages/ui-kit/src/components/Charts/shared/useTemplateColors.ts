import { templatePalette } from '@ui-kit/components/Charts/constants/templatePalette';
import { dataBlue } from '@ui-kit/tokens';
import { useState } from 'react';

function assignColors(
  keys: readonly string[],
  previous: ReadonlyMap<string, string>,
) {
  const used = new Set<string>();
  const unassigned: string[] = [];
  for (const key of new Set(keys)) {
    const color = previous.get(key);
    if (color === undefined || used.has(color)) unassigned.push(key);
    else used.add(color);
  }
  if (!unassigned.length) return previous;

  // По возможности держим цвета за категориями, которые вернутся в другом периоде.
  const seen = new Set(previous.values());
  const available = templatePalette.filter((color) => !used.has(color));
  const preferred = [
    ...available.filter((color) => !seen.has(color)),
    ...available.filter((color) => seen.has(color)),
  ];
  const colors = new Map(previous);
  unassigned.forEach((key, index) => {
    colors.set(
      key,
      preferred[index] ??
        previous.get(key) ??
        templatePalette[index % templatePalette.length] ??
        dataBlue,
    );
  });
  return colors;
}

export function useTemplateColors(keys: readonly string[]) {
  const [previous, setPrevious] = useState(() => ({
    keys,
    colors: assignColors(keys, new Map()),
  }));
  if (previous.keys === keys) return previous.colors;

  const colors = assignColors(keys, previous.colors);
  setPrevious({ keys, colors });
  return colors;
}
