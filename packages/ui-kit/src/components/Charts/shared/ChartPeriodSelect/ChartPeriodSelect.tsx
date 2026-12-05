import { Select } from '@ui-kit/components/Select';
import { useRef } from 'react';

import { Target } from './styled';
import type { ChartPeriodSelectProps } from './types';

/** Переключает период данных в шапке аналитической карточки. */
export function ChartPeriodSelect({
  label,
  value,
  options,
  onChange,
}: ChartPeriodSelectProps) {
  const portal = useRef<HTMLDivElement>(null);
  return (
    <Target ref={portal}>
      <Select
        label={label}
        target="button-like"
        size="xs"
        view="secondary"
        mode="radio"
        items={[...options]}
        value={value}
        onChange={(nextValue) => onChange(nextValue)}
        placement="bottom"
        listWidth="max-content"
        listMaxHeight="240px"
        portal={portal}
        flip
        shift
      />
    </Target>
  );
}
