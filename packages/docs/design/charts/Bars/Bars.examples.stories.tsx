import type { Meta, StoryObj } from '@storybook/react';
import { Canvas, type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import { getTokens } from '@ui-kit/components/TableGlide/tokens';
import type { CSSProperties, ReactNode } from 'react';
import { DocPair } from '../../kit/DocPair';
import {
  ChartCell,
  ChartRow,
  ChartStage,
  ThemeBox,
  chartPageParameters,
  segmentArg,
  stageStoryParameters,
  stageThemeArg,
  type StageTheme,
} from '../kit/ChartStage';
import { BarChart, type BarChartProps, type BarFill, type BarFocus, type BarTarget } from '../lab/bar';
import {
  FocusBeside,
  FocusCompactBeside,
  FocusDetailed,
  FocusFill,
  FocusHead,
  FocusShell,
  type FocusState,
  type PlanPlace,
} from '../lab/focus';
import { formatNumber, formatSigned } from '../lab/format';
import { StackCard } from '../lab/stacks';
import { chartThemes, type ThemeName } from '../lab/theme';
import {
  RUB,
  focusData,
  focusLook,
  gapRows,
  kindLabels,
  manyRows,
  manySeries,
  mixedRows,
  planFactRows,
  planFactSeries,
  ratingRows,
  ratingShortRows,
  structureRows,
  structureSeries,
  timeCurrent,
  timeRows,
  timeSeries,
  type Kind,
} from './demos';

/*
 * Живые примеры страницы «Столбцы». Обёртка BarChart и карточка «Фокус» снимком из лаборатории графиков
 * (ветка chart-bars, коммит f0053b4), настройки разновидностей как на странице вариантов столбцов.
 * Данные примеров в demos.ts, числа вымышленные.
 */

const meta: Meta = {
  title: 'Графики/Столбцы',
  tags: ['!autodocs', '!dev'],
  parameters: chartPageParameters,
};

export default meta;

type Story = StoryObj;
type Slot = 'wide' | 'narrow';
type ChartProps = Omit<BarChartProps, 'chartTheme' | 'height'>;

const slotWidth: Record<Slot, number> = { wide: 510, narrow: 250 };

/** Настройки разновидности для BarChart, кроме «Фокуса»: его рисует карточка */
function kindProps(
  kind: Exclude<Kind, 'focus'>,
  theme: ThemeName,
  o: { planFill?: BarFill; valueLabels?: boolean; focus?: BarFocus } = {},
): ChartProps {
  const tooltip = { enabled: true, unit: RUB };
  switch (kind) {
    case 'planFact': {
      const fill = o.planFill ?? 'hatch';
      return {
        title: 'Продажи',
        data: planFactRows,
        categoryKey: 'month',
        series: planFactSeries(theme),
        mode: fill === 'light' ? 'grouped' : 'overlap',
        frontWidth: fill === 'tick' ? 0.72 : 0.56,
        barGap: 2,
        fills: { plan: fill },
        bandFill: 64,
        radius: 8,
        focus: o.focus ?? 'last',
        muteOthers: false,
        labelChip: true,
        valueLabels: o.valueLabels,
        legendPosition: 'top',
        tooltip,
      };
    }
    case 'rating': {
      const fill = o.planFill ?? 'tick';
      return {
        title: 'Исполнение плана по регионам',
        data: ratingRows,
        categoryKey: 'unit',
        series: planFactSeries(theme),
        horizontal: true,
        sort: 'desc',
        mode: 'overlap',
        frontWidth: fill === 'tick' ? 0.72 : 0.56,
        fills: { plan: fill },
        bandFill: 64,
        radius: 8,
        focus: o.focus ?? 'max',
        labelChip: true,
        grid: false,
        axes: { xVisible: false },
        valueLabels: o.valueLabels ?? true,
        legendPosition: 'top',
        tooltip,
      };
    }
    case 'stacked':
    case 'percent':
      return {
        title: 'Расходы по кварталам',
        data: structureRows,
        categoryKey: 'quarter',
        series: structureSeries(theme),
        mode: kind,
        segmentGap: 3,
        bandFill: 56,
        radius: 4,
        focus: o.focus ?? 'last',
        muteOthers: false,
        labelChip: true,
        valueLabels: o.valueLabels,
        legendPosition: 'top',
        tooltip,
      };
    case 'time':
      return {
        title: 'Платежи за сутки',
        data: timeRows,
        categoryKey: 'at',
        series: timeSeries(theme),
        mode: 'stacked',
        currentIndex: timeCurrent,
        tickEvery: 6,
        valueTicks: 2,
        bandFill: 56,
        radius: 4,
        focus: o.focus ?? 'none',
        tooltipShared: true,
        // Без рамки и сетки на фоне: дизайнер 28.11 попросил убрать яркую разметку
        grid: false,
        axes: { ySide: 'right', fontSize: 12 },
        legendPosition: 'bottom',
        tooltip,
      };
  }
}

const headTitle: Record<Exclude<Kind, 'focus'>, [string, string]> = {
  planFact: ['Продажи', '2026'],
  rating: ['Исполнение плана', 'Регионы'],
  stacked: ['Расходы', '2026'],
  percent: ['Доли расходов', '2026'],
  time: ['Платежи', 'Сегодня'],
};

/** Карточка слота дашборда, как у «Фокуса»: шапка с названием и чипом, ниже график */
function Card({
  theme,
  slot,
  title,
  chip,
  children,
}: {
  theme: ThemeName;
  slot: Slot;
  title: string;
  chip: string;
  /** График по высоте свободного места: заголовок в две строки его не выталкивает */
  children: (height: number) => ReactNode;
}) {
  const look = focusLook(theme);
  return (
    <FocusShell look={look} width={slotWidth[slot]} height={250}>
      <FocusHead look={look} title={title} chip={chip} />
      <FocusFill fallback={186} style={{ marginTop: 8 }}>
        {children}
      </FocusFill>
    </FocusShell>
  );
}

function KindCard({
  kind,
  theme,
  slot,
  planPlace = 'above',
  planFill,
  valueLabels,
  focus,
}: {
  kind: Kind;
  theme: ThemeName;
  slot: Slot;
  planPlace?: PagePlan;
  planFill?: BarFill;
  valueLabels?: boolean;
  focus?: BarFocus;
}) {
  if (kind === 'focus') {
    const look = { ...focusLook(theme), plan: planPlace, labels: valueLabels ?? false };
    return slot === 'wide' ? (
      <FocusBeside place="right" look={look} data={focusData} />
    ) : (
      <FocusCompactBeside place="under" look={look} data={focusData} />
    );
  }
  // Стопки по времени в две колонки: карточка «Фокус на часе» из лаборатории, основной вариант
  if (kind === 'time' && slot === 'wide') return <StackCard kind="focus" period="hours" look={focusLook(theme)} />;
  const [title, chip] = headTitle[kind];
  return (
    <Card theme={theme} slot={slot} title={title} chip={chip}>
      {(h) => (
        <BarChart
          {...kindProps(kind, theme, { planFill, valueLabels, focus })}
          chartTheme={chartThemes[theme]}
          height={h}
          motion={{ enabled: false }}
        />
      )}
    </Card>
  );
}

/** Длинный список строк: первые шесть и последние две, между ними сколько пропущено */
const shorten = (lines: string[]) =>
  lines.length <= 12 ? lines : [...lines.slice(0, 6), `    … ещё ${lines.length - 8} строк`, ...lines.slice(-2)];

/** JSON, где массивы строк и рядов по одному элементу на строку: так данные читаются, как таблица */
function pretty(obj: Record<string, unknown>): string {
  const lines = Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) =>
      Array.isArray(v)
        ? `  "${k}": [\n${shorten(v.map((x) => '    ' + JSON.stringify(x))).join(',\n')}\n  ]`
        : `  "${k}": ${JSON.stringify(v)}`,
    );
  return '{\n' + lines.join(',\n') + '\n}';
}

