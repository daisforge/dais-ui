#!/usr/bin/env node
/* eslint-disable import/extensions -- @modelcontextprotocol/sdk requires explicit .js subpaths under NodeNext resolution */
import fs from 'node:fs';

import type { ToolCallback } from '@modelcontextprotocol/sdk/server/mcp.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import type {
  ShapeOutput,
  ZodRawShapeCompat,
} from '@modelcontextprotocol/sdk/server/zod-compat.js';
import { z } from 'zod';

import { resolveIndex } from './resolveIndex.js';
import { toToolResult } from './toolResponse.js';
import {
  chartModeSummary,
  getChartGuide,
  listChartCards,
} from './tools/getChartGuide.js';
import { getComponent } from './tools/getComponent.js';
import { getComponentExamples } from './tools/getComponentExamples.js';
import { getComponentProps } from './tools/getComponentProps.js';
import { getFeature } from './tools/getFeature.js';
import { getFeatureExamples } from './tools/getFeatureExamples.js';
import { getInstallationGuide } from './tools/getInstallationGuide.js';
import { getType } from './tools/getType.js';
import { listCategories } from './tools/listCategories.js';
import { listComponents } from './tools/listComponents.js';
import { listFeatures } from './tools/listFeatures.js';
import { searchComponents } from './tools/searchComponents.js';
import type { RuntimeIndex } from './types.js';

function loadIndex(): RuntimeIndex {
  const resolved = resolveIndex();
  // dataVersionNotice/libNotInstalled/source кладём прямо в index — тулзам
  // так не нужно принимать второй аргумент на каждый вызов.
  return {
    ...resolved.index,
    dataVersionNotice: resolved.dataVersionNotice,
    libNotInstalled: resolved.libNotInstalled,
    indexSource: resolved.source,
  };
}

/** Хендлер тулза: индекс + args, выведенные из той же zod-схемы, что уходит в SDK. */
type ToolHandler<Shape extends ZodRawShapeCompat> = (
  index: RuntimeIndex,
  args: ShapeOutput<Shape>,
) => unknown;

/**
 * Дженерик Shape нужен ровно для одного: чтобы TS проверил, что тип args
 * хендлера согласован с переданной zod-схемой (иначе рассинхрон схемы и
 * реализации ловится только в рантайме).
 *
 * В сам SDK схема уходит уже расширенной до ZodRawShapeCompat: ToolCallback —
 * условный тип, и на нерезолвнутом Shape он остаётся отложенным, из-за чего
 * ни одна конкретная функция под него не подходит (TS2352). На конкретном
 * ZodRawShapeCompat он резолвится в (args: Record<string, any>) => …, и
 * единственное сужение — as ShapeOutput<Shape> — стоит ровно на границе,
 * где SDK уже провалидировал args настоящей zod-схемой.
 */
function registerJsonTool<Shape extends ZodRawShapeCompat>(
  server: McpServer,
  index: RuntimeIndex,
  name: string,
  description: string,
  inputSchema: Shape,
  handler: ToolHandler<Shape>,
): void {
  const widenedSchema: ZodRawShapeCompat = inputSchema;
  const cb: ToolCallback<ZodRawShapeCompat> = async (args) =>
    toToolResult(handler(index, args as ShapeOutput<Shape>));

  server.registerTool(name, { description, inputSchema: widenedSchema }, cb);
}

