import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

import type { Page } from 'playwright';

import { prepareScreenshotFrame } from './capture';

// Вычисленные стили story для сравнения двух сборок Storybook
// (scripts/computed-styles, npm run computed-styles:compare). Инструмент на
// время миграции стилей: PNG не видит свойств, которые не рисуются в
// зафиксированном состоянии story (overflow, flex-shrink, z-index, transition),
// и не сравнивает stories с screenshot.skip. Здесь стили только снимаются, как
// есть; сопоставление элементов и разбор расхождений — вне контейнера.
//
// Снятие включается переменной SCREENSHOT_COMPUTED_STYLES=1
// (npm run computed-styles:capture): обычному прогону скриншотов оно не нужно.

/** Таблица стилей: значение свойства хранится, если отличается от частого. */
export interface StyleTable {
  /** Имена свойств в порядке значений. */
  props: string[];
  /** Самое частое значение каждого свойства среди стилей story. */
  defaults: string[];
  /** Стили: индекс свойства → значение, отличное от частого. */
  styles: Record<number, string>[];
}

export interface ComputedStylesElement {
  /** Индекс родителя в списке элементов, -1 у корня. */
  parent: number;
  tag: string;
  class: string;
  /** role, type, data-*, aria-* и флаги состояния: для сопоставления и отчёта. */
  attrs?: Record<string, string>;
  /** Начало собственного текста элемента. */
  text?: string;
  /** Имена свойств инлайн-стиля. */
  inline?: string[];
  /** Индекс стиля в таблице `element`. */
  style: number;
  /** Псевдоэлементы: имя → индекс стиля в таблице `pseudo`. */
  pseudo?: Record<string, number>;
  /** Положение в документе: x, y, ширина, высота. */
  rect: [number, number, number, number];
}

export interface ComputedStylesSample {
  elements: ComputedStylesElement[];
  /** Вычисленные значения (computedStyleMap): `width: auto`, а не пиксели. */
  element: StyleTable;
  /** Итоговые значения псевдоэлементов (getComputedStyle). */
  pseudo: StyleTable;
  /** @keyframes, на которые ссылаются стили: имя → текст правил. */
  keyframes: Record<string, string>;
  /** Custom properties корня документа: токены тем. */
  rootVars: Record<string, string>;
  /**
   * box-sizing элементов без сброса `* { box-sizing: border-box }`, который
   * ставит декоратор Storybook: по символу на элемент, `b` — border-box, `c` —
   * content-box. У потребителя такого сброса может не быть, а со сбросом
   * потеря собственного правила (класс `Box-root`) не видна.
   */
  boxSizing: string;
}

export interface SettledSample {
  sample: ComputedStylesSample;
  /** false — два снятия подряд так и не совпали за отведённые попытки. */
  settled: boolean;
  attempts: number;
}

export interface ComputedStylesRecord extends Partial<SettledSample> {
  id: string;
  /** У story есть screenshot.skip: PNG для неё не сравнивается. */
  skipped: boolean;
  /**
   * Стили при другой ширине окна: ключ — ширина в пикселях. Скриншот снят при
   * одной ширине и медиа-запросов остальных диапазонов не видит.
   */
  widths?: Record<string, SettledSample>;
  /** Подготовка кадра (завершение анимаций) у story с skip не удалась. */
  prepareError?: string;
  /** Почему стили снять не удалось. */
  error?: string;
}

export const computedStylesEnabled =
  process.env.SCREENSHOT_COMPUTED_STYLES === '1';

/**
 * Ширины окна сверх основной (1440px). Брейкпоинты библиотеки — 768, 960,
 * 1280 и 1920px: 1100px переключает запросы с границей 1280px, 800px — с
 * границей 960px и отличает её от 768px.
 */
const EXTRA_WIDTHS = [1100, 800];

/**
 * Выполняется в браузере. Конечные анимации и переходы завершает, бесконечные
 * (спиннеры) ставит на паузу в начале: иначе transform и opacity зависели бы
 * от момента снятия.
 */