/** Данные примера, которые получает компонент: так их передаёт агент. Цвет именем токена */
function dataJson(kind: Kind, a: PlaygroundArgs): string {
  if (kind === 'focus') return pretty({ ...focusData });
  const p = kindProps(kind, 'light', { planFill: a.planFill, valueLabels: a.valueLabels, focus: a.focus });
  // Карточка стопок по времени сама задаёт вид графика, агент передаёт данные и текущий час
  if (kind === 'time')
    return pretty({
      title: 'Платежи',
      data: p.data,
      categoryKey: p.categoryKey,
      series: p.series.map((s) => ({ ...s, color: s.color.replace(/^var\(--([a-z-]+).*$/, '$1') })),
      currentIndex: p.currentIndex,
    });
  return pretty({
    ...p,
    series: p.series.map((s) => ({ ...s, color: s.color.replace(/^var\(--([a-z-]+).*$/, '$1') })),
  });
}

// Код данных под живым примером. Общих стилей каркаса не трогаем, поэтому стиль здесь
const jsonStyle: CSSProperties = {
  margin: '12px 0 0',
  padding: '12px 16px',
  borderRadius: 12,
  background: 'var(--surface-transparent-secondary, #ADB9C238)',
  font: '12px/1.5 ui-monospace, Menlo, monospace',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
};

// Подпись плана: два места, которые выбрал дизайнер 28.11. Плашку и место за концом линии карточка умеет, но их не берём
type PagePlan = Extract<PlanPlace, 'above' | 'line'>;

const planPlaceLabels: Record<PagePlan, string> = {
  above: 'above, над линией',
  line: 'line, в шапке',
};

const planFillLabels: Record<'hatch' | 'light' | 'tick', string> = {
  hatch: 'hatch, позади штриховкой',
  light: 'light, рядом светлым',
  tick: 'tick, чертой',
};

const focusLabels: Record<BarFocus, string> = {
  last: 'last, последний',
  max: 'max, наибольший',
  none: 'none, никакой',
};

interface PlaygroundArgs {
  kind: Kind;
  slot: Slot;
  planPlace: PagePlan;
  planFill?: 'hatch' | 'light' | 'tick';
  valueLabels?: boolean;
  focus?: BarFocus;
  theme: StageTheme;
}

export const Playground: StoryObj<PlaygroundArgs> = {
  name: 'Живая настройка',
  parameters: stageStoryParameters,
  args: {
    kind: 'focus',
    slot: 'wide',
    planPlace: 'above',
    theme: 'both',
  },
  argTypes: {
    kind: segmentArg('Разновидность', kindLabels, 'Пример данных и настройки разновидности: Фокус по умолчанию', 'Пример'),
    slot: segmentArg<Slot>(
      'Слот',
      { wide: 'Две колонки, 510 px', narrow: 'Одна колонка, 250 px' },
      'Ширина карточки на дашборде, высота 250 px',
      'Пример',
    ),
    planPlace: {
      ...segmentArg('target.place', planPlaceLabels, 'Где подпись плана: над линией или в шапке, когда над линией не помещается. Для Фокуса', 'План'),
      if: { arg: 'kind', eq: 'focus' },
    },
    planFill: {
      ...segmentArg('fills.plan', planFillLabels, 'Как нарисован план. Пусто: позади штриховкой', 'План'),
      if: { arg: 'kind', eq: 'planFact' },
    },
    valueLabels: {
      name: 'valueLabels',
      description: 'Значения над столбцами. Пусто: как у разновидности',
      control: 'boolean',
      table: { category: 'Вид' },
    },
    focus: {
      ...segmentArg('focus', focusLabels, 'Какой столбец выделен цветом. Пусто: как у разновидности, в Фокусе всегда текущий месяц', 'Вид'),
      if: { arg: 'kind', neq: 'focus' },
    },
    theme: stageThemeArg,
  },
  render: (a) => (
    <>
      <ChartStage theme={a.theme} stacked={a.slot === 'wide'}>
        {(theme) => (
          <KindCard
            key={JSON.stringify(a)}
            kind={a.kind}
            theme={theme}
            slot={a.slot}
            planPlace={a.planPlace}
            planFill={a.planFill}
            valueLabels={a.valueLabels}
            focus={a.focus}
          />
        )}
      </ChartStage>
      <pre style={jsonStyle}>{dataJson(a.kind, a)}</pre>
    </>
  ),
};

const kindStory = (kind: Kind): Story => ({
  name: kindLabels[kind],
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) => (
        <ChartRow>
          <ChartCell caption="Две колонки, 510 px">
            <KindCard kind={kind} theme={t} slot="wide" />
          </ChartCell>
          <ChartCell caption="Одна колонка, 250 px">
            <KindCard kind={kind} theme={t} slot="narrow" />
          </ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
});

export const KindFocus = kindStory('focus');
export const KindPlanFact = kindStory('planFact');
export const KindRating = kindStory('rating');
export const KindStacked = kindStory('stacked');
export const KindPercent = kindStory('percent');
export const KindTime = kindStory('time');

export const PlanStyles: Story = {
  name: 'Как нарисован план',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) => (
        <ChartRow>
          {(['hatch', 'light', 'tick'] as const).map((fill) => (
            <ChartCell key={fill} caption={planFillLabels[fill]}>
              <KindCard kind="planFact" theme={t} slot="narrow" planFill={fill} />
            </ChartCell>
          ))}
        </ChartRow>
      )}
    </ChartStage>
  ),
};

