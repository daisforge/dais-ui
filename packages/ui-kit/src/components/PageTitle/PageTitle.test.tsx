import { cleanup, render } from '@testing-library/react';
import { BreakpointContext } from '@ui-kit/utils/breakpoint/BreackpointContext';
import { DEFAULT_BREAKPOINT_CONFIG } from '@ui-kit/utils/breakpoint/const';
import type { Breakpoint } from '@ui-kit/utils/breakpoint/types';
import React, { createRef, type ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PageTitle } from './PageTitle';
import { pageTitleClassNames } from './PageTitle.classNames';
import styles from './PageTitle.module.css';

afterEach(cleanup);

const renderAt = (breakpoint: Breakpoint, element: ReactElement) =>
  render(
    <BreakpointContext.Provider
      value={{ breakpoint, breakpointConfig: DEFAULT_BREAKPOINT_CONFIG }}
    >
      {element}
    </BreakpointContext.Provider>,
  );

const getPart = (container: HTMLElement, className: string) => {
  const element = container.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Элемент .${className} не отрисован`);
  return element;
};

/** Контейнер кнопки «назад»: тот же публичный класс стоит и на IconButton. */
const getBackButtonContainer = (container: HTMLElement) =>
  getPart(container, styles.backButton);

const fullTitle = (
  <PageTitle
    title="Заголовок"
    subtitle="Подзаголовок"
    titleSlot={<span>слот</span>}
    rightSlot={<span>справа</span>}
    breadcrumbs={{ items: [{ title: 'Главная' }] }}
    showBackButton
    onBackClick={vi.fn()}
  />
);

describe('PageTitle', () => {
  it('сохраняет публичные классы и добавляет классы модуля', () => {
    const { container } = render(fullTitle);

    const pairs: [string, string][] = [
      [pageTitleClassNames.root, styles.root],
      [pageTitleClassNames.content, styles.content],
      [pageTitleClassNames.leftBlock, styles.leftBlock],
      [pageTitleClassNames.titleBlock, styles.titleBlock],
      [pageTitleClassNames.titleRow, styles.titleRow],
      [pageTitleClassNames.title, styles.title],
      [pageTitleClassNames.titleSlot, styles.titleSlot],
      [pageTitleClassNames.rightBlock, styles.rightBlock],
    ];
    pairs.forEach(([publicClass, moduleClass]) => {
      expect(
        getPart(container, publicClass).classList.contains(moduleClass),
      ).toBe(true);
    });

    getPart(container, pageTitleClassNames.breadcrumbs);
    getPart(container, pageTitleClassNames.subtitle);
    expect(
      getBackButtonContainer(container).classList.contains(
        pageTitleClassNames.backIconButton,
      ),
    ).toBe(true);
  });

  it('сохраняет DOM-структуру частей', () => {
    const { container } = render(fullTitle);
    const parentOf = (className: string) =>
      getPart(container, className).parentElement;

    const root = getPart(container, pageTitleClassNames.root);
    expect(parentOf(pageTitleClassNames.breadcrumbs)).toBe(root);
    expect(parentOf(pageTitleClassNames.content)).toBe(root);
    expect(parentOf(pageTitleClassNames.leftBlock)).toBe(
      getPart(container, pageTitleClassNames.content),
    );
    expect(parentOf(pageTitleClassNames.rightBlock)).toBe(
      getPart(container, pageTitleClassNames.content),
    );
    expect(getBackButtonContainer(container).parentElement).toBe(
      getPart(container, pageTitleClassNames.leftBlock),
    );
    expect(parentOf(pageTitleClassNames.titleRow)).toBe(
      getPart(container, pageTitleClassNames.titleBlock),
    );
    expect(parentOf(pageTitleClassNames.subtitle)).toBe(
      getPart(container, pageTitleClassNames.titleBlock),
    );
    expect(parentOf(pageTitleClassNames.title)).toBe(
      getPart(container, pageTitleClassNames.titleRow),
    );
    expect(parentOf(pageTitleClassNames.titleSlot)).toBe(
      getPart(container, pageTitleClassNames.titleRow),
    );
  });

  it('ставит контейнеру кнопки «назад» data-adaptive только в адаптивном режиме', () => {
    const { container, rerender } = renderAt('l', fullTitle);
    expect(getBackButtonContainer(container).dataset['adaptive']).toBe('');

    rerender(
      <BreakpointContext.Provider
        value={{ breakpoint: 'l', breakpointConfig: DEFAULT_BREAKPOINT_CONFIG }}
      >
        <PageTitle title="Заголовок" showBackButton disableMediaAdaptive />
      </BreakpointContext.Provider>,
    );
    expect(
      getBackButtonContainer(container).dataset['adaptive'],
    ).toBeUndefined();

    cleanup();
    const desktop = renderAt('xl', fullTitle);
    expect(
      getBackButtonContainer(desktop.container).dataset['adaptive'],
    ).toBeUndefined();
  });

  it('передаёт className, ref и атрибуты корню, а $css и служебные пропсы — нет', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = renderAt(
      'l',
      <PageTitle
        ref={ref}
        title="Заголовок"
        className="custom"
        data-testid="page-title"
        $css="color: red;"
        showBackButton
      />,
    );
    const root = getPart(container, pageTitleClassNames.root);

    expect(ref.current).toBe(root);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.dataset['testid']).toBe('page-title');
    expect(root.hasAttribute('$css')).toBe(false);

    const backButton = getBackButtonContainer(container);
    expect(backButton.hasAttribute('$isAdaptive1280')).toBe(false);
    expect(backButton.hasAttribute('$isadaptive1280')).toBe(false);
  });

  it('не рендерит необязательные части без соответствующих пропсов', () => {
    const { container } = render(<PageTitle title="Заголовок" />);

    [
      pageTitleClassNames.breadcrumbs,
      pageTitleClassNames.subtitle,
      pageTitleClassNames.titleSlot,
      pageTitleClassNames.rightBlock,
      pageTitleClassNames.backIconButton,
    ].forEach((className) => {
      expect(container.querySelector(`.${className}`)).toBeNull();
    });
  });
});
