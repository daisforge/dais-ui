import { Tooltip } from '@ui-kit/components/Tooltip';
import { mCls, truncateText } from '@ui-kit/utils';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import { usePopoverCleanup } from './hooks/usePopoverCleanup';
import { Typography, TypographyProps } from './Typography';
import styles from './TypographyWithAutoTooltip.module.css';
import type { TypographyWithAutoTooltipComp } from './TypographyWithAutoTooltip.types';
import { isTextOverflowed } from './utils/isTextOverflowed';

export const TypographyWithAutoTooltip: TypographyWithAutoTooltipComp = ({
  tooltipText,
  tooltipProps,
  lines = 1,
  className,
  children,
  ...typographyProps
}) => {
  const {
    mouseEnterDelay = 500,
    mouseLeaveDelay = 0,
    className: tooltipClassName,
    ...otherTooltipProps
  } = tooltipProps || {};

  const textRef = useRef<HTMLDivElement>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const timerBeforeShow = useRef<ReturnType<typeof setTimeout>>();

  const { schedule, getContainerId, createContainer } = usePopoverCleanup();

  const checkIsOverflowed = useCallback(
    () => (textRef.current ? isTextOverflowed(textRef.current, lines) : false),
    [lines],
  );

  const handleMouseEnter = useCallback(() => {
    if (!checkIsOverflowed()) return;
    timerBeforeShow.current = setTimeout(() => {
      setShowTooltip(true);
    }, mouseEnterDelay);
  }, [checkIsOverflowed, mouseEnterDelay]);

  const handleMouseLeave = useCallback(() => {
    clearTimeout(timerBeforeShow.current);
    setTimeout(() => {
      setShowTooltip(false);
      schedule();
    }, mouseLeaveDelay);
  }, [mouseLeaveDelay, schedule]);

  const { variant, bold, size, ...restTypographyProps } = typographyProps;

  const typographyComponentProps: TypographyProps<'BodyM'> = {
    variant: variant as TypographyProps<'BodyM'>['variant'],
    ...(bold !== undefined && {
      bold: bold as unknown as undefined,
    }),
    ...(size !== undefined && {
      size: size as TypographyProps<'BodyM'>['size'],
    }),
    ...(restTypographyProps as Partial<TypographyProps<'BodyM'>>),
    refTypography: textRef,
    onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => {
      restTypographyProps['onMouseEnter']?.(e);
    },
    onMouseLeave: (e: React.MouseEvent<HTMLDivElement>) => {
      restTypographyProps['onMouseLeave']?.(e);
    },
    style: {
      ...truncateText({ lines }),
      ...(restTypographyProps['style'] || {}),
    },
    children,
  };

  const textElement = (
    <Typography {...typographyComponentProps}>{children}</Typography>
  );

  useEffect(() => {
    const cleanup = createContainer();
    return cleanup;
  }, [createContainer]);

  useEffect(
    () => () => {
      clearTimeout(timerBeforeShow.current);
      schedule();
    },
    [schedule],
  );

  return (
    <div
      className={mCls(styles.root, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showTooltip ? (
        <Tooltip
          opened={showTooltip}
          text={tooltipText ?? ''}
          target={textElement}
          frame={getContainerId()}
          {...otherTooltipProps}
          className={mCls(styles.tooltip, tooltipClassName)}
        />
      ) : (
        textElement
      )}
    </div>
  );
};
