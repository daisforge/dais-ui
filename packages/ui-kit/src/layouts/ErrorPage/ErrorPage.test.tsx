import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { classNames } from './classNames';
import { ErrorPage } from './ErrorPage';
import styles from './ErrorPage.module.css';

afterEach(cleanup);

const getContent = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(`.${classNames.contentContainer}`);

/** Текст всех стилей, которые styled-components вставил в document */
const getInjectedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('\n');

describe('ErrorPage', () => {
  it('ставит классы модуля рядом с публичными классами', () => {
    const { container } = render(<ErrorPage statusCode={404} errorId="abc" />);

    const content = getContent(container);
    expect(content?.classList.contains(styles.content)).toBe(true);

    const root = content?.parentElement;
    expect(root?.classList.contains(styles.root)).toBe(true);
    // Корень по-прежнему Box
    expect(root?.classList.contains('Box-root')).toBe(true);

    const errorId = screen.getByText(/Идентификатор ошибки: abc/);
    expect(errorId.tagName).toBe('P');
    expect(errorId.classList.contains(styles.errorId)).toBe(true);
    expect(errorId.classList.contains(classNames['error-id'])).toBe(true);

    expect(
      screen
        .getByRole('heading', { name: 'Такой страницы нет' })
        .classList.contains(classNames.title),
    ).toBe(true);
  });

  it('отступ идентификатора ошибки зависит от наличия кнопок', () => {
    const { rerender } = render(<ErrorPage statusCode={404} errorId="abc" />);
    const getErrorId = () => screen.getByText(/Идентификатор ошибки/);

    // У 404 есть кнопка «На главную»
    expect(getErrorId().dataset['hasButtons']).toBe('true');
    expect(getErrorId().hasAttribute('$hasButtons')).toBe(false);

    // У 403 кнопок нет
    rerender(<ErrorPage statusCode={403} errorId="abc" />);
    expect(getErrorId().hasAttribute('data-has-buttons')).toBe(false);
  });

  it('передаёт containerProps в Box и сохраняет className потребителя', () => {
    const { container } = render(
      <ErrorPage
        statusCode={500}
        containerProps={{
          className: 'custom-root',
          style: { paddingTop: 7 },
          id: 'error-page',
        }}
      />,
    );

    const root = getContent(container)?.parentElement;
    expect(root?.id).toBe('error-page');
    expect(root?.style.paddingTop).toBe('7px');
    expect(root?.classList.contains('custom-root')).toBe(true);
    expect(root?.classList.contains(styles.root)).toBe(true);
  });

  it('применяет $css из containerProps к корню', () => {
    const { container } = render(
      <ErrorPage
        statusCode={500}
        containerProps={{ $css: { minHeight: 613 } }}
      />,
    );

    const root = getContent(container)?.parentElement;
    expect(root?.hasAttribute('$css')).toBe(false);

    // Классы корня, кроме своих, публичного Box-root и модуля, — классы sc
    const scClasses = Array.from(root?.classList ?? []).filter(
      (name) => name !== 'Box-root' && name !== styles.root,
    );
    const css = getInjectedCss();
    expect(
      scClasses.some((name) =>
        new RegExp(`\\.${name}\\s*\\{[^}]*min-height:\\s*613px`).test(css),
      ),
    ).toBe(true);
  });
});
