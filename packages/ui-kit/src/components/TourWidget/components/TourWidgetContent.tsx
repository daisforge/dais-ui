import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import { tourWidgetClassNames as cls } from '../TourWidget.classNames';
import styles from '../TourWidget.module.css';
import { StyledPart } from '../TourWidget.styled';
import type { TourWidgetContentProps } from '../types';

export const TourWidgetContent = forwardRef<
  HTMLDivElement,
  TourWidgetContentProps
>(({ children, className, ...rest }, ref) => (
  <StyledPart
    ref={ref}
    className={mCls(cls.content, styles.content, className)}
    {...rest}
  >
    {children}
  </StyledPart>
));

TourWidgetContent.displayName = 'TourWidget.Content';
