import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { s } from '@ui-kit/constants';
import { IconLightbulbOutline } from '@ui-kit/icons';
import { textAccent } from '@ui-kit/tokens';
import type { UsefulKnowledgeOptions } from '@ui-kit/types';

import { label, testId } from './constants';
import { CompactButton, CompactButtonSlot, RegularButton } from './styled';
import { useUsefulKnowledgeContent } from './useUsefulKnowledgeContent';

const compactSizes = {
  s: { size: 'm', $height: s.x20 },
  xs: { size: 's', $height: s.x16 },
  // В SDDS минимальный размер EmbedIconButton — s. Высоту xxs задаёт обёртка.
  xxs: { size: 's', $height: s.x12 },
} as const;

export const UsefulKnowledgeButton = ({
  contentId,
  compact,
  size = 's',
}: UsefulKnowledgeOptions) => {
  const { visible, openModal } = useUsefulKnowledgeContent(contentId);

  if (!visible) return null;

  const icon = (
    <IconLightbulbOutline size={size === 's' ? 's' : 'xs'} color={textAccent} />
  );

  if (compact) {
    return (
      <CompactButtonSlot>
        <Tooltip
          text={label}
          trigger="hover"
          target={
            <CompactButton
              {...compactSizes[size]}
              type="button"
              aria-label={label}
              data-test-id={testId}
              onClick={openModal}
            >
              {icon}
            </CompactButton>
          }
        />
      </CompactButtonSlot>
    );
  }

  return (
    <RegularButton
      role="button"
      size={size}
      tabIndex={0}
      contentLeft={icon}
      data-test-id={testId}
      onClick={openModal}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) openModal();
        }
      }}
    >
      <BodyS bold color={textAccent}>
        {label}
      </BodyS>
    </RegularButton>
  );
};
