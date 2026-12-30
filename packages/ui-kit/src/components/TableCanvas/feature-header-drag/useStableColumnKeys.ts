import { useLayoutEffect, useRef } from 'react';

import { sameOrder } from '../feature-reorder-columns/sameOrder';

/** Сохраняет ссылку при новом массиве с теми же ключами в том же порядке. */
export function useStableColumnKeys(keys: readonly string[] | undefined) {
  const previous = useRef(keys);
  const stable =
    keys && previous.current && sameOrder(previous.current, keys)
      ? previous.current
      : keys;
  useLayoutEffect(() => {
    previous.current = stable;
  }, [stable]);
  return stable;
}
