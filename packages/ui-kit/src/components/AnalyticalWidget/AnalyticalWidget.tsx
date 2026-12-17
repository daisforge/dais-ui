import { BodyM } from '@ui-kit/components/Typography';
import { mergeClasses } from '@ui-kit/utils';
import { isValidElement } from 'react';

import {
  analyticalWidgetClassNames as cls,
  SLOT_VISIBILITY,
} from './AnalyticalWidget.constants';
import styles from './AnalyticalWidget.module.css';
import { StyledWidget } from './AnalyticalWidget.styled';
import { AnalyticalWidgetProps } from './AnalyticalWidget.types';
import {
  AnalyticalWidgetIconButtonDots,
  AnalyticalWidgetIconButtonFilter,
} from './components/AnalyticalWidgetButtons';
import { AnalyticalWidgetChipsGroup } from './components/AnalyticalWidgetChips';
import { AnalyticalWidgetHeader } from './components/AnalyticalWidgetHeader';

export const AnalyticalWidget = ({
  size = 'l',
  scrollable = true,
  headerSlot,
  topSlot,
  middleSlot,
  contentSlot,
  classes,
  style,
  $css,
}: AnalyticalWidgetProps) => {
  const slotVisibility = SLOT_VISIBILITY[size];
  // rightSlot шапки заполнен? Знаем только мы (у потребителя нет доступа к контенту).
  // Вешаем маркер на корень, чтобы абсолютная dots-кнопка подняла top до 16 через CSS.
  const hasRightSlot =
    isValidElement<{ rightSlot?: unknown }>(headerSlot) &&
    Boolean(headerSlot.props.rightSlot);
  return (
    <StyledWidget
      $css={$css}
      style={style}
      data-size={size}
      className={mergeClasses(
        cls.root,
        styles.root,
        hasRightSlot ? cls.hasRightSlot : undefined,
        classes?.root,
      )}
    >
      {/* // TODO: временно добавленная обертка
      // Шапка не может быть меньше 32px, даже если ее нет, контейнер с данной высотой должен существовать, чтобы кнопка троеточия, внедряемые микрофронтендом другой команды с абсолютным позиционированием не ломала верстку */}
      <div
        style={{
          minHeight: '32px',
        }}
      >
        {headerSlot}
      </div>
      {(slotVisibility.topSlot && topSlot) ||
      (slotVisibility.middleSlot && middleSlot) ? (
        <div>
          {slotVisibility.topSlot && topSlot && (
            <BodyM
              className={mergeClasses(
                cls.topSlot,
                styles.topSlot,
                classes?.topSlot,
              )}
            >
              {topSlot}
            </BodyM>
          )}
          {slotVisibility.middleSlot && middleSlot && (
            <div
              className={mergeClasses(
                cls.middleSlot,
                styles.middleSlot,
                classes?.middleSlot,
              )}
            >
              {middleSlot}
            </div>
          )}
        </div>
      ) : null}
      <div
        data-scrollable={scrollable || undefined}
        className={mergeClasses(
          cls.contentSlot,
          styles.content,
          classes?.contentSlot,
        )}
      >
        {contentSlot}
      </div>
    </StyledWidget>
  );
};

AnalyticalWidget.Header = AnalyticalWidgetHeader;
AnalyticalWidget.FilterIconButton = AnalyticalWidgetIconButtonFilter;
AnalyticalWidget.DotsIconButton = AnalyticalWidgetIconButtonDots;
AnalyticalWidget.Chips = AnalyticalWidgetChipsGroup;
