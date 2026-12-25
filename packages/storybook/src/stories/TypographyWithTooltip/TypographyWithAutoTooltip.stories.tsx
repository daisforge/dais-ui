/* eslint-disable react-hooks/rules-of-hooks */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { TooltipBeta } from '@ui-kit/components/TooltipBeta';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { TypographyVariant } from '@ui-kit/components/Typography/Typography';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta<typeof TypographyWithAutoTooltip> = {
  title: 'Organisms/TypographyWithAutoTooltip',
  component: TypographyWithAutoTooltip,
  tags: ['!autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'DsplL',
        'DsplM',
        'DsplS',
        'H1',
        'H2',
        'H3',
        'H4',
        'H5',
        'BodyL',
        'BodyM',
        'BodyS',
        'BodyXS',
        'BodyXXS',
        'TextL',
        'TextM',
        'TextS',
        'TextXS',
      ] satisfies TypographyVariant[],
    },
    bold: { control: 'boolean' },
    truncateByWords: { control: 'boolean' },
    lines: { control: { type: 'number', min: 1, max: 5, step: 1 } },
  },
  args: {
    variant: 'BodyM',
    bold: false,
    lines: 1,
    tooltipText: 'Это всплывающая подсказка для обрезанного текста',
    children:
      'Очень длинный текст, который не помещается в отведённую ширину и будет обрезан с многоточием',
  },
};

export default meta;
type Story = StoryObj<typeof TypographyWithAutoTooltip>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: '200px' }}>
      <TypographyWithAutoTooltip {...args} />
    </div>
  ),
};

export const WordEllipsis: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {[1, 2].map((lines) => (
        <div key={lines} style={{ display: 'flex', gap: 24 }}>
          {[110, 160, 320].map((width) => (
            <div key={width} style={{ width }}>
              <TypographyWithAutoTooltip
                variant="BodyM"
                truncateByWords
                lines={lines}
              >
                Подтверждённый эффект
              </TypographyWithAutoTooltip>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const InteractiveDemo: Story = {
  render: (args) => {
    const [width, setWidth] = useState(200);
    const [lines, setLines] = useState(1);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxWidth: '400px',
          }}
        >
          <label htmlFor="widthRange">Ширина контейнера: {width}px </label>
          <input
            id="widthRange"
            type="range"
            min="100"
            max="500"
            step="10"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            style={{ width: '100%' }}
          />

          <label htmlFor="linesRange">Макс. количество строк: {lines}</label>
          <input
            id="linesRange"
            type="range"
            min="1"
            max="10"
            step="1"
            value={lines}
            onChange={(e) => setLines(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
        <div
          style={{
            width: `${width}px`,
            border: '1px dashed #ccc',
            padding: 8,
          }}
        >
          <TypographyWithAutoTooltip
            {...args}
            tooltipText={args.truncateByWords ? undefined : args.tooltipText}
            lines={lines}
          >
            {args.truncateByWords
              ? 'Подтверждённый эффект'
              : 'Этот текст будет обрезаться в зависимости от выбранной ширины контейнера и количества строк. Наведите курсор на текст, чтобы увидеть подсказку, если текст обрезан'}
          </TypographyWithAutoTooltip>
        </div>
      </div>
    );
  },
};

export const Scroll: Story = {
  name: 'Закрытие при прокрутке',
  render: () => {
    const [close, setClose] = useState(true);
    const props = close ? {} : { closeOnScroll: false };
    return (
      <>
        <label>
          <input
            type="checkbox"
            checked={close}
            onChange={(event) => setClose(event.target.checked)}
          />
          Закрывать при прокрутке
        </label>
        <p>
          Наведите на кнопку или текст. Когда появится подсказка, прокрутите
          список.
        </p>
        <div
          data-testid="scroll-list"
          style={{ maxHeight: 240, overflow: 'auto', maxWidth: 480 }}
        >
          {Array.from({ length: 20 }, (_, i) => {
            const title = `Отчёт за период №${i + 1} с подробной разбивкой по подразделениям`;
            return (
              <div
                key={title}
                data-testid={i === 0 ? 'first-row' : undefined}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                }}
              >
                <Tooltip
                  {...props}
                  trigger="hover"
                  text={`Tooltip: ${title}`}
                  target={<button type="button">Tooltip</button>}
                />
                <TypographyWithAutoTooltip
                  variant="BodyM"
                  tooltipText={title}
                  tooltipProps={{ ...props, mouseLeaveDelay: 1000 }}
                >
                  {title}
                </TypographyWithAutoTooltip>
                <TooltipBeta
                  {...props}
                  trigger="hover"
                  target={<button type="button">Beta</button>}
                >
                  {`Beta: ${title}`}
                </TooltipBeta>
              </div>
            );
          })}
        </div>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const list = canvas.getByTestId('scroll-list');
    const toggle = canvas.getByRole('checkbox');

    for (const close of [true, false]) {
      for (const name of ['Tooltip', 'Beta']) {
        const row = within(canvas.getByTestId('first-row'));
        const button = row.getByRole('button', { name });
        await userEvent.hover(button);
        const text = `${name}: ${row.getByText(/^Отчёт за период/).textContent}`;
        const waitForClose = () =>
          waitFor(async () => {
            const tooltip = page.queryByText(text);
            if (tooltip) await expect(tooltip).not.toBeVisible();
          });
        const tip = await page.findByText(text);
        await waitFor(() => expect(tip).toBeVisible());
        const scrolled = new Promise<void>((resolve) => {
          list.addEventListener('scroll', () => resolve(), { once: true });
        });
        list.scrollTop = 7;
        await scrolled;
        if (close) {
          await waitForClose();
        } else {
          await new Promise<void>((resolve) => {
            setTimeout(resolve, 300);
          });
          await expect(tip).toBeVisible();
        }
        await userEvent.unhover(button);
        await waitForClose();
        list.scrollTop = 0;
      }
      await userEvent.click(toggle);
    }
    toggle.blur();
  },
};
