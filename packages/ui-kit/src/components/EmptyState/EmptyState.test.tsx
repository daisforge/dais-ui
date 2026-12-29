import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { EmptyState } from './EmptyState';
import { emptyStateClassNames } from './EmptyState.constants';
import styles from './EmptyState.module.css';

afterEach(cleanup);

const getRoot = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(`.${emptyStateClassNames.root}`);

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

describe('EmptyState', () => {
  it('ставит размер data-атрибутом на части, которые от него зависят', () => {
    render(<EmptyState size="m" title="Заголовок" subtitle="Описание" />);

    const title = screen.getByRole('heading', { name: 'Заголовок' });
    expect(title.classList.contains(styles.title)).toBe(true);
    expect(title.getAttribute('data-size')).toBe('m');

    const subtitle = screen.getByText('Описание');
    expect(subtitle.classList.contains(styles.subtitle)).toBe(true);
    expect(subtitle.getAttribute('data-size')).toBe('m');

    const image = screen.getByRole('img').parentElement;
    expect(image?.classList.contains(styles.image)).toBe(true);
    expect(image?.getAttribute('data-size')).toBe('m');
  });

  it('не передаёт size и centered в DOM как атрибуты', () => {
    const { container } = render(
      <EmptyState size="l" title="Заголовок" centered />,
    );

    const root = getRoot(container);
    expect(root?.hasAttribute('size')).toBe(false);
    expect(root?.hasAttribute('centered')).toBe(false);
    expect(
      screen.getByRole('heading', { name: 'Заголовок' }).hasAttribute('size'),
    ).toBe(false);
  });

  it('centered добавляет data-атрибут корню', () => {
    const { container, rerender } = render(<EmptyState size="s" />);
    expect(getRoot(container)?.hasAttribute('data-centered')).toBe(false);

    rerender(<EmptyState size="s" centered />);
    expect(getRoot(container)?.hasAttribute('data-centered')).toBe(true);
  });

  it('сохраняет публичные классы и классы потребителя рядом со своими', () => {
    const { container } = render(
      <EmptyState
        size="l"
        title="Заголовок"
        subtitle="Описание"
        className="custom-root"
        classes={{
          root: 'custom-root-2',
          title: 'custom-title',
          subtitle: 'custom-subtitle',
          buttons: 'custom-buttons',
          extraButton: 'custom-extra',
          icon: 'custom-icon',
        }}
        buttons={[{ type: 'button', props: { text: 'Действие' } }]}
        extraButton={{ type: 'button', props: { text: 'Ещё' } }}
      />,
    );

    const root = getRoot(container);
    expect(root?.classList.contains('custom-root')).toBe(true);
    expect(root?.classList.contains('custom-root-2')).toBe(true);
    expect(root?.classList.contains(styles.root)).toBe(true);

    const title = screen.getByRole('heading', { name: 'Заголовок' });
    expect(title.classList.contains(emptyStateClassNames.title)).toBe(true);
    expect(title.classList.contains('custom-title')).toBe(true);

    const buttons = container.querySelector(`.${emptyStateClassNames.buttons}`);
    expect(buttons?.classList.contains(styles.buttons)).toBe(true);
    expect(buttons?.classList.contains('custom-buttons')).toBe(true);

    expect(
      container
        .querySelector(`.${emptyStateClassNames.extraButton}`)
        ?.classList.contains('custom-extra'),
    ).toBe(true);
    expect(
      screen.getByRole('img').parentElement?.classList.contains('custom-icon'),
    ).toBe(true);
  });

  it('передаёт style корню', () => {
    const { container } = render(
      <EmptyState size="s" style={{ paddingTop: '13px' }} />,
    );

    expect(getRoot(container)?.style.paddingTop).toBe('13px');
  });

  it('применяет $css к корню поверх стилей модуля', () => {
    const { container } = render(
      <EmptyState size="s" $css={{ paddingTop: '13px' }} />,
    );

    const root = getRoot(container);
    // Классы корня, кроме своих и модуля, — классы styled-components
    const scClasses = Array.from(root?.classList ?? []).filter(
      (name) => name !== emptyStateClassNames.root && name !== styles.root,
    );
    expect(scClasses.length).toBeGreaterThan(0);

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
