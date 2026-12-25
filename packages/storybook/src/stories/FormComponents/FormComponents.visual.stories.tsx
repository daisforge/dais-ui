import type { Meta, StoryObj } from '@storybook/react-vite';
import { BodyXS } from '@ui-kit/components/Typography';
import { FormCombobox } from '@ui-kit/formComponents/FormCombobox';
import {
  FormDatePicker,
  FormDatePickerRange,
} from '@ui-kit/formComponents/FormDatePickers';
import {
  FormRadiobox,
  FormRadioGroup,
} from '@ui-kit/formComponents/FormRadioGroupBox';
import { FormSegmentGroup } from '@ui-kit/formComponents/FormSegments';
import { FormSelect } from '@ui-kit/formComponents/FormSelect';
import { FormTextArea } from '@ui-kit/formComponents/FormTextArea';
import { FormTextField } from '@ui-kit/formComponents/FormTextField';
import React, { type ReactNode, useEffect } from 'react';
import {
  type FieldValues,
  FormProvider,
  type Path,
  useForm,
  type UseFormReturn,
} from 'react-hook-form';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { items } from './data';

// Состояния компонентов формы на одном снимке: эталон для переноса их стилей
// со styled-components на CSS Modules
const meta: Meta = {
  title: 'Forms/Компоненты формы/Визуальные тесты',
  tags: ['!autodocs'],
  component: () => null,
};

export default meta;

type Story = StoryObj<object>;

const Case = ({
  title,
  testId,
  children,
}: {
  title: string;
  testId?: string;
  children: ReactNode;
}) => (
  <div
    data-testid={testId}
    style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
  >
    <BodyXS>{title}</BodyXS>
    {children}
  </div>
);

const Grid = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 320px)',
      gap: 16,
      alignItems: 'start',
    }}
  >
    {children}
  </div>
);

