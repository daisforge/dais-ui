// Пустые компоненты для блока ArgTypes: Storybook строит таблицу пропсов по
// типу их единственного аргумента. Лежат в Storybook, а не в ui-kit: docgen
// разбирает только файлы проекта Storybook, и у заглушек из ui-kit таблицы
// были пустыми.
import type {
  ColumnConfig,
  ObjectForExtending,
  Prettify,
  TableConfig,
  TableProps,
} from '@ui-kit/components/TableCanvas/types';

export function StoryTableCanvasComp<
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  HeaderContextValueType extends ObjectForExtending,
  RowContextValueType extends ObjectForExtending,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- аргумент нужен только ради типа
  p: TableProps<
    FilterStateType,
    RowIdType,
    HeaderContextValueType,
    RowContextValueType,
    RowType,
    SummaryRowType
  >,
) {
  return null;
}

export function StoryTableCanvasConfigComp<
  FilterStateType extends ObjectForExtending,
  RowIdType extends string | number,
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  p: TableConfig<
    RowType,
    SummaryRowType,
    RowIdType,
    FilterStateType
    // SubRowType
  >,
) {
  return null;
}

export type StoryTableCanvasConfigCompType = TableConfig<
  ObjectForExtending,
  unknown,
  string,
  ObjectForExtending
>;

export type StoryColumnConfigTableCanvasCompType = Prettify<
  ColumnConfig<ObjectForExtending, unknown>
>;

export function StoryColumnConfigTableCanvasComp<
  RowType extends ObjectForExtending,
  SummaryRowType = unknown,
>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  p: Prettify<ColumnConfig<RowType, SummaryRowType>>,
) {
  return null;
}
