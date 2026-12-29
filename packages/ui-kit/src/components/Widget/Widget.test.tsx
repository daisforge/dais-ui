import { cleanup, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Widget } from './Widget';
import { widgetClassNames as cls } from './Widget.classNames';
import styles from './Widget.module.css';

afterEach(cleanup);

const getByCls = (container: HTMLElement, className: string) => {
  const element = container.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Нет элемента .${className}`);
  return element;
};

describe('Widget', () => {
  it('сохраняет публичные классы рядом с классами модуля', () => {
    const { container } = render(
      <Widget className="custom-root">
        <Widget.Header title="Заголовок" onClose={() => {}} />
        <Widget.Content className="custom-content">Контент</Widget.Content>
        <Widget.Footer leftBlock="Слева" rightBlock="Справа" />
      </Widget>,
    );

    const root = getByCls(container, cls.container);
    expect(root.classList.contains(styles.container)).toBe(true);
    expect(root.classList.contains(cls.containerTypeDefault)).toBe(true);
    expect(root.classList.contains('custom-root')).toBe(true);

    expect(
      getByCls(container, cls.header).classList.contains(styles.header),
    ).toBe(true);

    const content = getByCls(container, cls.content);
    expect(content.classList.contains(styles.content)).toBe(true);
    expect(content.classList.contains('custom-content')).toBe(true);

    expect(
      getByCls(container, cls.footer).classList.contains(styles.footer),
    ).toBe(true);
    expect(
      getByCls(container, cls.serviceButtons).classList.contains(
        styles.serviceButtons,
      ),
    ).toBe(true);
  });

  it('containerType добавляет публичный класс типа контейнера', () => {
    const { container } = render(<Widget containerType="splitView" />);

    const root = getByCls(container, cls.container);
    expect(root.classList.contains(cls.containerTypeSplitView)).toBe(true);
    expect(root.classList.contains(cls.containerTypeDefault)).toBe(false);
  });

  it('применяет $css корня и передаёт ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Widget ref={ref} $css={{ height: 600, marginInline: 'auto' }} />,
    );

    const root = getByCls(container, cls.container);
    expect(ref.current).toBe(root);
    expect(getComputedStyle(root).height).toBe('600px');
    expect(root.hasAttribute('$css')).toBe(false);
  });

  it('dividerBottom и dividerTop — data-атрибуты, а не атрибуты DOM', () => {
    const { container, rerender } = render(
      <Widget>
        <Widget.Header title="Заголовок" />
        <Widget.Footer />
      </Widget>,
    );

    const header = getByCls(container, cls.header);
    const footer = getByCls(container, cls.footer);
    expect(header.dataset['dividerBottom']).toBeUndefined();
    expect(footer.dataset['dividerTop']).toBeUndefined();

    rerender(
      <Widget>
        <Widget.Header title="Заголовок" dividerBottom />
        <Widget.Footer dividerTop />
      </Widget>,
    );

    expect(header.dataset['dividerBottom']).toBe('true');
    expect(footer.dataset['dividerTop']).toBe('true');
    expect(header.hasAttribute('dividerbottom')).toBe(false);
    expect(footer.hasAttribute('dividertop')).toBe(false);
  });

  it('badge: публичный класс, класс модуля и отступ в CSS-переменной', () => {
    const { container, rerender } = render(
      <Widget.Header
        title="Заголовок"
        badge={{
          text: 'Бейдж',
          className: 'custom-badge',
          style: { color: 'red' },
        }}
      />,
    );

    const badge = getByCls(container, cls.headerBadge);
    expect(badge.classList.contains(styles.badge)).toBe(true);
    expect(badge.classList.contains('custom-badge')).toBe(true);
    // по умолчанию без titleSize отступ 2px
    expect(badge.style.getPropertyValue('--widget-badge-margin-top')).toBe(
      '2px',
    );
    // style потребителя сохраняется рядом с переменной
    expect(badge.style.color).toBe('red');

    rerender(
      <Widget.Header
        title="Заголовок"
        badgeMarginTop={6}
        badge={{ text: 'Бейдж' }}
      />,
    );
    expect(
      getByCls(container, cls.headerBadge).style.getPropertyValue(
        '--widget-badge-margin-top',
      ),
    ).toBe('6px');

    rerender(
      <Widget.Header
        title="Заголовок"
        titleSize="H3"
        badge={{ text: 'Бейдж' }}
      />,
    );
    expect(
      getByCls(container, cls.headerBadge).style.getPropertyValue(
        '--widget-badge-margin-top',
      ),
    ).toBe('0');
    expect(screen.getByText('Бейдж')).toBeTruthy();
  });

  it('Divider получает класс модуля и передаёт ref атому', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Widget.Divider ref={ref} className="custom-divider" />,
    );

    const divider = getByCls(container, 'custom-divider');
    expect(divider.classList.contains(styles.divider)).toBe(true);
    expect(ref.current).toBe(divider);
  });

  it('Divider в шапке появляется между rightBlock и кнопками сервиса', () => {
    const { container } = render(
      <Widget.Header
        title="Заголовок"
        rightBlock="Справа"
        onClose={() => {}}
      />,
    );

    const rightBlock = getByCls(container, cls.headerRightBlock);
    expect(rightBlock.querySelector(`.${styles.divider}`)).not.toBeNull();
  });
});
