import isEqual from 'lodash.isequal';
import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useState,
} from 'react';

const EMPTY_FILTERS = {};

function mergeDraft<T extends Record<string, unknown>>(
  base: T,
  draft: T,
  nextBase: T,
): T {
  const merged = { ...nextBase };
  const keys = new Set([...Object.keys(base), ...Object.keys(draft)]);
  keys.forEach((key) => {
    const existed = Object.prototype.hasOwnProperty.call(base, key);
    const exists = Object.prototype.hasOwnProperty.call(draft, key);
    if (existed === exists && isEqual(base[key], draft[key])) return;
    if (exists) {
      // Ключ получен из одного из объектов типа T.
      const typedKey = key as keyof T;
      merged[typedKey] = draft[typedKey];
    } else {
      delete merged[key];
    }
  });
  return merged;
}

export function useFilterDraft<T extends Record<string, unknown>>(
  applied: T | undefined,
  setApplied: Dispatch<SetStateAction<T>> | undefined,
  preserveDraftOnExternalChange = true,
) {
  // При отсутствии применённого фильтра черновик начинается с пустой модели.
  const base = applied ?? (EMPTY_FILTERS as T);
  const [state, setState] = useState({ base, draft: base });
  let localFilters = state.draft;
  if (state.base !== base) {
    // Поля, которые пользователь ещё не изменял в сайдбаре, следуют за applied.
    localFilters = preserveDraftOnExternalChange
      ? mergeDraft(state.base, state.draft, base)
      : base;
    setState({ base, draft: localFilters });
  }

  const setLocalFilters = useCallback<Dispatch<SetStateAction<T>>>((next) => {
    setState((prev) => ({
      ...prev,
      draft: typeof next === 'function' ? next(prev.draft) : next,
    }));
  }, []);

  const apply = () =>
    setApplied?.(
      preserveDraftOnExternalChange
        ? (latest) => mergeDraft(base, localFilters, latest)
        : localFilters,
    );
  const reset = () => setState({ base, draft: base });
  return {
    localFilters,
    setLocalFilters,
    apply,
    reset,
    isDirty: !isEqual(base, localFilters),
  };
}
