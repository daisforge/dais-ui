import type { Preview } from '@storybook/react-vite';
import { configure } from 'storybook/test';
import storybookTheme from './theme';

import { mswLoader } from '../src/msw';
import { previewSourceTransform } from './sourceCode/previewSourceTransform';
import { globalTypeTheme, withTheme } from './decoratorThemes';
import { docsPage } from './docsPage';
import { withCanvasSnapshots } from './decoratorCanvasSnapshots';
// Оформление страниц «Для дизайнеров» из packages/docs
import '../../docs/design/doc-page.css';
// Метки вычитки, временно: убрать вместе с папкой docs/design/review перед слиянием
import '../../docs/design/review/reviewMarks';

// Workaround: to make VoiceOver read russian text properly
if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('lang', 'ru');
}

if (process.env.STORYBOOK_SCREENSHOT_TEST === '1') {
  // В CI ждём фактическое состояние до 10 секунд; фиксированную задержку не добавляем.
  configure({ asyncUtilTimeout: 10000 });
}

const preview: Preview = {
  parameters: {
    viewport: {
      options: {
        mobile: {
          name: '<= 1280',
          styles: {
            width: '1280px',
            height: '900px',
          },
          type: 'desktop',
        },
      },
    },
    controls: {
      expanded: true, // Adds the description and default columns
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      hideNoControlsWarning: true,
    },
    docs: {
      theme: storybookTheme,
      // TODO compare with old storybook
      page: docsPage,
      source: {
        transform: previewSourceTransform,
      },
    },
    options: {
      // Storybook вычисляет функцию из исходника отдельно от модуля (на сервере
      // при сборке индекса), поэтому всё нужное объявлено внутри неё, а
      // аннотаций типов нет. Порядок разделов — как в storySort-объекте
      // Storybook (способ configure): order задаёт порядок на каждом уровне,
      // '*' — место остальных, вложенный массив — порядок внутри предыдущего.
      storySort: (a, b) => {
        const order = [
          'Images',
          'Skills',
          // Порядок внутри — ниже, в отдельной ветке для Atoms
          'Atoms',
          'Organisms',
          'Layout Organisms',
          [
            'Table',
            [
              'API',
              ['Table', 'tableConfig', 'columnConfig'],
              'SimpleTable',
              'MultipleFeatures',
              ['Simple', 'Custom'],
              'Filtering',
              'Sorting',
              ['Simple', 'Manual'],
              'RowsGrouping',
              ['API и пример простой реализации'],
            ],
          ],
          'Charts',
          [
            'Как выбрать график',
            'Сетка дашборда',
            'TrendCard',
            'PeriodPlanCard',
            'AreaPlanCard',
            'DonutCard',
            'ShareBarsCard',
            'TreemapCard',
            'KpiCard',
          ],
        ];

        // Раздел Atoms сортируется целиком здесь: наши Docs и API стоят в нём
        // рядом со stories атома (Atoms/Data Entry/TextField и др.), и Docs
        // должна быть первой. Порядок полный — сравнение «равно» только у
        // stories одного компонента, они остаются в порядке файла. Иначе
        // сортировка непоследовательна и перемешивает разделы.
        if (a.title.startsWith('Atoms/') && b.title.startsWith('Atoms/')) {
          // Разделы — как в Storybook sdds-finai, компоненты — по алфавиту
          const sections = [
            'Links',
            'Tokens',
            'Layout',
            'Data Display',
            'Data Entry',
            'Navigation',
            'Overlay',
            '_Beta',
          ];
          const pathOf = (entry) =>
            entry.title
              .replace(/\/API$/, '')
              .split('/')
              .slice(1);
          const sectionOf = (path) =>
            sections.includes(path[0])
              ? sections.indexOf(path[0])
              : sections.length;
          // Docs компонента, затем его API, затем stories
          const rankOf = (entry) => {
            if (entry.title.endsWith('/API')) return 1;
            return entry.type === 'docs' ? 0 : 2;
          };
          const pathA = pathOf(a);
          const pathB = pathOf(b);
          const bySection = sectionOf(pathA) - sectionOf(pathB);
          if (bySection !== 0) return bySection;
          const length = Math.max(pathA.length, pathB.length);
          for (let depth = 0; depth < length; depth += 1) {
            if (pathA[depth] !== pathB[depth]) {
              return (pathA[depth] ?? '').localeCompare(
                pathB[depth] ?? '',
                'en',
              );
            }
          }
          return rankOf(a) - rankOf(b);
        }

        // Страницы таблицы «Для дизайнеров»: стоят в начале TableCanvas, порядок
        // как в документации Pixso. Сам TableCanvas остаётся на своём месте среди
        // остальных Organisms (по алфавиту)
        const designRoot = 'Organisms/TableCanvas/Для дизайнеров/';
        const isDesignA = a.title.startsWith(designRoot);
        const isDesignB = b.title.startsWith(designRoot);
        if (isDesignA && isDesignB && a.title !== b.title) {
          const designOrder = [
            'Обзор',
            'Ячейки/Размер ячеек',
            'Ячейки/Отображение контента в ячейке',
            'Ячейки/Расположение текста в ячейке',
            'Ячейки/Вертикальное выравнивание',
            'Ячейки/Перенос текста',
            'Ячейки/Объединение ячеек',
            'Ячейки/Выделение ячеек',
            'Ячейки/Переключатель Ключ-Текст',
            'Строки/Добавление строк',
            'Строки/Удаление строк',
            'Строки/Итоговые строки',
            'Строки/Раскрытие деталей строки',
            'Строки/Работа со строкой по ПКМ',
            'Колонки/Действия с колонками',
            'Колонки/Сортировка',
            'Колонки/Фильтрация',
            'Иерархия и группировка/Вложенность и иерархия',
            'Иерархия и группировка/Типы иерархии',
            'Иерархия и группировка/Группировка',
            'Таблица/Размеры и полноэкранный режим',
            'Таблица/Закрепление',
            'Таблица/Табы над таблицей',
            'Таблица/Пагинация и скролл',
            'Управление и инструменты/Тулз-меню',
            'Управление и инструменты/Режим редактирования',
            'Управление и инструменты/Поиск в таблице',
            'Управление и инструменты/Чекбоксы и массовые действия',
            'Управление и инструменты/Правый сайдбар',
            'Управление и инструменты/Адаптив таблицы',
            'Состояния/Пустое состояние, ошибки и загрузка',
          ];
          return (
            designOrder.indexOf(a.title.slice(designRoot.length)) -
            designOrder.indexOf(b.title.slice(designRoot.length))
          );
        }
        if (
          isDesignA !== isDesignB &&
          a.title.startsWith('Organisms/') &&
          b.title.startsWith('Organisms/')
        ) {
          const other = (isDesignA ? b : a).title.split('/')[1];
          const designFirst =
            other === 'TableCanvas' ||
            'TableCanvas'.localeCompare(other, 'en') < 0;
          return designFirst === isDesignA ? -1 : 1;
        }

        if (a.title === b.title) return 0;
        const pathA = a.title.trim().split(/\s*\/\s*/);
        const pathB = b.title.trim().split(/\s*\/\s*/);
        let level = order;
        for (let depth = 0; pathA[depth] || pathB[depth]; depth += 1) {
          if (!pathA[depth]) return -1;
          if (!pathB[depth]) return 1;
          const wildcard = level.indexOf('*');
          if (pathA[depth] !== pathB[depth]) {
            const indexA = level.indexOf(pathA[depth]);
            const indexB = level.indexOf(pathB[depth]);
            // Обоих нет в order — порядок файлов
            if (indexA === -1 && indexB === -1) return 0;
            const fallback = wildcard === -1 ? level.length : wildcard;
            return (
              (indexA === -1 ? fallback : indexA) -
              (indexB === -1 ? fallback : indexB)
            );
          }
          const index = level.indexOf(pathA[depth]);
          const next = level[(index === -1 ? wildcard : index) + 1];
          level =
            (index !== -1 || wildcard !== -1) && Array.isArray(next)
              ? next
              : [];
        }
        return 0;
      },
    },
  },
  loaders: [mswLoader],
  globalTypes: {
    theme: globalTypeTheme,
  },
  decorators: [
    withTheme,
    ...(process.env.STORYBOOK_SCREENSHOT_TEST === '1'
      ? [withCanvasSnapshots]
      : []),
  ],

  tags: ['autodocs'],
};

export default preview;
