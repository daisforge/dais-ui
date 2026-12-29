import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, cleanup, render, screen } from '@testing-library/react';
import * as uiTokens from '@ui-kit/tokens';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { TourWidget } from './TourWidget';
import { tourWidgetClassNames as cls } from './TourWidget.classNames';
import styles from './TourWidget.module.css';
import { tourWidgetThemePalettes } from './TourWidget.palette';
import { tourWidgetTokens as tokens } from './TourWidget.tokens';

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute('data-theme');
});

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

const escapeRe = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Классы styled-components элемента — все, кроме перечисленных своих */
const getScClasses = (element: Element, own: string[]) =>
  Array.from(element.classList).filter((name) => !own.includes(name));

/**
 * Есть ли во вставленном CSS правило с классом styled-components, повторённым
 * `times` раз подряд, и объявлением `declaration`
 */
const hasRepeatedClassRule = (
  element: Element,
  own: string[],
  times: number,
  declaration: string,
) => {
  const css = getInjectedCss();
  return getScClasses(element, own).some((name) =>
    new RegExp(
      `(?<![\\w-])${escapeRe(`.${name}`.repeat(times))}(?!\\.)\\s*\\{[^}]*${escapeRe(declaration)}`,
    ).test(css),
  );
};

const getRoot = (container: HTMLElement) => {
  const root = container.querySelector<HTMLElement>(`.${cls.root}`);
  if (!root) throw new Error('Корень TourWidget не найден');
  return root;
};

