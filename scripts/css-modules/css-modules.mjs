#!/usr/bin/env node
/**
 * Проверка CSS-модулей ui-kit (`*.module.css`):
 *
 * 1. Типы. Рядом с `X.module.css` лежит `X.module.d.css.ts` со списком его
 *    классов — его пишет этот скрипт (`npm run css-modules:types`), а
 *    `--check` сверяет файл с CSS. Ручной список расходится с CSS незаметно:
 *    класс, которого нет, даёт undefined вместо ошибки типов.
 * 2. Токены. Токены и брейкпоинты пишутся как `token(textPrimary)`,
 *    `typography: token(bodyS)`, `breakP(xl)` — значение подставляет
 *    плагин сборки (plugins/postcss-ui-kit-tokens.ts). Проверка ловит
 *    неизвестные имена тем же кодом, что и плагин, и переменные токенов,
 *    вписанные руками (`var(--text-primary, …)`): их fallback никто не сверит
 *    с токеном. Переменная, которой нет среди токенов, — своя переменная
 *    компонента, её не проверяем.
 * 3. Цвета. Литералов цветов (`#fff`, `rgb()` и т. п.) в значениях нет — цвет
 *    берётся из токена. Исключение — объявления после комментария
 *    `allow-color: <причина>` до пустой строки или конца блока.
 *
 * Файлы `*.generated.module.css` пишут генераторы — их вывод и типы проверяют
 * они сами.
 *
 * Использование:
 *   node scripts/css-modules/css-modules.mjs          — записать типы и проверить
 *   node scripts/css-modules/css-modules.mjs --check  — только проверить (CI)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { breakP } from '@daisforge/ui/src/constants/breakPoints.ts';
import { transform } from 'lightningcss';

import {
  expandAtRule,
  expandDeclaration,
  loadTokens,
} from '../../plugins/postcss-ui-kit-tokens.ts';

export const REPO_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
export const SRC_DIR = path.join('packages', 'ui-kit', 'src');

const MODULE_RE = /\.module\.css$/;
const GENERATED_RE = /\.generated\.module\.css$/;

/**
 * Какие имена CSS-модуль экспортирует. Ui-kit и Storybook собирает Vite через
 * postcss-modules: он переименовывает классы, id и `@keyframes`, а
 * `view-transition-name`, имена grid и `@container` оставляет глобальными.
 * Lightning CSS по умолчанию переименовал бы и их — настройки повторяют Vite.
 */
const CSS_MODULES_CONFIG = {
  animation: true,
  grid: false,
  container: false,
  customIdents: false,
  dashedIdents: false,
};

/** Все `*.module.css` в каталоге, кроме сгенерированных, по алфавиту. */
export function findModules(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules') found.push(...findModules(full));
    } else if (MODULE_RE.test(entry.name) && !GENERATED_RE.test(entry.name)) {
      found.push(full);
    }
  }
  return found.sort();
}

/** Путь файла типов для CSS-модуля: `X.module.css` → `X.module.d.css.ts`. */
export const typesFileOf = (cssFile) => cssFile.replace(/\.css$/, '.d.css.ts');

/**
 * Параметры `@media` и `@container`. Вызов функции в них lightningcss не
 * разбирает: `@media (max-width: breakP(m))` для него ошибка синтаксиса.
 */
const AT_RULE_PRELUDE_RE = /@(?:media|container)\b[^{;]*/g;
const PRELUDE_CALL_RE = /\b(?:token|breakP)\([^)]*\)/g;

/**
 * Имена классов от значений не зависят, поэтому для разбора вызовы в
 * параметрах at-правил заменяются заглушкой. Имена в них проверяет
 * checkTokens, а значения подставляет плагин сборки.
 */
const stubAtRuleCalls = (css) =>
  css.replace(AT_RULE_PRELUDE_RE, (prelude) =>
    prelude.replace(PRELUDE_CALL_RE, '0px'),
  );

/** Имена, которые CSS-модуль экспортирует, по алфавиту. */
export function exportedNames(css, filename = 'file.module.css') {
  const { exports } = transform({
    filename,
    code: Buffer.from(stubAtRuleCalls(css)),
    cssModules: CSS_MODULES_CONFIG,
  });
  return Object.keys(exports ?? {}).sort();
}

const IDENTIFIER_RE = /^[A-Za-z_$][\w$]*$/;

