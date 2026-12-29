import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Flow } from '@ui-kit/components/Flow';
import { ModalDFConfirmation } from '@ui-kit/components/ModalDFConfirmation';
import { s } from '@ui-kit/constants';
import { IconPlasma } from '@ui-kit/icons';
import React from 'react';

// Открытое окно ModalDFConfirmation: эталон для переноса стилей со
// styled-components на CSS Modules. Окна перекрывают друг друга, поэтому
// состояние — отдельной story, а не сеткой
const meta: Meta<typeof ModalDFConfirmation> = {
  title: 'Organisms/ModalDFConfirmation/Визуальные тесты',
  tags: ['!autodocs'],
  component: ModalDFConfirmation,
  parameters: { screenshot: { capture: 'page' } },
};

export default meta;

type Story = StoryObj<typeof ModalDFConfirmation>;

const content = {
  header: 'Удалить документ?',
  body: 'Документ будет удалён без возможности восстановления',
  mainButton: { text: 'Удалить' },
  secondaryButton: { text: 'Отмена' },
};

export const ViewWithIcon: Story = {
  name: 'Вариант с иконкой',
  render: () => (
    <ModalDFConfirmation
      opened
      onClose={() => {}}
      view="negative"
      icon={<IconPlasma />}
      contentContainerProps={{ css: { maxWidth: '500px' } }}
      content={content}
    />
  ),
};

export const ViewWithoutIcon: Story = {
  name: 'Вариант без иконки',
  render: () => (
    <ModalDFConfirmation
      opened
      onClose={() => {}}
      view="positive"
      contentContainerProps={{ css: { maxWidth: '500px' } }}
      content={content}
    />
  ),
};

export const WithoutViewCustomFooter: Story = {
  name: 'Без варианта, свой футер',
  render: () => (
    <ModalDFConfirmation
      opened
      onClose={() => {}}
      content={{
        header: 'Заголовок модального окна',
        body: 'Свой футер с кнопками разного вида',
        footer: (
          <ModalDFConfirmation.Footer
            leftBlock={<Button size="s" text="Кнопка" view="clear" />}
            rightBlock={
              <Flow mainAxisGap={s.x4}>
                <Button size="s" view="secondary" text="Кнопка 2" />
                <Button size="s" view="accent" text="Кнопка 1" />
              </Flow>
            }
          />
        ),
      }}
    />
  ),
};
