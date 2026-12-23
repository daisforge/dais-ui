import { Divider } from '@ui-kit/components/Divider';
import { IconButton } from '@ui-kit/components/IconButton';
import { Typography } from '@ui-kit/components/Typography';
import { IconArrowBarDown } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import type { MouseEvent } from 'react';
import { useRef, useState } from 'react';

import styles from './AiAgentPopup.module.css';
import type {
  AiAgentLeftPanelItem,
  AiAgentLeftPanelProps,
} from './AiAgentPopup.types';
import { isLeftPanelSection } from './AiAgentPopup.utils';

/**
 * Левая панель окна: полоса иконок, при клике по иконке раскрывается
 * раздел фиксированной ширины с зашитой шапкой (иконка, заголовок, стрелка)
 * и кастомным контентом. Полоса и раздел показываются по очереди, из раздела
 * к другим иконкам возвращаются только стрелкой.
 *
 * Пункт без content это кнопка-действие: клик вызывает его onClick,
 * раздел не открывается. Кнопки с placement bottom прижаты к низу полосы.
 *
 * Открытый раздел управляется через activeKey (если передан) или хранится
 * внутри (defaultActiveKey). null означает закрытый раздел, видна полоса.
 */
export const AiAgentLeftPanel = ({
  items,
  activeKey,
  defaultActiveKey = null,
  onActiveKeyChange,
}: AiAgentLeftPanelProps) => {
  const isControlled = activeKey !== undefined;
  const [internalKey, setInternalKey] = useState<string | null>(
    defaultActiveKey,
  );
  const currentKey = isControlled ? activeKey : internalKey;

  const changeKey = (key: string | null) => {
    if (!isControlled) setInternalKey(key);
    onActiveKeyChange?.(key);
  };

  const activeItem =
    items.filter(isLeftPanelSection).find((item) => item.key === currentKey) ??
    null;
  const isOpen = Boolean(activeItem);

  const handleItemClick = (
    item: AiAgentLeftPanelItem,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    item.onClick?.(event);
    if (isLeftPanelSection(item)) changeKey(item.key);
  };

  const renderRailButton = (item: AiAgentLeftPanelItem) => (
    <IconButton
      key={item.key}
      size="s"
      view="clear"
      disabled={item.disabled}
      onClick={(event: MouseEvent<HTMLButtonElement>) =>
        handleItemClick(item, event)
      }
    >
      {item.icon}
    </IconButton>
  );

  const bottomItems = items.filter((item) => item.placement === 'bottom');
  const topItems = items.filter((item) => item.placement !== 'bottom');

  // Последний открытый раздел держим для показа во время анимации закрытия:
  // при закрытии контент ещё виден, пока зона схлопывается до полосы
  const shownItemRef = useRef(activeItem);
  if (activeItem) {
    shownItemRef.current = activeItem;
  }
  const shownItem = shownItemRef.current;

  return (
    <div className={styles.leftPanel}>
      <div className={styles.leftPanelZone} data-open={isOpen || undefined}>
        <div
          className={mCls(styles.panelLayer, styles.rail)}
          data-active={!isOpen || undefined}
          aria-hidden={isOpen}
        >
          <div className={styles.railGroup}>
            {topItems.map(renderRailButton)}
          </div>
          {bottomItems.length > 0 && (
            <div className={styles.railGroup} data-bottom>
              {bottomItems.map(renderRailButton)}
            </div>
          )}
        </div>
        <div
          className={mCls(styles.panelLayer, styles.section)}
          data-active={isOpen || undefined}
          aria-hidden={!isOpen}
        >
          {shownItem && (
            <>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionTitleIcon}>
                  {shownItem.titleIcon ?? shownItem.icon}
                </div>
                <div className={styles.sectionTitle}>
                  <Typography variant="BodyM" bold>
                    {shownItem.title}
                  </Typography>
                </div>
                <IconButton
                  size="s"
                  view="clear"
                  aria-label="Закрыть раздел"
                  onClick={() => changeKey(null)}
                >
                  <IconArrowBarDown
                    size="s"
                    className={styles.sectionCloseIcon}
                  />
                </IconButton>
              </div>
              <div className={styles.sectionContent}>{shownItem.content}</div>
            </>
          )}
        </div>
      </div>
      <div className={styles.leftPanelDivider}>
        <Divider orientation="vertical" />
      </div>
    </div>
  );
};

AiAgentLeftPanel.displayName = 'AiAgentLeftPanel';
