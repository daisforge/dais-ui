import './probe.css';

import type { OverrideCase } from './kit';
import { caseIdOf, start } from './runtime';

/*
 * Обычная загрузка: случаи и библиотека импортированы статически. Vite кладёт
 * их CSS в <link> в <head> страницы, а тег styled-components появляется при
 * первом рендере — после них.
 */
const modules = import.meta.glob<{ default: OverrideCase }>('./cases/*.tsx', {
  eager: true,
});
const definitions = new Map(
  Object.entries(modules).map(([path, module]) => [
    caseIdOf(path),
    module.default,
  ]),
);

start('before', [...definitions.keys()], (caseId, describe) => {
  const definition = definitions.get(caseId);
  if (!definition) throw new Error(`Нет случая ${caseId}`);
  describe(definition);
  return definition.View;
});
