import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { datePickerClasses } from '@ui-kit/components/DatePicker';
import { Flow } from '@ui-kit/components/Flow';
import { ModalDF, modalDFClassNames } from '@ui-kit/components/ModalDF';
import { s } from '@ui-kit/constants';
import { FormDatePickerRange } from '@ui-kit/formComponents/FormDatePickers/FormDatePickerRange';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { expect, userEvent, waitFor, within } from 'storybook/test';

function PeriodModalExample({
  stretchField,
  calendarInPortal,
}: {
  stretchField?: boolean;
  calendarInPortal?: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const close = () => setOpened(false);
  const portal = calendarInPortal ? 'registry-calendar-portal' : undefined;
  const form = useForm({
    defaultValues: { period: { dateFrom: '', dateTo: '' } },
  });

  return (
    <div style={{ minHeight: 'calc(100vh - 2rem)' }}>
      <Button onClick={() => setOpened(true)}>Выбрать период</Button>
      <FormProvider {...form}>
        <ModalDF
          opened={opened}
          onClose={close}
          focusTrapSelectors={portal ? [`#${portal}`] : undefined}
        >
          <ModalDF.Main style={{ width: 'min(540px, calc(100vw - 64px))' }}>
            <ModalDF.Header title="Выберите период формирования реестра" />
            <ModalDF.Content>
              <FormDatePickerRange
                name="period"
                size="s"
                className="registry-period-field"
                stretchField={stretchField}
                portal={portal}
                zIndex={portal ? '10001' : undefined}
                renderFromDate={new Date(2024, 5, 15)}
                firstPlaceholder="ДД.ММ.ГГ"
                secondPlaceholder="ДД.ММ.ГГ"
              />
            </ModalDF.Content>
            <ModalDF.Footer
              rightBlock={
                <Flow mainAxisGap={s.x4}>
                  <Button size="s" view="secondary" onClick={close}>
                    Отменить
                  </Button>
                  <Button size="s" view="accent">
                    Сформировать
                  </Button>
                </Flow>
              }
            />
          </ModalDF.Main>
        </ModalDF>
      </FormProvider>
    </div>
  );
}

const source = `
import { Button, Flow, FormDatePickerRange, ModalDF, s } from '@daisforge/ui';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

${getFuncAsString(
  'packages/storybook/src/stories/ModalDF/ModalDF.DatePickerRange.stories.tsx',
  'PeriodModalExample',
)}
`;

const meta = {
  title: 'Локальные компоненты/ModalDF/Выбор периода',
  component: PeriodModalExample,
  tags: ['!autodocs'],
  ...storySourceDoc({ code: source, previewSource: 'shown' }),
} satisfies Meta<typeof PeriodModalExample>;

export default meta;

type Story = StoryObj<typeof meta>;

async function openPeriodModal(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole('button', { name: 'Выбрать период' }));

  const page = within(canvasElement.ownerDocument.body);
  await page.findByRole('heading', {
    name: 'Выберите период формирования реестра',
  });
  return page;
}

async function expectUnclippedOutline(button: HTMLElement) {
  const main = button.closest(`.${modalDFClassNames.main}`);
  if (!main) throw new Error('Не найдена основная колонка модального окна');

  const { overflowX, overflowY } = getComputedStyle(main);
  const outline = getComputedStyle(button, '::before');
  const extent =
    parseFloat(outline.outlineWidth) + parseFloat(outline.outlineOffset);
  const box = button.getBoundingClientRect();
  const boundary = main.getBoundingClientRect();

  await expect(
    overflowX === 'visible' ||
      (box.left - extent >= boundary.left &&
        box.right + extent <= boundary.right),
    'Обводка видна по горизонтали',
  ).toBe(true);
  await expect(
    overflowY === 'visible' ||
      (box.top - extent >= boundary.top &&
        box.bottom + extent <= boundary.bottom),
    'Обводка видна по вертикали',
  ).toBe(true);
}

function getRangeGeometry(input: HTMLElement) {
  const root = input.closest(`.${datePickerClasses.datePickerRoot}`);
  const field = root?.querySelector(
    '[class*="__FloatingTarget"]',
  )?.firstElementChild;
  const parent = root?.closest(`.${modalDFClassNames.content}`);

  if (!field || !parent)
    throw new Error('Не найдены поле диапазона и его контейнер');

  return {
    field: Math.round(field.getBoundingClientRect().width),
    parent: Math.round(parent.getBoundingClientRect().width),
  };
}

export const FieldWidth: Story = {
  name: 'Ширина поля внутри Content',
  play: async ({ canvasElement }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');
    const { field, parent } = getRangeGeometry(startDate);

    await expect(field).toBeLessThan(parent);
  },
};

export const StretchedField: Story = {
  name: 'Поле на всю ширину',
  args: { stretchField: true },
  play: async ({ canvasElement }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');
    const { field, parent } = getRangeGeometry(startDate);

    await expect(field).toBe(parent);
    await expect(
      startDate.closest(`.${datePickerClasses.datePickerRoot}`),
    ).toHaveClass('registry-period-field');
  },
};

export const FooterFocus: Story = {
  name: 'Фокус на кнопке в футере',
  play: async ({ canvasElement }) => {
    const page = await openPeriodModal(canvasElement);
    const close = page.getByRole('button', { name: 'Закрыть' });
    const cancel = page.getByRole('button', { name: 'Отменить' });
    const startDate = page.getAllByRole('textbox')[0];
    if (!startDate) throw new Error('Не найдено первое поле даты');

    startDate.focus();
    await userEvent.tab({ shift: true });
    await expect(close).toHaveFocus();
    await expectUnclippedOutline(close);

    page.getByRole('button', { name: 'Сформировать' }).focus();
    await userEvent.tab({ shift: true });
    await expect(cancel).toHaveFocus();
    await expectUnclippedOutline(cancel);
  },
};

export const CalendarInsideContent: Story = {
  name: 'Календарь в портале',
  args: { stretchField: true, calendarInPortal: true },
  play: async ({ canvasElement }) => {
    const page = await openPeriodModal(canvasElement);
    const [startDate] = page.getAllByRole('textbox');
    if (!startDate) throw new Error('Не найдено первое поле даты');

    await userEvent.click(startDate);
    await userEvent.keyboard(' ');
    const grids = await page.findAllByRole('grid');
    await expect(grids).toHaveLength(2);
    const [firstGrid] = grids;
    if (!firstGrid) throw new Error('Не найдена сетка календаря');

    const calendarRoot = firstGrid.closest(
      `.${datePickerClasses.datePickerRoot}`,
    );
    await expect(calendarRoot).not.toHaveClass(
      datePickerClasses.datePickerstretched,
    );
    await waitFor(async () => {
      const { x, y, width, height } = firstGrid.getBoundingClientRect();
      const hit = firstGrid.ownerDocument.elementFromPoint(
        x + width / 2,
        y + height / 2,
      );
      await expect(
        firstGrid.contains(hit),
        'Сетка календаря доступна для клика',
      ).toBe(true);
    });
  },
};
