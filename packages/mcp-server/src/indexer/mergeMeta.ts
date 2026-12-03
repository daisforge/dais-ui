import type {
  ComponentMeta,
  InstallationGuide,
  WorkingComponentRecord,
} from '../types.js';
import { loadMetaJson } from './loadMeta.js';

const INSTALLATION_PAGE_TITLE = 'Установка и использование';

/** Убирает крупные <style>...</style>-блоки из сырого MDX — чистый шум для агента. */
function stripStyleBlocks(text: string | undefined): string | undefined {
  return text ? text.replace(/<style>[\s\S]*?<\/style>/g, '').trim() : text;
}

/**
 * `legacy` (поддерживается, но не рекомендуется для нового кода) — ОТДЕЛЬНЫЙ
 * флаг от `deprecated` (реально устаревший API из @deprecated JSDoc).
 * Детектится по curated-тексту: сейчас в библиотеке только один такой случай
 * (Table — "устаревшая, но поддерживается"), но это принципиальная проверка
 * по смыслу текста, а не хардкод конкретного имени компонента.
 */
function detectLegacy(componentMeta: ComponentMeta): boolean {
  const text = `${componentMeta.description || ''} ${componentMeta.hint || ''}`;
  return /устаревш/i.test(text);
}

/**
 * Курированные поля из _docs/meta/components-meta.json (hint, disambiguation,
 * готовые докстроки/примеры) — там, где компонент присутствует, они
 * перекрывают эвристику индексера, а не наоборот (curated wins over heuristic).
 * Мета покрывает только 36 из 265+ найденных компонентов — для остальных
 * просто ничего не меняется.
 */
export function mergeMeta(
  record: WorkingComponentRecord,
): WorkingComponentRecord {
  const meta = loadMetaJson();
  const componentMeta = meta?.components?.[record.name];
  if (!componentMeta) return record;
  const exampleKey = componentMeta.consumerExamples
    ? 'examples'
    : 'curatedStories';

  return {
    ...record,
    ...(componentMeta.category ? { category: componentMeta.category } : {}),
    ...(componentMeta.type ? { type: componentMeta.type } : {}),
    ...(componentMeta.role ? { role: componentMeta.role } : {}),
    ...(componentMeta.description
      ? { description: componentMeta.description }
      : {}),
    ...(componentMeta.hint ? { hint: componentMeta.hint } : {}),
    ...(componentMeta.keywords?.length
      ? { keywords: componentMeta.keywords }
      : {}),
    ...(componentMeta.scope ? { scope: componentMeta.scope } : {}),
    ...(componentMeta.docs ? { docs: componentMeta.docs } : {}),
    ...(componentMeta.apiDocs ? { apiDocs: componentMeta.apiDocs } : {}),
    ...(componentMeta.minimalUsage
      ? { minimalUsage: componentMeta.minimalUsage }
      : {}),
    ...(componentMeta.stories?.length
      ? { [exampleKey]: componentMeta.stories }
      : {}),
    ...(detectLegacy(componentMeta) ? { legacy: true as const } : {}),
    ...(componentMeta.supersededBy
      ? { supersededBy: componentMeta.supersededBy }
      : {}),
    ...(componentMeta.chooseWhen
      ? { chooseWhen: componentMeta.chooseWhen }
      : {}),
    ...(componentMeta.gotchas?.length
      ? { gotchas: componentMeta.gotchas }
      : {}),
    hasCuratedMeta: true as const,
  };
}

/** Гайд по установке (`guides.installation`) — то же поле, что уже генерирует meta-info, без нового парсинга. */
export function getInstallationGuide(): InstallationGuide | undefined {
  const meta = loadMetaJson();
  const page = meta?.pages?.[INSTALLATION_PAGE_TITLE];
  if (!page) return undefined;

  return {
    title: page.title,
    description: page.description,
    docs: stripStyleBlocks(page.docs),
  };
}

/** Самостоятельные руководства Storybook, кроме уже включённой инструкции установки. */
export function getGuidePages() {
  const pages = Object.entries(loadMetaJson()?.pages ?? {}).filter(
    ([name]) => name !== INSTALLATION_PAGE_TITLE,
  );
  return Object.fromEntries(pages);
}
