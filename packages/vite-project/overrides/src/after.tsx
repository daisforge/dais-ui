import { lazy } from 'react';

import type { OverrideCase } from './kit';
import { caseIdOf, start } from './runtime';

/*
 * Ленивая загрузка: случай вместе с библиотекой — отдельный чанк за
 * React.lazy. Оболочка рендерится первой и создаёт тег styled-components, а
 * CSS чанка Vite дописывает в <head> при импорте — после этого тега.
 */
const loaders = import.meta.glob<{ default: OverrideCase }>('./cases/*.tsx');
const loaderOf = new Map(
  Object.entries(loaders).map(([path, load]) => [caseIdOf(path), load]),
);

start('after', [...loaderOf.keys()], (caseId, describe) => {
  const load = loaderOf.get(caseId);
  if (!load) throw new Error(`Нет случая ${caseId}`);
  return lazy(async () => {
    // Проба порядка едет вместе с чанком случая: тем же путём и в тот же момент
    const [{ default: definition }] = await Promise.all([
      load(),
      import('./probe.css'),
    ]);
    describe(definition);
    return { default: definition.View };
  });
});
