/* eslint-disable no-underscore-dangle */
/* eslint-disable @typescript-eslint/no-use-before-define */
import React, {
  Fragment,
  ReactElement,
  ReactNode,
  useLayoutEffect,
} from 'react';

import type { FontMetrics } from '../../../fonts';
import { Theme } from '../../../theming/types';
import {
  type ButtonSize,
  type ButtonView,
  EmbedIconButtonSize,
  GlideThemeForRender,
  SIZE_CONFIG,
} from '../cells/buttons';
import { type ButtonIcon, preloadIconSprites } from '../cells/iconSprites';
import { CanvasContainer } from '../core/CanvasContainer';
import {
  type CanvasInteractionConfig,
  normalizeCanvasInteraction,
} from '../core/canvasInteraction';
import {
  CanvasEvent,
  CanvasFlexStyle,
  CanvasNode,
  PositionValue,
} from '../core/CanvasNode';
import type { FlexBoxOptions } from '../miniflex';
import {
  CanvasAvatar,
  type CanvasAvatarOptions,
} from '../primitives/CanvasAvatar';
import {
  CanvasAvatarGroup,
  type CanvasAvatarGroupOptions,
} from '../primitives/CanvasAvatarGroup';
import {
  type BadgeSize,
  type BadgeView,
  CanvasBadge,
  getBadgeIconSize,
  resolveBadgeSize,
} from '../primitives/CanvasBadge';
import { CanvasButton } from '../primitives/CanvasButton';
import {
  CanvasCheckbox,
  CHECKBOX_ICONS,
  CHECKBOX_ICONS_ARR,
} from '../primitives/CanvasCheckbox';
import {
  CanvasEmbedIconButton,
  disclosureButtons,
} from '../primitives/CanvasEmbedIconButton';
import { isInlineSvg } from '../cells/iconSprites/utils';
import { CanvasIcon } from '../primitives/CanvasIcon';
import { CanvasIconButton } from '../primitives/CanvasIconButton';
import {
  CanvasImage,
  type CanvasImageOptions,
} from '../primitives/CanvasImage';
import { CanvasLink, type LinkView } from '../primitives/CanvasLink';
import { CanvasRect } from '../primitives/CanvasRect';
import { CanvasSkeleton } from '../primitives/CanvasSkeleton';
import { CanvasText, CanvasTextOptions } from '../primitives/CanvasText';
import type { CanvasTextMark } from '../primitives/textMarks';
import { normalizeDimensionValue } from '../utils';
import { isReactIcon, normalizeIcon } from '../utils/iconUtils';
import type { CanvasOverlayProps } from '../utils/canvasOverlayProps';

interface CanvasInteractionProps {
  /**
   * Декларативное описание поведения зоны внутри ячейки.
   *
   * Самый частый сценарий:
   * `interaction={{ selection: 'keep', cellClick: 'stop', editor: 'never' }}`
   * — элемент выполняет собственное действие и не должен менять selection,
   * запускать editor или вызывать внешний `onCellClicked`.
   *
   * `interaction={{ editor: 'open-on-click' }}` — элемент просит открыть
   * editor текущей ячейки. Например стрелка select-ячейки.
   */
  interaction?: CanvasInteractionConfig;
}

interface CanvasLayerProps {
  /**
   * Локальный слой внутри canvas-root; рекомендуется использовать zIndex >= 0.
   * Значение суммируется по цепочке родителей и не является DOM z-index.
   */
  zIndex?: number;
}

interface ContainerProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    Omit<FlexBoxOptions, 'columnGap' | 'rowGap'>,
    CanvasOverlayProps {
  children?: ReactNode;
  style?: Partial<CanvasFlexStyle>;
  backgroundColor?: string;
  id?: string;
  gap?: number;
  columnGap?: number;
  rowGap?: number;
  portalHoverEnabled?: boolean;
  position?: 'relative' | 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  onClick?: (event: CanvasEvent<CanvasContainer>) => void;
  onMouseEnter?: (event: CanvasEvent<CanvasContainer>) => void;
  onMouseLeave?: (event: CanvasEvent<CanvasContainer>) => void;
  onMouseDown?: (event: CanvasEvent<CanvasContainer>) => void;
}

type InternalContainerProps = ContainerProps & {
  /**
   * Приватный draw-time resolver для системных overlay.
   * Публичный backgroundColor остается простым string API без callback-ов.
   */
  __backgroundColorResolver?: (
    theme: GlideThemeForRender,
  ) => string | undefined;
};

const resolveContainerBackgroundColor = (
  { backgroundColor, __backgroundColorResolver }: InternalContainerProps,
  theme: GlideThemeForRender,
): string | undefined => __backgroundColorResolver?.(theme) ?? backgroundColor;

interface TextProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    Omit<
      CanvasTextOptions,
      'font' | 'fontSize' | 'lineHeightPx' | 'color' | 'marks'
    >,
    CanvasOverlayProps {
  children?: ReactNode;
  font?: string;
  color?: string;
  style?: Partial<CanvasFlexStyle>;
  id?: string;
  portalHoverEnabled?: boolean;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
}

interface MarkProps {
  /** Цвет пластины под фрагментом */
  color: string;
  children?: ReactNode;
}

