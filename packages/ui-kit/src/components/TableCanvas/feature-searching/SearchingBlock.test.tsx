import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useSearchContext } from '../contexts';
import { SearchBlock } from './SearchingBlock';
import styles from './SearchingBlock.module.css';

vi.mock('../contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../contexts')>()),
  useSearchContext: vi.fn(),
  useRefTableGlobalContainerContext: () => undefined,
}));

type SearchContext = ReturnType<typeof useSearchContext>;

const context = (overrides: Partial<SearchContext> = {}): SearchContext => ({
  enabled: true,
  searchQuery: 'Bug',
  setSearchQuery: vi.fn(),
  clearSearch: vi.fn(),
  internalLocalValue: 'Bug',
  setInternalLocalValue: vi.fn(),
  isDebounceActive: false,
  searchClasses: 'custom-search',
  domMetadata: { className: 'meta-search', dataAttributes: {} },
  ...overrides,
});

beforeEach(() => {
  vi.mocked(useSearchContext).mockReturnValue(context());
});

afterEach(cleanup);

const getRoot = () => {
  const root = screen.getByDisplayValue('Bug').closest(`.${styles.search}`);
  if (!(root instanceof HTMLElement)) throw new Error('Нет поля поиска');
  return root;
};

describe('SearchBlock: стили поля поиска', () => {
  it('класс модуля рядом с searchClasses и domMetadata.className', () => {
    render(<SearchBlock isVisible />);
    const root = getRoot();
    expect(root.classList.contains('custom-search')).toBe(true);
    expect(root.classList.contains('meta-search')).toBe(true);
    expect(root.classList.contains(styles.fullHeight)).toBe(false);
  });

  it('$isFullHeight — модификатор класса, а не атрибут', () => {
    render(<SearchBlock isVisible $isFullHeight />);
    const root = getRoot();
    expect(root.classList.contains(styles.fullHeight)).toBe(true);
    expect(
      root.getAttributeNames().some((name) => /fullheight/i.test(name)),
    ).toBe(false);
  });

  it('кнопка очистки получает класс модуля', () => {
    render(<SearchBlock isVisible />);
    expect(
      screen
        .getByRole('button', { name: 'Очистить поиск' })
        .classList.contains(styles.clearBtn),
    ).toBe(true);
  });

  it('автокомплит получает те же классы поля', () => {
    vi.mocked(useSearchContext).mockReturnValue(
      context({ autocomplete: { suggestions: [] } }),
    );
    render(<SearchBlock isVisible $isFullHeight />);
    const root = getRoot();
    expect(root.classList.contains(styles.fullHeight)).toBe(true);
    expect(root.classList.contains('custom-search')).toBe(true);
  });
});
