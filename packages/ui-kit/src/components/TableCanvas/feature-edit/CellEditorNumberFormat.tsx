import {
  NumberFormat,
  type NumberFormatCompProps,
} from '@ui-kit/components/NumberFormat';
import { mergeRefs } from '@ui-kit/utils';
import React, {
  forwardRef,
  ReactElement,
  useEffect,
  useRef,
  useState,
} from 'react';
import styled, { css } from 'styled-components';

import { useRowContext } from '../contexts';
import { SIZES } from '../styles/styles.constants';
import { ContentFormat, NumberFormatOptions } from '../TableGlideInstance/type';
import type { EditingCellInfo, ObjectForExtending } from '../types';
import {
  type CellFieldGeometry,
  cellFieldStyles,
  FieldBox,
} from './cellFieldStyles';
import { getEditPlaceholder } from './placeholder';
import type {
  CellEditorNumberFormatProps,
  CustomCellStyleNumberFormatProps,
  EmptyObj,
} from './types';

type StyledNumberFormatProps = Pick<
  CustomCellStyleNumberFormatProps,
  'align'
> & { $geometry: CellFieldGeometry };

const StyledNumberFormat: (
  props: NumberFormatCompProps & StyledNumberFormatProps,
) => ReactElement = styled(NumberFormat)<StyledNumberFormatProps>`
  ${({ $geometry }) => cellFieldStyles($geometry)}
  ${({ align }) =>
    align &&
    css`
      & input {
        text-align: ${align};
      }
    `}
  ${({ readOnly }) =>
    readOnly &&
    css`
      && .input-wrapper:before {
        box-shadow: none;
      }
      /**
       * Просмотр ячейки (readOnly-оверлей поверх canvas): у TextField в
       * readOnly свой серый фон (surfaceTransparentSecondary), из-за которого
       * ячейка с числом выглядела темнее соседних. Фон отдаём оверлею —
       * он уже красит себя в bgCell. && — чтобы перебить токен из
       * readOnly-вариации TextField на том же элементе.
       */
      && {
        --plasma-textfield-bg-color-readonly: transparent;
      }
    `}
`;
export const CellEditorNumberFormat = forwardRef<
  HTMLInputElement,
  CellEditorNumberFormatProps
