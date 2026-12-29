import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FormTextArea } from './FormTextArea';
import styles from './FormTextArea.module.css';
import type { FormTextAreaProps } from './types';

// Атом подписывается на ResizeObserver, которого нет в jsdom
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

type TValues = { text: string };

const Wrapper = ({
  children,
  value,
}: {
  children: ReactNode;
  value: string;
}) => {
  const methods = useForm<TValues>({ defaultValues: { text: value } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const renderArea = (
  value = 'Текст',
  props: Partial<FormTextAreaProps<TValues>> = {},
) =>
  render(
    <Wrapper value={value}>
      <FormTextArea<TValues> name="text" label="Лейбл" {...props} />
    </Wrapper>,
  );

const findByClass = (container: HTMLElement, className: string) =>
  Array.from(container.querySelectorAll<HTMLElement>('*')).filter((node) =>
    node.classList.contains(className),
  );

describe('FormTextArea', () => {
  it('ставит класс модуля на корень TextArea рядом с className потребителя', () => {
    const { container } = renderArea('Текст', { className: 'consumer' });

    const roots = findByClass(container, styles.textArea);
    expect(roots).toHaveLength(1);
    expect(roots[0]?.classList.contains('consumer')).toBe(true);
    expect(roots[0]?.contains(screen.getByRole('textbox'))).toBe(true);
  });

  it('ставит класс модуля кнопке «Очистить»', () => {
    renderArea();

    const button = screen.getByRole('button', { name: 'Очистить' });
    expect(button.classList.contains(styles.clearButton)).toBe(true);
  });

  it('не показывает «Очистить» при пустом значении и при showClearButton=false', () => {
    renderArea('');
    expect(screen.queryByRole('button', { name: 'Очистить' })).toBeNull();
    cleanup();

    renderArea('Текст', { showClearButton: false });
    expect(screen.queryByRole('button', { name: 'Очистить' })).toBeNull();
  });

  it('очищает значение по клику на «Очистить»', () => {
    renderArea();

    fireEvent.click(screen.getByRole('button', { name: 'Очистить' }));

    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('');
  });
});