function freezeAnimationsInPage() {
  document.getAnimations().forEach((animation) => {
    const end = animation.effect?.getComputedTiming().endTime;
    try {
      if (typeof end === 'number' && Number.isFinite(end)) {
        if (animation.playState !== 'finished') animation.finish();
      } else {
        animation.pause();
        animation.currentTime = 0;
      }
    } catch {
      // Анимацию без длительности или на удалённом элементе не остановить.
    }
  });
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

/** Выполняется в браузере. */
function collectInPage(): ComputedStylesSample {
  // Служебные узлы превью Storybook и раннера — не часть story.
  const service =
    'head, script, style, link, template, noscript, #storybook-docs, .sb-preparing-story, .sb-preparing-docs, .sb-nopreview, .sb-errordisplay, #screenshot-monospace-probe';
  const kept = new Set([
    'id',
    'role',
    'type',
    'name',
    'for',
    'tabindex',
    'disabled',
    'readonly',
    'hidden',
    'open',
    'popover',
    'contenteditable',
    'draggable',
  ]);
  const short = (value: string, length: number) =>
    value.length > length ? `${value.slice(0, length)}…` : value;

  interface Rows {
    props: string[];
    index: Map<string, number>;
    rows: string[][];
  }
  const rowsOf = (props: string[]): Rows => ({
    props,
    index: new Map(),
    rows: [],
  });
  const add = (table: Rows, values: string[]) => {
    const key = values.join('\u0001');
    const known = table.index.get(key);
    if (known !== undefined) return known;
    table.index.set(key, table.rows.length);
    table.rows.push(values);
    return table.rows.length - 1;
  };
  // Самое частое значение свойства в story не записываем в каждый стиль:
  // иначе запись story занимала бы мегабайты.
  const pack = (table: Rows): StyleTable => {
    const defaults = table.props.map((_, column) => {
      const counts = new Map<string, number>();
      let best = '';
      let bestCount = 0;
      table.rows.forEach((row) => {
        const value = row[column] ?? '';
        const count = (counts.get(value) ?? 0) + 1;
        counts.set(value, count);
        if (count > bestCount) {
          best = value;
          bestCount = count;
        }
      });
      return best;
    });
    return {
      props: table.props,
      defaults,
      styles: table.rows.map((row) => {
        const style: Record<number, string> = {};
        row.forEach((value, column) => {
          if (value !== defaults[column]) style[column] = value;
        });
        return style;
      }),
    };
  };

  // Custom properties не сравниваем: перевод перенёс часть значений в
  // инлайн-переменные, а итог виден в обычных свойствах.
  const longhands = Array.from(
    getComputedStyle(document.documentElement),
  ).filter((prop) => !prop.startsWith('--'));
  const column: Record<string, number> = {};
  longhands.forEach((prop, index) => {
    column[prop] = index;
  });
  const elementTable = rowsOf(longhands);
  const pseudoTable = rowsOf(longhands);
  const animationNames = new Set<string>();

  // В нижнем регистре: Chromium отдаёт имя, совпавшее с ключевым словом CSS, в
  // его написании (`scalex` из правила становится `scaleX`).
  const noteAnimations = (names: string) => {
    names.split(', ').forEach((name) => {
      if (name !== 'none') animationNames.add(name.toLowerCase());
    });
  };
  const pseudoStyle = (element: Element, pseudo: string) => {
    const style = getComputedStyle(element, pseudo);
    noteAnimations(style.animationName);
    return add(
      pseudoTable,
      longhands.map((prop) => style.getPropertyValue(prop)),
    );
  };

  const elements: ComputedStylesElement[] = [];
  const nodes: Element[] = [];
  const scrollable = /auto|scroll|overlay/;
  const visit = (element: Element, parent: number) => {
    if (element.matches(service)) return;
    const map = element.computedStyleMap();
    const values = longhands.map((prop) => map.getAll(prop).join(', '));
    const valueOf = (prop: string) => values[column[prop] ?? -1] ?? '';
    noteAnimations(valueOf('animation-name'));

    const pseudo: Record<string, number> = {};
    ['::before', '::after'].forEach((name) => {
      const content = getComputedStyle(element, name).content;
      if (content !== 'none' && content !== 'normal')
        pseudo[name] = pseudoStyle(element, name);
    });
    if (element.localName === 'li' && valueOf('display') === 'list-item')
      pseudo['::marker'] = pseudoStyle(element, '::marker');
    if (element.hasAttribute('placeholder'))
      pseudo['::placeholder'] = pseudoStyle(element, '::placeholder');
    // Полосы прокрутки: правила ::-webkit-scrollbar не попадают в стиль
    // самого элемента.
    if (
      scrollable.test(valueOf('overflow-x')) ||
      scrollable.test(valueOf('overflow-y')) ||
      element === document.documentElement
    )
      [
        '::-webkit-scrollbar',
        '::-webkit-scrollbar-thumb',
        '::-webkit-scrollbar-track',
      ].forEach((name) => {
        pseudo[name] = pseudoStyle(element, name);
      });

    const attrs: Record<string, string> = {};
    element.getAttributeNames().forEach((name) => {
      if (
        kept.has(name) ||
        name.startsWith('data-') ||
        name.startsWith('aria-')
      )
        attrs[name] = short(element.getAttribute(name) ?? '', 60);
    });
    const text = short(
      Array.from(element.childNodes)
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent ?? '')
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim(),
      40,
    );
    const inline =
      element instanceof HTMLElement || element instanceof SVGElement
        ? Array.from(element.style)
        : [];
    const box = element.getBoundingClientRect();
    const round = (value: number) => Math.round(value * 100) / 100;
    const index = elements.length;
    nodes.push(element);
    elements.push({
      parent,
      tag: element.localName,
      // У SVG className — объект, поэтому читаем атрибут.
      class: (element.getAttribute('class') ?? '')
        .split(/\s+/)
        .filter(Boolean)
        .join(' '),
      ...(Object.keys(attrs).length ? { attrs } : {}),
      ...(text ? { text } : {}),
      ...(inline.length ? { inline } : {}),
      style: add(elementTable, values),
      ...(Object.keys(pseudo).length ? { pseudo } : {}),
      rect: [
        round(box.x + window.scrollX),
        round(box.y + window.scrollY),
        round(box.width),
        round(box.height),
      ],
    });
    // Содержимое canvas не отображается. У glide-data-grid там дерево
    // доступности: оно строится с задержкой, и число ячеек от прогона к
    // прогону разное.
    if (element.localName === 'canvas') return;
    Array.from(element.children).forEach((child) => visit(child, index));
  };
  // От html, а не от #storybook-root: порталы (модалки, поповеры, тултипы)
  // лежат в body.
  visit(document.documentElement, -1);

  // Имена @keyframes у sc и CSS-модулей хешированы по-разному: сравнивать
  // нужно содержимое правил, поэтому записываем его рядом с именем.
  const keyframes: Record<string, string> = {};
  const walk = (rules: CSSRuleList) => {
    Array.from(rules).forEach((rule) => {
      if (rule instanceof CSSKeyframesRule) {
        if (animationNames.has(rule.name.toLowerCase()))
          keyframes[rule.name] = Array.from(rule.cssRules)
            .map((frame) => frame.cssText)
            .join(' ');
      } else if ('cssRules' in rule) walk(rule.cssRules as CSSRuleList);
    });
  };
  Array.from(document.styleSheets).forEach((sheet) => {
    try {
      walk(sheet.cssRules);
    } catch {
      // Таблица с другого источника недоступна для чтения.
    }
  });

  // Сброс снимаем и возвращаем в одной задаче: до возврата браузер не
  // раскладывает и не рисует страницу, поэтому story этого не замечает.
  const resets: CSSStyleRule[] = [];
  const findResets = (rules: CSSRuleList) => {
    Array.from(rules).forEach((rule) => {
      if (rule instanceof CSSStyleRule) {
        if (
          rule.style.boxSizing === 'border-box' &&
          /^\*(\s*,\s*\*?::?(before|after))*$/.test(rule.selectorText.trim())
        )
          resets.push(rule);
      } else if ('cssRules' in rule) findResets(rule.cssRules as CSSRuleList);
    });
  };
  Array.from(document.styleSheets).forEach((sheet) => {
    try {
      findResets(sheet.cssRules);
    } catch {
      // Таблица с другого источника недоступна для чтения.
    }
  });
  const priorities = resets.map((rule) =>
    rule.style.getPropertyPriority('box-sizing'),
  );
  resets.forEach((rule) => rule.style.removeProperty('box-sizing'));
  const boxSizing = nodes
    .map((node) =>
      getComputedStyle(node).boxSizing === 'border-box' ? 'b' : 'c',
    )
    .join('');
  resets.forEach((rule, index) =>
    rule.style.setProperty('box-sizing', 'border-box', priorities[index]),
  );

  const rootVars: Record<string, string> = {};
  document.documentElement.computedStyleMap().forEach((value, prop) => {
    if (prop.startsWith('--')) rootVars[prop] = value.join(', ').trim();
  });

  return {
    elements,
    element: pack(elementTable),
    pseudo: pack(pseudoTable),
    keyframes,
    rootVars,
    boxSizing,
  };
}

