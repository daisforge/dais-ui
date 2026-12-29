import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  GridDND,
  type GridDNDItemConfig,
  type GridDNDItems,
} from '@ui-kit/components/GridDND';
import { BodyS } from '@ui-kit/components/Typography';
import React from 'react';
import { expect, fireEvent, waitFor } from 'storybook/test';

// Перетаскивание в GridDND: плейсхолдер, рамка и тень перетаскиваемой
// карточки. Эталон для переноса стилей со styled-components на CSS Modules:
// статичные stories этих состояний не показывают
const meta: Meta<typeof GridDND> = {
  title: 'Organisms/GridDND/Визуальные тесты',
  tags: ['!autodocs'],
  component: GridDND,
};

export default meta;

type Story = StoryObj<typeof GridDND>;

const items: GridDNDItems[] = [
  { id: 'w1', type: 's' },
  { id: 'w2', type: 's' },
  { id: 'w3', type: 'm' },
];

const renderItem = (item: GridDNDItemConfig) => (
  <GridDND.ItemWrapper item={item}>
    <div style={{ padding: 16 }}>
      <BodyS>Карточка {item.id}</BodyS>
    </div>
  </GridDND.ItemWrapper>
);

export const Dragging: Story = {
  name: 'Перетаскивание',
  parameters: { screenshot: { keepState: true } },
  render: () => (
    <div style={{ width: 1200 }}>
      <GridDND
        items={items}
        isDraggable
        compactType="horizontal"
        // eslint-disable-next-line @eslint-react/jsx-no-children-prop
        children={renderItem}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const handle = await waitFor(() => {
      const element = canvasElement.querySelector<HTMLElement>(
        '.grid-dnd__drag-handle',
      );
      expect(element).not.toBeNull();
      return element as HTMLElement;
    });
    const { left, top } = handle.getBoundingClientRect();
    const start = { clientX: left + 20, clientY: top + 20 };
    // Зажимаем карточку и ведём её вправо без отпускания: react-draggable
    // слушает движение мыши на документе, плейсхолдер остаётся на месте
    // Между событиями ждём кадр: react-grid-layout начинает перетаскивание
    // через обновление состояния, и движение до него отклоняется
    const nextFrame = () =>
      new Promise((resolve) => {
        requestAnimationFrame(resolve);
      });
    fireEvent.mouseDown(handle, { ...start, button: 0 });
    await nextFrame();
    const { ownerDocument } = canvasElement;
    for (let step = 1; step <= 10; step += 1) {
      // Шаги последовательны: каждый зависит от отрисовки предыдущего
      await nextFrame();
      fireEvent.mouseMove(ownerDocument, {
        clientX: start.clientX + step * 40,
        clientY: start.clientY + step * 4,
      });
    }
    await waitFor(() =>
      expect(
        canvasElement.querySelector('.react-grid-placeholder'),
      ).not.toBeNull(),
    );
  },
};