describe('TourWidget', () => {
  it('ставит корню публичные классы, класс модуля и className потребителя', () => {
    const { container } = render(<TourWidget className="custom-root" />);
    const root = getRoot(container);

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains(cls.vertical)).toBe(true);
    expect(root.classList.contains('custom-root')).toBe(true);
  });

  it('передаёт ориентацию data-атрибутом и публичным классом', () => {
    const { container, rerender } = render(<TourWidget />);
    expect(getRoot(container).dataset['orientation']).toBe('vertical');

    rerender(<TourWidget orientation="horizontal" />);
    const root = getRoot(container);
    expect(root.dataset['orientation']).toBe('horizontal');
    expect(root.classList.contains(cls.horizontal)).toBe(true);
    expect(root.classList.contains(cls.vertical)).toBe(false);
  });

  it('включает тёмную палитру по data-theme документа', async () => {
    const { container } = render(<TourWidget />);
    expect(getRoot(container).hasAttribute('data-dark-theme')).toBe(false);

    await act(async () => {
      document.documentElement.setAttribute('data-theme', 'betaCoreDark');
    });
    expect(getRoot(container).hasAttribute('data-dark-theme')).toBe(true);

    await act(async () => {
      document.documentElement.setAttribute('data-theme', 'light');
    });
    expect(getRoot(container).hasAttribute('data-dark-theme')).toBe(false);
  });

  it('не передаёт служебные пропсы в DOM', () => {
    const { container } = render(
      <TourWidget $css={{ width: '340px' }} orientation="horizontal">
        <TourWidget.Header title="Заголовок" $css={{ rowGap: '2px' }} />
      </TourWidget>,
    );
    const root = getRoot(container);

    for (const element of [root, ...Array.from(root.querySelectorAll('*'))]) {
      expect(element.hasAttribute('$css')).toBe(false);
      expect(element.hasAttribute('orientation')).toBe(false);
      expect(element.hasAttribute('activestepindex')).toBe(false);
    }
  });

  it('применяет $css корня утроенным классом поверх раскладки частей', () => {
    const { container } = render(
      <TourWidget
        $css={{ width: '340px', [tokens.borderRadius]: '16px' }}
        className="custom-root"
      />,
    );
    const root = getRoot(container);
    const own = [cls.root, cls.vertical, styles.root, 'custom-root'];

    expect(getComputedStyle(root).width).toBe('340px');
    expect(getComputedStyle(root).getPropertyValue(tokens.borderRadius)).toBe(
      '16px',
    );
    expect(hasRepeatedClassRule(root, own, 3, 'width:340px')).toBe(true);
  });

  it('рисует подложку: SVG-хвост, полосу и овал с публичными классами', () => {
    const { container } = render(<TourWidget />);
    const root = getRoot(container);

    const shape = root.querySelector(`.${cls.shapeGradient}`);
    expect(shape?.tagName.toLowerCase()).toBe('svg');
    expect(shape?.classList.contains(styles.shapeGradient)).toBe(true);
    expect(shape?.getAttribute('focusable')).toBe('false');
    expect(shape?.getAttribute('preserveAspectRatio')).toBe('none');
    expect(shape?.getAttribute('aria-hidden')).toBe('true');

    const gradients = root.querySelectorAll(`.${cls.gradient}`);
    expect(gradients).toHaveLength(2);
    expect(gradients[0]?.classList.contains(styles.gradient)).toBe(true);
    expect(gradients[0]?.classList.contains(styles.ovalGradient)).toBe(false);
    expect(gradients[1]?.classList.contains(styles.gradient)).toBe(true);
    expect(gradients[1]?.classList.contains(styles.ovalGradient)).toBe(true);
  });

  it.each([
    ['Header', cls.header, styles.header],
    ['Content', cls.content, styles.content],
    ['Footer', cls.footer, styles.footer],
  ] as const)(
    '%s: публичный класс, класс модуля, className и $css удвоенным классом',
    (part, publicClass, moduleClass) => {
      const Part = TourWidget[part];
      const { container } = render(
        <TourWidget>
          <Part className="custom-part" $css={{ marginTop: '13px' }} />
        </TourWidget>,
      );
      const element = container.querySelector(`.${publicClass}`);
      if (!element) throw new Error(`${part} не найден`);

      expect(element.classList.contains(moduleClass)).toBe(true);
      expect(element.classList.contains('custom-part')).toBe(true);
      expect(getComputedStyle(element).marginTop).toBe('13px');
      expect(
        hasRepeatedClassRule(
          element,
          [publicClass, moduleClass, 'custom-part'],
          2,
          'margin-top:13px',
        ),
      ).toBe(true);
    },
  );

  it('Header: заголовок и описание с публичными классами и классами модуля', () => {
    render(
      <TourWidget>
        <TourWidget.Header title="Заголовок" description="Описание" />
      </TourWidget>,
    );

    const title = screen.getByText('Заголовок');
    expect(title.classList.contains(cls.headerTitle)).toBe(true);
    expect(title.classList.contains(styles.headerTitle)).toBe(true);

    const description = screen.getByText('Описание');
    expect(description.classList.contains(cls.headerDescription)).toBe(true);
    expect(description.classList.contains(styles.headerDescription)).toBe(true);
  });

  it('Bullets: классы, CSS-переменные сдвига и ширины, $css', () => {
    const { container } = render(
      <TourWidget activeStepIndex={9}>
        <TourWidget.Bullets
          count={10}
          className="custom-bullets"
          style={{ marginLeft: '3px' }}
          $css={{ paddingTop: '5px' }}
        />
      </TourWidget>,
    );
    const bullets = container.querySelector<HTMLElement>(`.${cls.bullets}`);
    if (!bullets) throw new Error('Bullets не найден');

    expect(bullets.classList.contains(styles.bullets)).toBe(true);
    expect(bullets.classList.contains('custom-bullets')).toBe(true);
    // Окно из 7 буллетов сдвинуто к концу: 3 шага по 16px
    expect(bullets.style.getPropertyValue(tokens.bulletsOffset)).toBe('-48px');
    expect(bullets.style.getPropertyValue(tokens.bulletsWidth)).toBe('104px');
    expect(bullets.style.marginLeft).toBe('3px');
    expect(getComputedStyle(bullets).paddingTop).toBe('5px');
    expect(
      hasRepeatedClassRule(
        bullets,
        [cls.bullets, styles.bullets, 'custom-bullets'],
        2,
        'padding-top:5px',
      ),
    ).toBe(true);

    const track = bullets.firstElementChild;
    expect(track?.classList.contains(cls.bulletsTrack)).toBe(true);
    expect(track?.classList.contains(styles.bulletsTrack)).toBe(true);

    const items = bullets.querySelectorAll(`.${cls.bullet}`);
    expect(items).toHaveLength(10);
    expect(items[9]?.classList.contains(cls.bulletActive)).toBe(true);
    expect(items[3]?.classList.contains(cls.bulletEdge)).toBe(true);
    expect(items[2]?.classList.contains(cls.bulletEdge)).toBe(false);
  });

  it('Bullet: классы, активное состояние и $css', () => {
    const { container } = render(
      <TourWidget activeStepIndex={1}>
        <TourWidget.Bullet
          index={1}
          className="custom-bullet"
          $css={{ opacity: 0.5 }}
        />
      </TourWidget>,
    );
    const bullet = container.querySelector(`.${cls.bullet}`);
    if (!bullet) throw new Error('Bullet не найден');

    expect(bullet.tagName.toLowerCase()).toBe('span');
    expect(bullet.classList.contains(styles.bullet)).toBe(true);
    expect(bullet.classList.contains(cls.bulletActive)).toBe(true);
    expect(bullet.classList.contains('custom-bullet')).toBe(true);
    expect(bullet.getAttribute('aria-current')).toBe('step');
    expect(getComputedStyle(bullet).opacity).toBe('0.5');
    expect(bullet.hasAttribute('index')).toBe(false);
    expect(bullet.hasAttribute('active')).toBe(false);
  });
});

