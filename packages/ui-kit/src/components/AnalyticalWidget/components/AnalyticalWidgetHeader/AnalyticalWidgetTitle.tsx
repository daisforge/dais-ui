import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { textPrimary } from '@ui-kit/tokens';

import styles from './AnalyticalWidgetHeader.module.css';
import type { AnalyticalWidgetTitleProps } from './AnalyticalWidgetTitle.types';

export const AnalyticalWidgetTitle = ({
  title,
  titleTooltipProps,
}: AnalyticalWidgetTitleProps) => {
  // Произвольный ReactNode (например, Skeleton) рендерим как есть, без тултипа.
  if (typeof title !== 'string') {
    return title ?? null;
  }

  return (
    <TypographyWithAutoTooltip
      className={styles.textWithTooltip}
      tooltipText={title}
      tooltipProps={{
        placement: 'top',
        ...titleTooltipProps,
      }}
      variant="BodyM"
      bold
      style={{
        color: textPrimary,
        wordBreak: 'normal',
      }}
      lines={1}
    >
      {title}
    </TypographyWithAutoTooltip>
  );
};
