import { cleanup, render } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { ContainerStyled } from './styles';
import { TableCanvasContainer } from './TableCanvasContainer';

afterEach(cleanup);

const baseProps = {
  $activeView: 'rows',
  $activeTheme: 'dark',
  $appearanceVariant: 'clean',
  $borderLeftTopRadiusRounded: true,
  $borderRightTopRadiusRounded: false,
  $borderLeftBottomRadiusRounded: false,
  $borderRightBottomRadiusRounded: true,
  $fullScreened: false,
} as const;

const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild;
  if (!(root instanceof HTMLElement)) throw new Error('контейнер не отрисован');
  return root;
};

describe('TableCanvasContainer', () => {
  it('переводит пропсы в data-атрибуты и переменную скругления', () => {
    const { container } = render(
      <TableCanvasContainer
        {...baseProps}
        $isEnabledCollapse
        $isCollapsed={false}
        className="consumer"
        style={{ height: '300px' }}
      />,
    );
    const root = rootOf(container);

    expect(root.dataset).toMatchObject({
      view: 'rows',
      appearance: 'clean',
      collapseEnabled: 'true',
    });
    expect(root.dataset['collapsed']).toBeUndefined();
    expect(root.dataset['fullScreened']).toBeUndefined();
    expect(root.classList).toContain('consumer');
    expect(root.style.height).toBe('300px');
    expect(root.style.getPropertyValue('--table-canvas-border-radius')).toBe(
      '8px 0px 8px 0px',
    );
  });

  it('не выводит $-пропсы в DOM и передаёт ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <TableCanvasContainer {...baseProps} ref={ref} $activeView="cards" />,
    );
    const root = rootOf(container);

    expect(ref.current).toBe(root);
    expect(root.dataset['view']).toBe('cards');
    expect(
      root.getAttributeNames().filter((name) => name.includes('$')),
    ).toEqual([]);
  });
});

describe('ContainerStyled', () => {
  it('рисует тот же контейнер и принимает прежние пропсы', () => {
    const { container } = render(
      <ContainerStyled
        {...baseProps}
        $rowHeight="medium"
        $isHaveRowHeightAnimation
        $columnsGroupingIsActive={false}
        $highlightActiveType="row"
        $fullScreened
      />,
    );
    const root = rootOf(container);

    expect(root.dataset).toMatchObject({ view: 'rows', fullScreened: 'true' });
  });
});