function main(): void {
  const index = loadIndex();

  const pkg = JSON.parse(
    fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
  ) as { name: string; version: string };
  const [firstChartCard, ...otherChartCards] = index.charts
    ? listChartCards(index).map((card) => card.name)
    : [];
  // Клиент сам показывает instructions агенту при подключении (в Claude Code —
  // в системном промпте), поэтому задача без слова «график» тоже ведёт к
  // руководству: агенту не нужно заранее знать про get_chart_guide.
  const instructions = [
    '@daisforge/ui — React-компоненты дизайн-системы. С чего начать:',
    ...(firstChartCard
      ? [
          '- Графики, диаграммы, дашборды и экраны с показателями — динамика, доли, выполнение плана, сравнение с прошлым периодом или базой, одно число (KPI) — get_chart_guide({}). Там выбор готовой карточки по данным, сетка дашборда и пример. Не рисуйте графики вручную и не подключайте сторонние библиотеки графиков.',
        ]
      : []),
    '- Остальной интерфейс — search_components по задаче пользователя, затем get_component и get_component_props.',
    '- Установка и подключение — get_installation_guide().',
  ].join('\n');
  const server = new McpServer(
    { name: pkg.name, version: pkg.version },
    { instructions },
  );
  const chartHint = firstChartCard
    ? ' Для визуализации данных начните с get_chart_guide.'
    : '';

  if (firstChartCard) {
    // Без перечня агент передавал mode карточкам без режимов («default»,
    // «full», «s») в 8 из 15 прогонов A/B.
    const modeCards = listChartCards(index).flatMap((card) => {
      const values = chartModeSummary(card)?.values ?? [];
      return values.length ? [`${card.name}: ${values.join(', ')}`] : [];
    });
    const modeDescription = modeCards.length
      ? `Режим есть только у карточек: ${modeCards.join(
          '; ',
        )}. Остальным карточкам mode не передавайте.`
      : 'У карточек нет режимов, mode не передавайте.';
    registerJsonTool(
      server,
      index,
      'get_chart_guide',
      'Выбор готового аналитического шаблона по задаче и имеющимся данным, включая один показатель без временного ряда. Без аргументов возвращает руководство по выбору и сетке для нескольких показателей. С card, а для карточек с режимами ещё и mode, возвращает API и примеры выбранного варианта. С section: "common" — общие настройки и правила текста для всех карточек, один раз на задачу. Если ни один шаблон не подходит к данным и вопросу, не подгоняйте данные и не рисуйте график сами: скажите пользователю и предложите ближайший шаблон или таблицу.',
      {
        card: z.enum([firstChartCard, ...otherChartCards]).optional(),
        mode: z.string().optional().describe(modeDescription),
        section: z.enum(['common']).optional(),
      },
      getChartGuide,
    );
  }

  registerJsonTool(
    server,
    index,
    'list_components',
    `Список компонентов @daisforge/ui с фильтрами по типу (wrapper/composition/standalone/form), категории ("Локальные компоненты" / "Композиции" / "Формы" — количество по типам отдаёт list_categories), scope. По умолчанию — только самостоятельные компоненты (role: "primary"): слоты вроде DrawerDFHeader и служебные примитивы вроде CanvasRect скрыты, они видны через relatedExports в карточке владельца (get_component) или напрямую по имени; role: "all" снимает фильтр. Без limit список бюджетируется автоматически (см. shown/total/truncationNotice в ответе); limit/offset — явная пагинация.${chartHint}`,
    {
      type: z.string().optional(),
      category: z.string().optional(),
      scope: z.string().optional(),
      role: z.enum(['primary', 'part', 'internal', 'all']).optional(),
      limit: z.number().int().positive().optional(),
      offset: z.number().int().nonnegative().optional(),
    },
    listComponents,
  );

  registerJsonTool(
    server,
    index,
    'search_components',
    `${
      firstChartCard
        ? 'Ищите по задаче пользователя. Для экрана с показателями, выполнением цели, сравнением с базой или долями сначала откройте get_chart_guide({}). Для нескольких показателей там же есть сетка и пример компоновки. '
        : ''
    }Поиск по свободному запросу (рус/англ) сразу по трём сущностям: компоненты, их фичи и типы (в том числе по тексту определения типа — так находится нужное имя, когда оно заранее неизвестно: "отрисовать свою ячейку" → CellContent/ColumnConfig). Включает disambiguation-подсказки (например "таблица" → TableCanvas).`,
    {
      query: z.string(),
      limit: z.number().int().positive().max(50).optional(),
    },
    searchComponents,
  );

  registerJsonTool(
    server,
    index,
    'get_component',
    'Компактная карточка компонента: тип, категория, hint, importStatement, имена пропсов, compound-части, список фичей. Для деталей используйте get_component_props/get_component_examples.',
    { name: z.string() },
    getComponent,
  );

  registerJsonTool(
    server,
    index,
    'get_component_props',
    'Полные пропсы компонента (собственные + унаследованные от атомарного @salutejs/sdds-finai компонента). part — для compound-частей (например "Header" у DrawerDF).',
    { name: z.string(), part: z.string().optional() },
    getComponentProps,
  );

  registerJsonTool(
    server,
    index,
    'get_component_examples',
    'Примеры кода компонента. Без title — список заголовков + первый пример; с title — конкретный пример.',
    { name: z.string(), title: z.string().optional() },
    getComponentExamples,
  );

  registerJsonTool(
    server,
    index,
    'get_type',
    'Разворачивает именованный тип, встреченный в тексте пропса (например columnConfig: readonly ColumnConfig<Row>[] — get_component_props покажет только имя ColumnConfig, этот тул отдаёт само определение и готовый import). Некоторые имена неоднозначны (TableCanvas переиспользует общие имена типов) — тогда тул вернёт список квалифицированных ключей вида "TableCanvas.ColumnConfig" для уточнения.',
    { name: z.string() },
    getType,
  );

  registerJsonTool(
    server,
    index,
    'list_features',
    'Список фичей компонента (актуально для TableCanvas/Table — десятки фичей вроде Filtering/Sorting/CopyPasteFill, недоступных иначе).',
    { component: z.string() },
    listFeatures,
  );

  registerJsonTool(
    server,
    index,
    'get_feature',
    'Документация и API конкретной фичи компонента (без тел примеров). Регистронезависимо, понимает вложенные пути вроде "CanvasElements/CanvasText".',
    { component: z.string(), feature: z.string() },
    getFeature,
  );

  registerJsonTool(
    server,
    index,
    'get_feature_examples',
    'Примеры кода конкретной фичи. Без title — список заголовков + первый пример.',
    {
      component: z.string(),
      feature: z.string(),
      title: z.string().optional(),
    },
    getFeatureExamples,
  );

  /**
   * list_categories и get_installation_guide не принимают аргументов — в T8
   * они были переведены в MCP-ресурсы именно по этому признаку, но ресурс
   * агент может прочитать, только зная его URI заранее: в отличие от тулов,
   * список ресурсов не приходит в контекст сам. На практике это означало, что
   * оба просто переставали вызываться. Возвращены в тулы (пустая схема
   * аргументов) — слот в списке тулов дешевле недостижимого контента.
   */
  registerJsonTool(
    server,
    index,
    'list_categories',
    'Категории каталога @daisforge/ui с количеством компонентов по типам (wrapper/composition/standalone/form). Значения category отсюда подходят как фильтр для list_components. Аргументов не принимает.',
    {},
    listCategories,
  );

  registerJsonTool(
    server,
    index,
    'get_installation_guide',
    'Гайд по установке @daisforge/ui: установка пакета, подключение стилей и токенов, использование компонентов и иконок. Аргументов не принимает.',
    {},
    getInstallationGuide,
  );

  const transport = new StdioServerTransport();
  server.connect(transport);
}

main();
