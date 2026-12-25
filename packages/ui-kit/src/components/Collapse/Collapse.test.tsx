import { act, cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Collapse } from './Collapse';
import styles from './Collapse.module.css';

const getContainers = (container: HTMLElement) => {
  const ext = container.querySelector<HTMLElement>('.ext-container');
  const int = container.querySelector<HTMLElement>('.int-container');
  if (!ext || !int) throw new Error('Контейнеры Collapse не отрисованы');
  return { ext, int };
};

describe('Collapse', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('сохраняет публичные классы контейнеров и добавляет классы модуля', () => {
    const { container } = render(<Collapse isOpen>Контент</Collapse>);
    const { ext, int } = getContainers(container);

    expect(ext.classList.contains(styles.extContainer)).toBe(true);
    expect(int.classList.contains(styles.intContainer)).toBe(true);
    expect(ext.contains(int)).toBe(true);
    expect(int.textContent).toBe('Контент');
  });

  it('по умолчанию — вертикальная ориентация, 0.5s, linear и 0px в закрытом состоянии', () => {
    const { container } = render(<Collapse>Контент</Collapse>);
    const { ext, int } = getContainers(container);

    expect(ext.getAttribute('data-orientation')).toBe('vertical');
    expect(int.getAttribute('data-orientation')).toBe('vertical');
    expect(ext.style.getPropertyValue('--collapse-duration')).toBe('0.5s');
    expect(ext.style.getPropertyValue('--collapse-timing-open')).toBe('linear');
    expect(ext.style.getPropertyValue('--collapse-timing-close')).toBe(
      'linear',
    );
    expect(ext.style.getPropertyValue('--collapse-size-on-close')).toBe('0px');
    // До первого замера внутреннего контейнера размер открытого состояния — 200px
    expect(ext.style.getPropertyValue('--collapse-size-on-open')).toBe('200px');
  });

  it('передаёт пропсы анимации и размеров в CSS-переменные', () => {
    const { container } = render(
      <Collapse
        orientation="horizontal"
        duration={0.3}
        animation={{ open: 'ease-in', close: 'ease-out' }}
        sizeOnOpen={120}
        sizeOnClose="10%"
      >
        Контент
      </Collapse>,
    );
    const { ext, int } = getContainers(container);

    expect(ext.getAttribute('data-orientation')).toBe('horizontal');
    expect(int.getAttribute('data-orientation')).toBe('horizontal');
    expect(ext.style.getPropertyValue('--collapse-duration')).toBe('0.3s');
    expect(ext.style.getPropertyValue('--collapse-timing-open')).toBe(
      'ease-in',
    );
    expect(ext.style.getPropertyValue('--collapse-timing-close')).toBe(
      'ease-out',
    );
    expect(ext.style.getPropertyValue('--collapse-size-on-open')).toBe('120px');
    expect(ext.style.getPropertyValue('--collapse-size-on-close')).toBe('10%');
  });

  it('помечает открытое состояние data-opened после старта открытия', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<Collapse>Контент</Collapse>);
    const { ext, int } = getContainers(container);

    expect(ext.hasAttribute('data-opened')).toBe(false);

    rerender(<Collapse isOpen>Контент</Collapse>);
    act(() => {
      vi.advanceTimersByTime(0);
    });

    expect(ext.hasAttribute('data-opened')).toBe(true);
    expect(int.hasAttribute('data-opened')).toBe(true);
  });

  it('размонтирует контент после закрытия с unMountOnClose', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Collapse isOpen unMountOnClose duration={0.2}>
        Контент
      </Collapse>,
    );

    rerender(
      <Collapse isOpen={false} unMountOnClose duration={0.2}>
        Контент
      </Collapse>,
    );
    // Пока идёт анимация закрытия, контейнер на месте
    expect(container.querySelector('.ext-container')).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(container.querySelector('.ext-container')).toBeNull();
  });

  it('extContainerCss и intContainerCss применяются поверх стилей модуля', () => {
    vi.useFakeTimers();
    const intContainerCss = {
      always: { opacity: '0' },
      onOpen: { opacity: 1 },
    };
    const { container, rerender } = render(
      <Collapse
        extContainerCss={{ overflow: 'visible' }}
        intContainerCss={intContainerCss}
      >
        Контент
      </Collapse>,
    );
    const { ext, int } = getContainers(container);

    expect(getComputedStyle(ext).overflow).toBe('visible');
    expect(getComputedStyle(int).opacity).toBe('0');

    rerender(
      <Collapse
        isOpen
        extContainerCss={{ overflow: 'visible' }}
        intContainerCss={intContainerCss}
      >
        Контент
      </Collapse>,
    );
    act(() => {
      vi.advanceTimersByTime(0);
    });

    expect(getComputedStyle(int).opacity).toBe('1');
  });

  it('containerClassName и containerStyle попадают на внешний контейнер, content* — на внутренний', () => {
    const { container } = render(
      <Collapse
        isOpen
        duration={0.3}
        containerClassName="custom-container"
        containerStyle={{ paddingTop: '13px' }}
        contentClassName="custom-content"
        contentStyle={{ opacity: 0.5 }}
      >
        Контент
      </Collapse>,
    );
    const { ext, int } = getContainers(container);

    expect(ext.classList.contains('custom-container')).toBe(true);
    expect(ext.classList.contains(styles.extContainer)).toBe(true);
    expect(ext.style.paddingTop).toBe('13px');
    // Стиль потребителя не вытесняет CSS-переменные из пропсов
    expect(ext.style.getPropertyValue('--collapse-duration')).toBe('0.3s');
    expect(ext.classList.contains('custom-content')).toBe(false);

    expect(int.classList.contains('custom-content')).toBe(true);
    expect(int.classList.contains(styles.intContainer)).toBe(true);
    expect(int.style.opacity).toBe('0.5');
    expect(int.classList.contains('custom-container')).toBe(false);
  });

  it('без новых пропсов у внутреннего контейнера нет инлайн-стилей', () => {
    const { container } = render(<Collapse>Контент</Collapse>);
    const { int } = getContainers(container);

    expect(int.getAttribute('style')).toBeNull();
  });

  it('CSS потребителя оборачивается в удвоенный класс', () => {
    render(
      <Collapse extContainerCss={{ overflow: 'visible' }}>Контент</Collapse>,
    );

    const css = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');
    expect(css).toMatch(/\.([\w-]+)\.\1\{overflow:visible;\}/);
  });
});
