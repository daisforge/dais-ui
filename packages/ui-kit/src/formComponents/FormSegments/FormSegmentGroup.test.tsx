import { cleanup, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import type { FieldErrors } from 'react-hook-form';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, describe, expect, it } from 'vitest';

import { cls } from './classNames';
import { FormSegmentGroup } from './FormSegmentGroup';
import styles from './FormSegments.module.css';
import type { FormSegmentGroupProps } from './types';

afterEach(cleanup);

type TValues = { segment: string[] };

const Wrapper = ({
  children,
  errors,
}: {
  children: ReactNode;
  errors?: FieldErrors<TValues>;
}) => {
  const methods = useForm<TValues>({
    defaultValues: { segment: ['a'] },
    errors,
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const items = [
  { value: 'a', label: 'Первый' },
  { value: 'b', label: 'Второй' },
];

const renderGroup = (
  props: Partial<FormSegmentGroupProps<TValues>> = {},
  errors?: FieldErrors<TValues>,
) =>
  render(
    <Wrapper errors={errors}>
      <FormSegmentGroup<TValues> name="segment" items={items} {...props} />
    </Wrapper>,
  );

/** Контейнер — родитель скрытого input для react-hook-form */
const getContainer = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[type="hidden"]')
    ?.parentElement as HTMLElement;

describe('FormSegmentGroup', () => {
  it('ставит класс модуля контейнеру и сохраняет className и style потребителя', () => {
    const { container } = renderGroup({
      className: 'consumer',
      style: { maxWidth: 300 },
    });

    const root = getContainer(container);
    expect(root.classList.contains(styles.container)).toBe(true);
    expect(root.classList.contains('consumer')).toBe(true);
    expect(root.style.maxWidth).toBe('300px');
  });

  it('с label рендерит скрытый TextField с публичным классом и классом модуля', () => {
    const { container } = renderGroup({ label: 'Сегменты' });

    const hidden = container.querySelector<HTMLElement>(`.${cls.hiddenInput}`);
    expect(hidden).not.toBeNull();
    expect(hidden?.classList.contains(styles.hiddenField)).toBe(true);
    expect(screen.getByText('Сегменты')).not.toBeNull();
  });

  it('без label и titleCaption скрытый TextField не рендерится', () => {
    const { container } = renderGroup();
    expect(container.querySelector(`.${cls.hiddenInput}`)).toBeNull();
  });

  it('$mode из orientation не попадает в DOM и не даёт атрибутов контейнеру', () => {
    const { container } = renderGroup({ orientation: 'vertical' });

    const root = getContainer(container);
    expect(root.hasAttribute('$mode')).toBe(false);
    expect(root.hasAttribute('data-mode')).toBe(false);
    expect(container.querySelector('[\\$mode]')).toBeNull();
  });

  it('показывает текст ошибки, а с showError=false — скрывает', () => {
    const errors = {
      segment: { type: 'required', message: 'Выберите сегмент' },
    };

    renderGroup({}, errors);
    expect(screen.queryByText('Выберите сегмент')).not.toBeNull();

    cleanup();
    renderGroup({ showError: false }, errors);
    expect(screen.queryByText('Выберите сегмент')).toBeNull();
  });
});
