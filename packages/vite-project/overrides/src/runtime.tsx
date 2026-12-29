import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

import { type Api, countSheets, type Order, PROBE_CLASS } from './api';
import { measure, sheets } from './inspect';
import type { OverrideCase } from './kit';
import { Shell } from './Shell';

/*
 * Запуск страницы, общий для before.html и after.html. Ни этот модуль, ни
 * оболочка не импортируют библиотеку и kit.ts (только типы): на странице
 * after.html до ленивой загрузки случая в документе не должно быть ни одного
 * CSS-файла.
 */

/**
 * Без `?case=` страница только объявляет список случаев, с ним — рендерит
 * оболочку и случай.
 *
 * @param getCaseView Компонент случая; получает функцию, которой случай
 * сообщает своё описание, когда оно загружено
 */
export const start = (
  order: Order,
  cases: string[],
  getCaseView: (
    caseId: string,
    describe: (definition: OverrideCase) => void,
  ) => ComponentType,
) => {
  const caseId = new URLSearchParams(window.location.search).get('case');
  const api: Api = {
    order,
    cases,
    caseId,
    status: caseId ? 'loading' : 'idle',
    checks: [],
    facts: { atStart: countSheets() },
    sheets,
    probe: () => {
      const probe = document.querySelector(`.${PROBE_CLASS}`);
      return probe
        ? getComputedStyle(probe)
            .getPropertyValue('--df-overrides-order')
            .trim()
        : '';
    },
    measure: (index) => measure(api.checks[index]),
  };
  window.__DF_OVERRIDES__ = api;
  if (!caseId) return;
  if (!cases.includes(caseId)) {
    api.status = 'error';
    api.error = `Нет случая ${caseId}`;
    return;
  }

  const CaseView = getCaseView(caseId, (definition) => {
    api.title = definition.title;
    api.finding = definition.finding;
    api.checks = definition.checks;
  });
  const container = document.getElementById('root');
  if (!container) throw new Error('В документе нет #root');
  createRoot(container).render(<Shell api={api} CaseView={CaseView} />);
};

/** `./cases/name.tsx` → `name` */
export const caseIdOf = (path: string): string =>
  path.replace(/^.*\//, '').replace(/\.tsx$/, '');
