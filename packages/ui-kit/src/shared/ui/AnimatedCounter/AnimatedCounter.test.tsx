import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import React, { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { AnimatedCounter } from './AnimatedCounter';
import styles from './AnimatedCounter.module.css';

const moduleCss = readFileSync(
  join(import.meta.dirname, 'AnimatedCounter.module.css'),
  'utf8',
);

afterEach(cleanup);

describe('AnimatedCounter', () => {
  it('класс модуля рядом с className, ref, style и пропсы доходят до счётчика', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AnimatedCounter
        ref={ref}
        count={12}
        maxCount={9}
        size="xs"
        view="accent"
        className="counter"
        style={{ marginBottom: '3px' }}
      />,
    );

    expect(ref.current?.classList.contains(styles.counter)).toBe(true);
    expect(ref.current?.classList.contains('counter')).toBe(true);
    expect(ref.current?.style.marginBottom).toBe('3px');
    expect(ref.current?.textContent).toBe('9+');
  });

  it('итоговый масштаб задан стилем, анимация без fill-mode', () => {
    expect(moduleCss).toMatch(
      /\.counter\.counter \{\s*scale: 1;\s*animation: scalex 0\.5s ease;\s*\}/,
    );
    const animations = moduleCss.match(/^\s*animation[\w-]*:.*$/gm) ?? [];
    expect(animations).toHaveLength(1);
    expect(animations.join()).not.toMatch(/\b(both|forwards)\b/);
  });
});