export const PlanPlaces: Story = {
  name: 'Подпись плана в Фокусе',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) => (
        <ChartRow>
          {(['above', 'line'] as const).map((place) => (
            <ChartCell key={place} caption={planPlaceLabels[place]}>
              <KindCard kind="focus" theme={t} slot="wide" planPlace={place} />
            </ChartCell>
          ))}
        </ChartRow>
      )}
    </ChartStage>
  ),
};

export const TimeVariants: Story = {
  name: 'Стопки по времени: два варианта',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) => (
        <ChartRow>
          <ChartCell caption="Фокус на часе, основной">
            <StackCard kind="focus" period="hours" look={focusLook(t)} />
          </ChartCell>
          <ChartCell caption="Как в примере, без сетки на фоне">
            <StackCard kind="like" period="hours" look={focusLook(t)} />
          </ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
};

// Таблица под столбцами: настоящая таблица Canvas дизайн-системы вместо таблицы лаборатории

interface MonthRow {
  id: string;
  name: string;
  value: string;
  tone?: 'good' | 'bad';
}

/** Строки таблицы выбранного месяца, как в таблице лаборатории (CleanTable в focus.tsx) */
function monthRows(f: FocusState): MonthRow[] {
  const rows: MonthRow[] = [
    { id: 'fact', name: 'Факт', value: f.hasValue ? `${formatNumber(f.value)} ${f.unit}` : 'ещё нет' },
  ];
  if (f.plan != null) rows.push({ id: 'plan', name: 'План', value: `${formatNumber(f.plan)} ${f.unit}` });
  if (f.plan != null && f.hasValue && f.planDiff != null) {
    const tone = f.planTone === 'good' || f.planTone === 'bad' ? f.planTone : undefined;
    rows.push(
      { id: 'diff', name: 'Отклонение', value: `${formatSigned(f.planDiff)} ${f.unit}`, tone },
      { id: 'done', name: 'Исполнение', value: `${f.done}%` },
    );
  }
  return rows;
}

