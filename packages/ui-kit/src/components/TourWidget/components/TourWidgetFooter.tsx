import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import { tourWidgetClassNames as cls } from '../TourWidget.classNames';
import styles from '../TourWidget.module.css';
import { StyledPart } from '../TourWidget.styled';
import type { TourWidgetFooterProps } from '../types';

export const TourWidgetFooter = forwardRef<
  HTMLDivElement,
  TourWidgetFooterProps
>(({ children, className, ...rest }, ref) => (
  <StyledPart
    ref={ref}
    className={mCls(cls.footer, styles.footer, className)}
    {...rest}
  >
    {children}
  </StyledPart>
));

TourWidgetFooter.displayName = 'TourWidget.Footer';
