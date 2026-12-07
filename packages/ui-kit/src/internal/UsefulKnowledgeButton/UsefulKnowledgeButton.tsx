import { Tooltip } from '@ui-kit/components/Tooltip';
import { BodyS } from '@ui-kit/components/Typography';
import { IconLightbulbOutline } from '@ui-kit/icons';
import { textAccent } from '@ui-kit/tokens';
import type { UsefulKnowledgeOptions } from '@ui-kit/types';

import { label, testId } from './constants';
import { CompactButton, RegularButton } from './styled';
import { useUsefulKnowledgeContent } from './useUsefulKnowledgeContent';

export const UsefulKnowledgeButton = ({
  contentId,
  compact,
}: UsefulKnowledgeOptions) => {
  const { visible, openModal } = useUsefulKnowledgeContent(contentId);

  if (!visible) return null;

  const icon = <IconLightbulbOutline size="s" color={textAccent} />;

  if (compact) {
    return (
      <Tooltip
        text={label}
        trigger="hover"
        target={
          <CompactButton
            size="m"
            type="button"
            aria-label={label}
            data-test-id={testId}
            onClick={openModal}
          >
            {icon}
          </CompactButton>
        }
      />
    );
  }

  return (
    <RegularButton
      role="button"
      size="s"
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
