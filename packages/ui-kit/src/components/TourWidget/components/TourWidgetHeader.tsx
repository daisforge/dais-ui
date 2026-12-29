import { Typography } from '@ui-kit/components/Typography';
import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import { tourWidgetClassNames as cls } from '../TourWidget.classNames';
import styles from '../TourWidget.module.css';
import { StyledPart } from '../TourWidget.styled';
import type { TourWidgetHeaderProps } from '../types';

export const TourWidgetHeader = forwardRef<
  HTMLDivElement,
  TourWidgetHeaderProps
>(({ title, description, children, className, ...rest }, ref) => (
  <StyledPart
    ref={ref}
    className={mCls(cls.header, styles.header, className)}
    {...rest}
  >
    {title !== undefined && title !== null && (
      <Typography
        variant="H3"
        bold
        className={mCls(cls.headerTitle, styles.headerTitle)}
      >
        {title}
      </Typography>
    )}
    {description !== undefined && description !== null && (
      <Typography
        variant="TextM"
        className={mCls(cls.headerDescription, styles.headerDescription)}
      >
        {description}
      </Typography>
    )}
    {children}
  </StyledPart>
));

TourWidgetHeader.displayName = 'TourWidget.Header';