interface IconProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  icon: ButtonIcon;
  size?: number;
  color?: string;
  style?: Partial<CanvasFlexStyle>;
  backgroundColor?: string;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  onClick?: (event: CanvasEvent<CanvasIcon>) => void;
  onMouseEnter?: (event: CanvasEvent<CanvasIcon>) => void;
  onMouseLeave?: (event: CanvasEvent<CanvasIcon>) => void;
  onMouseDown?: (event: CanvasEvent<CanvasIcon>) => void;
  id?: string;
  portalHoverEnabled?: boolean;
}

interface ButtonProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  children: string;
  /** @deprecated Use `view` instead */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Button view style based on sdds_finai__light theme */
  view?: ButtonView;
  /** Button size */
  size?: ButtonSize;
  /** Left icon (SVG string or image) */
  leftIcon?: ButtonIcon;
  /** Right icon (SVG string or image) */
  rightIcon?: ButtonIcon;
  disabled?: boolean;
  onClick?: (event: CanvasEvent<CanvasButton>) => void;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
}

interface IconButtonProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  icon: ButtonIcon;
  /** @deprecated Use `buttonSize` with ButtonSize type instead */
  size?: number | 'auto';
  /** @deprecated Use `view` instead */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Button view style based on sdds_finai__light theme */
  view?: ButtonView;
  /** Button size */
  buttonSize?: ButtonSize;
  disabled?: boolean;
  onClick?: (event: CanvasEvent<CanvasIconButton>) => void;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
}
interface EmbedIconButtonProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  icon: ButtonIcon;
  /** @deprecated Use `buttonSize` with ButtonSize type instead */
  size?: number | 'auto';
  /** @deprecated Use `view` instead */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Button view style based on sdds_finai__light theme */
  view?: ButtonView;
  /** Button size */
  buttonSize?: EmbedIconButtonSize;
  /** Переопределяет размер квадратной кнопки (px), приоритет над SIZE_CONFIG */
  overrideSquareSize?: number;
  /** Переопределяет размер иконки внутри кнопки (px), приоритет над SIZE_CONFIG */
  overrideIconSize?: number;
  /**
   * Только EmbedIconButton: ширина кнопки в раскладке и hit-area (px),
   * по умолчанию — сторона квадрата. Иконка рисуется в квадрате от левого края.
   */
  overrideWidth?: number;
  /** Переопределяет цвет иконки в покое (иначе — цвет из view-палитры) */
  iconColor?: string;
  /** Переопределяет цвет иконки при hover (иначе — iconColor override или view) */
  iconColorHovered?: string;
  disabled?: boolean;
  onClick?: (event: CanvasEvent<CanvasEmbedIconButton>) => void;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
}
interface CheckboxProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  checked: boolean;
  indeterminate?: boolean;
  size?: number | 'auto';
  theme?: GlideThemeForRender;
  disabled?: boolean;
  onClick?: (event: CanvasEvent<CanvasIconButton>) => void;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
}

interface RectProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  color?: string;
  borderColor?: string;
  borderWidth?: number;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
}

interface BadgeProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  /** Текст бейджа. Если заданы `children`, используются они */
  text?: string;
  /** Текст бейджа разметкой, как у `Canvas.Text`: `<Canvas.Badge>до <Canvas.Mark color="…">фрагмент</Canvas.Mark></Canvas.Badge>` */
  children?: ReactNode;
  /** Badge view style */
  view?: BadgeView;
  /** Явный размер имеет приоритет. Без size следует размеру таблицы: small → xs (16), medium → m (24), big → l (28). */
  size?: BadgeSize;
  /** Use transparent background */
  transparent?: boolean;
  /** No background, only text */
  clear?: boolean;
  /** Left icon (SVG string or image) */
  leftIcon?: ButtonIcon;
  /** Right icon (SVG string or image) */
  rightIcon?: ButtonIcon;
  /** Кастомный цвет текста. Только конкретные значения: hex, rgb(), rgba(). CSS-переменные не поддерживаются. */
  customColor?: string;
  /** Кастомный цвет фона. Только конкретные значения: hex, rgb(), rgba(). CSS-переменные не поддерживаются. */
  customBackgroundColor?: string;
  style?: Partial<CanvasFlexStyle>;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
  id?: string;
  portalHoverEnabled?: boolean;
  pilled?: boolean;
}

interface SkeletonProps extends CanvasInteractionProps, CanvasLayerProps {
  /** Ширина скелетона (number, '100%', '100px', '1rem') */
  width?: number | string;
  /** Высота скелетона (number, '100%', '100px', '1rem') */
  height?: number | string;
  /**
   * Радиус скругления углов.
   * Принимает ключи маппинга plasma-dev: 0, 8, 12, 14, 16, 18, 20, 24, 28, 32, 250
   * Или CSS-строки: "8px", "1rem"
   * По умолчанию: 16 (= 1rem = 16px)
   */
  roundness?: number | string;
  /** Более контрастный вариант градиента */
  lighter?: boolean;
  /** Пользовательский градиент (CSS linear-gradient) */
  customGradientColor?: string;
  /** Включить shimmer-анимацию (по умолчанию: true) */
  animated?: boolean;
  /** Длительность shimmer цикла в мс (по умолчанию: 4000) */
  shimmerDuration?: number;
  /** Flex стили */
  style?: Partial<CanvasFlexStyle>;
  /** Уникальный id */
  id?: string;
}

