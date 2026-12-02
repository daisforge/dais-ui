import { Select } from '@ui-kit/components/Select';
import { useRef } from 'react';
import styled from 'styled-components';

export interface ChartPeriodSelectProps {
  /** Доступное название выбора периода. */
  label: string;
  /** Выбранный диапазон данных. */
  value: string;
  options: readonly { value: string; label: string }[];
  /** Приложение обновляет данные карточки при выборе диапазона. */
  onChange: (value: string) => void;
}

const Target = styled.div`
  flex: none;
  min-width: 0;
  max-width: min(160px, 100%);

  /* Временная форма из макета. Заменить переменные публичным API атомарного Select,
     когда команда SDDS добавит настройку капсулы и её внутренних отступов. */
  [role='combobox'] {
    --plasma-select-border-radius: 999px;
    --plasma-select-button-padding: 10px;
    --plasma-select-target-height: calc(
      var(--plasma-select-font-line-height, 16px) + 8px
    );
  }
`;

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
