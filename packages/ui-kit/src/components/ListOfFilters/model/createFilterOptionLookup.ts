import type { FilterChipSelectOptions } from '../types';

type Option = FilterChipSelectOptions['options'][number];

export function createFilterOptionLookup(options: readonly Option[]) {
  const byValue = new Map<Option['value'], Option>();
  const byString = new Map<string, Option | null>();

  options.forEach((option) => {
    byValue.set(option.value, option);
    const key = String(option.value);
    byString.set(key, byString.has(key) ? null : option);
  });

  return (value: Option['value']) =>
    byValue.get(value) ?? byString.get(String(value)) ?? undefined;
}