// Ошибки выставляются после монтирования: так поле показывает состояние
// ошибки без отправки формы и без зависимости от валидатора
const useFieldErrors = <T extends FieldValues>(
  form: UseFormReturn<T>,
  fields: Path<T>[],
) => {
  useEffect(() => {
    fields.forEach((field) =>
      form.setError(field, { message: 'Заполните обязательное поле' }),
    );
    // Только при монтировании
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

const LONG_TEXT =
  'Очень длинное значение, которое не помещается в ширину поля и должно обрезаться или переноситься';

export const TextInputs: Story = {
  name: 'Текстовые поля',
  parameters: { screenshot: { keepState: true } },
  render: function TextInputsRender() {
    const form = useForm({
      defaultValues: {
        tfEmpty: '',
        tfFilled: 'Значение',
        tfFocused: 'Поле в фокусе',
        tfError: '',
        tfDisabled: 'Заблокировано',
        tfReadOnly: 'Только чтение',
        tfLong: LONG_TEXT,
        taEmpty: '',
        taFilled: 'Многострочное значение\nвторая строка',
        taOverLimit: 'Превышает лимит символов',
        taError: '',
        taDisabled: 'Заблокировано',
        taReadOnly: 'Только чтение',
        taNoClear: 'Без кнопки очистки',
      },
    });
    useFieldErrors(form, ['tfError', 'taError']);

    return (
      <FormProvider {...form}>
        <Grid>
          <Case title="TextField: пустое, обязательное">
            <FormTextField
              name="tfEmpty"
              label="Лейбл"
              placeholder="Плейсхолдер"
              required
            />
          </Case>
          <Case title="TextField: заполненное">
            <FormTextField name="tfFilled" label="Лейбл" />
          </Case>
          <Case title="TextField: в фокусе, видна кнопка очистки">
            <FormTextField name="tfFocused" label="Лейбл" />
          </Case>
          <Case title="TextField: ошибка">
            <FormTextField name="tfError" label="Лейбл" required />
          </Case>
          <Case title="TextField: disabled">
            <FormTextField name="tfDisabled" label="Лейбл" disabled />
          </Case>
          <Case title="TextField: readOnly">
            <FormTextField name="tfReadOnly" label="Лейбл" readOnly />
          </Case>
          <Case title="TextField: длинное значение">
            <FormTextField name="tfLong" label="Лейбл" />
          </Case>
          <Case title="TextArea: пустое">
            <FormTextArea
              name="taEmpty"
              label="Лейбл"
              placeholder="Плейсхолдер"
            />
          </Case>
          <Case
            title="TextArea: заполненное, наведение на «Очистить»"
            testId="textarea-hover"
          >
            <FormTextArea name="taFilled" label="Лейбл" />
          </Case>
          <Case title="TextArea: превышен лимит символов">
            <FormTextArea
              name="taOverLimit"
              label="Лейбл"
              options={{ maxLength: 10 }}
            />
          </Case>
          <Case title="TextArea: ошибка">
            <FormTextArea name="taError" label="Лейбл" required />
          </Case>
          <Case title="TextArea: disabled">
            <FormTextArea name="taDisabled" label="Лейбл" disabled />
          </Case>
          <Case title="TextArea: readOnly">
            <FormTextArea name="taReadOnly" label="Лейбл" readOnly />
          </Case>
          <Case title="TextArea: без кнопки очистки">
            <FormTextArea
              name="taNoClear"
              label="Лейбл"
              showClearButton={false}
            />
          </Case>
        </Grid>
      </FormProvider>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const focused = canvasElement.querySelector<HTMLInputElement>(
      'input[name="tfFocused"]',
    );
    await expect(focused).not.toBeNull();
    // Фокус без клика: указатель дальше наводится на другую кнопку
    focused?.focus();
    const clearButton = within(canvas.getByTestId('textarea-hover')).getByRole(
      'button',
      { name: 'Очистить' },
    );
    await userEvent.hover(clearButton);
    await waitFor(() => expect(focused).toHaveFocus());
  },
};

export const Pickers: Story = {
  name: 'Выбор значений',
  render: function PickersRender() {
    const form = useForm({
      defaultValues: {
        select: 'north_america',
        selectEmpty: '',
        selectMulti: ['north_america', 'paris'],
        selectError: '',
        selectDisabled: 'north_america',
        combobox: 'north_america',
        comboboxMulti: ['north_america', 'paris'],
        comboboxNarrow: ['north_america', 'paris', 'brazil'],
        comboboxError: '',
        comboboxReadOnly: ['north_america', 'paris'],
        date: '05.05.2024',
        dateEmpty: '',
        dateError: '',
        dateDisabled: '05.05.2024',
        range: { dateFrom: '05.05.2024', dateTo: '07.05.2024' },
        rangeEmpty: { dateFrom: '', dateTo: '' },
      },
    });
    useFieldErrors(form, ['selectError', 'comboboxError', 'dateError']);

    return (
      <FormProvider {...form}>
        <Grid>
          <Case title="Select: значение, на всю ширину">
            <FormSelect name="select" label="Лейбл" items={items} />
          </Case>
          <Case title="Select: пустой">
            <FormSelect
              name="selectEmpty"
              label="Лейбл"
              placeholder="Плейсхолдер"
              items={items}
            />
          </Case>
          <Case title="Select: несколько значений">
            <FormSelect
              name="selectMulti"
              label="Лейбл"
              multiselect
              items={items}
            />
          </Case>
          <Case title="Select: ошибка">
            <FormSelect
              name="selectError"
              label="Лейбл"
              items={items}
              required
            />
          </Case>
          <Case title="Select: disabled">
            <FormSelect
              name="selectDisabled"
              label="Лейбл"
              items={items}
              disabled
            />
          </Case>
          <Case title="Combobox: значение">
            <FormCombobox name="combobox" label="Лейбл" items={items} />
          </Case>
          <Case title="Combobox: чипы, текст поля скрыт">
            <FormCombobox
              name="comboboxMulti"
              label="Лейбл"
              multiple
              items={items}
            />
          </Case>
          <Case title="Combobox: чипы в узком поле">
            <div style={{ width: 200 }}>
              <FormCombobox
                name="comboboxNarrow"
                label="Лейбл"
                multiple
                items={items}
              />
            </div>
          </Case>
          <Case title="Combobox: ошибка">
            <FormCombobox
              name="comboboxError"
              label="Лейбл"
              items={items}
              required
            />
          </Case>
          <Case title="Combobox: readOnly с чипами">
            <FormCombobox
              name="comboboxReadOnly"
              label="Лейбл"
              multiple
              items={items}
              readOnly
            />
          </Case>
          <Case title="DatePicker: значение, на всю ширину">
            <FormDatePicker name="date" label="Лейбл" />
          </Case>
          <Case title="DatePicker: пустой">
            <FormDatePicker name="dateEmpty" label="Лейбл" />
          </Case>
          <Case title="DatePicker: ошибка">
            <FormDatePicker name="dateError" label="Лейбл" required />
          </Case>
          <Case title="DatePicker: disabled">
            <FormDatePicker name="dateDisabled" label="Лейбл" disabled />
          </Case>
          <Case title="DatePickerRange: значение, на всю ширину">
            <FormDatePickerRange name="range" label="Лейбл" size="s" />
          </Case>
          <Case title="DatePickerRange: пустой">
            <FormDatePickerRange name="rangeEmpty" label="Лейбл" size="s" />
          </Case>
        </Grid>
      </FormProvider>
    );
  },
};

const segmentItems = [
  { label: 'Черновик', value: 'draft', view: 'secondary', size: 's' },
  { label: 'Готов', value: 'ready', view: 'secondary', size: 's' },
  { label: 'Подписан', value: 'signed', view: 'secondary', size: 's' },
] as const;

export const Choices: Story = {
  name: 'Радио и сегменты',
  render: function ChoicesRender() {
    const form = useForm({
      defaultValues: {
        radioColumn: 'male',
        radioRow: 'female',
        radioError: '',
        radioDisabled: 'male',
        segment: ['ready'],
        segmentMulti: ['draft', 'signed'],
        segmentError: [] as string[],
        segmentNoLabel: ['draft'],
      },
    });
    useFieldErrors(form, ['radioError', 'segmentError']);

    return (
      <FormProvider {...form}>
        <Grid>
          <Case title="RadioGroup: колонка, обязательное">
            <FormRadioGroup
              name="radioColumn"
              label="Лейбл группы"
              hintText="Подсказка"
              options={{ required: true }}
            >
              <FormRadiobox value="male" label="Мужской" size="m" />
              <FormRadiobox value="female" label="Женский" size="m" />
            </FormRadioGroup>
          </Case>
          <Case title="RadioGroup: строка">
            <FormRadioGroup
              name="radioRow"
              label="Лейбл группы"
              radioGroupMode="row"
            >
              <FormRadiobox value="male" label="Мужской" size="m" />
              <FormRadiobox value="female" label="Женский" size="m" />
            </FormRadioGroup>
          </Case>
          <Case title="RadioGroup: ошибка, без лейбла">
            <FormRadioGroup name="radioError" radioGroupMode="row">
              <FormRadiobox value="male" label="Мужской" size="m" />
              <FormRadiobox value="female" label="Женский" size="m" />
            </FormRadioGroup>
          </Case>
          <Case title="RadioGroup: disabled">
            <FormRadioGroup name="radioDisabled" label="Лейбл группы">
              <FormRadiobox value="male" label="Мужской" size="m" disabled />
              <FormRadiobox value="female" label="Женский" size="m" disabled />
            </FormRadioGroup>
          </Case>
          <Case title="SegmentGroup: лейбл и подпись">
            <FormSegmentGroup
              name="segment"
              label="Статус документа"
              titleCaption="Выберите один"
              hintText="Подсказка"
              size="s"
              hasBackground
              stretch
              pilled
              items={[...segmentItems]}
            />
          </Case>
          <Case title="SegmentGroup: несколько значений">
            <FormSegmentGroup
              name="segmentMulti"
              label="Статус документа"
              selectionMode="multiple"
              size="s"
              hasBackground
              items={[...segmentItems]}
            />
          </Case>
          <Case title="SegmentGroup: ошибка">
            <FormSegmentGroup
              name="segmentError"
              label="Статус документа"
              size="s"
              items={[...segmentItems]}
            />
          </Case>
          <Case title="SegmentGroup: без лейбла">
            <FormSegmentGroup
              name="segmentNoLabel"
              size="s"
              hasBackground
              items={[...segmentItems]}
            />
          </Case>
        </Grid>
      </FormProvider>
    );
  },
};
