import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  IconAttentionTriangleFill,
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconInfoCircleFill,
} from '@ui-kit/icons';
import {
  textAccent,
  textNegative,
  textPositive,
  textWarning,
} from '@ui-kit/tokens';
import React, { createRef, ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { cls } from './classNames';
import { PageAlert } from './PageAlert';
import type { PageAlertView } from './types';

afterEach(cleanup);

const renderMarkup = (element: ReactElement) => {
  const { container, unmount } = render(element);
  const markup = container.innerHTML;
  unmount();
  return markup;
};

describe('PageAlert', () => {
  it.each<[Exclude<PageAlertView, 'custom'>, ReactElement]>([
    ['info', <IconInfoCircleFill size="s" color={textAccent} />],
    ['positive', <IconDoneCircleFill size="s" color={textPositive} />],
    ['negative', <IconCloseCircleFill size="s" color={textNegative} />],
    ['warning', <IconAttentionTriangleFill size="s" color={textWarning} />],
  ])('view="%s" показывает свою иконку', (view, expectedIcon) => {
    const expected = renderMarkup(expectedIcon);
    expect(expected).toContain('<svg');

    const { container } = render(<PageAlert view={view} title="Заголовок" />);

    expect(container.querySelector(`.${cls.icon}`)?.innerHTML).toBe(expected);
  });

  it('по умолчанию использует view="info"', () => {
    const expected = renderMarkup(
      <IconInfoCircleFill size="s" color={textAccent} />,
    );

    const { container } = render(<PageAlert title="Заголовок" />);

    expect(container.querySelector(`.${cls.icon}`)?.innerHTML).toBe(expected);
  });

  it('view="custom" не показывает иконку и рисует фон из backgroundImage', () => {
    const { container } = render(
      <PageAlert
        view="custom"
        title="Заголовок"
        backgroundImage="/new-year.webp"
      />,
    );

    expect(container.querySelector(`.${cls.icon}`)).toBeNull();
    const image = container.querySelector<HTMLElement>(
      `.${cls.image} [role="img"]`,
    );
    expect(image?.style.backgroundImage).toBe('url(/new-year.webp)');
  });

  it('игнорирует backgroundImage у статусных view', () => {
    const { container } = render(
      <PageAlert view="info" title="Заголовок" backgroundImage="/bg.webp" />,
    );

    expect(container.querySelector(`.${cls.image}`)).toBeNull();
  });

  it('показывает только заголовок или только описание', () => {
    const { container, rerender } = render(<PageAlert title="Заголовок" />);
    expect(screen.getByText('Заголовок')).toBeTruthy();
    expect(container.querySelector(`.${cls.description}`)).toBeNull();

    rerender(<PageAlert description="Описание" />);
    expect(screen.getByText('Описание')).toBeTruthy();
    expect(container.querySelector(`.${cls.title}`)).toBeNull();
  });

  it('без onClose не показывает кнопку закрытия', () => {
    render(<PageAlert title="Заголовок" />);

    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
  });

  it('с onClose показывает кнопку и вызывает обработчик по клику', () => {
    const onClose = vi.fn();
    render(<PageAlert title="Заголовок" onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it.each<[PageAlertView, 'alert' | 'status']>([
    ['info', 'status'],
    ['positive', 'status'],
    ['custom', 'status'],
    ['negative', 'alert'],
    ['warning', 'alert'],
  ])('view="%s" получает role="%s"', (view, role) => {
    render(<PageAlert view={view} title="Заголовок" />);

    expect(screen.getByRole(role)).toBeTruthy();
  });

  it('передаёт ref и HTML-атрибуты корню, role можно переопределить', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <PageAlert
        ref={ref}
        id="page-alert"
        className="custom-alert"
        role="region"
        title="Заголовок"
      />,
    );

    expect(ref.current).toBe(screen.getByRole('region'));
    expect(ref.current?.id).toBe('page-alert');
    expect(ref.current?.classList.contains('custom-alert')).toBe(true);
    expect(ref.current?.classList.contains(cls.root)).toBe(true);
  });
});