interface LinkProps
  extends CanvasInteractionProps,
    CanvasLayerProps,
    Omit<
      CanvasTextOptions,
      'font' | 'fontSize' | 'lineHeightPx' | 'color' | 'marks'
    >,
    CanvasOverlayProps {
  children?: ReactNode;
  href?: string;
  target?: string;
  view?: LinkView;
  disabled?: boolean;
  onClick?: (event: CanvasEvent<CanvasLink>) => void;
  font?: string;
  color?: string;
  style?: Partial<CanvasFlexStyle>;
  id?: string;
  portalHoverEnabled?: boolean;
  position?: 'absolute';
  left?: PositionValue;
  top?: PositionValue;
  right?: PositionValue;
  bottom?: PositionValue;
}

interface ImageElementProps<T extends CanvasNode>
  extends CanvasInteractionProps,
    CanvasLayerProps,
    CanvasOverlayProps {
  /** Идентификатор canvas-ноды; при отсутствии генерируется при построении дерева. */
  id?: string;
  /** Дочерние JSX-элементы запрещены: содержимое задаётся через свойства примитива. */
  children?: never;
  /** Параметры flex-layout, размеры и курсор canvas-ноды. */
  style?: Partial<CanvasFlexStyle>;
  /** Способ размещения: в потоке flex-layout или по абсолютным отступам. */
  position?: 'relative' | 'absolute';
  /** Отступ от левого края родителя при абсолютном позиционировании. */
  left?: PositionValue;
  /** Отступ от верхнего края родителя при абсолютном позиционировании. */
  top?: PositionValue;
  /** Отступ от правого края родителя при абсолютном позиционировании. */
  right?: PositionValue;
  /** Отступ от нижнего края родителя при абсолютном позиционировании. */
  bottom?: PositionValue;
  /** Включает передачу hover-событий в портал; наличие tooltip также включает её. */
  portalHoverEnabled?: boolean;
  /** Обработчик клика по элементу; дополняет внутреннее поведение примитива. */
  onClick?: (event: CanvasEvent<T>) => void;
  /** Обработчик входа указателя в элемент; дополняет внутреннее поведение примитива. */
  onMouseEnter?: (event: CanvasEvent<T>) => void;
  /** Обработчик выхода указателя из элемента; дополняет внутреннее поведение примитива. */
  onMouseLeave?: (event: CanvasEvent<T>) => void;
}
/** JSX-свойства изображения: источник, масштабирование, размещение и события. */
export interface CanvasImageProps
  extends ImageElementProps<CanvasImage>,
    CanvasImageOptions {}
/** JSX-свойства аватара; тема берётся из таблицы. */
export interface CanvasAvatarProps
  extends ImageElementProps<CanvasAvatar>,
    Omit<CanvasAvatarOptions, 'theme'> {}
/** JSX-свойства группы участников; тема берётся из таблицы. */
export interface CanvasAvatarGroupProps
  extends ImageElementProps<CanvasAvatarGroup>,
    Omit<CanvasAvatarGroupOptions, 'theme'> {}

type CanvasComponentType =
  | 'Image'
  | 'Avatar'
  | 'AvatarGroup'
  | 'Container'
  | 'Text'
  | 'Icon'
  | 'Button'
  | 'IconButton'
  | 'EmbedIconButton'
  | 'Checkbox'
  | 'Rect'
  | 'Badge'
  | 'Skeleton'
  | 'Link'
  | 'Mark';

type CanvasComponentMarker = { __canvasType: CanvasComponentType };

type CanvasComponent<P> = ((props: P) => ReactElement | null) &
  CanvasComponentMarker;

const createCanvasComponent = <P extends object>(
  type: CanvasComponentType,
): CanvasComponent<P> => {
  const Component = (_props: P) => null;
  // eslint-disable-next-line no-underscore-dangle
  (Component as CanvasComponent<P>).__canvasType = type;
  return Component as CanvasComponent<P>;
};

export interface RootBridgeProps {
  cellId: string;
  renderContent: () => ReactElement;
  nodeRegistry: React.MutableRefObject<Map<string, ReactElement>>;
  onRegistryChange?: () => void;
}

export const RootBridge = React.memo(
  ({
    cellId,
    renderContent,
    nodeRegistry,
    onRegistryChange,
  }: RootBridgeProps) => {
    const content = renderContent();
    const lastCellIdRef = React.useRef<string | null>(null);

    useLayoutEffect(() => {
      const registry = nodeRegistry.current;
      const previousCellId = lastCellIdRef.current;

      if (previousCellId && previousCellId !== cellId) {
        registry.delete(previousCellId);
      }

      const previousContent = registry.get(cellId);
      const hasPrevious = previousContent !== undefined;

      registry.set(cellId, content);

      if (hasPrevious && previousContent !== content) {
        onRegistryChange?.();
      }

      lastCellIdRef.current = cellId;
    }, [cellId, content, nodeRegistry, onRegistryChange]);

    useLayoutEffect(
      () => () => {
        const registry = nodeRegistry.current;
        if (lastCellIdRef.current) {
          registry.delete(lastCellIdRef.current);
          lastCellIdRef.current = null;
        }
      },
      [nodeRegistry],
    );

    return null;
  },
);

const SkeletonComponent = createCanvasComponent<SkeletonProps>('Skeleton');
const ContainerComponent = createCanvasComponent<ContainerProps>('Container');
const TextComponent = createCanvasComponent<TextProps>('Text');
const IconComponent = createCanvasComponent<IconProps>('Icon');
const ButtonComponent = createCanvasComponent<ButtonProps>('Button');
const IconButtonComponent =
  createCanvasComponent<IconButtonProps>('IconButton');
