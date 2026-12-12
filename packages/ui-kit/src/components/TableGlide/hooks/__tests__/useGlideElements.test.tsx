import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useGlideElements } from '../useGlideElements';

function createDiv(className: string) {
  const element = document.createElement('div');
  element.className = className;
  return element;
}

describe('useGlideElements', () => {
  it('находит скроллер и подложку, когда Glide добавляет их после обёртки', async () => {
    const wrapper = document.createElement('div');
    const container = createDiv('gdg-table');
    wrapper.append(container);
    const wrapperRef = { current: wrapper };

    const { result } = renderHook(() => useGlideElements(wrapperRef));

    await waitFor(() => expect(result.current.glideContainer).toBe(container));
    expect(result.current.glideScroller).toBeNull();
    expect(result.current.glideUnderlay).toBeNull();

    const underlay = createDiv('dvn-underlay');
    await act(async () => {
      container.append(underlay);
    });
    await waitFor(() => expect(result.current.glideUnderlay).toBe(underlay));
    expect(result.current.glideScroller).toBeNull();

    const scroller = createDiv('dvn-scroller gdg-table');
    await act(async () => {
      container.append(scroller);
    });

    await waitFor(() => expect(result.current.glideScroller).toBe(scroller));
    expect(result.current.glideUnderlay).toBe(underlay);
  });

  it('освобождает ссылки при скрытии таблицы и находит новые узлы после монтажа', async () => {
    const wrapper = document.createElement('div');
    const container = createDiv('gdg-table');
    const scroller = createDiv('dvn-scroller gdg-table');
    container.append(createDiv('dvn-underlay'), scroller);
    wrapper.append(container);
    const wrapperRef = { current: wrapper };

    const { rerender, result } = renderHook(
      ({ hideGrid }) => useGlideElements(wrapperRef, false, hideGrid),
      { initialProps: { hideGrid: false } },
    );

    await waitFor(() => expect(result.current.glideScroller).toBe(scroller));

    wrapper.replaceChildren();
    rerender({ hideGrid: true });
    expect(result.current.isReady).toBe(false);
    expect(result.current.glideScroller).toBeNull();
    expect(result.current.glideUnderlay).toBeNull();

    const newContainer = createDiv('gdg-table');
    const newScroller = createDiv('dvn-scroller gdg-table');
    const newUnderlay = createDiv('dvn-underlay');
    wrapper.append(newContainer);
    rerender({ hideGrid: false });
    await waitFor(() =>
      expect(result.current.glideContainer).toBe(newContainer),
    );

    await act(async () => {
      newContainer.append(newUnderlay, newScroller);
    });

    await waitFor(() => expect(result.current.glideScroller).toBe(newScroller));
    expect(result.current.glideUnderlay).toBe(newUnderlay);
  });
});
