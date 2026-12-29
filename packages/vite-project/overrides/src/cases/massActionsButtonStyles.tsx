import { GlobalStyle, MassActionsButton } from '@daisforge/ui';

import type { OverrideCase } from '../kit';

const TARGET = '[data-case="mass-action"]';

export default {
  title: '`buttonStyles: { background }` у MassActions — hover атома остаётся',
  finding: 'S3',
  View: () => (
    <>
      {/* Цвета состояний атома — токены темы */}
      <GlobalStyle theme="light" />
      <MassActionsButton
        type="button"
        view="secondary"
        text="Действие"
        data-case="mass-action"
        buttonStyles={{ background: 'rgb(1, 2, 3)' }}
      />
    </>
  ),
  checks: [
    {
      name: 'фон без наведения — из buttonStyles',
      target: TARGET,
      property: 'background-color',
      expected: 'rgb(1, 2, 3)',
    },
    {
      name: 'фон при наведении — от атома',
      target: TARGET,
      hover: TARGET,
      property: 'background-color',
      // surfaceTransparentSecondaryHover светлой темы
      expected: 'rgba(173, 185, 194, 0.28)',
    },
  ],
} satisfies OverrideCase;
