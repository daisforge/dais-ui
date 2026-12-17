import { Tooltip } from '@ui-kit/components/Tooltip';
import { mCls, truncateText } from '@ui-kit/utils';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import { useAutoTooltip } from './hooks/useAutoTooltip';
import { usePopoverCleanup } from './hooks/usePopoverCleanup';
import { useWordEllipsis } from './hooks/useWordEllipsis';
import {
  Typography,
  TypographyProps,
  type TypographyVariant,
} from './Typography';
import styles from './TypographyWithAutoTooltip.module.css';
import { WordClampedText } from './TypographyWithAutoTooltip.styled';
import type {
  TypographyWithAutoTooltipComp,
  TypographyWithAutoTooltipProps,
} from './TypographyWithAutoTooltip.types';
import { isTextOverflowed } from './utils/isTextOverflowed';

export const TypographyWithAutoTooltip: TypographyWithAutoTooltipComp = (
  props,
) => {
  if (props.truncateByWords && typeof props.children === 'string') {
    return (
      <TypographyWithWordTooltip {...props}>
        {props.children}
      </TypographyWithWordTooltip>
    );
  }
  return <DefaultTooltip {...props} />;
};

const DefaultTooltip: TypographyWithAutoTooltipComp = ({
  truncateByWords: _truncateByWords,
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

/** Общий режим переноса по словам. Внутренние заголовки могут сохранить свой элемент и шрифт. */
type WordTooltipProps<T extends TypographyVariant> = {
  children: string;
} & (
  | (TypographyWithAutoTooltipProps<T> & { textComponent?: never })
  | (Omit<TypographyWithAutoTooltipProps<T>, 'variant'> & {
      textComponent: React.ElementType;
      variant?: never;
    })
);

export function TypographyWithWordTooltip<T extends TypographyVariant>({
  textComponent,
  truncateByWords: _truncateByWords,
  children: text,
  tooltipText = text,
  tooltipProps,
  lines = 1,
  as,
  className,
  variant,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: WordTooltipProps<T>) {
  const popup = useAutoTooltip<HTMLDivElement>(tooltipText, {
    lines,
    lineClamped: true,
    checkChildOverflow: true,
    tooltipProps,
  });
  const { clamp, content } = useWordEllipsis(
    popup.ref,
    text,
    lines,
    textComponent ?? as,
    textComponent
      ? undefined
      : [
          variant,
          rest.size,
          rest.bold,
          rest.medium,
          rest.extraBold,
          rest.isItalic,
          rest.isNumeric,
        ].join('|'),
  );
  const target = textComponent
    ? { ref: popup.ref }
    : { refTypography: popup.ref, variant, forwardedAs: as };
  return (
    <WordClampedText
      {...rest}
      {...target}
      as={textComponent ?? Typography}
      className={className}
      $lineClamp={clamp}
      onMouseEnter={(event: React.MouseEvent<HTMLDivElement>) => {
        onMouseEnter?.(event);
        popup.onMouseEnter();
      }}
      onMouseLeave={(event: React.MouseEvent<HTMLDivElement>) => {
        onMouseLeave?.(event);
        popup.onMouseLeave();
      }}
    >
      {content}
      {popup.tooltip}
    </WordClampedText>
  );
}
