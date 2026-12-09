import fs from 'node:fs';
import path from 'node:path';

import { AB_DIR } from './paths.mjs';

/**
 * Обстановка задач на графики: таблицы данных и готовая страница дашборда.
 * Агент читает их сам, как в настоящем проекте, поэтому лежат они в
 * песочнице, а не в тексте задачи.
 */
const CHART_FIXTURES = path.join(AB_DIR, 'fixtures/charts');
export const DASHBOARD_FIXTURE = path.join(
  CHART_FIXTURES,
  'SalesDashboard.tsx',
);

/** Куда фикстуры кладутся внутри песочницы. */
const TARGETS = [
  { from: 'data', to: 'data' },
  { from: 'SalesDashboard.tsx', to: 'src/dashboard/SalesDashboard.tsx' },
];

export function copyChartFixtures(sandboxDir) {
  for (const { from, to } of TARGETS) {
    const src = path.join(CHART_FIXTURES, from);
    const dest = path.join(sandboxDir, to);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(src, dest, { recursive: true });
  }
}

/** Записи `{ id, type }` литерального массива элементов сетки. */
export function gridItemsOf(code) {
  const out = [];
  const re =
    /\{\s*(?:id:\s*['"]([^'"]+)['"]\s*,\s*type:\s*['"]([a-z]+)['"]|type:\s*['"]([a-z]+)['"]\s*,\s*id:\s*['"]([^'"]+)['"])/g;
  for (const m of code.matchAll(re)) {
    out.push({ id: m[1] ?? m[4], type: m[2] ?? m[3] });
  }
  return out;
}

/** id виджетов, которые уже стоят на исходном дашборде. */
export function dashboardFixtureIds() {
  return new Set(
    gridItemsOf(fs.readFileSync(DASHBOARD_FIXTURE, 'utf8')).map((i) => i.id),
  );
}
