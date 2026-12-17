import { act, cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AnalyticalWidget } from './AnalyticalWidget';
import { analyticalWidgetClassNames as cls } from './AnalyticalWidget.constants';
import styles from './AnalyticalWidget.module.css';
import dotsStyles from './components/AnalyticalWidgetButtons/AnalyticalWidgetIconButtonDots.module.css';
import chipsStyles from './components/AnalyticalWidgetChips/AnalyticalWidgetChipsGroup.module.css';
import headerStyles from './components/AnalyticalWidgetHeader/AnalyticalWidgetHeader.module.css';

beforeEach(() => {
  // Popover из sdds-finai (Tooltip иконки информации) читает matchMedia, а в jsdom его нет.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const getByClass = (container: HTMLElement, className: string) => {
  const element = container.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Нет элемента с классом ${className}`);
  return element;
};

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

describe('AnalyticalWidget', () => {
  it('ставит классы модуля рядом с публичными и размер data-атрибутом', () => {
    const { container } = render(
      <AnalyticalWidget
        size="m"
        topSlot="Фильтры"
        contentSlot="Контент"
        classes={{
          root: 'custom-root',
          topSlot: 'custom-top',
          contentSlot: 'custom-content',
        }}
      />,
    );

    const root = getByClass(container, cls.root);
    expect(root.tagName).toBe('ARTICLE');
    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('custom-root')).toBe(true);
    expect(root.dataset['size']).toBe('m');
    // Служебные пропсы sc-версии не попадают в DOM
    expect(root.hasAttribute('$size')).toBe(false);
    expect(root.hasAttribute('$css')).toBe(false);

    const topSlot = getByClass(container, cls.topSlot);
    expect(topSlot.classList.contains(styles.topSlot)).toBe(true);
    expect(topSlot.classList.contains('custom-top')).toBe(true);
    expect(topSlot.textContent).toBe('Фильтры');

    const content = getByClass(container, cls.contentSlot);
    expect(content.classList.contains(styles.content)).toBe(true);
    expect(content.classList.contains('custom-content')).toBe(true);
  });

  it('middleSlot отрисован только в размере l', () => {
    const { container, rerender } = render(
      <AnalyticalWidget size="l" middleSlot="Табы" contentSlot="Контент" />,
    );

    const middle = getByClass(container, cls.middleSlot);
    expect(middle.classList.contains(styles.middleSlot)).toBe(true);
    expect(middle.textContent).toBe('Табы');

    rerender(
      <AnalyticalWidget size="s" middleSlot="Табы" contentSlot="Контент" />,
    );
    expect(container.querySelector(`.${cls.middleSlot}`)).toBeNull();
  });

  it('скролл contentSlot включён по умолчанию и выключается пропом', () => {
    const { container, rerender } = render(
      <AnalyticalWidget size="l" contentSlot="Контент" />,
    );

    const content = getByClass(container, cls.contentSlot);
    expect(content.dataset['scrollable']).toBe('true');
    expect(content.hasAttribute('scrollable')).toBe(false);

    rerender(
      <AnalyticalWidget size="l" scrollable={false} contentSlot="Контент" />,
    );
    expect(content.hasAttribute('data-scrollable')).toBe(false);
  });

  it('ставит маркер hasRightSlot, когда у шапки заполнен rightSlot', () => {
    const { container, rerender } = render(
      <AnalyticalWidget
        size="l"
        headerSlot={<AnalyticalWidget.Header title="Т" rightSlot="Справа" />}
        contentSlot="Контент"
      />,
    );

    const root = getByClass(container, cls.root);
    expect(root.classList.contains(cls.hasRightSlot)).toBe(true);

    rerender(
      <AnalyticalWidget
        size="l"
        headerSlot={<AnalyticalWidget.Header title="Т" />}
        contentSlot="Контент"
      />,
    );
    expect(root.classList.contains(cls.hasRightSlot)).toBe(false);
  });

  it('передаёт style корню', () => {
    const { container } = render(
      <AnalyticalWidget
        size="m"
        contentSlot="Контент"
        style={{ paddingTop: '13px' }}
      />,
    );

    expect(getByClass(container, cls.root).style.paddingTop).toBe('13px');
  });

  it('применяет $css к корню поверх стилей модуля', () => {
    const { container } = render(
      <AnalyticalWidget
        size="l"
        contentSlot="Контент"
        $css={{ paddingTop: '13px' }}
      />,
    );

    const root = getByClass(container, cls.root);
    expect(getComputedStyle(root).paddingTop).toBe('13px');

    // Классы корня, кроме своих и модуля, — классы styled-components
    const scClasses = Array.from(root.classList).filter(
      (name) => name !== cls.root && name !== styles.root,
    );
    const css = getInjectedCss();
    // Удвоенный класс перекрывает класс модуля при любом порядке подключения CSS
    expect(
      scClasses.some((name) =>
        new RegExp(`\\.${name}\\.${name}\\s*\\{[^}]*padding-top:\\s*13px`).test(
          css,
        ),
      ),
    ).toBe(true);
  });
});

describe('AnalyticalWidget.Header', () => {
  it('ставит классы модуля на части шапки и сохраняет публичные', async () => {
    const { container } = render(
      <AnalyticalWidget.Header
        className="custom-header"
        title="Заголовок"
        subtitle="Подзаголовок"
        badge="Метка"
        badgeStyles={{ textTransform: 'none' }}
        infoTooltipText="Подсказка"
        rightSlot="Справа"
      />,
    );
    // Popper пересчитывает позицию Tooltip асинхронно: ждём его, чтобы
    // обновление состояния Popover не выходило за пределы act
    await act(async () => {});

    const header = getByClass(container, cls.header);
    expect(header.tagName).toBe('HEADER');
    expect(header.classList.contains(headerStyles.header)).toBe(true);
    expect(header.classList.contains('custom-header')).toBe(true);

    expect(getByClass(container, headerStyles.leftSlot)).toBeTruthy();
    expect(getByClass(container, headerStyles.titleContainer)).toBeTruthy();
    expect(getByClass(container, headerStyles.rightSlot).textContent).toBe(
      'Справа',
    );

    const actions = getByClass(container, cls.headerActions);
    expect(actions.classList.contains(headerStyles.headerActions)).toBe(true);

    const badge = screen.getByText('Метка');
    expect(badge.tagName).toBe('P');
    expect(badge.classList.contains(headerStyles.afterTitle)).toBe(true);
    expect(badge.style.textTransform).toBe('none');

    // Заголовок и подзаголовок — корни TypographyWithAutoTooltip
    const texts = container.querySelectorAll(
      `.${headerStyles.textWithTooltip}`,
    );
    expect(texts).toHaveLength(2);
    expect(texts[0]?.textContent).toBe('Заголовок');
    expect(texts[1]?.textContent).toBe('Подзаголовок');
  });

  it('оборачивает заголовок в Link с классом модуля и классом потребителя', () => {
    render(
      <AnalyticalWidget.Header
        title="Ссылка"
        titleLinkProps={{ href: '#target', className: 'custom-link' }}
      />,
    );

    const link = screen.getByRole('link');
    expect(link.classList.contains(headerStyles.titleLink)).toBe(true);
    expect(link.classList.contains('custom-link')).toBe(true);
    expect(link.textContent).toBe('Ссылка');
  });
});

describe('AnalyticalWidget.DotsIconButton', () => {
  it('без absolute не оборачивает кнопку', () => {
    const { container } = render(
      <AnalyticalWidget.DotsIconButton aria-label="Меню" />,
    );

    expect(container.querySelector(`.${dotsStyles.absoluteDots}`)).toBeNull();
    expect(screen.getByRole('button', { name: 'Меню' })).toBeTruthy();
  });

  it('с absolute передаёт отступ в CSS-переменную, по умолчанию 12px', () => {
    const { container, rerender } = render(
      <AnalyticalWidget.DotsIconButton aria-label="Меню" absolute />,
    );

    const wrapper = getByClass(container, dotsStyles.absoluteDots);
    expect(
      wrapper.style.getPropertyValue('--analytical-widget-dots-offset'),
    ).toBe('12px');
    expect(wrapper.hasAttribute('$offset')).toBe(false);

    rerender(
      <AnalyticalWidget.DotsIconButton
        aria-label="Меню"
        absolute
        absoluteOffset={20}
      />,
    );
    expect(
      wrapper.style.getPropertyValue('--analytical-widget-dots-offset'),
    ).toBe('20px');
  });
});

describe('AnalyticalWidget.Chips', () => {
  it('ставит классы модуля на группу и чипы рядом с классами потребителя', () => {
    vi.useFakeTimers();
    const { container } = render(
      <AnalyticalWidget.Chips
        opened
        className="custom-group"
        chips={[
          { key: 1, text: 'Первый', className: 'custom-chip' },
          { key: 2, text: 'Второй' },
        ]}
      />,
    );

    // Чипы появляются после задержки открытия
    act(() => {
      vi.advanceTimersByTime(400);
    });

    const group = getByClass(container, chipsStyles.chipGroup);
    expect(group.classList.contains('custom-group')).toBe(true);

    const chips = container.querySelectorAll<HTMLElement>(
      `.${chipsStyles.chip}`,
    );
    expect(chips).toHaveLength(2);
    expect(chips[0]?.classList.contains('custom-chip')).toBe(true);
    expect(chips[0]?.textContent).toBe('Первый');
    expect(chips[1]?.textContent).toBe('Второй');
  });
});
