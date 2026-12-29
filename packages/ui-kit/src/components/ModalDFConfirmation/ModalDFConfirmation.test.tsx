import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { modalDFClassNames } from '@ui-kit/components/ModalDF';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { iconColors } from './constants';
import { ModalDFConfirmation } from './ModalDFConfirmation';
import styles from './ModalDFConfirmation.module.css';

afterEach(cleanup);

const variantClasses = Object.keys(iconColors).map(
  (key) => styles[key as keyof typeof iconColors],
);

const renderModal = (
  props: Partial<React.ComponentProps<typeof ModalDFConfirmation>> = {},
) =>
  render(
    <ModalDFConfirmation
      opened
      onClose={() => {}}
      content={{ header: 'Заголовок', body: 'Текст' }}
      {...props}
    />,
  );

const getRoot = () => {
  const root = screen
    .getByText('Текст')
    .closest<HTMLElement>(`.${styles.root}`);
  expect(root).not.toBeNull();
  return root as HTMLElement;
};

const getContainer = () =>
  screen
    .getByText('Текст')
    .closest<HTMLElement>(`.${modalDFClassNames.container}`);

describe('ModalDFConfirmation: классы стилей', () => {
  it('без view: корень с классом модуля над контейнером ModalDF, без модификаторов', () => {
    renderModal({ className: 'custom-modal' });
    const root = getRoot();

    // правила адресованы потомку .root .modalDF_container
    const container = getContainer();
    expect(container).not.toBeNull();
    expect(root.contains(container)).toBe(true);

    expect(root.classList.contains('custom-modal')).toBe(true);
    expect(root.classList.contains(styles.withView)).toBe(false);
    variantClasses.forEach((cls) =>
      expect(root.classList.contains(cls)).toBe(false),
    );

    // без view и icon — служебные кнопки в шапке, своего блока иконки нет
    expect(document.querySelector(`.${styles.iconBlock}`)).toBeNull();
    expect(document.querySelector(`.${styles.serviceButtons}`)).toBeNull();
    expect(
      root.querySelectorAll(`.${modalDFClassNames.serviceButtons}`),
    ).toHaveLength(1);
  });

  it('view без icon: модификаторы варианта есть, блока иконки нет', () => {
    renderModal({ view: 'warning' });
    const root = getRoot();

    expect(root.classList.contains(styles.withView)).toBe(true);
    expect(root.classList.contains(styles.warning)).toBe(true);
    expect(root.classList.contains(styles.positive)).toBe(false);
    expect(document.querySelector(`.${styles.iconBlock}`)).toBeNull();
  });

  it('view и icon: иконка в блоке, служебные кнопки вынесены из шапки', () => {
    renderModal({
      view: 'negative',
      icon: <svg data-testid="icon" />,
    });
    const root = getRoot();

    expect(root.classList.contains(styles.withView)).toBe(true);
    expect(root.classList.contains(styles.negative)).toBe(true);

    const iconBlock = screen.getByTestId('icon').parentElement;
    expect(iconBlock?.classList.contains(styles.iconBlock)).toBe(true);

    const serviceButtons = Array.from(
      root.querySelectorAll(`.${modalDFClassNames.serviceButtons}`),
    );
    expect(serviceButtons).toHaveLength(1);
    const [buttons] = serviceButtons;
    expect(buttons?.classList.contains(styles.serviceButtons)).toBe(true);
    expect(buttons?.closest(`.${modalDFClassNames.header}`)).toBeNull();
  });

  it('view не попадает в DOM атрибутом', () => {
    renderModal({ view: 'info', icon: <svg data-testid="icon" /> });

    expect(document.querySelector('[view], [\\$view]')).toBeNull();
  });
});

describe('ModalDFConfirmation: CSS', () => {
  // Импорт CSS-модуля в тестах подменён, поэтому исходник читается с диска
  const cssSource = readFileSync(
    join(import.meta.dirname, 'ModalDFConfirmation.module.css'),
    'utf8',
  );

  it('для каждого значения view (ключи iconColors) есть градиент-модификатор', () => {
    Object.keys(iconColors).forEach((key) => {
      const token = `data${key.charAt(0).toUpperCase()}${key.slice(1)}Gradient`;
      expect(cssSource).toContain(
        `.root:where(.${key}) :global(.modalDF_container)::after {\n  background: token(${token});`,
      );
    });
  });

  it('селекторы CSS совпадают с публичным классом контейнера ModalDF', () => {
    expect(cssSource).toContain(`:global(.${modalDFClassNames.container})`);
  });
});
