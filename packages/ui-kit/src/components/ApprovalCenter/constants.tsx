import {
  IconCloseCircleFill,
  IconDoneCircleFill,
  IconFocusOutline,
  IconInProgressFill,
} from '@ui-kit/icons';
import {
  surfacePositive,
  surfaceTransparentSecondary,
  textNegative,
  textWarning,
} from '@ui-kit/tokens';
import { ReactElement } from 'react';

import {
  HistoryItemStatus,
  LifeCycleStatus,
  StepsItemView,
  StepStatus,
  TabVariant,
} from './ApprovalCenter.types';

/**
 * Ключи встроенных вкладок для `tabs.available` и `tabs.active`
 */
export const APPROVAL_CENTER_TAB = {
  LIFE_CYCLE: 'LIFE_CYCLE',
  HISTORY: 'HISTORY',
} as const satisfies Record<TabVariant, TabVariant>;

export const iconByHistoryItemStatus: Record<HistoryItemStatus, ReactElement> =
  {
    DEFAULT: (
      <IconDoneCircleFill size="xs" color={surfaceTransparentSecondary} />
    ),
    WAIT: <IconFocusOutline size="xs" color={textWarning} />,
    SUCCESSFUL: <IconDoneCircleFill size="xs" color={surfacePositive} />,
    FAILURE: <IconCloseCircleFill size="xs" color={textNegative} />,
  };

export const iconByStageStatus = {
  DEFAULT: <IconDoneCircleFill size="xs" color={surfaceTransparentSecondary} />,
  WAIT: <IconInProgressFill size="xs" color={textWarning} />,
  SUCCESSFUL: <IconDoneCircleFill size="xs" color={surfacePositive} />,
  FAILURE: <IconCloseCircleFill size="xs" color={textNegative} />,
};

export const stepStatusByLifeCycleStatus: Record<LifeCycleStatus, StepStatus> =
  {
    DEFAULT: 'inactive',
    WAIT: 'active',
    SUCCESSFUL: 'completed',
    FAILURE: 'completed',
  };

export const itemViewByLifeCycleStatus: Record<LifeCycleStatus, StepsItemView> =
  {
    DEFAULT: 'default',
    WAIT: 'warning',
    SUCCESSFUL: 'positive',
    FAILURE: 'negative',
  };

export const tabNameByType = {
  [APPROVAL_CENTER_TAB.LIFE_CYCLE]: 'Жизненный цикл',
  [APPROVAL_CENTER_TAB.HISTORY]: 'История изменений',
};

export const text = {
  add: 'Добавить',
};
