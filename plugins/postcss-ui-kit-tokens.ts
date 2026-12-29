/**
 * PostCSS-плагин токенов ui-kit для CSS-модулей.
 *
 * В styled-components токены и брейкпоинты импортировались из
 * `@ui-kit/tokens` и `@ui-kit/constants`. В CSS пишется то же имя, а значение
 * подставляет сборка:
 *
 *   color: token(textPrimary);    → color: var(--text-primary, #F3F7FAF5);
 *   typography: token(bodyS);     → font-family: var(--plasma-typo-body-s-font-family);
 *                                   font-size: …; (все свойства токена)
 *   max-width: breakP(xl);        → max-width: 1920px;
 *   @media (max-width: breakP(m)) → @media (max-width: 960px)
 *
 * Неизвестное имя и не тот вид токена (типографика в обычном свойстве, цвет
 * в `typography`) — ошибка сборки с местом в CSS. Тот же разбор использует
 * `npm run css-modules:check`.
 *
 * Токены берутся из `@sddsjs/sdds_finai/theme/tokens` — его целиком
 * реэкспортирует `@ui-kit/tokens`, имена совпадают.
 */
import { createRequire } from 'node:module';

import { breakP } from '@daisforge/ui/src/constants/breakPoints.ts';

export type Tokens = Readonly<Record<string, unknown>>;

export type Breakpoints = Readonly<Record<string, number>>;

/**
 * Узлы PostCSS — то, что нужно плагину. postcss приходит с Vite и не объявлен
 * зависимостью, поэтому его типы не импортируются.
 */
interface NodeWithError {
  error(message: string, options?: { word?: string }): Error;
}
export interface TokenDeclaration extends NodeWithError {
  prop: string;
  value: string;
  cloneBefore(overrides: { prop: string; value: string }): unknown;
  remove(): unknown;
}
export interface TokenAtRule extends NodeWithError {
  name: string;
  params: string;
}

/** Свойство, которое разворачивается в свойства токена типографики. */
export const TYPOGRAPHY_PROP = 'typography';

/** At-правила, в параметрах которых подставляются token() и breakP(). */
const AT_RULES = new Set(['media', 'container']);

const CALL_RE = /\b(token|breakP)\(\s*([^)]*?)\s*\)/g;
const TYPOGRAPHY_VALUE_RE = /^token\(\s*([A-Za-z0-9_$]+)\s*\)$/;

const TYPOGRAPHY_KEYS = new Set([
  'fontFamily',
  'fontSize',
  'fontStyle',
  'fontWeight',
  'letterSpacing',
  'lineHeight',
]);

export const loadTokens = (): Tokens =>
  createRequire(import.meta.url)('@sddsjs/sdds_finai/theme/tokens/index.js');

const kebabCase = (name: string) =>
  name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/**
 * Токен типографики — объект свойств шрифта. Другие объекты в пакете тоже
 * есть (viewContainer — блоки CSS для тем), их в typography не пускаем.
 */
const isTypography = (value: unknown): value is Record<string, string> =>
  typeof value === 'object' &&
  value !== null &&
  Object.entries(value).every(
    ([key, part]) => TYPOGRAPHY_KEYS.has(key) && typeof part === 'string',
  );

export interface Sources {
  tokens: Tokens;
  breakpoints: Breakpoints;
}

/** Подставляет token() и breakP() в текст; при ошибке бросает node.error(). */
export function expandCalls(
  text: string,
  node: NodeWithError,
  { tokens, breakpoints }: Sources,
): string {
  if (!text.includes('token(') && !text.includes('breakP(')) return text;
  return text.replace(CALL_RE, (_call, fn: string, name: string) => {
    if (fn === 'breakP') {
      const px = breakpoints[name];
      if (typeof px === 'number') return `${px}px`;
      const names = Object.keys(breakpoints).join(', ');
      throw node.error(`breakP(${name}): такого брейкпоинта нет — ${names}`, {
        word: name,
      });
    }
    const value = tokens[name];
    if (typeof value === 'string') return value;
    let problem = 'такого токена нет в @ui-kit/tokens';
    if (isTypography(value)) {
      problem = `типографика, пишите ${TYPOGRAPHY_PROP}: token(${name})`;
    } else if (value !== undefined) {
      problem = 'токен не строка — в CSS его не подставить';
    }
    throw node.error(`token(${name}): ${problem}`, { word: name });
  });
}

/** Разворачивает объявление; при ошибке бросает decl.error(). */
export function expandDeclaration(
  decl: TokenDeclaration,
  sources: Sources,
): void {
  if (decl.prop !== TYPOGRAPHY_PROP) {
    decl.value = expandCalls(decl.value, decl, sources);
    return;
  }
  const name = TYPOGRAPHY_VALUE_RE.exec(decl.value.trim())?.[1];
  if (!name) {
    throw decl.error(
      `${TYPOGRAPHY_PROP}: ожидается token(<токен типографики>), например token(bodyS)`,
    );
  }
  const typography = sources.tokens[name];
  if (!isTypography(typography)) {
    throw decl.error(
      typography === undefined
        ? `token(${name}): такого токена нет в @ui-kit/tokens`
        : `token(${name}) — не токен типографики`,
      { word: name },
    );
  }
  for (const [key, value] of Object.entries(typography)) {
    decl.cloneBefore({ prop: kebabCase(key), value });
  }
  decl.remove();
}

/** Подставляет значения в параметры @media и @container. */
export function expandAtRule(rule: TokenAtRule, sources: Sources): void {
  if (AT_RULES.has(rule.name)) {
    rule.params = expandCalls(rule.params, rule, sources);
  }
}

/** Плагин для `css.postcss.plugins` в конфиге Vite. */
export const postcssUiKitTokens = (
  sources: Sources = { tokens: loadTokens(), breakpoints: breakP },
) => ({
  postcssPlugin: 'ui-kit-tokens',
  Declaration(decl: TokenDeclaration) {
    expandDeclaration(decl, sources);
  },
  AtRule(rule: TokenAtRule) {
    expandAtRule(rule, sources);
  },
});
