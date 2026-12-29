import { IconButton } from '@ui-kit/components/IconButton';
import { type CompPopoverProps, Popover } from '@ui-kit/components/Popover';
import type { TextFieldProps } from '@ui-kit/components/TextField';
import { TextFieldSearch } from '@ui-kit/components/TextField';
import { BodyM, BodyXS } from '@ui-kit/components/Typography';
import { IconClose } from '@ui-kit/icons';
import { textSecondary } from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import React, { useCallback, useState } from 'react';

import {
  FiltersActionsFiltersButton,
  type FiltersActionsFiltersButtonProps,
} from './FiltersButton';
import styles from './FiltersButtonWithPopover.module.css';
import { getFiltersPopoverResizable } from './FiltersButtonWithPopover.utils';
import { RedDot } from './RedDot';

/**
 * Аргумент рендер-пропа `renderTarget` — набор «рычагов» для сборки собственного
 * таргета Popover. Позволяет переопределить внешний вид кнопки, не теряя логику
 * открытия Popover и индикатор активных фильтров.
 */
export type FilterTargetRenderApi = {
  /**
   * Обработчик открытия/закрытия Popover. Повесьте его на `onClick` корневого
   * кликабельного элемента вашего таргета — иначе Popover не будет открываться.
   */
  onClick: (event?: React.MouseEvent) => void;
  /** Открыт ли Popover сейчас — удобно для смены вида таргета в активном состоянии. */
  isOpen: boolean;
  /**
   * Нужно ли показывать красную точку-индикатор (значение пропа `redSquare`).
   * Передайте в `<RedDot visible={isRedDotVisible} />`.
   */
  isRedDotVisible: boolean;
  /**
   * Компонент красной точки-индикатора. Позиционируется абсолютно в правый
   * верхний угол ближайшего контейнера с `position: relative`.
   */
  RedDot: typeof RedDot;
};

export type FiltersActionsFiltersButtonWithPopoverProps = {
  /** Заголовок Popover */
  title: string;
  /** Подзаголовок (опционально) */
  subtitle?: string;
  /** Основной контент для отображения */
  content?: React.ReactNode;
  /** Внешнее состояние открытия/закрытия [isOpen, setIsOpen] */
  state?: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  /** Callback при закрытии */
  onClose?: () => void;
  /** Контент footer (опционально) */
  footer?: React.ReactNode;
  /** Красный индикатор на кнопке фильтров */
  redSquare?: boolean;
  /**
   * Включить поиск
   */
  searchable?: boolean;
  /**
   * Значение поиска (контролируемый режим)
   */
  searchValue?: string;
  /**
   * Callback изменения поискового запроса
   */
  onSearchChange?: (value: string) => void;
  /**
   * Пропсы для поля поиска
   */
  searchingProps?: Pick<
    TextFieldProps,
    | 'placeholder'
    | 'onBlur'
    | 'onFocus'
    | 'contentLeft'
    | 'contentRight'
    | 'textBefore'
    | 'textAfter'
    | 'name'
    | 'type'
    | 'minLength'
    | 'maxLength'
  >;
  /**
   * Контент отображаемый когда ничего не найдено
   */
  emptySearchContent?: React.ReactNode;
  /**
   * Пропсы для popover.
   *
   * `resizable` по умолчанию включён: ширина 360–700px, высота от 430px до 80%
   * окна, стартовый размер 360×430. Свой объект накладывается поверх этих
   * значений. Размеры меняйте здесь (`minWidth`, `maxWidth`, `minHeight`,
   * `maxHeight`, `defaultSize`), а не стилями: при ресайзе CSS-ограничения
   * разводят карточку и уголок ресайза.
   *
   * `resizable: false` выключает ресайз: ширина по содержимому 360–700px,
   * высота по содержимому до 80% окна, дальше прокрутка.
   */
  popoverProps?: Omit<CompPopoverProps, 'opened' | 'target' | 'onToggle'>;
  /** Пропсы для кнопки-таргета FiltersActionsFiltersButton. onClick декорируется: сначала вызовется внешний, потом внутренний toggle. */
  buttonProps?: Partial<FiltersActionsFiltersButtonProps>;
  /**
   * Рендер-проп для полной замены кнопки-таргета Popover собственным элементом
   * (иконкой, кнопкой, любым узлом) — при сохранении нативной логики открытия
   * Popover и красной точки-индикатора. Когда задан, `buttonProps` и дефолтная
   * кнопка «Ещё фильтры» игнорируются.
   *
   * ВАЖНО: повесьте переданный `onClick` на корневой кликабельный элемент вашего
   * таргета. Для красной точки оберните таргет в контейнер с `position: relative`
   * и отрендерьте `<RedDot visible={isRedDotVisible} />`.
   *
   * @example
   * renderTarget={({ onClick, isRedDotVisible, RedDot }) => (
   *   <IconButton onClick={onClick} style={{ position: 'relative' }}>
   *     <IconSettingsFilter />
   *     <RedDot visible={isRedDotVisible} />
   *   </IconButton>
   * )}
   */
  renderTarget?: (api: FilterTargetRenderApi) => React.ReactElement;
};

