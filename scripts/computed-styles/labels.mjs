// Имена элементов для отчёта о вычисленных стилях. Одно и то же расхождение
// встречается в десятках stories, и свести его в одну строку можно только по
// имени, которое не зависит от story. В голове такое имя даёт класс
// CSS-модуля: `_chip_1x2ab_15` — это `.chip` из файла, который находится по
// исходникам. У элементов без класса модуля имя — тег и нехешированные классы
// плюс ближайший предок с именем.
import fs from 'node:fs';
import path from 'node:path';

import { contractClasses } from '../dom-contract/normalize.mjs';

// Имя класса CSS-модуля по умолчанию у Vite (postcss-modules):
// `_<класс>_<хеш содержимого>_<строка первого вхождения>`.
const MODULE_CLASS = /^_([A-Za-z0-9-]+)_([a-z0-9]{5})_(\d+)$/;

/** @returns {{ local: string, hash: string, line: number } | undefined} */
export function parseModuleClass(token) {
  const match = MODULE_CLASS.exec(token);
  return match
    ? { local: match[1], hash: match[2], line: Number(match[3]) }
    : undefined;
}

/**
 * Хеш в имени класса: postcss-modules берёт его от текста файла (пакет
 * string-hash), поэтому файл модуля находится по хешу без перебора классов.
 */
export function moduleHash(css) {
  let hash = 5381;
  for (let i = css.length; i;) hash = (hash * 33) ^ css.charCodeAt((i -= 1));
  return (hash >>> 0).toString(36).slice(0, 5);
}

const filesOf = (dir, found = []) => {
  if (!fs.existsSync(dir)) return found;
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    if (entry.name === 'node_modules' || entry.name === 'dist') return;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) filesOf(file, found);
    else if (entry.name.endsWith('.module.css')) found.push(file);
  });
  return found;
};

/**
 * Индекс CSS-модулей исходников: «#хеш текста файла» → файл и «класс:строка
 * первого вхождения» → файлы. Второй ключ — запасной: хеш не совпадёт, если
 * сборка меняет текст файла до postcss-modules (`@import`). Строка считается
 * так же, как её считает postcss-modules.
 *
 * @param {string} root корень репозитория
 * @param {string[]} dirs каталоги с исходниками относительно корня
 * @returns {Map<string, string[]>}
 */
export function indexModuleSources(root, dirs) {
  const index = new Map();
  dirs.forEach((dir) => {
    filesOf(path.join(root, dir)).forEach((file) => {
      const css = fs.readFileSync(file, 'utf8');
      const hashKey = `#${moduleHash(css)}`;
      index.set(hashKey, [
        ...(index.get(hashKey) ?? []),
        path.relative(root, file),
      ]);
      const seen = new Set();
      for (const [, local] of css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
        if (seen.has(local)) continue;
        seen.add(local);
        const line = css
          .slice(0, css.indexOf(`.${local}`))
          .split(/[\r\n]/).length;
        const key = `${local}:${line}`;
        index.set(key, [...(index.get(key) ?? []), path.relative(root, file)]);
      }
    });
  });
  return index;
}

/**
 * Файлы модулей по хешу: файл с таким хешем текста, иначе файл, в котором
 * нашлись все классы с этим хешем на своих строках. Не нашёлся или нашлось
 * несколько — хеш остаётся без файла.
 *
 * @param {Iterable<string>} moduleClasses классы модулей, встреченные в прогоне
 * @param {Map<string, string[]>} sources индекс из indexModuleSources
 * @returns {Map<string, string>} хеш → путь файла
 */
export function resolveModuleFiles(moduleClasses, sources) {
  const candidates = new Map();
  for (const token of moduleClasses) {
    const parsed = parseModuleClass(token);
    if (!parsed) continue;
    const byHash = sources.get(`#${parsed.hash}`);
    const files = new Set(
      byHash?.length === 1
        ? byHash
        : (sources.get(`${parsed.local}:${parsed.line}`) ?? []),
    );
    const known = candidates.get(parsed.hash);
    candidates.set(
      parsed.hash,
      known ? new Set([...known].filter((file) => files.has(file))) : files,
    );
  }
  const resolved = new Map();
  candidates.forEach((files, hash) => {
    if (files.size === 1) resolved.set(hash, [...files][0]);
  });
  return resolved;
}

/**
 * Создаёт функции имён для одной стороны сравнения.
 *
 * @param {ReadonlySet<string>} atomHashed хешированные классы атомов
 * @param {Map<string, string>} moduleFiles хеш модуля → файл
 */
export function createLabels(atomHashed, moduleFiles) {
  const cache = new WeakMap();
  /** Разбор классов элемента: нехешированные и классы модулей. */
  const parts = (element) => {
    let known = cache.get(element);
    if (!known) {
      const modules = [];
      element.class.split(' ').forEach((token) => {
        const parsed = parseModuleClass(token);
        if (!parsed) return;
        const file = moduleFiles.get(parsed.hash);
        modules.push(
          `${file ? path.basename(file) : `module-${parsed.hash}`} .${parsed.local}`,
        );
      });
      known = {
        stable: contractClasses(element.class, atomHashed),
        modules,
      };
      cache.set(element, known);
    }
    return known;
  };

  /** Тег, нехешированные классы и роль: `div.Box-root.ext-container`. */
  const plain = (element) => {
    const { stable } = parts(element);
    const role = element.attrs?.role;
    return `${element.tag}${stable.map((name) => `.${name}`).join('')}${role ? `[role=${role}]` : ''}`;
  };

  /** Сильный ключ сопоставления детей. */
  const strong = (element) => plain(element);

  /** Ближайший предок с классом модуля или нехешированным классом. */
  const context = (elements, index) => {
    for (
      let parent = elements[index].parent;
      parent >= 0;
      parent = elements[parent].parent
    ) {
      const ancestor = elements[parent];
      const [module] = parts(ancestor).modules;
      if (module) return module;
      if (parts(ancestor).stable.length) return plain(ancestor);
      if (ancestor.attrs?.id === 'storybook-root') break;
    }
    return 'story';
  };

  /**
   * Имя элемента, общее для всех stories: класс CSS-модуля, иначе тег с
   * нехешированными классами (атомы: `button.button-item`). У элемента без
   * классов имя дополняет ближайший предок с именем.
   *
   * @param {object[]} elements элементы записи
   * @param {number} index индекс элемента
   */
  const name = (elements, index) => {
    const element = elements[index];
    const { modules, stable } = parts(element);
    if (modules.length) return modules[0];
    if (stable.length) return plain(element);
    return `${plain(element)} ⊂ ${context(elements, index)}`;
  };

  /** Путь до элемента селектором: для поиска в DevTools. */
  const selector = (elements, index) => {
    const steps = [];
    for (let at = index; at >= 0; at = elements[at].parent) {
      const element = elements[at];
      if (element.attrs?.id === 'storybook-root') {
        steps.unshift('#storybook-root');
        break;
      }
      if (element.parent < 0 || element.tag === 'body') {
        steps.unshift(element.tag);
        break;
      }
      let position = 0;
      for (let i = 0; i <= at; i += 1)
        if (elements[i].parent === element.parent) position += 1;
      steps.unshift(`${element.tag}:nth-child(${position})`);
    }
    return steps.join(' > ');
  };

  return { parts, plain, strong, name, context, selector };
}
