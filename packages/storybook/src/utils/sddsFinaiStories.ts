import {
  sdds_finai_beta_core__dark,
  sdds_finai_beta_core__light,
  sdds_finai_default__dark,
  sdds_finai_default__light,
  sdds_finai_high_contrast__dark,
  sdds_finai_high_contrast__light,
} from '@sddsjs/sdds_finai';
import type { Decorator, Parameters } from '@storybook/react-vite';
import { createElement, Fragment } from 'react';
import { combineParameters } from 'storybook/preview-api';

import {
  FINAI_THEMES,
  type FinAIThemeValue,
} from '../../.storybook/decoratorThemes';

/**
 * Всё, чем stories sdds-finai (раздел Atoms) в нашем Storybook отличаются от
 * оригинала. Сами stories лежат в packages/storybook/sdds-finai и переносятся
 * из Plasma скриптом scripts/sdds-stories/sync.mjs: он подключает этот модуль
 * к meta каждой story и к страницам токенов. Поведение меняется здесь, без
 * перегенерации stories.
 */

/**
 * В Storybook sdds-finai «Show code» показывает исходник story, а не JSX,
 * собранный по отрендеренному дереву: так задано на весь их проект. Нам этот
 * режим нужен только для их stories — страницы токенов рендерят деревья, на
 * которых сборка JSX уходит в бесконечную рекурсию.
 */
const SDDS_PARAMETERS: Parameters = {
  docs: { source: { type: 'code' } },
};

/** Параметры meta: унаследованные (из `...META` sb-utils) плюс наши. */
export const sddsParameters = (
  ...inherited: Array<Parameters | undefined>
): Parameters => combineParameters(...inherited, SDDS_PARAMETERS);

/**
 * React в dev-режиме, собирая стек компонентов для предупреждения, вызывает
 * функцию каждого компонента из стека ещё раз — без аргументов и с
 * выключенным console. Функция story такой вызов выдерживает и запускает
 * вложенные декораторы повторно, внутри первого запуска. Хуки Storybook
 * повторный вход не переживают, и story падает с «Rendered more hooks than
 * during the previous render».
 *
 * В stories sdds-finai это случается там, где список рендерится без key прямо
 * в render: предупреждение о key и запускает сбор стека. Править чужие stories
 * мы не можем, поэтому пробный вызов распознаём по подменённому console и
 * вложенные декораторы в нём не запускаем. В production-сборке React стек не
 * собирает, и декоратор ничего не делает.
 */
const isReactStackProbe = () =>
  // eslint-disable-next-line no-console -- console не используется для вывода: React на время сбора стека подменяет его методы помеченной заглушкой, другого признака пробного вызова нет
  '__reactDisabledLog' in console.log;

/** Ответ на пробный вызов: React его не рендерит, ему нужен только стек. */
const PROBE_RESULT = createElement(Fragment);

const withReactStackProbeGuard: Decorator = (Story) =>
  // Story вызывается функцией, а не <Story />: собственный компонент здесь
  // стал бы ещё одним звеном стека, которое React вызвал бы так же
  isReactStackProbe() ? PROBE_RESULT : Story();

/**
 * Декораторы meta. Защита идёт первой, то есть ближе всех к story: до неё
 * должен дойти пробный вызов через любой внешний декоратор — и наш
 * `withTheme`, и `InSpacingDecorator` из sb-utils.
 */
export const sddsDecorators = (
  ...inherited: Array<Decorator | Decorator[] | undefined>
): Decorator[] => [
  withReactStackProbeGuard,
  ...inherited.flatMap((decorator) => decorator ?? []),
];

const themes: Record<FinAIThemeValue, TemplateStringsArray> = {
  [FINAI_THEMES.LIGHT_THEME]: sdds_finai_default__light,
  [FINAI_THEMES.DARK_THEME]: sdds_finai_default__dark,
  // Страница токенов показывает одну тему — в режиме двух тем берём светлую
  [FINAI_THEMES.BOTH_THEMES]: sdds_finai_default__light,
  [FINAI_THEMES.HC_LIGHT_THEME]: sdds_finai_high_contrast__light,
  [FINAI_THEMES.HC_DARK_THEME]: sdds_finai_high_contrast__dark,
  [FINAI_THEMES.BETA_LIGHT_THEME]: sdds_finai_beta_core__light,
  [FINAI_THEMES.BETA_DARK_THEME]: sdds_finai_beta_core__dark,
};

const isFinAITheme = (theme: string): theme is FinAIThemeValue =>
  theme in themes;

/**
 * Тема для страниц токенов (Atoms/Tokens). В Plasma они берут её из своего
 * `.storybook/themes.ts` по значению своего тулбара; здесь — по значению
 * нашего переключателя тем. Сигнатура как у оригинала: stories передают ещё и
 * tenant, но у нас он уже входит в название темы (FinAI HC, FinAI Beta).
 */
export const getTheme = (theme: string, _tenant?: string) =>
  themes[isFinAITheme(theme) ? theme : FINAI_THEMES.LIGHT_THEME];
