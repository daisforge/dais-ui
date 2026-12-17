import type { ListOfFiltersProps } from '../ListOfFilters';
import { isGroup, ItemOrGroup } from '../types';

export function getFilterChipPresentation(
  entry: ItemOrGroup,
  {
    chipStyle,
    chipClassName,
    renderGroupLabel,
    renderChipLabel,
  }: Pick<
    ListOfFiltersProps,
    'chipStyle' | 'chipClassName' | 'renderGroupLabel' | 'renderChipLabel'
  >,
) {
  const { chip } = entry;
  if (!chip) return undefined;
  const group = isGroup(entry) ? entry : null;
  const item = isGroup(entry) ? entry.items[0] : entry;
  const count = chip.count ?? 1;
  const label =
    chip.label ??
    (group && count > 1
      ? (renderGroupLabel?.(group) ?? group.groupLabel)
      : item && (renderChipLabel?.(group, item) ?? String(item.label))) ??
    group?.groupLabel ??
    String(isGroup(entry) ? entry.groupId : entry.id);
  return {
    chip,
    label,
    count,
    style: chipStyle?.(entry, group ? item : undefined),
    className: chipClassName?.(entry, group ? item : undefined),
  };
}
