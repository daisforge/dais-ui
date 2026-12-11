import { useCallback, useEffect, useRef, useState } from 'react';

import type { CompositionPart } from '../../model/composition/parts';

export function useCompositionSelection(
  parts: readonly CompositionPart[],
  initialSelection?: 'first',
  hoverDelay = 0,
) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(
    () => (initialSelection === 'first' && parts[0]?.key) || null,
  );
  const pendingLeave = useRef<ReturnType<typeof setTimeout>>();
  const hovered = parts.find(({ key }) => key === hoveredKey);
  const focused = parts.find(({ key }) => key === focusedKey);
  const pinned = parts.find(({ key }) => key === pinnedKey);

  const clearHover = useCallback(() => {
    clearTimeout(pendingLeave.current);
    setHoveredKey(null);
  }, []);

  useEffect(() => () => clearTimeout(pendingLeave.current), []);
  useEffect(() => {
    if (!hovered) setHoveredKey(null);
    if (!focused) setFocusedKey(null);
    if (!pinned) setPinnedKey(null);
  }, [hovered, focused, pinned]);

  return {
    active: hovered ?? focused ?? pinned,
    pinnedKey: pinned?.key,
    clearHover,
    hover(key: string) {
      clearTimeout(pendingLeave.current);
      setHoveredKey(key);
    },
    leave() {
      clearTimeout(pendingLeave.current);
      if (hoverDelay) {
        pendingLeave.current = setTimeout(
          () => setHoveredKey(null),
          hoverDelay,
        );
      } else {
        setHoveredKey(null);
      }
    },
    focus: setFocusedKey,
    toggle(key: string) {
      setPinnedKey((current) => (current === key ? null : key));
    },
  };
}

export type CompositionSelection = ReturnType<typeof useCompositionSelection>;