/** Текст `X.module.d.css.ts` — в форме, которую принимает Prettier. */
export function renderTypes(names, cssFileName) {
  const fields = names
    .map((name) => {
      const key = IDENTIFIER_RE.test(name) ? name : `'${name}'`;
      return `  readonly ${key}: string;\n`;
    })
    .join('');
  return (
    `// Классы ${cssFileName}. Файл пишет npm run css-modules:types — не правьте руками\n` +
    `declare const styles: {\n${fields}};\n\nexport default styles;\n`
  );
}

/**
 * Переменные токенов → что писать вместо них: `token(textPrimary)` или, для
 * переменных типографики, `typography: token(bodyS)`.
 */
export function tokenVarHints(tokens) {
  const hints = new Map();
  for (const [name, value] of Object.entries(tokens)) {
    if (typeof value === 'string') {
      const call = parseVarCall(value.trim());
      if (call && !hints.has(call.name)) hints.set(call.name, `token(${name})`);
    } else if (value && typeof value === 'object') {
      for (const part of Object.values(value)) {
        const call = typeof part === 'string' && parseVarCall(part.trim());
        if (call && !hints.has(call.name)) {
          hints.set(call.name, `typography: token(${name})`);
        }
      }
    }
  }
  return hints;
}

/** `var(--x)` или `var(--x, fallback)` целиком — иначе null. */
function parseVarCall(text) {
  if (!text.startsWith('var(')) return null;
  const end = closingParen(text, 3);
  if (end !== text.length - 1) return null;
  return splitVarArgs(text.slice(4, end));
}

/** Индекс скобки, закрывающей открытую в `open`, или -1. */
function closingParen(text, open) {
  let depth = 0;
  for (let i = open; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/** Аргументы `var()`: имя и fallback (null, если его нет). */
function splitVarArgs(args) {
  let depth = 0;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '(') depth += 1;
    else if (args[i] === ')') depth -= 1;
    else if (args[i] === ',' && depth === 0) {
      return {
        name: args.slice(0, i).trim(),
        fallback: args.slice(i + 1).trim(),
      };
    }
  }
  return { name: args.trim(), fallback: null };
}

/** Комментарии заменяются пробелами — позиции и номера строк не сдвигаются. */
const stripComments = (css) =>
  css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/** Вызовы `var()` в тексте, включая вложенные в fallback. */
function varCalls(text) {
  const calls = [];
  const re = /var\(/g;
  let match;
  while ((match = re.exec(text))) {
    const open = match.index + 3;
    const end = closingParen(text, open);
    if (end === -1) break;
    calls.push({
      start: match.index,
      end: end + 1,
      ...splitVarArgs(text.slice(open + 1, end)),
    });
  }
  return calls;
}

// Объявление: свойство, двоеточие, значение до ; или }. Селектор с
// псевдоклассом сюда не попадает — он заканчивается на {
const DECLARATION_RE = /([\w-]+)\s*:([^;{}]*)(?=[;}])/g;
const AT_RULE_RE = /@([\w-]+)([^{;]*)/g;

/** Узел для кода плагина: error() возвращает ошибку, а не бросает. */
const fakeNode = (fields) => ({
  ...fields,
  error: (message) => new Error(message),
  cloneBefore: () => undefined,
  remove: () => undefined,
});

/**
 * Ошибки токенов: неизвестное имя в token() и breakP(), не тот вид токена,
 * переменная токена, вписанная руками.
 * @returns {string[]} сообщения вида `строка N: …`
 */
export function checkTokens(css, sources, hints) {
  const text = stripComments(css);
  const found = [];

  for (const call of varCalls(text)) {
    const hint = hints.get(call.name);
    if (hint) {
      const got = text.slice(call.start, call.end).replace(/\s+/g, ' ');
      found.push({ index: call.start, message: `${got} — пишите ${hint}` });
    }
  }

  const expand = (index, apply) => {
    try {
      apply();
    } catch (error) {
      found.push({ index, message: error.message });
    }
  };
  for (const match of text.matchAll(DECLARATION_RE)) {
    expand(match.index, () =>
      expandDeclaration(
        fakeNode({ prop: match[1], value: match[2].trim() }),
        sources,
      ),
    );
  }
  for (const match of text.matchAll(AT_RULE_RE)) {
    expand(match.index, () =>
      expandAtRule(
        fakeNode({ name: match[1], params: match[2].trim() }),
        sources,
      ),
    );
  }
  return found
    .sort((a, b) => a.index - b.index)
    .map(({ index, message }) => `строка ${lineOf(text, index)}: ${message}`);
}

const COLOR_RES = [
  /#[0-9a-f]{3,8}\b/gi,
  /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi,
];

const ALLOW_COLOR_RE = /\/\*\s*allow-color:\s*([\s\S]*?)\*\//g;

/**
 * Где литералы цветов разрешены: после комментария `allow-color: <причина>`
 * до пустой строки или конца блока. Исключение для значений, которые нельзя
 * взять из токенов (наследие сторонних библиотек), — причина обязательна.
 * @returns {[number, number][]} диапазоны индексов в CSS
 */
function allowedColorRanges(css) {
  const ranges = [];
  for (const match of css.matchAll(ALLOW_COLOR_RE)) {
    if (!match[1].replace(/\*/g, '').trim()) continue;
    const from = match.index + match[0].length;
    const rest = css.slice(from);
    const end = rest.search(/\n[ \t]*\n|}/);
    ranges.push([from, end === -1 ? css.length : from + end]);
  }
  return ranges;
}

