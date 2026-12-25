import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BlockTitle } from './BlockTitle';
import { blockTitleClassNames } from './BlockTitle.classname';
import styles from './BlockTitle.module.css';

afterEach(cleanup);

const getPart = (container: HTMLElement, className: string) => {
  const element = container.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Элемент .${className} не отрисован`);
  return element;
};

describe('BlockTitle', () => {
  it('сохраняет публичные классы и добавляет классы модуля', () => {
    const { container } = render(
      <BlockTitle
        title="Заголовок"
        description="Описание"
        onBackButtonClick={vi.fn()}
      />,
    );

    const pairs: [string, string][] = [
      [blockTitleClassNames.topBlock, styles.topBlock],
      [blockTitleClassNames.contentLeft, styles.contentLeft],
      [blockTitleClassNames.backButton, styles.backButton],
      [blockTitleClassNames.titleBlock, styles.titleBlock],
      [blockTitleClassNames.description, styles.description],
      [blockTitleClassNames.rightBlock, styles.rightBlock],
    ];
    pairs.forEach(([publicClass, moduleClass]) => {
      expect(
        getPart(container, publicClass).classList.contains(moduleClass),
      ).toBe(true);
    });

    getPart(container, blockTitleClassNames.container);
    getPart(container, blockTitleClassNames.title);
  });

  it('сохраняет DOM-структуру: строка заголовка и левая колонка без публичных классов', () => {
    const { container } = render(
      <BlockTitle
        title="Заголовок"
        description="Описание"
        containerProps={{ className: 'custom' }}
      />,
    );
    const root = getPart(container, blockTitleClassNames.container);
    expect(root.classList.contains('custom')).toBe(true);

    const row = getPart(container, styles.container);
    expect(row.parentElement).toBe(root);
    expect(
      getPart(container, blockTitleClassNames.contentLeft).parentElement,
    ).toBe(row);
    expect(
      getPart(container, blockTitleClassNames.rightBlock).parentElement,
    ).toBe(row);

    const leftBlock = getPart(container, styles.leftBlock);
    expect(
      getPart(container, blockTitleClassNames.titleBlock).parentElement,
    ).toBe(leftBlock);
    expect(
      getPart(container, blockTitleClassNames.description).parentElement,
    ).toBe(leftBlock);
  });

  it('помечает описание data-атрибутом, только когда есть левый слот заголовка', () => {
    const { container, rerender } = render(
      <BlockTitle title="Заголовок" description="Описание" />,
    );
    const getDescription = () =>
      getPart(container, blockTitleClassNames.description);

    expect(getDescription().dataset['hasLeftSlot']).toBeUndefined();

    rerender(
      <BlockTitle
        title="Заголовок"
        description="Описание"
        titleLeftSlot={<span>иконка</span>}
      />,
    );
    expect(getDescription().dataset['hasLeftSlot']).toBe('');
  });

  it('не передаёт служебный проп $hasLeftSlot в DOM', () => {
    const { container } = render(
      <BlockTitle
        title="Заголовок"
        description="Описание"
        titleLeftSlot={<span>иконка</span>}
      />,
    );
    const description = getPart(container, blockTitleClassNames.description);

    expect(description.hasAttribute('$hasLeftSlot')).toBe(false);
    expect(description.hasAttribute('$hasleftslot')).toBe(false);
  });

  it('не рендерит описание и кнопку назад без соответствующих пропсов', () => {
    const { container } = render(<BlockTitle title="Заголовок" />);

    expect(
      container.querySelector(`.${blockTitleClassNames.description}`),
    ).toBeNull();
    expect(
      container.querySelector(`.${blockTitleClassNames.backButton}`),
    ).toBeNull();
  });
});