/**
 * Компонент FiltersActionsPopup
 * - Использует Popover (вместо Popup)
 * - Кнопка фильтров является target для Popover
 * - Структура: header, content, опциональный footer
 * - Контент передается извне как ReactNode
 * - Ресайз включён по умолчанию, размеры задаются через `popoverProps.resizable`
 */
export const FiltersActionsFiltersButtonWithPopover: React.FC<
  FiltersActionsFiltersButtonWithPopoverProps
> = ({
  title,
  subtitle,
  content,
  state: externalState,
  onClose,
  footer,
  redSquare = false,
  popoverProps = {},
  buttonProps,
  renderTarget,
  searchable,
  searchValue,
  onSearchChange,
  searchingProps,
  emptySearchContent,
}) => {
  const { resizable: externalResizable, ...restPopoverProps } = popoverProps;

  const finalResizable = getFiltersPopoverResizable(externalResizable);

  // Внутреннее состояние (используется если нет externalState)
  const [internalState, setInternalState] = useState(false);
  // Источник состояния
  const [isOpened, setIsOpened] = externalState ?? [
    internalState,
    setInternalState,
  ];

  // Обработчик закрытия
  const handleClose = useCallback(() => {
    setIsOpened(false);
    onClose?.();
  }, [onClose, setIsOpened]);

  // Toggle для Popover
  const handleToggle = useCallback(
    (opened: boolean) => {
      setIsOpened(opened);
      if (!opened) {
        onClose?.();
      }
    },
    [onClose, setIsOpened],
  );

  // Клик по таргету — тоглит Popover. Используется и дефолтной кнопкой,
  // и кастомным таргетом из renderTarget.
  const handleTargetClick = useCallback(() => {
    setIsOpened(!isOpened);
  }, [isOpened, setIsOpened]);

  return (
    <Popover
      opened={isOpened}
      onToggle={handleToggle}
      target={
        renderTarget ? (
          renderTarget({
            onClick: handleTargetClick,
            isOpen: isOpened,
            isRedDotVisible: redSquare,
            RedDot,
          })
        ) : (
          <FiltersActionsFiltersButton
            redSquare={redSquare}
            hideLabel={false}
            iconSize="s"
            {...buttonProps}
            // styled(x).attrs(...) - attrs генерит тип с [key: string]: any
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              buttonProps?.onClick?.(e);
              handleTargetClick();
            }}
          />
        )
      }
      placement="bottom-start"
      offset={[0, 2]}
      trigger="click"
      hasArrow={false}
      closeOnOverlayClick
      closeOnEsc
      isFocusTrapped
      usePortal
      animated
      resizable={finalResizable}
      {...restPopoverProps}
      // В sc-версии styled(Popover) склеивал класс с className из popoverProps
      className={mCls(styles.popover, restPopoverProps.className)}
    >
      <div
        className={styles.contentContainer}
        data-resizable={finalResizable !== false}
      >
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div
              className={styles.headerText}
              data-searchable={searchable || undefined}
            >
              <BodyM bold>{title}</BodyM>
              {subtitle && <BodyXS color={textSecondary}>{subtitle}</BodyXS>}
            </div>
            <IconButton
              onClick={handleClose}
              size="xs"
              view="secondary"
              pin="circle-circle"
              title="Закрыть"
              className={searchable ? styles.closeButtonSearchable : undefined}
            >
              <IconClose size="xs" />
            </IconButton>
          </div>
          {searchable && (
            <TextFieldSearch
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Поиск"
              {...searchingProps}
            />
          )}
        </div>

        {/* Основной контент */}
        <div className={styles.mainContent}>
          {emptySearchContent || content}
        </div>

        {/* Опциональный Footer */}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </Popover>
  );
};