/**
 * Литералы цветов в значениях свойств. Вызовы `var()` токенов вырезаются:
 * о них уже сообщает checkTokens. Селекторы не смотрим — `#id` в них не цвет.
 * @returns {string[]} сообщения вида `строка N: …`
 */
export function checkColorLiterals(css, hints) {
  const allowed = allowedColorRanges(css);
  let text = stripComments(css);
  // Вызов заменяется пробелами той же длины: позиции остальных не сдвигаются
  const tokenCalls = varCalls(text).filter((call) => hints.has(call.name));
  for (const call of tokenCalls) {
    text =
      text.slice(0, call.start) +
      text.slice(call.start, call.end).replace(/[^\n]/g, ' ') +
      text.slice(call.end);
  }

  const errors = [];
  for (const declaration of text.matchAll(DECLARATION_RE)) {
    const valueStart =
      declaration.index + declaration[0].length - declaration[2].length;
    for (const re of COLOR_RES) {
      re.lastIndex = 0;
      let color;
      while ((color = re.exec(declaration[2]))) {
        const index = valueStart + color.index;
        if (allowed.some(([from, to]) => index >= from && index < to)) continue;
        errors.push(
          `строка ${lineOf(text, index)}: ${declaration[1]} — ` +
            `литерал цвета ${color[0]}, используйте токен из @ui-kit/tokens`,
        );
      }
    }
  }
  return errors;
}

/**
 * Проверяет CSS-модули ui-kit; без check заодно записывает файлы типов.
 * @returns {{ errors: string[], written: string[] }}
 */
export function run({
  repoRoot = REPO_ROOT,
  check = false,
  sources = { tokens: loadTokens(), breakpoints: breakP },
} = {}) {
  const hints = tokenVarHints(sources.tokens);
  const errors = [];
  const written = [];

  for (const file of findModules(path.join(repoRoot, SRC_DIR))) {
    const relative = path.relative(repoRoot, file);
    const css = fs.readFileSync(file, 'utf8');

    let names;
    try {
      names = exportedNames(css, relative);
    } catch (error) {
      errors.push(`${relative}: не удалось разобрать CSS — ${error.message}`);
      continue;
    }

    const typesFile = typesFileOf(file);
    const types = renderTypes(names, path.basename(file));
    const current = fs.existsSync(typesFile)
      ? fs.readFileSync(typesFile, 'utf8')
      : null;
    if (current !== types) {
      if (check) {
        const problem =
          current === null ? 'нет файла типов' : 'типы расходятся с CSS';
        errors.push(
          `${path.relative(repoRoot, typesFile)}: ${problem} — выполните npm run css-modules:types`,
        );
      } else {
        fs.writeFileSync(typesFile, types);
        written.push(path.relative(repoRoot, typesFile));
      }
    }

    for (const message of [
      ...checkTokens(css, sources, hints),
      ...checkColorLiterals(css, hints),
    ]) {
      errors.push(`${relative}, ${message}`);
    }
  }
  return { errors, written };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { errors, written } = run({ check: process.argv.includes('--check') });
  for (const file of written) console.log(`Записаны типы: ${file}`);
  if (errors.length > 0) {
    console.error(`CSS-модули ui-kit — ошибок: ${errors.length}`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log('CSS-модули ui-kit: типы, токены и цвета в порядке.');
}
