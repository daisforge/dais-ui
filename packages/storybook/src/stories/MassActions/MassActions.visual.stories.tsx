import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import {
  ANIMATION_COMPLETE_DELAY,
  MassActions,
  MassActionsButton,
  type MassActionsButtonProps,
  type MassActionsProps,
} from '@ui-kit/components/MassActions';
import { BodyXS } from '@ui-kit/components/Typography';
import { IconPlasma } from '@ui-kit/icons';
import React, { type ReactNode, type RefObject, useRef } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

// Панель MassActions в разных состояниях: эталон для переноса стилей со
// styled-components на CSS Modules. Существующие stories показывают панель
// только с одной кнопкой, без компрессии, свёрнутого вида и меню «Ещё»
const meta: Meta<MassActionsProps> = {
  title: 'Organisms/MassActions/Визуальные тесты',
  tags: ['!autodocs'],
  component: MassActions,
};

export default meta;

type Story = StoryObj<MassActionsProps>;

const Frame = ({
  id,
  title,
  width = 900,
  renderPanel,
}: {
  id: string;
  title: string;
  width?: number;
  renderPanel: (ref: RefObject<HTMLDivElement>) => ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <BodyXS>{title}</BodyXS>
      <div
        ref={ref}
        // Панель — единственный дочерний элемент рамки: по атрибуту play
        // находит панели и ждёт их появления
        data-mass-actions-frame={id}
        style={{
          position: 'relative',
          width,
          height: 88,
          border: '1px dashed gray',
        }}
      >
        {renderPanel(ref)}
      </div>
    </div>
  );
};

const counter = (
  <MassActions.Counter
    selectedCount={3}
    showCheckbox
    checked={false}
    indeterminate
  />
);

// Массивы на уровне модуля: панель пересчитывает компрессию при смене
// ссылки на кнопки
const viewButtons: MassActionsButtonProps[] = [
  { type: 'button', text: 'Экспорт', view: 'secondary' },
  { type: 'button', text: 'Отправить', view: 'accent' },
  { text: 'Ссылка' },
  { text: 'Ссылка с иконкой', contentLeft: <IconPlasma size="xs" /> },
  { type: 'button', text: 'Недоступно', view: 'secondary', disabled: true },
];

const manyButtons: MassActionsButtonProps[] = [
  { type: 'button', text: 'Экспорт', view: 'secondary' },
  { type: 'button', text: 'Копировать', view: 'secondary' },
  { type: 'button', text: 'Недоступно', view: 'secondary', disabled: true },
  {
    type: 'button',
    text: 'Переместить',
    view: 'secondary',
    dropdown: {
      items: [
        { value: 'folder', label: 'В папку' },
        { value: 'archive', label: 'В архив' },
      ],
    },
  },
  { type: 'button', text: 'Отправить', view: 'accent' },
];

const dropdownItems = [
  { value: 'pdf', label: 'PDF' },
  { value: 'xlsx', label: 'XLSX' },
];

const dropdownButtons: MassActionsButtonProps[] = [
  {
    type: 'button',
    text: 'Очень длинная подпись действия с выпадающим меню',
    view: 'secondary',
    contentLeft: <IconPlasma size="xs" />,
    dropdown: { items: dropdownItems },
  },
  { text: 'Ссылка с меню', dropdown: { items: dropdownItems } },
];

const getPanels = (canvasElement: HTMLElement) =>
  Array.from(
    canvasElement.querySelectorAll<HTMLElement>(
      '[data-mass-actions-frame] > *',
    ),
  );

const getPanel = (canvasElement: HTMLElement, id: string) => {
  const panel = canvasElement.querySelector<HTMLElement>(
    `[data-mass-actions-frame="${id}"] > *`,
  );
  expect(panel).not.toBeNull();
  return panel as HTMLElement;
};

const waitAnimationsFinished = (document: Document) =>
  waitFor(() =>
    expect(
      document
        .getAnimations()
        .some(
          (animation) =>
            animation.playState === 'running' &&
            Number.isFinite(animation.effect?.getComputedTiming().endTime),
        ),
    ).toBe(false),
  );

// Панель появляется после задержки на расчёт компрессии и переходом
// opacity; позиция уточняется таймерами. Ждём, пока все панели видны и
// переходы закончились
const waitPanelsShown = async (canvasElement: HTMLElement, count: number) => {
  await waitFor(
    () => {
      const panels = getPanels(canvasElement);
      expect(panels).toHaveLength(count);
      panels.forEach((panel) =>
        expect(getComputedStyle(panel).opacity).toBe('1'),
      );
    },
    { timeout: 3000 },
  );
  await waitAnimationsFinished(canvasElement.ownerDocument);
};

