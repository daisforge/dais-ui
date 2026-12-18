import { Box } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import {
  Typography,
  TypographyWithAutoTooltip,
} from '@ui-kit/components/Typography';
import { UsefulKnowledgeButton } from '@ui-kit/components/UsefulKnowledgeButton';
import { IconChevronLeft } from '@ui-kit/icons';
import { mCls, useBreakpoint } from '@ui-kit/utils';

import { blockTitleClassNames as cls } from './BlockTitle.classname';
import styles from './BlockTitle.module.css';
import type { BlockTitleProps } from './BlockTitle.types';
import {
  getBlockTitleBackButtonSize,
  getBlockTitleSlotSizes,
  renderBlockTitleSlot,
} from './utils';

const BlockTitleRoot = ({
  title,
  titleSize = 'H2',
  titleTooltipProps,
  titleLeftSlot,
  titleRightSlot,
  description,
  topSlot,
  rightSlot,
  disableMediaAdaptive = false,
  containerProps,
  onBackButtonClick,
}: BlockTitleProps) => {
  const { down } = useBreakpoint();
  const isAdaptive1280 = !disableMediaAdaptive && down('xl');
  const slotSizes = getBlockTitleSlotSizes(titleSize, isAdaptive1280);

  return (
    <Box
      {...containerProps}
      className={`${cls.container} ${containerProps?.['className'] ?? ''}`}
    >
      <div className={mCls(styles.topBlock, cls.topBlock)}>
        {renderBlockTitleSlot(topSlot, slotSizes)}
      </div>
      <div className={styles.container}>
        <div className={mCls(styles.contentLeft, cls.contentLeft)}>
          {onBackButtonClick && (
            <div className={mCls(styles.backButton, cls.backButton)}>
              <IconButton
                size={getBlockTitleBackButtonSize(isAdaptive1280)}
                view="secondary"
                pin="circle-circle"
                onClick={onBackButtonClick}
              >
                <IconChevronLeft size="xs" color="inherit" />
              </IconButton>
            </div>
          )}
          <div className={styles.leftBlock}>
            <div className={mCls(styles.titleBlock, cls.titleBlock)}>
              {renderBlockTitleSlot(titleLeftSlot, slotSizes)}
              <TypographyWithAutoTooltip
                tooltipText={typeof title === 'string' ? title : undefined}
                variant={titleSize}
                className={cls.title}
                lines={2}
                tooltipProps={titleTooltipProps}
              >
                {title}
              </TypographyWithAutoTooltip>
              {renderBlockTitleSlot(titleRightSlot, slotSizes)}
            </div>
            {description && (
              <Typography
                variant="BodyS"
                className={mCls(styles.description, cls.description)}
                data-has-left-slot={titleLeftSlot ? '' : undefined}
              >
                {description}
              </Typography>
            )}
          </div>
        </div>
        <div className={mCls(styles.rightBlock, cls.rightBlock)}>
          {renderBlockTitleSlot(rightSlot, slotSizes)}
        </div>
      </div>
    </Box>
  );
};

export const BlockTitle = Object.assign(BlockTitleRoot, {
  UsefulKnowledgeButton,
});