const EmbedIconButtonComponent =
  createCanvasComponent<EmbedIconButtonProps>('EmbedIconButton');
// Внутренний JSX-маркер. У кнопки дерева те же свойства, раскладка и hit-test.
export const TreeDisclosureButton =
  createCanvasComponent<EmbedIconButtonProps>('EmbedIconButton');
const RectComponent = createCanvasComponent<RectProps>('Rect');
const BadgeComponent = createCanvasComponent<BadgeProps>('Badge');
const CheckboxComponent = createCanvasComponent<CheckboxProps>('Checkbox');
const LinkComponent = createCanvasComponent<LinkProps>('Link');
const MarkComponent = createCanvasComponent<MarkProps>('Mark');

export const Canvas = {
  Image: createCanvasComponent<CanvasImageProps>('Image'),
  Avatar: createCanvasComponent<CanvasAvatarProps>('Avatar'),
  AvatarGroup: createCanvasComponent<CanvasAvatarGroupProps>('AvatarGroup'),
  Container: ContainerComponent,
  Text: TextComponent,
  Icon: IconComponent,
  Button: ButtonComponent,
  IconButton: IconButtonComponent,
  EmbedIconButton: EmbedIconButtonComponent,
  Checkbox: CheckboxComponent,
  Rect: RectComponent,
  Badge: BadgeComponent,
  Skeleton: SkeletonComponent,
  Link: LinkComponent,
  /**
   * Подсветка фрагмента текста. Используется только внутри `Canvas.Text`, `Canvas.Link` и `Canvas.Badge`:
   * `<Canvas.Text>до <Canvas.Mark color="#ff0">фрагмент</Canvas.Mark> после</Canvas.Text>`.
   * При переносе пластина рисуется на каждой строке, куда попал фрагмент.
   */
  Mark: MarkComponent,
  /**
   * Convert a React icon component to SVG string.
   * Results are cached for performance.
   *
   * @example
   * import { IconCheck } from '@salutejs/plasma-icons'
   *
   * // Option 1: Use directly in Canvas.Icon (auto-converted)
   * <Canvas.Icon icon={<IconCheck />} size={16} />
   *
   * // Option 2: Convert manually if needed
   * const checkSvg = Canvas.icon(<IconCheck />)
   */
  icon: normalizeIcon,
};

function wrapEventHandler<T extends CanvasNode>(
  handler: ((event: CanvasEvent<T>) => void) | undefined,
  _node: T,
): ((event: CanvasEvent<T>) => void) | undefined {
  if (!handler) {
    return undefined;
  }

  // eslint-disable-next-line func-names
  return function (this: T, event: CanvasEvent<T>) {
    handler.call(this, event);
  };
}

type IconToPreload = { icon: ButtonIcon; size: number };

/**
 * TODO: прогрев кэша спрайтов сейчас вхолостую — иконки собираются без цвета.
 *
 * Ключ спрайта — `svg + цвет @ размер * dpr` (см. IconSpriteManager.resolveKey),
 * а preload ниже зовётся без color. При отрисовке drawIcon запрашивает спрайт
 * уже с цветом из палитры вида (для EmbedIconButton secondary это
 * text-secondary темы, под курсором text-secondary-hover). Ключи не совпадают,
 * готового спрайта нет, он грузится асинхронно (Image.decode), и иконка
 * появляется кадром позже: при первой отрисовке и ещё раз при первом наведении.
 * Заметно в основном при локальной разработке, на стенде задержка не больше
 * кадра.
 *
 * Чинить одним из двух способов:
 * 1) собирать иконки вместе с цветами покоя и наведения из палитр видов
 *    (getButtonViewColors / getEmbedIconButtonViewColors) и из своего цвета
 *    иконки у узла (iconColor), тогда ключи сойдутся;
 * 2) убрать цвет из ключа: держать в кэше одноцветный спрайт и красить его при
 *    отрисовке (globalCompositeOperation), тогда прогрев не зависит от палитры.
 */

export function buildCanvasTree({
  element,
  idPrefix = 'root',
  theme,
}: {
  element: ReactElement;
  idPrefix?: string;
  theme: GlideThemeForRender;
}): CanvasNode {
  const iconsToPreload: IconToPreload[] = [];
  const node = buildNode(element, idPrefix, 0, iconsToPreload, theme);

  if (iconsToPreload.length > 0) {
    const bySize = new Map<number, ButtonIcon[]>();
    // eslint-disable-next-line no-restricted-syntax
    for (const { icon, size } of iconsToPreload) {
      // eslint-disable-next-line no-continue
      if (!icon) continue;
      const list = bySize.get(size) ?? [];
      list.push(icon);
      bySize.set(size, list);
    }

    bySize.forEach((icons, size) => {
      preloadIconSprites(icons, { size });
    });
  }

  return node;
}

/** Текст из children; фрагменты в `Canvas.Mark` становятся диапазонами подсветки. */
function extractTextWithMarks(children: ReactNode): {
  text: string;
  marks: readonly CanvasTextMark[] | undefined;
} {
  const marks: CanvasTextMark[] = [];
  let text = '';
  const walk = (node: ReactNode, markColor?: string) => {
    if (node === null || node === undefined || typeof node === 'boolean')
      return;
    if (typeof node === 'string' || typeof node === 'number') {
      const value = String(node);
      if (markColor !== undefined && value) {
        marks.push({
          start: text.length,
          end: text.length + value.length,
          color: markColor,
        });
      }
      text += value;
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((child) => walk(child, markColor));
      return;
    }
    const element = node as ReactElement<{
      color?: string;
      children?: ReactNode;
    }>;
    if (element.type === Fragment) {
      walk(element.props.children, markColor);
      return;
    }
    const elementType = element.type as CanvasComponent<unknown> | undefined;
    if (elementType?.__canvasType === 'Mark') {
      walk(element.props.children, element.props.color);
    }
  };
  walk(children);
  return { text, marks: marks.length > 0 ? marks : undefined };
}

