import { cleanup, render } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { AnimatedCounter } from './AnimatedCounter';
import styles from './AnimatedCounter.module.css';

afterEach(cleanup);

describe('AnimatedCounter', () => {
  it('класс модуля рядом с className, ref и style доходят до счётчика', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AnimatedCounter
        ref={ref}
        count={3}
        size="xs"
        view="accent"
        className="counter"
        style={{ marginBottom: '3px' }}
      />,
    );

    expect(ref.current?.classList.contains(styles.counter)).toBe(true);
    expect(ref.current?.classList.contains('counter')).toBe(true);
    expect(ref.current?.style.marginBottom).toBe('3px');
    expect(ref.current?.textContent).toBe('3');
  });
});
