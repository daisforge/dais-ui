import { type Measurement, type SheetInfo, sheets } from './inspect';
import type { OverrideCheck } from './kit';

export type Order = 'before' | 'after';

/** Сколько правил styled-components и CSS-файлов в документе в этот момент */
export type SheetCount = { scRules: number; staticSheets: number };

/** Состояние страницы, которое читает scripts/overrides/check.mjs */
export type Api = {
  order: Order;
  /** Идентификаторы всех случаев — имена файлов в cases/ */
  cases: string[];
  caseId: string | null;
  status: 'idle' | 'loading' | 'ready' | 'error';
  error?: string;
  title?: string;
  finding?: string;
  checks: OverrideCheck[];
  /** Документ до первого рендера и перед загрузкой случая */
  facts: { atStart: SheetCount; beforeCase?: SheetCount };
  sheets: () => SheetInfo[];
  /** Значение пробы порядка: `sc` или `static`, см. probe.css */
  probe: () => string;
  measure: (index: number) => Measurement;
};

declare global {
  interface Window {
    __DF_OVERRIDES__?: Api;
  }
}

export const PROBE_CLASS = 'df-overrides-order-probe';

export const countSheets = (): SheetCount => {
  const list = sheets();
  return {
    scRules: list
      .filter(({ kind }) => kind === 'sc')
      .reduce((sum, { rules }) => sum + rules, 0),
    staticSheets: list.filter(({ kind }) => kind === 'static').length,
  };
};