function resolveCanvasTextMetrics(
  theme: GlideThemeForRender,
  font: string | undefined,
  lineHeight: number | undefined,
): Pick<CanvasTextOptions, 'fontSize' | 'lineHeightPx'> {
  const fontMetrics = theme.fontMetrics as FontMetrics | undefined;
  const themeFonts = theme.fonts;

  if (fontMetrics === undefined || themeFonts === undefined) {
    return {};
  }

  const fontToken = font ?? theme.baseFontStyle;
  const fontKey = (Object.keys(themeFonts) as Array<keyof FontMetrics>).find(
    (key) => themeFonts[key] === fontToken,
  );

  if (fontKey === undefined) {
    return {};
  }

  const metrics = fontMetrics[fontKey];

  if (metrics === undefined) {
    return {};
  }

  // lineHeight prop остается множителем и важнее line-height из темы.
  return {
    fontSize: metrics.fontSize,
    ...(lineHeight === undefined ? { lineHeightPx: metrics.lineHeightPx } : {}),
  };
}

// Предупреждение о popover вместе с dropdown уже выводили.
let overlayConflictWarned = false;

function buildNode(
  element: ReactElement,
  idPrefix: string,
  index: number,
  iconsToPreload: IconToPreload[],
  theme: GlideThemeForRender,
): CanvasNode {
  if (!element || !React.isValidElement(element)) {
    throw new Error('Invalid element. Use Canvas.* components.');
  }

  const elementType = element.type as CanvasComponent<unknown>;
  const canvasType = elementType.__canvasType as
    | CanvasComponentType
    | undefined;

  if (!canvasType) {
    throw new Error(
      `Unknown canvas component. Use Canvas.* components. Got: ${
        elementType?.name || elementType
      }`,
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const props = element.props as Record<string, any>;
  const elementKey = element.key != null ? String(element.key) : null;
  const nodeSuffix = elementKey ?? index;
  const nodeId =
    props['id'] ?? `${idPrefix}-${canvasType.toLowerCase()}-${nodeSuffix}`;

  // Collect icons for preloading (normalize React icons to SVG strings)
  const normalizeIconForPreload = (icon: ButtonIcon): ButtonIcon =>
    isReactIcon(icon) ? normalizeIcon(icon) : icon;

  if (canvasType === 'Icon' && props['icon']) {
    iconsToPreload.push({
      icon: normalizeIconForPreload(props['icon']),
      size: props['size'] ?? 16,
    });
  } else if (canvasType === 'IconButton' && props['icon']) {
    const buttonSize: ButtonSize = props['buttonSize'] ?? 's';
    const { iconSize } = SIZE_CONFIG[buttonSize];
    iconsToPreload.push({
      icon: normalizeIconForPreload(props['icon']),
      size: iconSize,
    });
  } else if (
    canvasType === 'EmbedIconButton' &&
    props['icon'] &&
    elementType !== TreeDisclosureButton
  ) {
    const buttonSize: ButtonSize = props['buttonSize'] ?? 's';
    const iconSizeFinal =
      props['overrideIconSize'] ?? SIZE_CONFIG[buttonSize].iconSize;
    iconsToPreload.push({
      icon: normalizeIconForPreload(props['icon']),
      size: iconSizeFinal,
    });
  } else if (canvasType === 'Checkbox') {
    // const buttonSize: ButtonSize = props['buttonSize'] ?? 's';
    // const { iconSize } = SIZE_CONFIG[buttonSize];
    CHECKBOX_ICONS_ARR.forEach((el) => {
      iconsToPreload.push({
        icon: normalizeIconForPreload(el),
        size: 20,
      });
    });
  } else if (canvasType === 'Button') {
    const buttonSize: ButtonSize = props['size'] ?? 's';
    const { iconSize } = SIZE_CONFIG[buttonSize];
    if (props['leftIcon'])
      iconsToPreload.push({
        icon: normalizeIconForPreload(props['leftIcon']),
        size: iconSize,
      });
    if (props['rightIcon'])
      iconsToPreload.push({
        icon: normalizeIconForPreload(props['rightIcon']),
        size: iconSize,
      });
  } else if (canvasType === 'Badge') {
    const badgeSize = resolveBadgeSize(props['size'], theme.rowSize);
    const iconSize = getBadgeIconSize(badgeSize);
    const leftIcon = normalizeIconForPreload(props['leftIcon']);
    if (leftIcon && !(props['view'] === 'warning' && isInlineSvg(leftIcon)))
      iconsToPreload.push({
        icon: leftIcon,
        size: iconSize,
      });
    if (props['rightIcon'])
      iconsToPreload.push({
        icon: normalizeIconForPreload(props['rightIcon']),
        size: iconSize,
      });
  }

  const node = createNode(canvasType, nodeId, props, theme);
  if (
    elementType === TreeDisclosureButton &&
    node instanceof CanvasEmbedIconButton
  ) {
    disclosureButtons.add(node);
  }

  if (props['portalHoverEnabled']) {
    node.portalHoverEnabled = true;
  }

  // Тултип показывается через portal hover, поэтому нода с тултипом сама
  // становится hover-таргетом (как Image и Avatar), без отдельного флага.
  if (props['tooltip'] !== undefined) {
    node.tooltip = props['tooltip'];
    node.portalHoverEnabled = true;
  }

  if (props['popover'] !== undefined) {
    node.popover = props['popover'];
  }
  if (props['dropdown'] !== undefined) {
    node.dropdown = props['dropdown'];
  }
  // Popover и Dropdown открываются одинаково. Если заданы оба, побеждает Popover.
  // Дерево собирается на каждую ячейку, поэтому предупреждаем один раз.
  if (
    !overlayConflictWarned &&
    props['popover'] !== undefined &&
    props['dropdown'] !== undefined
  ) {
    overlayConflictWarned = true;
    // eslint-disable-next-line no-console
    console.warn(
      `[TableCanvas] Canvas.${canvasType} (${nodeId}): заданы и popover, и dropdown. ` +
        'Откроется только Popover, dropdown будет пропущен. ' +
        'Предупреждение выводится один раз, дальше такие случаи не выводятся.'
    );
  }
  const overlay = props['popover'] ?? props['dropdown'];
  if (overlay !== undefined) {
    if (overlay?.trigger === 'hover') {
      // Наведение отслеживается так же, как для тултипа.
      node.portalHoverEnabled = true;
    } else {
      // Клик по такому элементу не меняет выделение таблицы, как у кнопки
      // фильтра в шапке. Если interaction задан явно, берём его.
      if (props['interaction'] === undefined) {
        node.interaction = normalizeCanvasInteraction({ selection: 'keep' });
      }
      if (!node.style.cursor) {
        node.style = { ...node.style, cursor: 'pointer' };
      }
    }
  }

  // autoTooltip делает текстовую ноду hover-таргетом (если не выключен явно).
  if (props['autoTooltip'] !== undefined) {
    const auto = props['autoTooltip'];
    const autoEnabled =
      auto === true ||
      (typeof auto === 'object' && auto !== null && auto.enabled !== false);
    if (autoEnabled) {
      node.portalHoverEnabled = true;
    }
  }

  if (props['interaction'] !== undefined) {
    node.interaction = normalizeCanvasInteraction(props['interaction']);
  }

  // JSX zIndex становится локальным canvas-layer внутри текущего canvas-root.
  // Это не DOM z-index и не влияет на соседние ячейки/поповеры.
  if (typeof props['zIndex'] === 'number') {
    node.zIndex = props['zIndex'];
  }

  if (props['style']) {
    node.style = props['style'];
  }

  const { children } = props;
  if (children && node instanceof CanvasContainer) {
    const childArray = React.Children.toArray(children);
    childArray.forEach((child, i) => {
      if (React.isValidElement(child)) {
        const childNode = buildNode(child, nodeId, i, iconsToPreload, theme);
        node.addChild(childNode);
      }
    });
  }

  return node;
}

function configureImageNode<T extends CanvasNode>(
  node: T,
  props: ImageElementProps<T>,
  type: string,
): T {
  if (props.children !== undefined)
    throw new Error(`Canvas.${type} does not accept children`);
  if (props.position) node.position = props.position;
  if (props.left !== undefined) node.left = props.left;
  if (props.top !== undefined) node.top = props.top;
  if (props.right !== undefined) node.right = props.right;
  if (props.bottom !== undefined) node.bottom = props.bottom;
  for (const key of ['onClick', 'onMouseEnter', 'onMouseLeave'] as const) {
    const external = wrapEventHandler(props[key], node);
    if (external) {
      const internal = node[key].bind(node);
      // Пользовательский обработчик дополняет внутреннее поведение ноды.
      node[key] = (event) => {
        internal(event);
        external.call(node, event as CanvasEvent<T>);
      };
    }
  }
  if (props.tooltip !== undefined) node.portalHoverEnabled = true;
  if (props.onClick) node.style = { ...node.style, cursor: 'pointer' };
  return node;
}

function createNode(
  type: string,
  id: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: Record<string, any>,
  theme: GlideThemeForRender,
): CanvasNode {
  switch (type) {
    case 'Image':
      return configureImageNode(
        new CanvasImage(id, props as CanvasImageProps),
        props as CanvasImageProps,
        type,
      );
    case 'Avatar':
      return configureImageNode(
        new CanvasAvatar(id, { ...props, theme }),
        props as CanvasAvatarProps,
        type,
      );
    case 'AvatarGroup':
      return configureImageNode(
        new CanvasAvatarGroup(id, {
          ...(props as CanvasAvatarGroupProps),
          theme,
        }),
        props as CanvasAvatarGroupProps,
        type,
      );
    case 'Container': {
      const containerProps = props as InternalContainerProps;
      const {
        id: _,
        gap,
        columnGap,
        rowGap,
        position,
        left,
        top,
        right,
        bottom,
        zIndex: _zIndex,
        onClick,
        onMouseEnter,
        onMouseLeave,
        onMouseDown,
        backgroundColor: _backgroundColor,
        __backgroundColorResolver: _backgroundColorResolver,
        portalHoverEnabled: _phe,
        ...restFlexOptions
      } = containerProps;
      const flexOptions = {
        ...restFlexOptions,
        columnGap: columnGap ?? gap ?? 0,
        rowGap: rowGap ?? gap ?? 0,
      };

      const node = new CanvasContainer(
        id,
        flexOptions,
        resolveContainerBackgroundColor(containerProps, theme),
      );
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      const click = wrapEventHandler(onClick, node);
      const enter = wrapEventHandler(onMouseEnter, node);
      const leave = wrapEventHandler(onMouseLeave, node);
      const down = wrapEventHandler(onMouseDown, node);
      if (click) node.onClick = click;
      if (enter) node.onMouseEnter = enter;
      if (leave) node.onMouseLeave = leave;
      if (down) node.onMouseDown = down;

      return node;
    }

    case 'Text': {
      const {
        children,
        font,
        color,
        wordWrap,
        lineHeight,
        overflow,
        textOverflow,
        ellipsis,
        maxLines,
        autoTooltip,
        minWidthByContent,
        position,
        left,
        top,
        right,
        bottom,
        portalHoverEnabled: _phe,
      } = props;
      const { text, marks } = extractTextWithMarks(children);
      const defaultFontFamily =
        theme.fontFamily ||
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      let fontResult: string;

      if (font) {
        const hasFontFamily = /["']|sans-serif|serif|monospace/i.test(font);

        fontResult = hasFontFamily ? font : `${font} ${defaultFontFamily}`;
      } else {
        fontResult = theme.baseFontStyle
          ? `${theme.baseFontStyle} ${defaultFontFamily}`
          : `13px ${defaultFontFamily}`;
      }
      const textMetrics = resolveCanvasTextMetrics(theme, font, lineHeight);

      // JSX-слой только прокидывает overflow-настройки в primitive.
      // Само измерение, ellipsis и clipping остаются в CanvasText.
      const node = new CanvasText(id, text, {
        font: fontResult,
        ...textMetrics,
        // Без своего цвета текст красится как обычная ячейка: цветом темы.
        color: color ?? theme.textDark,
        wordWrap,
        lineHeight,
        overflow,
        textOverflow,
        ellipsis,
        maxLines,
        autoTooltip,
        minWidthByContent,
        marks,
      });
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      return node;
    }

    case 'Icon': {
      const {
        icon,
        size,
        color,
        backgroundColor,
        position,
        left,
        top,
        right,
        bottom,
        onClick,
        onMouseEnter,
        onMouseLeave,
        onMouseDown,
      } = props;
      // Normalize React icon components to SVG strings
      const normalizedIcon = isReactIcon(icon) ? normalizeIcon(icon) : icon;
      const node = new CanvasIcon(id, normalizedIcon, { size, color });
      if (backgroundColor) node.backgroundColor = backgroundColor;
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      const click = wrapEventHandler(onClick, node);
      const enter = wrapEventHandler(onMouseEnter, node);
      const leave = wrapEventHandler(onMouseLeave, node);
      const down = wrapEventHandler(onMouseDown, node);
      if (click) node.onClick = click;
      if (enter) node.onMouseEnter = enter;
      if (leave) node.onMouseLeave = leave;
      if (down) node.onMouseDown = down;
      return node;
    }

    case 'Button': {
      const {
        children,
        variant,
        view,
        size,
        leftIcon,
        rightIcon,
        disabled,
        position,
        left,
        top,
        right,
        bottom,
        onClick,
      } = props;
      const text = typeof children === 'string' ? children : '';
      // Normalize React icon components to SVG strings
      const normalizedLeftIcon = isReactIcon(leftIcon)
        ? normalizeIcon(leftIcon)
        : leftIcon;
      const normalizedRightIcon = isReactIcon(rightIcon)
        ? normalizeIcon(rightIcon)
        : rightIcon;
      const node = new CanvasButton(id, text, {
        variant,
        view,
        size,
        leftIcon: normalizedLeftIcon,
        rightIcon: normalizedRightIcon,
        disabled,
        theme,
      });
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      if (!disabled) {
        const click = wrapEventHandler(onClick, node);
        if (click) node.onClick = click;
      }
      return node;
    }
    case 'EmbedIconButton':
    case 'IconButton': {
      const {
        icon,
        size,
        variant,
        view,
        buttonSize,
        overrideSquareSize,
        overrideIconSize,
        disabled,
        position,
        left,
        top,
        right,
        bottom,
        onClick,
      } = props;
      // Normalize React icon components to SVG strings
      const normalizedIcon = isReactIcon(icon) ? normalizeIcon(icon) : icon;
      const Instance =
        type === 'IconButton' ? CanvasIconButton : CanvasEmbedIconButton;

      const node = new Instance(id, normalizedIcon, {
        size,
        variant,
        view,
        buttonSize,
        overrideSquareSize,
        overrideIconSize,
        disabled,
        theme,
      });
      // Цветовой override иконки и overrideWidth поддерживает только EmbedIconButton.
      if (node instanceof CanvasEmbedIconButton) {
        const { iconColor, iconColorHovered, overrideWidth } = props;
        if (overrideWidth !== undefined) node.overrideWidth = overrideWidth;
        if (iconColor !== undefined) node.iconColor = iconColor;
        if (iconColorHovered !== undefined) {
          node.iconColorHovered = iconColorHovered;
        }
      }
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      if (!disabled) {
        const click = wrapEventHandler(onClick, node);
        if (click) node.onClick = click;
      }
      return node;
    }
    case 'Checkbox': {
      const {
        checked,
        indeterminate,
        size = 'auto',
        theme: checkboxTheme,
        view,
        buttonSize,
        disabled,
        position,
        left,
        top,
        right,
        bottom,
        onClick,
      } = props;
      // Normalize React icon components to SVG strings
      const normalizedIcon = normalizeIcon(
        checked ? CHECKBOX_ICONS.checkedIcon : CHECKBOX_ICONS.indeterminateIcon,
      );
      const node = new CanvasCheckbox(
        id,
        normalizedIcon,
        checked,
        indeterminate,
        {
          size,
          theme: checkboxTheme ?? theme,
          view,
          buttonSize,
          disabled,
        },
      );
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      if (!disabled) {
        const click = wrapEventHandler(onClick, node);
        if (click) node.onClick = click;
      }
      return node;
    }

    case 'Rect': {
      const {
        color,
        borderColor,
        borderWidth,
        position,
        left,
        top,
        right,
        bottom,
      } = props;
      const node = new CanvasRect(id, color);
      if (borderColor) node.borderColor = borderColor;
      if (borderWidth) node.borderWidth = borderWidth;
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      return node;
    }

    case 'Badge': {
      const {
        text: textProp,
        children,
        view,
        size,
        transparent,
        clear,
        leftIcon,
        rightIcon,
        customColor,
        customBackgroundColor,
        position,
        left,
        top,
        right,
        bottom,
        portalHoverEnabled: _phe,
        pilled,
      } = props;
      // Normalize React icon components to SVG strings
      const normalizedLeftIcon = isReactIcon(leftIcon)
        ? normalizeIcon(leftIcon)
        : leftIcon;
      const normalizedRightIcon = isReactIcon(rightIcon)
        ? normalizeIcon(rightIcon)
        : rightIcon;
      const { text, marks } = extractTextWithMarks(children ?? textProp);
      const node = new CanvasBadge(id, text, {
        marks,
        view,
        size,
        transparent,
        clear,
        leftIcon: normalizedLeftIcon,
        rightIcon: normalizedRightIcon,
        pilled,
        customColor,
        customBackgroundColor,
        theme: theme as Theme,
      });
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      return node;
    }

    case 'Skeleton': {
      const {
        width,
        height,
        roundness,
        lighter,
        customGradientColor,
        animated,
        shimmerDuration,
        style,
        portalHoverEnabled: _phe,
      } = props;

      const normalizedWidth = normalizeDimensionValue(width);
      const normalizedHeight = normalizeDimensionValue(height);

      const mergedStyle = {
        ...style,
        ...(normalizedWidth !== undefined ? { width: normalizedWidth } : null),
        ...(normalizedHeight !== undefined
          ? { height: normalizedHeight }
          : null),
      };

      const node = new CanvasSkeleton(id, {
        roundness,
        lighter,
        customGradientColor,
        shimmerDuration,
        animated,
        theme,
      });

      node.style = mergedStyle;
      return node;
    }

    case 'Link': {
      const {
        children,
        href,
        target,
        view,
        disabled,
        font,
        color,
        wordWrap,
        lineHeight,
        overflow,
        textOverflow,
        ellipsis,
        maxLines,
        autoTooltip,
        position,
        left,
        top,
        right,
        bottom,
        onClick,
        portalHoverEnabled: _phe,
      } = props;
      const { text, marks } = extractTextWithMarks(children);
      const defaultFontFamily =
        theme.fontFamily ||
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      let fontResult: string;

      if (font) {
        const hasFontFamily = /["']|sans-serif|serif|monospace/i.test(font);
        fontResult = hasFontFamily ? font : `${font} ${defaultFontFamily}`;
      } else {
        fontResult = theme.baseFontStyle
          ? `${theme.baseFontStyle} ${defaultFontFamily}`
          : `13px ${defaultFontFamily}`;
      }
      const textMetrics = resolveCanvasTextMetrics(theme, font, lineHeight);

      // Link наследует поведение CanvasText, поэтому используем те же props
      // и не заводим отдельную реализацию ellipsis для ссылок.
      const node = new CanvasLink(id, text, {
        font: fontResult,
        ...textMetrics,
        color,
        wordWrap,
        lineHeight,
        overflow,
        textOverflow,
        ellipsis,
        maxLines,
        marks,
        autoTooltip,
        href,
        target,
        view,
        disabled,
        theme: theme as Theme,
      });
      if (position) node.position = position;
      if (left !== undefined) node.left = left;
      if (top !== undefined) node.top = top;
      if (right !== undefined) node.right = right;
      if (bottom !== undefined) node.bottom = bottom;
      if (!disabled) {
        const click = wrapEventHandler(onClick, node);
        if (click) node.setOnClick(click);
      }
      return node;
    }

    case 'Mark':
      throw new Error(
        'Canvas.Mark используется только внутри Canvas.Text, Canvas.Link и Canvas.Badge'
      );

    default:
      throw new Error(`Unknown canvas component type: ${type}`);
  }
}

export type {
  BadgeProps as CanvasBadgeProps,
  ButtonProps as CanvasButtonProps,
  ContainerProps as CanvasContainerProps,
  EmbedIconButtonProps as CanvasEmbedIconButtonProps,
  IconButtonProps as CanvasIconButtonProps,
  IconProps as CanvasIconProps,
  LinkProps as CanvasLinkProps,
  MarkProps as CanvasMarkProps,
  RectProps as CanvasRectProps,
  SkeletonProps as CanvasSkeletonProps,
  TextProps as CanvasTextProps,
};