const waitPositionRefined = () =>
  new Promise((resolve) => {
    setTimeout(resolve, ANIMATION_COMPLETE_DELAY + 100);
  });

// Кнопка сворачивания — последняя в содержимом панели
const clickCollapse = async (canvasElement: HTMLElement, id: string) => {
  const button = getPanel(
    canvasElement,
    id,
  ).firstElementChild?.lastElementChild?.querySelector('button');
  expect(button).toBeTruthy();
  await userEvent.click(button as HTMLButtonElement);
};

export const States: Story = {
  name: 'Состояния панели',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Frame
        id="views"
        title="Button secondary и accent, LinkButton с иконкой и без, disabled"
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            leftSection={counter}
            buttons={viewButtons}
          />
        )}
      />
      <Frame
        id="narrow"
        title="Узкий контейнер: часть кнопок в меню «Ещё»"
        width={460}
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            leftSection={counter}
            buttons={manyButtons}
          />
        )}
      />
      <Frame
        id="xs"
        title='size="xs": уменьшенные отступы, кнопки xxs'
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            size="xs"
            leftSection={counter}
            buttons={viewButtons}
          />
        )}
      />
      <Frame
        id="collapsed"
        title="Свёрнута кнопкой сворачивания"
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            leftSection={counter}
            buttons={viewButtons}
          />
        )}
      />
      <Frame
        id="collapsed-xs"
        title='Свёрнута, size="xs"'
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            size="xs"
            leftSection={counter}
            buttons={viewButtons}
          />
        )}
      />
      <Frame
        id="dropdown"
        title="Кнопки с dropdown, длинная подпись, middleSection, bottom=4"
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            bottom={4}
            leftSection={counter}
            middleSection={<Button size="s" view="clear" text="Сбросить всё" />}
            buttons={dropdownButtons}
          />
        )}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <BodyXS>
          MassActionsButton отдельно: устаревший buttonStyles, без подписи,
          style
        </BodyXS>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MassActionsButton
            type="button"
            view="secondary"
            text="buttonStyles у Button"
            showLabel
            buttonStyles={{ minWidth: '260px', textTransform: 'uppercase' }}
          />
          <MassActionsButton
            text="buttonStyles у LinkButton"
            showLabel
            buttonStyles={{ paddingInline: '24px' }}
          />
          <MassActionsButton
            type="button"
            view="secondary"
            text="Скрыта без showLabel"
            contentLeft={<IconPlasma size="xs" />}
          />
          <MassActionsButton
            text="Ссылка со style"
            showLabel
            style={{ opacity: 0.5 }}
          />
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await waitPanelsShown(canvasElement, 6);
    await clickCollapse(canvasElement, 'collapsed');
    await clickCollapse(canvasElement, 'collapsed-xs');
    await waitPositionRefined();
    await waitAnimationsFinished(canvasElement.ownerDocument);
  },
};

export const OpenedMoreMenu: Story = {
  name: 'Открытое меню «Ещё»',
  parameters: { screenshot: { capture: 'page', keepState: true } },
  render: () => (
    <div style={{ paddingTop: 200 }}>
      <Frame
        id="more"
        title="Узкий контейнер, меню скрытых кнопок открыто"
        width={460}
        renderPanel={(ref) => (
          <MassActions
            containerRef={ref}
            selectedCount={3}
            leftSection={counter}
            buttons={manyButtons}
          />
        )}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await waitPanelsShown(canvasElement, 1);
    const panel = getPanel(canvasElement, 'more');
    // Кнопка «Ещё» — первая видимая кнопка панели без подписи (вторая —
    // сворачивание). Кнопки для измерения ширины вынесены за левый край
    const more = await waitFor(() => {
      const button = Array.from(panel.querySelectorAll('button')).find(
        (element) =>
          !element.textContent?.trim() &&
          element.getBoundingClientRect().left >= 0,
      );
      expect(button).toBeTruthy();
      return button as HTMLButtonElement;
    });
    await userEvent.click(more);
    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(page.getAllByRole('option')[0]).toBeVisible());
    await waitAnimationsFinished(canvasElement.ownerDocument);
  },
};
