import type { ReactNode } from 'react';
// @ts-ignore модуль CSS без типов, так же подключает тему декоратор Storybook
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import type { ThemeName } from '../lab/theme';

/**
 * Общие помощники живых примеров группы «Графики».
 * Сцена показывает график в светлой и тёмной теме рядом: блок примера делится пополам во всю площадь.
 * Тему SDDS задаёт класс пакета
 * @sddsjs/sdds_finai, как в лаборатории графиков. Тему из панели Storybook сцена не берёт:
 * графику нужна тема числом (theme="light"), и обе темы видны сразу.
 * Стили в charts.css, подключены один раз в .storybook/preview.tsx.
 */

export type StageTheme = 'both' | 'light' | 'dark';

const themeTitle: Record<ThemeName, string> = {
  light: 'Светлая тема',
  dark: 'Тёмная тема',
};

export function ChartStage({
  theme = 'both',
  stacked = false,
  children,
}: {
  /** Какие темы показать: обе рядом или одну */
  theme?: StageTheme;
  /** Темы одна под другой, для широких композиций */
  stacked?: boolean;
  children: (theme: ThemeName) => ReactNode;
}) {
  const themes: ThemeName[] = theme === 'both' ? ['light', 'dark'] : [theme];
  return (
    <div className={'charts-stages' + (stacked ? ' charts-stages-stacked' : '')}>
      {themes.map((t) => (
        <section key={t} className={`charts-stage ${sdds[t]}`}>
          <p className="charts-stage-title">{themeTitle[t]}</p>
          {children(t)}
        </section>
      ))}
    </div>
  );
}

/** Тема SDDS без рамки сцены: для пар примеров и галереи */
export function ThemeBox({ theme = 'light', children }: { theme?: ThemeName; children: ReactNode }) {
  return <div className={`charts-theme ${sdds[theme]}`}>{children}</div>;
}

/** Ряд примеров с подписями: «Компактная», «Крупный тренд» */
export function ChartRow({ children }: { children: ReactNode }) {
  return <div className="charts-row">{children}</div>;
}

export function ChartCell({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <figure className="charts-cell">
      {caption && <figcaption>{caption}</figcaption>}
      {children}
    </figure>
  );
}

// Переключатели для Controls. Ключи аргументов латиницей, подпись и описание по-русски

type Labels<T extends string> = Record<T, string>;

/** Выбор из нескольких значений кнопками в строку */
export function segmentArg<T extends string>(
  name: string,
  labels: Labels<T>,
  description: string,
  category: string,
) {
  return {
    name,
    description,
    options: Object.keys(labels) as T[],
    control: { type: 'inline-radio' as const, labels },
    table: { category },
  };
}

/** Выбор из длинного списка */
export function selectArg<T extends string>(
  name: string,
  labels: Labels<T>,
  description: string,
  category: string,
) {
  return {
    name,
    description,
    options: Object.keys(labels) as T[],
    control: { type: 'select' as const, labels },
    table: { category },
  };
}

/** Ползунок */
export function rangeArg(
  name: string,
  min: number,
  max: number,
  step: number,
  description: string,
  category: string,
) {
  return {
    name,
    description,
    control: { type: 'range' as const, min, max, step },
    table: { category },
  };
}

/** Тема сцены, общая для всех видов */
export const stageThemeArg = segmentArg<StageTheme>(
  'Тема',
  { both: 'Обе рядом', light: 'Светлая', dark: 'Тёмная' },
  'Какие темы показать в живом примере',
  'Показ',
);

/**
 * Параметры истории со сценой (ChartStage): сцена во всю площадь блока примера, без полей вокруг.
 * Светлая и тёмная темы делят блок пополам, при `stacked` сверху и снизу. Пишется в каждой истории со сценой
 */
export const stageStoryParameters = { layout: 'fullscreen' };

/**
 * Параметры страницы графика: код примера скрыт, тему задаёт сцена, поэтому тема из панели Storybook
 * не дублирует пример. Теги страницы (`tags: ['!autodocs', '!dev']`) пишутся в meta самой страницы:
 * Storybook читает их из файла как есть, через импорт не видит
 */
export const chartPageParameters = {
  layout: 'padded',
  forcedTheme: 'FinAI:light',
  docs: { canvas: { sourceState: 'none' } },
};