/**
 * Таблица Canvas берёт тему всей страницы (атрибут data-theme у документа), а не тему сцены.
 * Страница Storybook светлая, поэтому пример с таблицей только в светлой теме
 */
function MonthTable({ f }: { f: FocusState }) {
  const rows = monthRows(f);
  const tokens = getTokens('light');
  const columns: ColumnConfig<MonthRow>[] = [
    { key: 'name', name: f.periodShort ?? 'Месяц', width: 290 },
    {
      key: 'value',
      name: 'Значение',
      width: 180,
      // Числа и их заголовок по правому краю, как в редполитике
      renderHeaderCell: ({ theme }) => (
        <Canvas.Container
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          padding={{ left: theme.cellHorizontalPadding, right: theme.cellHorizontalPadding }}
          style={{ width: '100%', height: '100%' }}
        >
          <Canvas.Text font={`${theme.headerFontStyle} ${theme.fontFamily}`} color={theme.textHeader}>
            Значение
          </Canvas.Text>
        </Canvas.Container>
      ),
      renderCell: ({ row, theme }) => (
        <Canvas.Container
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          padding={{ left: theme.cellHorizontalPadding, right: theme.cellHorizontalPadding }}
          style={{ width: '100%', height: '100%' }}
        >
          <Canvas.Text
            color={row.tone === 'good' ? tokens.textPositive : row.tone === 'bad' ? tokens.textNegative : theme.textDark}
          >
            {row.value}
          </Canvas.Text>
        </Canvas.Container>
      ),
    },
  ];
  // Высота ровно по строкам: шапка и строки по 32 px. Без этого холст таблицы выше и закрывает подвал карточки,
  // а без flexShrink карточка сжимает таблицу и обрезает последнюю строку
  const height = 32 * (rows.length + 1) + 2;
  return (
    <div style={{ marginTop: 6, height, flexShrink: 0, overflow: 'hidden' }}>
      <TableCanvas
        key={f.index}
        tableConfig={{
          appearance: { variant: 'clean' },
          containerStyle: { height, minHeight: height, maxHeight: height },
          headerRowHeight: 32,
          rowSize: { default: 'medium', showInControl: false },
          highlightActiveType: 'disabled',
        }}
        columnConfig={columns}
        rows={rows}
      />
    </div>
  );
}

