import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import type { ItemOrGroup } from '@ui-kit/components/ListOfFilters';
import { SegmentGroup, SegmentProvider } from '@ui-kit/components/Segment';
import { TextFieldSearch } from '@ui-kit/components/TextField';
import { BodyS, BodyXS } from '@ui-kit/components/Typography';
import { FiltersActions } from '@ui-kit/layouts/FiltersActions';
import { backgroundPrimary } from '@ui-kit/tokens';
import React, { type ReactNode, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

// Состояния FiltersActions на одном снимке: эталон для переноса стилей со
// styled-components на CSS Modules
const meta: Meta<typeof FiltersActions> = {
  title: 'Layout Organisms/FiltersActions/Визуальные тесты',
  tags: ['!autodocs'],
  component: FiltersActions,
};

export default meta;

type Story = StoryObj<typeof FiltersActions>;

const Case = ({
  title,
  width,
  children,
}: {
  title: string;
  width?: number;
  children: ReactNode;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width }}>
    <BodyXS>{title}</BodyXS>
    {children}
  </div>
);

const LONG_LABEL = 'Очень длинная подпись, которая не помещается в строку';

const noop = () => {};

export const States: Story = {
  name: 'Состояния',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 16,
        width: 1000,
        backgroundColor: backgroundPrimary,
      }}
    >
      <Case title="Табы: выбранный, обычный, disabled, длинная подпись; блок кнопок справа">
        <FiltersActions
          mainBlock={
            <FiltersActions.Tabs>
              <FiltersActions.TabItem selected>
                Выбранный
              </FiltersActions.TabItem>
              <FiltersActions.TabItem>Обычный</FiltersActions.TabItem>
              <FiltersActions.TabItem disabled>Disabled</FiltersActions.TabItem>
              <FiltersActions.TabItem>{LONG_LABEL}</FiltersActions.TabItem>
            </FiltersActions.Tabs>
          }
          activeButtonsBlock={
            <>
              <Button size="s" view="secondary" text="Согласовать" />
              <Button size="s" view="accent" text="Создать" />
            </>
          }
        />
      </Case>

      <Case title="Сегменты: выбранный и disabled; кнопка фильтров с индикатором; сброс виден">
        <SegmentProvider defaultSelected={['s1']}>
          <FiltersActions
            mainBlock={
              <>
                <SegmentGroup hasBackground size="xs">
                  <FiltersActions.SegmentItem value="s1" label="Выбранный" />
                  <FiltersActions.SegmentItem value="s2" label="Обычный" />
                  <FiltersActions.SegmentItem
                    value="s3"
                    label="Disabled"
                    disabled
                  />
                </SegmentGroup>
                <FiltersActions.FiltersButton redSquare />
                <FiltersActions.ResetAllFiltersButton isVisible />
              </>
            }
          />
        </SegmentProvider>
      </Case>

      <Case title="Кнопка фильтров: по умолчанию, счётчик в тексте, только иконка, иконка с индикатором, disabled, xs; сброс скрыт (место занято)">
        <FiltersActions
          mainBlock={
            <>
              <FiltersActions.FiltersButton />
              <FiltersActions.FiltersButton redSquare>
                Фильтры (3)
              </FiltersActions.FiltersButton>
              <FiltersActions.FiltersButton hideLabel />
              <FiltersActions.FiltersButton hideLabel redSquare />
              <FiltersActions.FiltersButton disabled />
              <FiltersActions.FiltersButton size="xs" iconSize="xs" />
              <FiltersActions.ResetAllFiltersButton isVisible={false} />
              <BodyXS>после скрытого сброса</BodyXS>
            </>
          }
        />
      </Case>

      <Case title='mainBlockElementsWidth="200px 30% auto" и пустой activeButtonsBlock (блок скрыт)'>
        <FiltersActions
          mainBlockElementsWidth="200px 30% auto"
          mainBlock={
            <>
              <TextFieldSearch placeholder="200px" size="s" />
              <TextFieldSearch placeholder="30%" size="s" />
              <FiltersActions.FiltersButton />
            </>
          }
          // Пустой массив — истинное значение без содержимого: блок кнопок
          // рендерится пустым и прячется правилом :empty
          activeButtonsBlock={[]}
        />
      </Case>

      <Case title="$css: у mainBlockProps не перекрывает gap и выравнивание, у Tabs перекрывает отрицательный отступ">
        <FiltersActions
          mainBlockProps={{
            $css: { gap: '24px', alignItems: 'flex-end' },
          }}
          mainBlock={
            <>
              <FiltersActions.Tabs $css={{ margin: 0 }}>
                <FiltersActions.TabItem selected>Таб 1</FiltersActions.TabItem>
                <FiltersActions.TabItem>Таб 2</FiltersActions.TabItem>
              </FiltersActions.Tabs>
              <FiltersActions.FiltersButton />
            </>
          }
          activeButtonsBlock={
            <Button size="s" view="secondary" text="Кнопка" />
          }
        />
      </Case>

      <Case title="Узкий контейнер 360px, длинные подписи" width={360}>
        <FiltersActions
          mainBlock={
            <>
              <FiltersActions.Tabs>
                <FiltersActions.TabItem selected>
                  {LONG_LABEL}
                </FiltersActions.TabItem>
                <FiltersActions.TabItem>Таб</FiltersActions.TabItem>
              </FiltersActions.Tabs>
              <FiltersActions.FiltersButton redSquare>
                {LONG_LABEL}
              </FiltersActions.FiltersButton>
            </>
          }
          activeButtonsBlock={<Button size="s" view="accent" text="Создать" />}
        />
      </Case>
    </div>
  ),
};

