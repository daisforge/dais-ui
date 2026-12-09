import { prepareParts } from '@ui-kit/components/Charts/model/composition/parts';
import type { CompositionCardItem } from '@ui-kit/components/Charts/model/composition/types';
import { useTemplateColors } from '@ui-kit/components/Charts/shared/useTemplateColors';
import { dataBlue, dataGray } from '@ui-kit/tokens';
import { useMemo } from 'react';

export function useCompositionParts(
  items: readonly CompositionCardItem[] | undefined,
  maxParts: number,
  digits: 0 | 1,
) {
  const parts = useMemo(
    () => (items ? prepareParts(items, maxParts, digits) : []),
    [items, maxParts, digits],
  );
  const keys = useMemo(
    () => parts.filter(({ key }) => key !== 'other').map(({ key }) => key),
    [parts],
  );
  const colors = useTemplateColors(keys);
  return useMemo(
    () =>
      parts.map((part) => ({
        ...part,
        color:
          part.key === 'other' ? dataGray : (colors.get(part.key) ?? dataBlue),
      })),
    [colors, parts],
  );
}
