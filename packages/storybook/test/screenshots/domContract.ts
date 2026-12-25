import fs from 'node:fs';
import path from 'node:path';

import type { Page } from 'playwright';

// DOM-контракт story: у каждого элемента — значение атрибута class и имена
// data-*, и сколько в story таких элементов. Потребители стилизуют по
// нехешированным классам и data-атрибутам, а их пропажу не видят ни
// TypeScript, ни отчёты API, ни PNG. Здесь DOM только снимается, как есть;
// хешированные имена отбрасывает и сравнивает со снимком scripts/dom-contract
// (npm run dom-contract:check).

/** Элемент story: одинаковые элементы записаны один раз. */
export interface DomContractElement {
  /** Значение атрибута class: порядок классов нужен фильтру sc. */
  class: string;
  /** Имена data-атрибутов элемента. */
  data: string[];
  /** Сколько таких элементов в story. */
  count: number;
}

export interface DomContractRecord {
  id: string;
  /** Элементы, у которых есть класс или data-атрибут. */
  elements?: DomContractElement[];
  /** false — два снятия подряд так и не совпали за отведённые попытки. */
  settled?: boolean;
  /** Почему DOM снять не удалось. */
  error?: string;
}

/** Выполняется в браузере. */
function collectInPage(): DomContractElement[] {
  const elements = new Map<string, DomContractElement>();
  // Служебные узлы превью Storybook и раннера — не часть story.
  const service =
    'script, style, link, template, #storybook-docs, .sb-preparing-story, .sb-preparing-docs, .sb-nopreview, .sb-errordisplay, #screenshot-monospace-probe';
  const visit = (element: Element) => {
    if (element.matches(service)) return;
    // У SVG className — объект, поэтому читаем атрибут.
    const className = (element.getAttribute('class') ?? '')
      .split(/\s+/)
      .filter(Boolean)
      .join(' ');
    const data = element
      .getAttributeNames()
      .filter((name) => name.startsWith('data-'))
      .sort();
    if (className || data.length) {
      const key = JSON.stringify([className, data]);
      const known = elements.get(key);
      if (known) known.count += 1;
      else elements.set(key, { class: className, data, count: 1 });
    }
    // Содержимое canvas не отображается, стилизовать его нельзя. У
    // glide-data-grid там дерево доступности: оно строится с задержкой, и
    // число его ячеек от прогона к прогону разное.
    if (element.localName === 'canvas') return;
    Array.from(element.children).forEach(visit);
  };
  // От html, а не от #storybook-root: порталы (модалки, поповеры, тултипы)
  // лежат в body, а темы и блокировка прокрутки ставят атрибуты на html и body.
  visit(document.documentElement);
  return [...elements]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, element]) => element);
}

/** Выполняется в браузере: два кадра, чтобы отложенный рендер успел в DOM. */
function nextFramesInPage() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

/**
 * Снимает DOM-контракт story и пишет запись в каталог артефактов. Не бросает:
 * сбой снятия не должен менять исход скриншотного теста. Запись с `error` или
 * без записи проверка контракта считает непроверенной story.
 */
export async function recordDomContract(
  page: Page,
  artifacts: string,
  id: string,
) {
  const record: DomContractRecord = { id };
  try {
    // Снятие повторяем, пока два подряд не совпадут: stories с порталами и
    // ленивой отрисовкой дорисовываются после окончания render и play.
    let sample = await page.evaluate(collectInPage);
    let settled = false;
    for (let attempt = 0; attempt < 20 && !settled; attempt += 1) {
      await page.evaluate(nextFramesInPage);
      const next = await page.evaluate(collectInPage);
      settled = JSON.stringify(next) === JSON.stringify(sample);
      sample = next;
    }
    Object.assign(record, { elements: sample, settled });
  } catch (error) {
    record.error = String(error);
  }
  const folder = path.join(artifacts, 'dom-contract');
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(
    path.join(folder, `${id}.json`),
    JSON.stringify(record, null, 2),
  );
}
