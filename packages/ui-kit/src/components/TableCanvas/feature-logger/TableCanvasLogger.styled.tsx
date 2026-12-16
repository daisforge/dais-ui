import { Divider } from '@ui-kit/components/Divider';
import { mCls } from '@ui-kit/utils';
import {
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ComponentType,
  createElement,
  type CSSProperties,
  forwardRef,
} from 'react';
import scStyled from 'styled-components';

import styles from './TableCanvasLogger.module.css';
import type { TableCanvasLoggerCssProp } from './TableCanvasLogger.types';

type PartTag = 'button' | 'div' | 'span';

type PartElement = {
  button: HTMLButtonElement;
  div: HTMLDivElement;
  span: HTMLSpanElement;
};

/** Элемент с постоянным классом модуля: замена styled.tag без пропсов */
const createPart = <T extends PartTag>(
  tag: T,
  displayName: string,
  partClassName: string,
) => {
  const Part = forwardRef<PartElement[T], ComponentPropsWithoutRef<T>>(
    ({ className, ...rest }, ref) =>
      createElement(tag, {
        ...rest,
        ref,
        className: mCls(partClassName, className),
      }),
  );
  Part.displayName = displayName;
  return Part;
};

/*
 * $css — публичный проп с произвольным CSS от потребителя. Статически его не
 * собрать, поэтому до удаления пропа его применяет тонкая обёртка на
 * styled-components поверх статических стилей.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а $css должен перекрывать стили модуля, как в sc-версии
 */
const withLegacyCss = <P extends object>(
  Component: ComponentType<P>,
) => scStyled(Component)<{ $css?: TableCanvasLoggerCssProp }>`
  && {
    ${({ $css }) => $css}
  }
`;

export const StyledTableCanvasLoggerRoot = withLegacyCss(
  createPart('div', 'TableCanvasLogger.Root', styles.root),
);

export const StyledTableCanvasLoggerDivider = ({
  className,
  ...rest
}: ComponentProps<typeof Divider>) => (
  <Divider {...rest} className={mCls(styles.divider, className)} />
);

export const StyledTableCanvasLoggerHeader = createPart(
  'div',
  'TableCanvasLogger.Header',
  styles.header,
);

export const StyledTableCanvasLoggerToggle = createPart(
  'button',
  'TableCanvasLogger.Toggle',
  styles.toggle,
);

type OpenProps = ComponentPropsWithoutRef<'span'> & { $open: boolean };

export const StyledTableCanvasLoggerChevron = forwardRef<
  HTMLSpanElement,
  OpenProps
>(({ $open, className, ...rest }, ref) => (
  <span
    ref={ref}
    {...rest}
    className={mCls(styles.chevron, className)}
    data-open={$open || undefined}
  />
));

export const StyledTableCanvasLoggerHeaderExtra = createPart(
  'div',
  'TableCanvasLogger.HeaderExtra',
  styles.headerExtra,
);

export const StyledTableCanvasLoggerFilters = createPart(
  'div',
  'TableCanvasLogger.Filters',
  styles.filters,
);

export const StyledTableCanvasLoggerFilter = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<'button'> & { $active: boolean }
>(({ $active, className, ...rest }, ref) => (
  <button
    ref={ref}
    type="button"
    {...rest}
    className={mCls(styles.filter, className)}
    data-active={$active || undefined}
  />
));

type CssVariables = Record<`--${string}`, string>;

/*
 * Высота списка непрерывная, класс под неё не заготовить: она уходит в
 * CSS-переменную, а max-height читает её в модуле
 */
const ListBase = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<'div'> & { listMaxHeight?: string }
>(({ listMaxHeight, className, style, ...rest }, ref) => {
  const maxHeightVariable: CssVariables | undefined =
    listMaxHeight === undefined
      ? undefined
      : { '--table-canvas-logger-max-height': listMaxHeight };
  const listStyle: CSSProperties | undefined = maxHeightVariable
    ? { ...style, ...maxHeightVariable }
    : style;

  return (
    <div
      ref={ref}
      {...rest}
      className={mCls(styles.list, className)}
      style={listStyle}
    />
  );
});

const ListWithLegacyCss = withLegacyCss(ListBase);

type StyledTableCanvasLoggerListProps = ComponentProps<
  typeof ListWithLegacyCss
> & { $maxHeight?: number | string };

export const StyledTableCanvasLoggerList = forwardRef<
  HTMLDivElement,
  StyledTableCanvasLoggerListProps
>(({ $maxHeight, ...rest }, ref) => (
  <ListWithLegacyCss
    ref={ref}
    {...rest}
    listMaxHeight={
      typeof $maxHeight === 'number' ? `${$maxHeight}px` : $maxHeight
    }
  />
));

export const StyledTableCanvasLoggerEmpty = createPart(
  'div',
  'TableCanvasLogger.Empty',
  styles.empty,
);

export const StyledTableCanvasLoggerGroup = createPart(
  'div',
  'TableCanvasLogger.Group',
  styles.group,
);

export const StyledTableCanvasLoggerGroupHeader = createPart(
  'button',
  'TableCanvasLogger.GroupHeader',
  styles.groupHeader,
);

/** Вложенные элементы начинаются под заголовком группы: шеврон, отступ, иконка, отступ */
export const StyledTableCanvasLoggerGroupBody = createPart(
  'div',
  'TableCanvasLogger.GroupBody',
  styles.groupBody,
);

export const StyledTableCanvasLoggerMessage = createPart(
  'div',
  'TableCanvasLogger.Message',
  styles.message,
);

export const StyledTableCanvasLoggerStatusIcon = createPart(
  'span',
  'TableCanvasLogger.StatusIcon',
  styles.statusIcon,
);

export const StyledTableCanvasLoggerVisuallyHidden = createPart(
  'span',
  'TableCanvasLogger.VisuallyHidden',
  styles.visuallyHidden,
);

export const StyledTableCanvasLoggerMessageContent = createPart(
  'div',
  'TableCanvasLogger.MessageContent',
  styles.messageContent,
);

export const StyledTableCanvasLoggerMessageActions = createPart(
  'div',
  'TableCanvasLogger.MessageActions',
  styles.messageActions,
);

export const StyledTableCanvasLoggerMessageDate = createPart(
  'span',
  'TableCanvasLogger.MessageDate',
  styles.messageDate,
);

export const StyledTableCanvasLoggerDetailsIcon = forwardRef<
  HTMLSpanElement,
  OpenProps
>(({ $open, className, ...rest }, ref) => (
  <span
    ref={ref}
    {...rest}
    className={mCls(styles.detailsIcon, className)}
    data-open={$open || undefined}
  />
));

export const StyledTableCanvasLoggerDescription = createPart(
  'div',
  'TableCanvasLogger.Description',
  styles.description,
);

export const StyledTableCanvasLoggerDescriptionText = createPart(
  'div',
  'TableCanvasLogger.DescriptionText',
  styles.descriptionText,
);

export const StyledTableCanvasLoggerCopyIcon = createPart(
  'button',
  'TableCanvasLogger.CopyIcon',
  styles.copyIcon,
);
