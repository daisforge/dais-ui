import { TextArea } from '@ui-kit/components/TextArea';
import { mCls } from '@ui-kit/utils';
import type { ComponentProps } from 'react';
import { forwardRef } from 'react';

import {
  DEFAULT_INPUT_MAX_HEIGHT,
  INPUT_VERTICAL_CHROME,
} from './AiAgentPopup.constants';
import styles from './AiAgentPopup.module.css';
import type { AiAgentInputProps } from './AiAgentPopup.types';
import { useIsDarkTheme } from './hooks/useIsDarkTheme';

/**
 * Поле ввода AI-помощника: атомарный TextArea с овальным свечением позади
 * и правым слотом под кнопки. Компонент намеренно простой: никакой логики
 * отправки, очистки или смены кнопок в нём нет, всё это на стороне
 * потребителя.
 *
 * - свечение включается пропом glow и переключается в реальном времени;
 *   овал фиксированной высоты держится у верхней границы поля,
 *   при авторосте поднимается вместе с ней и лежит поверх контента
 *   чата (решение дизайнера), кликам не мешает;
 * - rightSlot — произвольное содержимое правой части поля: кнопка
 *   отправки, кнопка остановки, с тултипами и любой логикой потребителя;
 * - поле авторастёт до пиксельного предела maxHeight (по умолчанию 160),
 *   дальше внутренний скролл;
 * - внешних отступов у компонента нет: место в лэйауте чата задаёт
 *   потребитель. Остальные пропсы уходят в TextArea, стили можно
 *   переопределить через className и style.
 */
export const AiAgentInput = forwardRef<HTMLDivElement, AiAgentInputProps>(
  (
    {
      glow = false,
      rightSlot,
      maxHeight = DEFAULT_INPUT_MAX_HEIGHT,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    // Градиент свечения тёмных тем отличается от светлых (макет),
    // тема сама его не переключает: токена под эти цвета у атомарки нет
    const isDarkTheme = useIsDarkTheme();

    // Пропсы атомарного поля это union вариантов, спред такого набора
    // TypeScript не сводит, поэтому собираем объект и возвращаем ему тип
    const textAreaProps = {
      size: 's',
      rows: 1,
      autoResize: true,
      ...rest,
      contentRight: rightSlot,
    } as unknown as ComponentProps<typeof TextArea>;

    // maxHeight означает высоту рамки поля целиком, а предел ставится
    // на textarea, поэтому из него вычитается обвязка вокруг textarea
    const backplateVars: Record<`--${string}`, string> = {
      '--ai-agent-input-textarea-max-height': `${maxHeight - INPUT_VERTICAL_CHROME}px`,
    };

    return (
      <div
        ref={ref}
        className={mCls(styles.inputRoot, className)}
        style={style}
      >
        <div
          className={styles.inputGlow}
          data-visible={glow || undefined}
          data-dark={isDarkTheme || undefined}
          aria-hidden
        />
        <div className={styles.inputBackplate} style={backplateVars}>
          <TextArea {...textAreaProps} />
        </div>
      </div>
    );
  },
);

AiAgentInput.displayName = 'AiAgentInput';
