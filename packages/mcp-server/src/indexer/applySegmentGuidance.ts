import type { WorkingComponentRecord } from '../types.js';

// В JSDoc атома указан несуществующий 'default'. Тема SDDS задаёт 'none',
// а FiltersActions.SegmentItem переопределяет его через styled.attrs.
export function applySegmentGuidance(record: WorkingComponentRecord): void {
  if (record.name !== 'FiltersActions' && record.name !== 'SegmentItem') return;
  const wrapped = record.name === 'FiltersActions';
  // Без mainBlock автопример FiltersActions показывает пустую панель.
  if (wrapped && !record.minimalUsage) {
    record.importStatement =
      "import { FiltersActions, SegmentGroup, SegmentProvider } from '@daisforge/ui';";
    record.minimalUsage = `<SegmentProvider defaultSelected={['all']} singleSelectedRequired>
  <FiltersActions mainBlock={
    <SegmentGroup hasBackground size="xs" selectionMode="single">
      <FiltersActions.SegmentItem value="all" label="Все" view="secondary" />
      <FiltersActions.SegmentItem value="mine" label="Мои" view="secondary" />
    </SegmentGroup>
  } />
</SegmentProvider>`;
  }

  const props = wrapped
    ? record.compoundParts?.find((part) => part.name === 'SegmentItem')?.props
    : record.props;
  const view = props?.find((prop) => prop.name === 'view');
  const fallback = wrapped ? 'primary' : 'none';
  if (
    view?.default === "'default'" &&
    !view.type.includes('"default"') &&
    view.type.includes(`"${fallback}"`) &&
    view.type.includes('"secondary"')
  ) {
    view.default = `'${fallback}'`;
    view.description =
      'Вид сегмента. Для белого выбора в светлой теме задайте каждому элементу view="secondary". На белом фоне включите hasBackground у SegmentGroup.';
  }
}
