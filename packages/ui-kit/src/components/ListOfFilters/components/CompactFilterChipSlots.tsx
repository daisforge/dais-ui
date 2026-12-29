import { TabsContext } from '@ui-kit/components/Tabs';
import React, {
  ReactElement,
  useContext,
  useLayoutEffect,
  useMemo,
} from 'react';

import styles from '../ListOfFilters.module.css';

export function CompactFilterChipSlots({
  children,
}: {
  children: ReactElement[];
}) {
  const tabs = useContext(TabsContext);
  const count = children.length;
  // Позиционные рефы сохраняют порядок прокрутки при перестановке чипов.
  const refs = useMemo(
    () =>
      Array.from({ length: count }, (): { current: HTMLDivElement | null } => ({
        current: null,
      })),
    [count],
  );

  useLayoutEffect(() => {
    if (!tabs) return undefined;
    refs.forEach((ref) => tabs.register(ref));
    return () => refs.forEach((ref) => tabs.unregister(ref));
  }, [refs, tabs]);

  return children.map((child, index) => (
    <div key={child.key} className={styles.slot} ref={refs[index]}>
      {child}
    </div>
  ));
}
