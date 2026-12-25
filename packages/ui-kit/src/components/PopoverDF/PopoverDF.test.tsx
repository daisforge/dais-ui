import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PopoverDF } from './PopoverDF';
import styles from './PopoverDF.module.css';
import type { PopoverDFProps } from './types';

beforeEach(() => {
  // PopoverBeta из sdds-finai читает matchMedia, а в jsdom его нет
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const renderOpened = (props: Partial<PopoverDFProps> = {}) =>
  render(
    <PopoverDF
      target={<button type="button">Цель</button>}
      opened
      onToggle={() => {}}
      {...props}
    >
      <PopoverDF.Header
        title="Заголовок"
        description="Описание"
        bottomBlock={<span>Нижний блок</span>}
        className="custom-header"
        data-testid="header"
      />
      <PopoverDF.Body className="custom-body" data-testid="body">
        Контент
      </PopoverDF.Body>
      <PopoverDF.Footer className="custom-footer" data-testid="footer">
        Футер
      </PopoverDF.Footer>
    </PopoverDF>,
  );

const getPopoverRoot = () =>
  document.body.querySelector<HTMLElement>('.popover-root');

const getContainer = () =>
  getPopoverRoot()?.querySelector<HTMLElement>(`.${styles.container}`);

describe('PopoverDF: стили на CSS Modules', () => {
  it('ставит класс модуля на обёртку атома рядом с popover-root и className потребителя', () => {
    renderOpened({ className: 'custom-popover' });

    const root = getPopoverRoot();
    expect(root?.classList.contains(styles.popover)).toBe(true);
    expect(root?.classList.contains('custom-popover')).toBe(true);
  });

  it('передаёт размер контейнеру и описанию data-атрибутом, по умолчанию m', () => {
    const { rerender } = renderOpened();

    expect(getContainer()?.dataset['size']).toBe('m');
    const description = screen
      .getByText('Описание')
      .closest<HTMLElement>(`.${styles.headerDescription}`);
    expect(description?.dataset['size']).toBe('m');

    rerender(
      <PopoverDF
        target={<button type="button">Цель</button>}
        opened
        onToggle={() => {}}
        size="s"
      >
        <PopoverDF.Header title="Заголовок" description="Описание" />
      </PopoverDF>,
    );

    expect(getContainer()?.dataset['size']).toBe('s');
    expect(
      screen
        .getByText('Описание')
        .closest<HTMLElement>(`.${styles.headerDescription}`)?.dataset['size'],
    ).toBe('s');
  });

  it('ставит классы модуля на части и сохраняет классы потребителя и Box-root', () => {
    renderOpened();

    const header = screen.getByTestId('header');
    expect(header.classList.contains(styles.header)).toBe(true);
    expect(header.classList.contains('custom-header')).toBe(true);
    expect(header.classList.contains('Box-root')).toBe(true);

    const body = screen.getByTestId('body');
    expect(body.classList.contains(styles.body)).toBe(true);
    expect(body.classList.contains('custom-body')).toBe(true);
    expect(body.classList.contains('Box-root')).toBe(true);

    const footer = screen.getByTestId('footer');
    expect(footer.classList.contains(styles.footer)).toBe(true);
    expect(footer.classList.contains('custom-footer')).toBe(true);
    expect(footer.classList.contains('Box-root')).toBe(true);

    expect(header.querySelector(`.${styles.headerContent}`)).not.toBeNull();
    expect(header.querySelector(`.${styles.headerTitle}`)).not.toBeNull();
    expect(header.querySelector(`.${styles.headerActions}`)).not.toBeNull();
    expect(
      screen
        .getByText('Нижний блок')
        .parentElement?.classList.contains(styles.headerBottom),
    ).toBe(true);
  });

  it('не передаёт size в DOM как атрибут', () => {
    renderOpened({ size: 's' });

    expect(getContainer()?.hasAttribute('size')).toBe(false);
    expect(screen.getByTestId('header').hasAttribute('size')).toBe(false);
    expect(screen.getByTestId('header').hasAttribute('data-size')).toBe(false);
  });
});
