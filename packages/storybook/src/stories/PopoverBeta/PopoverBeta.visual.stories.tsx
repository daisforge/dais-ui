/**
 * Скриншотные тесты PopoverBeta. Это реэкспорт Popover из sdds-finai/beta:
 * в plasma-new-hope 0.392–0.397 окно обрезало содержимое (исправлено в 0.398),
 * stories ловят повторение при обновлении.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { PopoverBeta } from '@ui-kit/components/PopoverBeta';
import { Select } from '@ui-kit/components/Select';
import React, { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Локальные компоненты/PopoverBeta/Визуальные тесты',
  tags: ['!autodocs'],
  // Снимается область story, а не страница: окно из второй story уходит за
  // край экрана и делает страницу шире.
  parameters: { screenshot: { keepState: true } },
};

export default meta;

type Story = StoryObj;

const items = Array.from({ length: 8 }, (_, i) => ({
  value: `v${i}`,
  label: `Вариант ${i + 1}`,
}));

const SelectInside = () => {
  const [value, setValue] = useState('v0');

  return (
    <div style={{ padding: 40, height: 520 }}>
      <PopoverBeta
        opened
        placement="bottom-start"
        target={<Button text="Фильтр" />}
      >
        <div data-testid="popover-content" style={{ width: 240 }}>
          <Select
            label="Статус"
            value={value}
            onChange={setValue}
            items={items}
          />
        </div>
      </PopoverBeta>
    </div>
  );
};

/** Список Select без портала выходит за границы окна и остаётся видимым. */
export const NestedSelect: Story = {
  name: 'Вложенный Select без портала',
  render: () => <SelectInside />,
  play: async ({ canvasElement }) => {
    const document = canvasElement.ownerDocument;
    const page = within(document.body);

    await userEvent.click(await page.findByRole('combobox'));
    const lastOption = await page.findByText('Вариант 8');

    await waitFor(() => {
      const option = lastOption.getBoundingClientRect();
      const content = page
        .getByTestId('popover-content')
        .getBoundingClientRect();

      // Пункт лежит ниже содержимого окна и при этом достижим указателем:
      // обрезанный `overflow` элемент `elementFromPoint` не вернул бы.
      expect(option.top).toBeGreaterThan(content.bottom);
      expect(
        lastOption.contains(
          document.elementFromPoint(
            option.left + option.width / 2,
            option.top + option.height / 2,
          ),
        ),
      ).toBe(true);
    });
  },
};

/** Окно у правого края не становится уже содержимого фиксированной ширины. */
export const WideContentAtEdge: Story = {
  name: 'Широкое содержимое у края',
  render: () => (
    <div style={{ padding: 40, height: 200, display: 'flex' }}>
      <div style={{ marginLeft: 'auto', marginRight: 300 }}>
        <PopoverBeta
          opened
          placement="bottom-start"
          target={<Button text="Открыть" />}
        >
          <div data-testid="popover-content" style={{ width: 600 }}>
            <Button text="Содержимое шириной 600px" stretching="filled" />
          </div>
        </PopoverBeta>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const content = await page.findByTestId('popover-content');

    await waitFor(() => {
      const popoverWindow = content.parentElement?.parentElement;
      expect(
        popoverWindow?.getBoundingClientRect().width,
      ).toBeGreaterThanOrEqual(600);
    });
  },
};
