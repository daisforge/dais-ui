import { cleanup, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, describe, expect, it } from 'vitest';

import { FormDatePicker } from './FormDatePicker';
import datePickerStyles from './FormDatePicker/FormDatePicker.module.css';
import { FormDatePickerRange } from './FormDatePickerRange';
import rangeStyles from './FormDatePickerRange/FormDatePickerRange.module.css';

afterEach(cleanup);

type TValues = { date: string; range: { dateFrom: string; dateTo: string } };

const Wrapper = ({ children }: { children: ReactNode }) => {
  const methods = useForm<TValues>({
    defaultValues: { date: '', range: { dateFrom: '', dateTo: '' } },
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const findByClass = (container: HTMLElement, className: string) =>
  Array.from(container.querySelectorAll<HTMLElement>('*')).filter((node) =>
    node.classList.contains(className),
  );

describe('FormDatePicker', () => {
  it('ставит класс модуля на корень DatePicker рядом с className потребителя', () => {
    const { container } = render(
      <Wrapper>
        <FormDatePicker<TValues>
          name="date"
          label="Лейбл"
          className="consumer"
        />
      </Wrapper>,
    );

    const roots = findByClass(container, datePickerStyles.datePicker);
    expect(roots).toHaveLength(1);
    expect(roots[0]?.classList.contains('consumer')).toBe(true);
  });

  it('ставит класс модуля и без className потребителя', () => {
    const { container } = render(
      <Wrapper>
        <FormDatePicker<TValues> name="date" label="Лейбл" />
      </Wrapper>,
    );

    expect(findByClass(container, datePickerStyles.datePicker)).toHaveLength(1);
  });
});

describe('FormDatePickerRange', () => {
  it('ставит класс модуля на корень DatePickerRange рядом с className потребителя', () => {
    const { container } = render(
      <Wrapper>
        <FormDatePickerRange<TValues>
          name="range"
          label="Лейбл"
          size="s"
          className="consumer"
        />
      </Wrapper>,
    );

    const roots = findByClass(container, rangeStyles.datePickerRange);
    expect(roots).toHaveLength(1);
    expect(roots[0]?.classList.contains('consumer')).toBe(true);
  });
});
