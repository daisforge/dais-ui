import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import React from 'react';
import type { FieldErrors } from 'react-hook-form';
import { FormProvider, useForm } from 'react-hook-form';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { formGroupRadioBoxClassNames as cls } from './classNames';
import { FormRadiobox } from './FormRadiobox';
import { FormRadioGroup } from './FormRadioGroup';
import styles from './FormRadioGroupBox.module.css';
import type { FormRadioGroupProps } from './types';

afterEach(cleanup);

type TValues = { choice: string };

const Wrapper = ({
  children,
  defaultValue = 'a',
  errors,
}: {
  children: ReactNode;
  defaultValue?: string;
  errors?: FieldErrors<TValues>;
}) => {
  const methods = useForm<TValues>({
    defaultValues: { choice: defaultValue },
    errors,
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

const renderGroup = (
  props: Partial<FormRadioGroupProps<TValues>> = {},
  wrapper: { errors?: FieldErrors<TValues> } = {},
) =>
  render(
    <Wrapper errors={wrapper.errors}>
      <FormRadioGroup<TValues> name="choice" {...props}>
        <FormRadiobox value="a" label="Вариант A" />
        <FormRadiobox value="b" label="Вариант B" className="consumer-box" />
        <span data-testid="other">Не радиокнопка</span>
      </FormRadioGroup>
    </Wrapper>,
  );

const getRadio = (label: string) =>
  screen.getByRole('radio', { name: label }) as HTMLInputElement;

/** Корень атома Radiobox — на него атом кладёт className */
const getRadioboxRoot = (label: string) =>
  getRadio(label).parentElement as HTMLElement;

const getContainer = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(`.${cls.groupBoxContainer}`);

describe('FormRadioGroup', () => {
  it('ставит классы модуля рядом с публичными классами', () => {
    const { container } = renderGroup({ label: 'Выбор' });

    const group = screen.getByRole('radiogroup');
    expect(group.classList.contains(styles.group)).toBe(true);

    const boxContainer = getContainer(container);
    expect(boxContainer?.classList.contains(styles.groupBoxContainer)).toBe(
      true,
    );

    const hidden = container.querySelector<HTMLElement>(`.${cls.hiddenInput}`);
    expect(hidden).not.toBeNull();
    expect(hidden?.classList.contains(styles.hiddenField)).toBe(true);
  });

  it('без label и titleCaption скрытый TextField не рендерится', () => {
    const { container } = renderGroup();
    expect(container.querySelector(`.${cls.hiddenInput}`)).toBeNull();
  });

  it('radioGroupMode ставит data-mode на контейнер и не попадает в DOM как проп', () => {
    const { container } = renderGroup({ radioGroupMode: 'row' });

    const boxContainer = getContainer(container);
    expect(boxContainer?.dataset['mode']).toBe('row');

    const group = screen.getByRole('radiogroup');
    expect(group.hasAttribute('$mode')).toBe(false);
    expect(group.hasAttribute('radiogroupmode')).toBe(false);
    expect(group.hasAttribute('data-mode')).toBe(false);
  });

  it('без radioGroupMode у контейнера нет data-mode', () => {
    const { container } = renderGroup();
    expect(getContainer(container)?.hasAttribute('data-mode')).toBe(false);
  });

  it('распознаёт FormRadiobox: checked по значению формы, onChange отдаёт значение', () => {
    const handleChange = vi.fn();
    renderGroup({ onChange: handleChange });

    expect(getRadio('Вариант A').checked).toBe(true);
    expect(getRadio('Вариант B').checked).toBe(false);
    expect(getRadio('Вариант A').name).toBe('choice');
    expect(getRadio('Вариант A').dataset['component']).toBe('FormRadiobox');

    fireEvent.click(getRadio('Вариант B'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange.mock.calls[0]?.[0]).toBe('b');
    expect(getRadio('Вариант B').checked).toBe(true);
    expect(getRadio('Вариант A').checked).toBe(false);
  });

  it('прочих детей отдаёт как есть', () => {
    renderGroup();
    expect(screen.getByTestId('other').textContent).toBe('Не радиокнопка');
  });

  it('при ошибке помечает радиокнопки классом ошибки, $isError не попадает в DOM', () => {
    renderGroup(
      {},
      { errors: { choice: { type: 'required', message: 'Выберите вариант' } } },
    );

    const root = getRadioboxRoot('Вариант A');
    expect(root.classList.contains(styles.radioboxError)).toBe(true);
    expect(root.hasAttribute('$iserror')).toBe(false);
    expect(getRadio('Вариант A').hasAttribute('$iserror')).toBe(false);
    expect(screen.getByText('Выберите вариант')).not.toBeNull();
  });

  it('без ошибки класса ошибки нет', () => {
    renderGroup();
    expect(
      getRadioboxRoot('Вариант A').classList.contains(styles.radioboxError),
    ).toBe(false);
  });

  it('сохраняет className потребителя у FormRadiobox и у группы', () => {
    // className нет в типах группы, но атом и прежняя sc-обёртка его принимали
    const untyped: Record<string, string> = { className: 'consumer-group' };
    render(
      <Wrapper>
        <FormRadioGroup<TValues> name="choice" {...untyped}>
          <FormRadiobox value="a" label="Вариант A" className="consumer-box" />
        </FormRadioGroup>
      </Wrapper>,
    );

    const group = screen.getByRole('radiogroup');
    expect(group.classList.contains('consumer-group')).toBe(true);
    expect(group.classList.contains(styles.group)).toBe(true);
    expect(
      getRadioboxRoot('Вариант A').classList.contains('consumer-box'),
    ).toBe(true);
  });
});

describe('FormRadiobox', () => {
  it('$isError даёт класс ошибки и не уходит в атом', () => {
    render(<FormRadiobox value="x" label="Икс" name="n" $isError />);

    const root = getRadioboxRoot('Икс');
    expect(root.classList.contains(styles.radioboxError)).toBe(true);
    expect(root.hasAttribute('$iserror')).toBe(false);
    expect(getRadio('Икс').hasAttribute('$iserror')).toBe(false);
  });

  it('сохраняет displayName и data-component для распознавания группой', () => {
    render(<FormRadiobox value="x" label="Икс" name="n" />);
    expect(FormRadiobox.displayName).toBe('FormRadiobox');
    expect(getRadio('Икс').dataset['component']).toBe('FormRadiobox');
  });
});
