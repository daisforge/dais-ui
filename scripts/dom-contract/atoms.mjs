// Хешированные классы атомов css-сборки sdds-finai (linaria).
//
// Имя класса linaria — буква и хеш в base36: `b1luzxyu`, `axaw5dt`. Примерно у
// каждого десятого в хеше нет цифр (`paletrs`), и по виду его не отличить от
// обычного слова: в том же CSS лежат статические классы `stroked` и `closed`,
// по которым стилизуют потребители. Поэтому список строится по пакету:
// хешированный класс — тот, что есть в css-сборке (класс в CSS или строка в
// JS: у блока linaria без деклараций правила в CSS нет) и нигде не встречается
// в JS сборки на styled-components. Статические имена у сборок общие, а хеши
// linaria существуют только в css-сборке.
import fs from 'node:fs';
import path from 'node:path';

/** Пакеты с атомами: у каждого есть dist/css и dist/styled-components. */
export const ATOM_PACKAGES = [
  '@salutejs/plasma-new-hope',
  '@salutejs/sdds-finai',
];

// Хеш murmurhash2 в base36 — до 7 знаков, причём семизначный начинается с 1.
const LINARIA_NAME = /^[a-z](?:1[a-z0-9]{6}|[a-z0-9]{5,6})$/;

const filesOf = (dir, extension, found = []) => {
  if (!fs.existsSync(dir)) return found;
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) filesOf(file, extension, found);
    else if (entry.name.endsWith(extension)) found.push(file);
  });
  return found;
};

/**
 * @param {string} nodeModules каталог node_modules
 * @returns {string[]} отсортированные хешированные классы атомов
 */
export function collectAtomHashedClasses(nodeModules) {
  const dists = ATOM_PACKAGES.map((name) =>
    path.join(nodeModules, name, 'dist'),
  );
  const candidates = new Set();
  dists.forEach((dist) => {
    filesOf(path.join(dist, 'css/es'), '.css').forEach((file) => {
      const css = fs.readFileSync(file, 'utf8');
      for (const [, className] of css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g))
        if (LINARIA_NAME.test(className)) candidates.add(className);
    });
    filesOf(path.join(dist, 'css/es'), '.js').forEach((file) => {
      const code = fs.readFileSync(file, 'utf8');
      for (const [, , literal] of code.matchAll(/(["'`])([a-z0-9]+)\1/g))
        if (LINARIA_NAME.test(literal)) candidates.add(literal);
    });
  });
  // Слово целиком: ключ `elastic:` в cx(), литерал 'stroked', `&.closed` в CSS.
  const words = new Set();
  dists.forEach((dist) => {
    filesOf(path.join(dist, 'styled-components/es'), '.js').forEach((file) => {
      const code = fs.readFileSync(file, 'utf8');
      for (const [word] of code.matchAll(/\b[a-z][a-z0-9]*\b/g))
        if (candidates.has(word)) words.add(word);
    });
  });
  return [...candidates].filter((name) => !words.has(name)).sort();
}
