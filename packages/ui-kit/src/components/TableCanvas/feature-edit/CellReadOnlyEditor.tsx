import type { CellReadOnlyEditorProps, ObjectForExtending } from '../types';
import { CellEditorNumberFormatInternal } from './CellEditorNumberFormat';
import { CellEditorTextAreaInternal } from './CellEditorTextArea';

export const CellReadOnlyEditor = <R extends ObjectForExtending, SR>(
  props: CellReadOnlyEditorProps<R, SR>,
) => {
  const { contentFormat, contentAlign: columnAlign } = props?.column ?? {};
  const contentAlign = props?.contentAlign ?? columnAlign ?? 'left';
  const isNumberPreview =
    !!contentFormat &&
    (contentFormat === 'number' ||
      ('type' in contentFormat && contentFormat.type === 'number'));

  const Component = isNumberPreview
    ? CellEditorNumberFormatInternal
    : CellEditorTextAreaInternal;

  return (
    <Component
      {...props}
      formatOptions={contentFormat}
      contentAlign={contentAlign}
      onRowChange={() => {}}
      readOnly // !!!! важно readOnly=true
    />
  );
};
