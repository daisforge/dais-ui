// Storybook и проверка копируемых примеров должны использовать одинаковые импорты.
export function getFilterDemoPreCode(demoSource: string) {
  const panelPreCode = `import { useCallback, useReducer, useRef, useState } from 'react';
import {
  BodyS, Button, Combobox, FiltersActions, SegmentGroup, SegmentProvider, useFiltersList,
} from '@daisforge/ui';
${demoSource.replace(/from '@ui-kit\/[^']+'/g, "from '@daisforge/ui'")}
`;

  const adaptivePreCode = `import {
  type AdaptiveFiltersBreakpointConfig, type FilterItem, type FiltersActionsProps,
  type FiltersActionsResizeDimensions, TextFieldSearch, useAdaptiveFilters, useDebouncedValue,
} from '@daisforge/ui';
${panelPreCode}`;

  return { adaptivePreCode, panelPreCode };
}
