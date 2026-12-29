import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, describe, expect, it } from 'vitest';

import { FormTextField } from './FormTextField';
import styles from './FormTextField.module.css';
import type { FormTextFieldProps } from './types';

afterEach(cleanup);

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

const renderField = (
  value = 'Текст',
  props: Partial<FormTextFieldProps<TValues>> = {},
) =>
  render(
    <Wrapper value={value}>
      <FormTextField<TValues> name="text" label="Лейбл" {...props} />
    </Wrapper>,
  );

const getClearButton = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLButtonElement>('button')).find(
    (button) => button.classList.contains(styles.clearButton),
  );

const focusInput = () => {
  const input = screen.getByRole('textbox');
  act(() => input.focus());
  return input as HTMLInputElement;
};

describe('FormTextField', () => {
  it('скрывает кнопку очистки без фокуса', () => {
    const { container } = renderField();

    const button = getClearButton(container);
    expect(button).toBeDefined();
    expect(button?.dataset['hidden']).toBe('true');
  });

  it('показывает кнопку очистки в фокусе при непустом значении', () => {
    const { container } = renderField();

    focusInput();

    expect(getClearButton(container)?.hasAttribute('data-hidden')).toBe(false);
  });

  it('прячет кнопку очистки в фокусе при пустом значении', () => {
    const { container } = renderField('');

    focusInput();

    expect(getClearButton(container)?.dataset['hidden']).toBe('true');
  });

  it('прячет кнопку очистки у readOnly даже в фокусе', () => {
    const { container } = renderField('Текст', { readOnly: true });

    focusInput();

    expect(getClearButton(container)?.dataset['hidden']).toBe('true');
  });

  it('прячет кнопку снова после потери фокуса', () => {
    const { container } = renderField();

    const input = focusInput();
    act(() => input.blur());

    expect(getClearButton(container)?.dataset['hidden']).toBe('true');
  });

  it('не передаёт служебный проп видимости в DOM', () => {
    const { container } = renderField();

    const button = getClearButton(container);
    expect(button?.hasAttribute('$visibility')).toBe(false);
    expect(button?.hasAttribute('visibility')).toBe(false);
    expect(button?.getAttribute('style') ?? '').not.toContain('visibility');
  });

  it('очищает значение по клику на кнопку', () => {
    const { container } = renderField();

    const input = focusInput();
    const button = getClearButton(container);
    if (!button) throw new Error('Нет кнопки очистки');
    fireEvent.click(button);

    expect(input.value).toBe('');
  });
});
