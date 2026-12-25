import { EmbedIconButton } from '@ui-kit/components/EmbedIconButton';
import { IconArrowBarDown } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import type { ComponentProps } from 'react';

import { toggleButtonClassNames as cls } from '../LeftPanel.classname';
import styles from '../LeftPanel.module.css';
import type { ToggleButtonProps } from '../LeftPanel.types';

export const LeftPanelToggleButton = ({
  onClick,
  collapsed = false,
  isAbsolute = false,
  isAdaptive1280 = false,
  className,
  ...rest
}: ToggleButtonProps) => (
  // collapsed и isAbsolute в атом не передаём: sc-версия пробрасывала их до
  // <button>, где React отбрасывал атрибуты с предупреждением в консоли
  <EmbedIconButton
    onClick={onClick}
    view="secondary"
    size={isAdaptive1280 ? 's' : 'l'}
    data-collapsed={collapsed || undefined}
    data-absolute={isAbsolute || undefined}
    data-adaptive={isAdaptive1280 || undefined}
    // Публичный ToggleButtonProps описан через IconButton, а кнопка — атом
    // EmbedIconButton, как в sc-версии: там расхождение union-ов view и size
    // скрывала типизация styled(). Пропсы уходят в атом без изменений, а сузить
    // публичный тип до major-версии нельзя
    {...(rest as ComponentProps<typeof EmbedIconButton>)}
    className={mCls(styles.toggle, className)}
  >
    <IconArrowBarDown className={cls.icon} />
  </EmbedIconButton>
);
