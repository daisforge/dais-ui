// Поля фильтров для FiltersActions. Значение в поле меняется, но виджеты не пересчитываются:
// это макет, логику фильтров делает команда страницы.
import { Combobox } from '@ui-kit/components/Combobox';
import React, { useState } from 'react';

type Option = { value: string; label: string };

// На 2 колонках длинное поле сжимается, чтобы фильтры не выходили за ширину сетки
const fieldStyle = (width: number, shrink = false) => ({
  width,
  flexShrink: shrink ? 1 : 0,
  minWidth: shrink ? 120 : undefined,
});

/** Выбор одного значения: инициатива, период, драйвер. */
export function SingleFilter({
  label,
  options,
  initial,
  width = 220,
  shrink = false,
}: {
  label: string;
  options: Option[];
  initial: string;
  width?: number;
  /** Поле может сжиматься на узкой странице. */
  shrink?: boolean;
}) {
  const [value, setValue] = useState(initial);
  return (
    <div style={fieldStyle(width, shrink)}>
      <Combobox
        size="s"
        textBefore={`${label}:`}
        items={options}
        value={value}
        onChange={(next) => setValue(next ?? initial)}
        listMaxHeight="350px"
      />
    </div>
  );
}

/** Выбор нескольких значений, сначала «Все». */
export function MultiFilter({
  label,
  options,
  width = 200,
}: {
  label: string;
  options: Option[];
  width?: number;
}) {
  const [value, setValue] = useState<string[]>([]);
  return (
    <div style={fieldStyle(width)}>
      <Combobox
        size="s"
        multiple
        isTargetAmount
        textBefore={`${label}:`}
        placeholder="Все"
        items={options}
        value={value}
        onChange={setValue}
        listMaxHeight="350px"
      />
    </div>
  );
}