describe('TourWidget.module.css', () => {
  // Импорт модуля в тестах подменён, поэтому исходник читается с диска
  const cssSource = readFileSync(
    join(import.meta.dirname, 'TourWidget.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  /** Значения сравниваются без разницы в переносах и пробелах */
  const normalize = (value: string) =>
    value
      .replace(/\s+/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/\s*,\s*/g, ', ')
      .trim();

  const tokenValues: Readonly<Record<string, unknown>> = uiTokens;

  /** token(name) — так же, как подставляет плагин сборки */
  const expandTokens = (value: string) =>
    value.replace(/token\((\w+)\)/g, (_call, name: string) => {
      const tokenValue = tokenValues[name];
      if (typeof tokenValue !== 'string') {
        throw new Error(`Нет токена ${name}`);
      }
      return tokenValue;
    });

  /** Переменные палитры из верхнеуровневого правила с этим селектором */
  const readPalette = (selector: string) => {
    const block = new RegExp(`^${escapeRe(selector)} \\{([^}]*)\\}`, 'm').exec(
      cssSource,
    )?.[1];
    if (!block) throw new Error(`Нет правила ${selector}`);

    return Object.fromEntries(
      Array.from(block.matchAll(/(--tour-widget-theme-[\w-]+):([^;]+);/g)).map(
        ([, name, value = '']) => [name, normalize(expandTokens(value))],
      ),
    );
  };

  const normalizePalette = (palette: Record<string, string>) =>
    Object.fromEntries(
      Object.entries(palette).map(([name, value]) => [name, normalize(value)]),
    );

  it('палитра светлой темы совпадает с TourWidget.palette.ts', () => {
    expect(readPalette('.root')).toEqual(
      normalizePalette(tourWidgetThemePalettes.light),
    );
  });

  it('палитра тёмной темы совпадает с TourWidget.palette.ts', () => {
    expect(readPalette('.root:where([data-dark-theme])')).toEqual(
      normalizePalette(tourWidgetThemePalettes.dark),
    );
  });

  it('fallback градиентов — палитра светлой темы, как в sc-версии', () => {
    const css = normalize(cssSource);
    const light = tourWidgetThemePalettes.light;

    for (const name of [
      tokens.themeGradientVertical,
      tokens.themeGradientHorizontal,
      tokens.themeOvalBackground,
    ]) {
      expect(css).toContain(`var(${name}, ${normalize(light[name])})`);
    }
    expect(css).toContain(
      `var(${tokens.gradientBackground}, ${normalize(
        light[tokens.themeGradientHorizontal],
      )})`,
    );
  });

  it('использует только объявленные переменные tourWidgetTokens', () => {
    const declared = new Set<string>(Object.values(tokens));
    const used = new Set(cssSource.match(/--tour-widget-[\w-]+/g));

    expect(Array.from(used).filter((name) => !declared.has(name))).toEqual([]);
  });
});
