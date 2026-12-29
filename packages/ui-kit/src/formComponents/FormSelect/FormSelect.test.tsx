import { cleanup, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, describe, expect, it } from 'vitest';

import { FormSelect } from './FormSelect';
import styles from './FormSelect.module.css';

afterEach(cleanup);

type TValues = { select: string };

const Wrapper = ({ children }: { children: ReactNode }) => {
  const methods = useForm<TValues>({ defaultValues: { select: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const items = [
  { value: 'a', label: 'Первый' },
  { value: 'b', label: 'Второй' },
];

const getRoot = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('*')).find((node) =>
    node.classList.contains(styles.select),
  );

describe('FormSelect', () => {
  it('ставит класс модуля на корень Select', () => {
    const { container } = render(
      <Wrapper>
        <FormSelect<TValues> name="select" label="Лейбл" items={items} />
      </Wrapper>,
    );

    expect(getRoot(container)).toBeDefined();
  });

  it('сохраняет className потребителя рядом с классом модуля', () => {
    const { container } = render(
      <Wrapper>
        <FormSelect<TValues>
          name="select"
          label="Лейбл"
          items={items}
          className="consumer"
        />
      </Wrapper>,
    );

    const root = getRoot(container);
    expect(root?.classList.contains('consumer')).toBe(true);
  });
});