export const DetailedTable: Story = {
  name: 'Подробная с таблицей Canvas',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage theme="light">
      {(t) => (
        <ChartRow>
          <ChartCell caption="С таблицей Canvas">
            <FocusDetailed look={focusLook(t)} data={focusData} table={(f) => <MonthTable f={f} />} />
          </ChartCell>
          <ChartCell caption="Без таблицы">
            <FocusDetailed look={{ ...focusLook(t), table: false }} data={focusData} />
          </ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
};

// Состояния: обёртка без карточки «Фокус», чтобы было видно поведение самого графика

const plain = (theme: ThemeName, props: Partial<ChartProps>) => (
  <Card theme={theme} slot="wide" title="Продажи" chip="2026">
    {(h) => (
      <BarChart
        {...kindProps('planFact', theme)}
        {...props}
        chartTheme={chartThemes[theme]}
        height={h}
        motion={{ enabled: false }}
      />
    )}
  </Card>
);

export const NoData: Story = {
  name: 'Нет данных',
  parameters: stageStoryParameters,
  render: () => <ChartStage stacked>{(t) => plain(t, { data: [] })}</ChartStage>,
};

export const Gap: Story = {
  name: 'Пропуск в данных',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) => (
        <ChartRow>
          <ChartCell caption="BarChart: в июне значения нет">{plain(t, { data: gapRows })}</ChartCell>
          <ChartCell caption="Фокус: период без значения штриховкой на уровне плана">
            <FocusBeside
              place="right"
              look={focusLook(t)}
              data={{ ...focusData, rows: focusData.rows.map((r) => (r.month === 'июн' ? { ...r, actual: null } : r)) }}
            />
          </ChartCell>
        </ChartRow>
      )}
    </ChartStage>
  ),
};

export const Negative: Story = {
  name: 'Отрицательные значения',
  parameters: stageStoryParameters,
  render: () => (
    <ChartStage stacked>
      {(t) =>
        plain(t, {
          title: 'Результат по месяцам',
          data: mixedRows,
          series: planFactSeries(t).slice(0, 1),
          legendPosition: undefined,
        })
      }
    </ChartStage>
  ),
};

// Пары примеров к правилам с запретом: слева как надо, справа как нельзя. Светлая тема

const light = (props: ChartProps, title = 'Продажи', chip = '2026') => (
  <ThemeBox>
    <Card theme="light" slot="wide" title={title} chip={chip}>
      {(h) => <BarChart {...props} chartTheme={chartThemes.light} height={h} motion={{ enabled: false }} />}
    </Card>
  </ThemeBox>
);

export const PairSort: Story = {
  name: 'Пара: рейтинг по убыванию',
  render: () => {
    const rating = { ...kindProps('rating', 'light'), data: ratingShortRows };
    return (
      <DocPair
        goodText="sort: desc, первым лучший, глаз идёт сверху вниз"
        badText="Без сортировки рейтинг приходится читать туда и обратно"
        good={light(rating, 'Исполнение плана', 'Регионы')}
        bad={light({ ...rating, sort: 'none' }, 'Исполнение плана', 'Регионы')}
      />
    );
  },
};

export const PairLabels: Story = {
  name: 'Пара: длинные названия',
  render: () => {
    const rating = kindProps('rating', 'light');
    const columns: ChartProps = {
      ...rating,
      horizontal: false,
      grid: true,
      axes: undefined,
      valueLabels: false,
      muteOthers: false,
      fills: { plan: 'hatch' },
    };
    return (
      <DocPair
        goodText="Регионы горизонтальными полосами: каждое название читается целиком"
        badText="Регионы вертикальными столбцами: подписи пропускаются, названия не помещаются"
        good={light(rating, 'Исполнение плана', 'Регионы')}
        bad={light(columns, 'Исполнение плана', 'Регионы')}
      />
    );
  },
};

export const PairParts: Story = {
  name: 'Пара: число частей в стопке',
  render: () => {
    const stacked = kindProps('stacked', 'light');
    return (
      <DocPair
        goodText="Пять частей, мелкие в «Прочее» серым последним"
        badText="Восемь частей: цвета не различить, легенда в две строки"
        good={light(stacked, 'Расходы')}
        bad={light({ ...stacked, data: manyRows, series: manySeries() }, 'Расходы')}
      />
    );
  },
};

export const PairPlanInStack: Story = {
  name: 'Пара: план не часть стопки',
  render: () => {
    const target: BarTarget = { value: 70, label: 'План' };
    const base: ChartProps = {
      ...kindProps('planFact', 'light'),
      mode: 'stacked',
      fills: {},
      segmentGap: 3,
      radius: 4,
    };
    return (
      <DocPair
        goodText="Факт столбцом, план линией: высота столбца это факт"
        badText="План в стопке: высота столбца это факт плюс план, такого итога нет"
        good={light({ ...base, series: base.series.slice(0, 1), target, legendPosition: undefined })}
        bad={light(base)}
      />
    );
  },
};
