import { FiltersActions } from '@daisforge/ui';

import type { OverrideCase } from '../kit';

export default {
  title: '`$css={{ padding }}` у `FiltersActions.TabItem`',
  finding: 'S4',
  View: () => (
    <FiltersActions
      mainBlock={
        <FiltersActions.Tabs>
          <FiltersActions.TabItem
            selected
            data-case="tab"
            $css={{ padding: '7px' }}
          >
            Таб
          </FiltersActions.TabItem>
          <FiltersActions.TabItem>Сосед</FiltersActions.TabItem>
        </FiltersActions.Tabs>
      }
    />
  ),
  checks: [
    {
      name: 'padding-left таба',
      target: '[data-case="tab"]',
      property: 'padding-left',
      expected: '7px',
    },
  ],
} satisfies OverrideCase;
