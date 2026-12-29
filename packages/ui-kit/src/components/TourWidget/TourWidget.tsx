import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import { TourWidgetBullet } from './components/TourWidgetBullet';
import { TourWidgetBullets } from './components/TourWidgetBullets';
import { TourWidgetContent } from './components/TourWidgetContent';
import { TourWidgetFooter } from './components/TourWidgetFooter';
import { TourWidgetGradient } from './components/TourWidgetGradient';
import { TourWidgetHeader } from './components/TourWidgetHeader';
import { useIsDarkTheme } from './hooks/useIsDarkTheme';
import { tourWidgetClassNames as cls } from './TourWidget.classNames';
import { TourWidgetProvider } from './TourWidget.context';
import styles from './TourWidget.module.css';
import { StyledContainer } from './TourWidget.styled';
import type { TourWidgetProps } from './types';

const orientationClassNames: Record<
  NonNullable<TourWidgetProps['orientation']>,
  string
> = {
  horizontal: cls.horizontal,
  vertical: cls.vertical,
};

const TourWidgetWithRef = forwardRef<HTMLDivElement, TourWidgetProps>(
  (
    { children, orientation = 'vertical', activeStepIndex, className, ...rest },
    ref,
  ) => {
    const isDarkTheme = useIsDarkTheme();

    return (
      <TourWidgetProvider value={{ activeStepIndex }}>
        <StyledContainer
          ref={ref}
          className={mCls(
            cls.root,
            styles.root,
            orientationClassNames[orientation],
            className,
          )}
          {...rest}
          data-orientation={orientation}
          data-dark-theme={isDarkTheme || undefined}
        >
          <TourWidgetGradient orientation={orientation} />
          {children}
        </StyledContainer>
      </TourWidgetProvider>
    );
  },
);

export const TourWidget = Object.assign(TourWidgetWithRef, {
  Header: TourWidgetHeader,
  Content: TourWidgetContent,
  Footer: TourWidgetFooter,
  Bullet: TourWidgetBullet,
  Bullets: TourWidgetBullets,
});

TourWidget.displayName = 'TourWidget';