/**
 * Снимает вычисленные стили story и пишет запись в каталог артефактов. Не
 * бросает: сбой снятия или записи не должен менять исход скриншотного теста.
 *
 * У story с screenshot.skip кадр не снимался, поэтому её анимации ещё не
 * завершены: перед снятием выполняем ту же подготовку, что и перед кадром.
 */
export async function recordComputedStyles(
  page: Page,
  artifacts: string,
  id: string,
  skipped: boolean,
) {
  const record: ComputedStylesRecord = { id, skipped };
  try {
    if (skipped) {
      try {
        await page.waitForLoadState('networkidle', { timeout: 10_000 });
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.mouse.move(0, 0);
        await prepareScreenshotFrame(page, 10_000);
      } catch (error) {
        record.prepareError = String(error);
      }
    }
    // Снятие повторяем, пока два подряд не совпадут: stories с порталами и
    // ленивой отрисовкой дорисовываются после окончания render и play.
    const settle = async (): Promise<SettledSample> => {
      await page.evaluate(freezeAnimationsInPage);
      let sample = await page.evaluate(collectInPage);
      let serialized = JSON.stringify(sample);
      let settled = false;
      let attempts = 1;
      for (; attempts < 8 && !settled; attempts += 1) {
        // У story без кадра состояние может зависеть от ответа MSW: ждём дольше.
        if (skipped) await page.waitForTimeout(250);
        await page.evaluate(freezeAnimationsInPage);
        const next = await page.evaluate(collectInPage);
        const nextSerialized = JSON.stringify(next);
        settled = nextSerialized === serialized;
        sample = next;
        serialized = nextSerialized;
      }
      return { sample, settled, attempts };
    };
    Object.assign(record, await settle());
    const viewport = page.viewportSize();
    if (viewport) {
      record.widths = {};
      for (const width of EXTRA_WIDTHS) {
        await page.setViewportSize({ width, height: viewport.height });
        record.widths[width] = await settle();
      }
      await page.setViewportSize(viewport);
      await page.evaluate(freezeAnimationsInPage);
    }
  } catch (error) {
    record.error = String(error);
  }
  try {
    const folder = path.join(artifacts, 'computed-styles');
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(
      path.join(folder, `${id}.json.gz`),
      zlib.gzipSync(JSON.stringify(record)),
    );
  } catch (error) {
    // Story без записи сравнение назовёт само: её не будет в каталоге прогона.
    process.stderr.write(
      `Вычисленные стили ${id} не записаны: ${String(error)}\n`,
    );
  }
}