>(
  (
    {
      cellHeight,
      cellWidth,
      disableLeftOffset,
      paddingInline,
      paddingBlock,
      verticalAlign,
      align = 'right',
      autoFocusType,

      ...props
    },
    refExternal,
  ) => {
    const { rowSize } = useRowContext();

    const inputRef = useRef<HTMLInputElement | null>(null);

    const geometry: CellFieldGeometry = {
      rowSize,
      cellWidth,
      cellHeight,
      paddingInline,
      paddingBlock,
      disableLeftOffset,
    };

    /**
     * Единая точка управления фокусом и кареткой — выбирается через
     * `autoFocusType`. Раньше это жило в `*Internal` (отдельный ref + эффект);
     * теперь здесь, чтобы тем же поведением могли пользоваться и внешние
     * потребители реэкспортируемого `CellEditorNumberFormat`.
     */
    useEffect(() => {
      const input = inputRef.current;
      if (!input || autoFocusType === 'none') return;

      input.focus();

      if (autoFocusType === 'autoFocusAndSelect') {
        input.select();
        return;
      }

      if (autoFocusType === 'autoFocusBeforeDecimals') {
        // Каретка в конец целой части (перед дробной). Длину дробной части
        // берём из конфигурации формата (decimalScale + сам разделитель),
        // отсчитывая от конца — поэтому не зависим от символа разделителя и от
        // того, есть ли дробная часть вообще.
        const { decimalScale, fixedDecimalScale } = props as {
          decimalScale?: number;
          fixedDecimalScale?: boolean;
        };
        const fractionLen =
          fixedDecimalScale && decimalScale ? decimalScale + 1 : 0;
        const pos = Math.max(0, input.value.length - fractionLen);
        input.setSelectionRange(pos, pos);
        return;
      }

      // 'autoFocus' — каретка в конец значения.
      input.setSelectionRange(input.value.length, input.value.length);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
      <FieldBox
        $cellWidth={cellWidth}
        $cellHeight={cellHeight}
        $verticalAlign={verticalAlign}
      >
        <StyledNumberFormat
          $geometry={geometry}
          align={align}
          ref={mergeRefs(inputRef, refExternal) as React.Ref<HTMLInputElement>}
          size={SIZES[rowSize].input}
          placeholder=""
          allowNegative
          /** в типах нет, но на логику отображения влияет  */
          view={'clear' as never}
          autoComplete={'false' as never}
          enumerationType={undefined}
          /* типы из-за styled или по др причине не встают один в один */
          {...(props as unknown as EmptyObj)}
        />
      </FieldBox>
    );
  },
);

export function CellEditorNumberFormatInternal<
  TRow extends ObjectForExtending,
  TSummaryRow,
>({
  row,
  column,
  onRowChange,
  readOnly,
  emptyCellPlaceholder,
  cellWidth,
  cellHeight,
  initialValue,
  formatOptions,
  disableLeftOffset,
  theme,
  contentAlign,
  verticalAlign,
}: EditingCellInfo<TRow, TSummaryRow> & {
  emptyCellPlaceholder?: boolean | string;
  formatOptions: ContentFormat | undefined;
  disableLeftOffset: boolean | undefined;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const inputProps = (column as any)?.editingCell?.inputProps ?? {};

  const getNumberFormat = (): NumberFormatOptions => {
    const defaultCfg: NumberFormatOptions = {
      type: 'number',
      decimalSeparator: ',',
      thousandSeparator: ' ',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      alignContent: 'right',
    };

    if (!formatOptions || formatOptions === 'number') {
      return defaultCfg;
    }

    if ('type' in formatOptions && formatOptions.type === 'number') {
      return { ...defaultCfg, ...formatOptions };
    }

    return defaultCfg;
  };

  const {
    decimalSeparator,
    thousandSeparator,
    minimumFractionDigits,
    maximumFractionDigits,
    alignContent,
  } = getNumberFormat();

  const fixedDecimalScale = minimumFractionDigits !== undefined;

  const initialValueAsNumber =
    initialValue && !isNaN(+initialValue) ? +initialValue : null;

  const isOverwriteEntry = initialValueAsNumber !== null;

  const [v, setV] = useState<string | number>(
    initialValueAsNumber ??
      (row[column.key as keyof TRow] as unknown as number),
  );

  /**
   * Вход в редактирование «перезаписью» (набор символа на выделенной ячейке):
   * Glide передаёт введённый символ как initialValue и НЕ открывает ячейку
   * через onChange. Локальный стейт мы засеяли, но черновик строки в Glide
   * остаётся старым — поэтому при коммите одной цифры значение не сохранялось
   * (две и более сохранялись, т.к. второй символ уже триггерил onChange).
   * Прокидываем засеянное значение в onRowChange один раз на маунте.
   */
  useEffect(() => {
    if (isOverwriteEntry) {
      onRowChange({
        ...row,
        [column.key]: initialValueAsNumber,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (
    _event?: React.ChangeEvent<HTMLInputElement>,
    values?: {
      floatValue: number | undefined;
      formattedValue: string;
      value: string;
    },
  ) => {
    if (values) {
      const resultValue = values.floatValue ?? values.formattedValue;
      setV(resultValue);
      onRowChange({
        ...row,
        [column.key]: resultValue,
      });
    }
  };
  return (
    <CellEditorNumberFormat
      readOnly={readOnly}
      cellWidth={cellWidth}
      cellHeight={cellHeight}
      disableLeftOffset={disableLeftOffset}
      paddingInline={theme.cellHorizontalPadding}
      paddingBlock={theme.cellVerticalPadding}
      verticalAlign={verticalAlign}
      align={contentAlign ?? alignContent}
      autoFocusType={
        isOverwriteEntry ? 'autoFocusBeforeDecimals' : 'autoFocusAndSelect'
      }
      value={v}
      onChange={handleChange}
      decimalSeparator={decimalSeparator}
      thousandSeparator={thousandSeparator}
      decimalScale={maximumFractionDigits}
      fixedDecimalScale={fixedDecimalScale}
      /* типы из-за styled или по др причине не встают один в один */
      {...(inputProps as unknown as EmptyObj)}
      placeholder={
        (inputProps as Partial<CellEditorNumberFormatProps>).placeholder ??
        getEditPlaceholder(
          readOnly ? false : emptyCellPlaceholder,
          column.editingCell?.placeholder,
        ) ??
        ''
      }
    />
  );
}
