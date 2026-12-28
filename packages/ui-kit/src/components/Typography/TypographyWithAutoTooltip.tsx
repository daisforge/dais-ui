import { truncateText } from '@ui-kit/utils';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import { useAutoTooltip } from './hooks/useAutoTooltip';
import { usePopoverCleanup } from './hooks/usePopoverCleanup';
import { useWordEllipsis } from './hooks/useWordEllipsis';
import {
  Typography,
  TypographyProps,
  type TypographyVariant,
} from './Typography';
import {
  StyledTooltip,
  StyleTooltipWrapper,
  WordClampedText,
} from './TypographyWithAutoTooltip.styled';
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
    ...otherTooltipProps
  } = tooltipProps || {};

  const textRef = useRef<HTMLDivElement>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const { schedule, getContainerId, createContainer } = usePopoverCleanup();

  const checkIsOverflowed = useCallback(
    () => (textRef.current ? isTextOverflowed(textRef.current, lines) : false),
    [lines],
  );

  const handleMouseEnter = useCallback(() => {
    clearTimeout(timer.current);
    if (!checkIsOverflowed()) {
      if (showTooltip) {
        setShowTooltip(false);
        schedule();
      }
      return;
    }
    timer.current = setTimeout(() => {
      setShowTooltip(true);
    }, mouseEnterDelay);
  }, [checkIsOverflowed, mouseEnterDelay, schedule, showTooltip]);

  const handleMouseLeave = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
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
      clearTimeout(timer.current);
      schedule();
    },
    [schedule],
  );

  return (
    <StyleTooltipWrapper
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showTooltip ? (
        <StyledTooltip
          onScrollClose={() => {
            clearTimeout(timer.current);
            setShowTooltip(false);
            schedule();
          }}
          text={tooltipText ?? ''}
          target={textElement}
          frame={getContainerId()}
          {...otherTooltipProps}
        />
      ) : (
        textElement
      )}
    </StyleTooltipWrapper>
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
