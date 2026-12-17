import { mCls } from '@ui-kit/utils';
import { forwardRef } from 'react';

import { AiAgentLeftPanel } from './AiAgentLeftPanel';
import styles from './AiAgentPopup.module.css';
import type { AiAgentSurfaceProps } from './AiAgentPopup.types';
import { useIsDarkTheme } from './hooks/useIsDarkTheme';

/**
 * Оболочка AI-помощника: градиентная рамка, тень и белая карточка под
 * контент. AiAgentPopup рендерит её внутри себя сам, а отдельно она
 * нужна, когда чат встраивается в лэйаут страницы (например, как левая
 * панель): контент из окна переносится в оболочку без попапа, перетаскивания
 * и ресайза. Овальное свечение живёт в AiAgentInput, поле ввода чата.
 *
 * Варианты рамки:
 * - floating (в окне): рамка нарисована наружу от карточки и в размеры
 *   не входит, как обводка снаружи в макете;
 * - embedded (в лэйауте, по умолчанию): рамка обычный padding с градиентным
 *   фоном, то есть часть блочной модели, и отступы лэйаута считаются
 *   от светящегося края.
 *
 * Тема подхватывается автоматически, как у AiAgentPopup.
 */
export const AiAgentSurface = forwardRef<HTMLDivElement, AiAgentSurfaceProps>(
  ({ variant = 'embedded', leftPanel, children, className, ...rest }, ref) => {
    // Тень тёмных тем — другой токен (shadowGradientDark), тема сама его
    // не переключает
    const isDarkTheme = useIsDarkTheme();

    return (
      <div
        {...rest}
        ref={ref}
        className={mCls(
          variant === 'floating'
            ? styles.surfaceFloating
            : styles.surfaceEmbedded,
          className,
        )}
        data-dark={isDarkTheme || undefined}
      >
        <div className={styles.card}>
          {leftPanel && <AiAgentLeftPanel {...leftPanel} />}
          <div className={styles.cardContent}>{children}</div>
        </div>
      </div>
    );
  },
);

AiAgentSurface.displayName = 'AiAgentSurface';
