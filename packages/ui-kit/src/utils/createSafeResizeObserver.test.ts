import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  createSafeResizeObserver,
  createSharedResizeObserver,
} from './createSafeResizeObserver';

type Entry = Pick<ResizeObserverEntry, 'target'>;

describe('Наблюдатели за размерами', () => {
  let notify: (entries: Entry[]) => void;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: (entries: Entry[], observer: object) => void) {
          notify = (entries) => callback(entries, this);
        }
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('createSafeResizeObserver передаёт только последнюю порцию и исходный наблюдатель', () => {
    const callback = vi.fn();
    const observer = createSafeResizeObserver(callback);
    const last = [{ target: document.createElement('span') }];
    notify([{ target: document.createElement('div') }]);
    notify(last);
    expect(callback).not.toHaveBeenCalled();
    vi.runOnlyPendingTimers();
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(last, observer);
    expect(callback.mock.calls[0]?.[0]).toBe(last);
  });

  it('createSharedResizeObserver сохраняет последнюю запись каждой цели и очищает очередь между кадрами', () => {
    const callback = vi.fn();
    const observer = createSharedResizeObserver(callback);
    const first = { target: document.createElement('span'), width: 100 };
    const second = { target: document.createElement('div'), width: 150 };
    const updated = { ...first, width: 200 };
    notify([first, second]);
    notify([updated]);
    expect(callback).not.toHaveBeenCalled();
    vi.runOnlyPendingTimers();
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith([updated, second], observer);

    notify([second]);
    vi.runOnlyPendingTimers();
    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenLastCalledWith([second], observer);
  });
});
