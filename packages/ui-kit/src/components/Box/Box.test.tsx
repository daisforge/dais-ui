import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Box } from './Box';

afterEach(cleanup);

describe('Box', () => {
  // className и style — замена устаревшего $css, поэтому они должны доходить
  // до того же элемента, что и $css
  it('передаёт className и style корню рядом с публичным классом', () => {
    render(
      <Box className="custom" style={{ paddingTop: '13px' }}>
        Контент
      </Box>,
    );
    const root = screen.getByText('Контент');

    expect(root.classList.contains('Box-root')).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.style.paddingTop).toBe('13px');
  });

  it('применяет устаревший $css', () => {
    render(<Box $css={{ paddingTop: '13px' }}>Контент</Box>);
    const root = screen.getByText('Контент');

    expect(getComputedStyle(root).paddingTop).toBe('13px');
    expect(root.hasAttribute('$css')).toBe(false);
  });
});
