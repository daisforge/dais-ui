import fs from 'node:fs';
import path from 'node:path';

import type {
  AtomicCuratedMeta,
  ExampleRecord,
  WorkingComponentRecord,
} from '../types.js';
import { REPO_ROOT } from './tsProject.js';

const ATOMIC_CURATED_META_PATH = path.join(
  REPO_ROOT,
  'packages/mcp-server/vendor/atomic-curated-meta.json',
);

const segmentComponents = ['SegmentProvider', 'SegmentGroup', 'SegmentItem'];
const segmentImport = `import { ${segmentComponents.join(', ')} } from '@daisforge/ui';`;

// Оба примера используют один и тот же контракт выбора. Различается только фон группы.
function segmentExample(background: boolean): ExampleRecord {
  return {
    type: 'full-code',
    exportName: background
      ? 'SegmentWithBackground'
      : 'SegmentWithoutBackground',
    displayName: background
      ? 'Белый выбор на общей подложке'
      : 'Белый выбор без общей подложки',
    code: `import { useState } from 'react';
${segmentImport}

export function TaskSegments() {
  const [section, setSection] = useState('all');
  return (
    <SegmentProvider selected={[section]} onChangeSelected={setSection} singleSelectedRequired>
      <SegmentGroup${background ? ' hasBackground' : ''} selectionMode="single">
        <SegmentItem value="all" label="Все" view="secondary" />
        <SegmentItem value="archive" label="Архив" view="secondary" />
      </SegmentGroup>
    </SegmentProvider>
  );
}`,
  };
}

let cachedMeta: AtomicCuratedMeta | null | undefined;

function loadAtomicCuratedMeta(): AtomicCuratedMeta | null {
  if (cachedMeta !== undefined) return cachedMeta;
  cachedMeta = fs.existsSync(ATOMIC_CURATED_META_PATH)
    ? (JSON.parse(
        fs.readFileSync(ATOMIC_CURATED_META_PATH, 'utf8'),
      ) as AtomicCuratedMeta)
    : null;
  return cachedMeta;
}

/**
 * Курированные description/category/keywords для компонентов, у которых нет
 * собственного кода в ui-kit — чистых реэкспортов атомов @salutejs/sdds-finai
 * (`export { Accordion } from '@salutejs/sdds-finai'`, без единой строчки
 * своей логики). Для них mergeMeta.ts (_docs/meta/components-meta.json)
 * бесполезен: там курируются компоненты с собственной реализацией и
 * Storybook-документацией, а у чистых реэкспортов нет ни того, ни другого —
 * единственный источник контента при курировании этого файла вручную —
 * вендоренный снэпшот атомарки (vendor/atomic-mcp-data/**\/*.json, поле
 * summary) и inheritedProps. См. TASKS.md T2.
 *
 * Отдельный файл и отдельный модуль от mergeMeta — это две независимые по
 * происхождению записи (курируем "свой" код и "чужой" атом по-разному),
 * curated wins over heuristic/JSDoc в обоих случаях одинаково.
 */
export function mergeAtomicCuratedMeta(
  record: WorkingComponentRecord,
): WorkingComponentRecord {
  const meta = loadAtomicCuratedMeta();
  const entry = meta?.components?.[record.name];
  if (!entry) return record;

  // В JSDoc базового атома указан 'default'. В SegmentItem.config темы SDDS задан 'none'.
  if (record.name === 'SegmentItem') {
    for (const prop of record.props ?? []) {
      if (
        prop.name === 'view' &&
        prop.default === "'default'" &&
        !prop.type.includes('"default"') &&
        prop.type.includes('"none"')
      ) {
        prop.default = "'none'";
      }
    }
  }

  return {
    ...record,
    ...(entry.category ? { category: entry.category } : {}),
    ...(entry.description ? { description: entry.description } : {}),
    ...(entry.keywords?.length ? { keywords: entry.keywords } : {}),
    ...(entry.supersededBy ? { supersededBy: entry.supersededBy } : {}),
    ...(entry.chooseWhen ? { chooseWhen: entry.chooseWhen } : {}),
    ...(entry.gotchas?.length ? { gotchas: entry.gotchas } : {}),
    ...(entry.minimalUsage ? { minimalUsage: entry.minimalUsage } : {}),
    ...(segmentComponents.includes(record.name)
      ? {
          importStatement: segmentImport,
          curatedStories: [
            segmentExample(false),
            segmentExample(true),
            ...(record.curatedStories ?? []),
          ],
        }
      : {}),
    hasCuratedMeta: true as const,
  };
}
