import type { ComponentType } from 'react';

/** Один замер: вычисленное значение свойства у элемента */
export type OverrideCheck = {
  /**
   * Короткое имя замера. По нему замер записан в known-diffs.json, поэтому
   * имя не меняется, пока запись там есть.
   */
  name: string;
  /** CSS-селектор элемента; берётся первый найденный */
  target: string;
  /** Псевдоэлемент, например `::-webkit-scrollbar` */
  pseudo?: string;
  /** Свойство для getComputedStyle: `max-width`, `--text-primary` */
  property: string;
  /** Вычисленное значение на сборке develop — то, что получал потребитель */
  expected: string;
  /** Селектор элемента, на который перед замером наводится курсор */
  hover?: string;
};

export type OverrideCase = {
  /** Что делает потребитель — заголовок случая в отчёте */
  title: string;
  /** Находка справочника плана, к которой относится случай */
  finding: string;
  /** Разметка случая: компонент библиотеки и перекрытие потребителя */
  View: ComponentType;
  checks: OverrideCheck[];
};

/** Селектор styled-компонента потребителя: `.sc-…` */
export const selectorOf = (component: { toString: () => string }): string =>
  component.toString();