const popoverContent = (
  <>
    <BodyS>Первая строка содержимого</BodyS>
    <BodyS>Вторая строка содержимого</BodyS>
    <BodyS>Третья строка содержимого</BodyS>
  </>
);

const groupedFilters: ItemOrGroup[] = [
  { id: 'single', label: 'Одиночный фильтр', onClick: noop },
  {
    groupId: 'blocks',
    groupLabel: 'Блок',
    items: ['Первый', 'Второй', 'Третий', 'Четвёртый'].map((label) => ({
      id: label,
      label,
      onClick: noop,
    })),
  },
];

// Поповеры открыты через state, без клика. Ловушка фокуса выключена: иначе
// фокус и каретка попадают в поле поиска и делают снимок нестабильным.
// Колонки подобраны под viewport 1440px: поповеры раскрываются вниз-вправо от
// таргета и не перекрывают ни друг друга, ни чипы с тултипом слева. Ширина
// поповера без ресайза зависит от содержимого, поэтому заголовок короткий
export const PopoverAndTooltip: Story = {
  name: 'Открытые поповеры фильтров и тултип группы',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: function PopoverAndTooltipRender() {
    const resizableState = useState(true);
    const fixedState = useState(true);
    const [search, setSearch] = useState('');

    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '400px 380px 380px',
          gap: 16,
          padding: 16,
          alignItems: 'start',
        }}
      >
        <Case title="Группа фильтров: тултип со списком по наведению на +2">
          <FiltersActions
            mainBlock={<FiltersActions.FiltersButton />}
            listOfFilters={
              <FiltersActions.ListOfFilters
                chipPresentation="legacy"
                opened
                items={groupedFilters}
                clearAll={noop}
              />
            }
          />
        </Case>
        <Case title="С ресайзом: подзаголовок, поиск, футер, индикатор">
          <FiltersActions
            mainBlock={
              <FiltersActions.FiltersButtonWithPopover
                state={resizableState}
                title="Ещё фильтры"
                subtitle="Подзаголовок поповера"
                redSquare
                searchable
                searchValue={search}
                onSearchChange={setSearch}
                popoverProps={{ isFocusTrapped: false }}
                content={popoverContent}
                footer={<Button size="s" view="accent" text="Применить" />}
              />
            }
          />
        </Case>
        <Case title="Без ресайза: без поиска и футера, таргет без подписи">
          <FiltersActions
            mainBlock={
              <FiltersActions.FiltersButtonWithPopover
                state={fixedState}
                title="Без ресайза"
                buttonProps={{ hideLabel: true }}
                popoverProps={{ resizable: false, isFocusTrapped: false }}
                content={popoverContent}
              />
            }
          />
        </Case>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const counter = await canvas.findByText('+2');
    await userEvent.hover(counter);
    await waitFor(() =>
      expect(
        within(document.body).getByText('Четвёртый', { selector: 'li' }),
      ).toBeVisible(),
    );
  },
};
