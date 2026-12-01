import { Accordion, AccordionItem } from '@ui-kit/components/Accordion';
import { Badge } from '@ui-kit/components/Badge';
import { Cell } from '@ui-kit/components/Cell';
import { surfaceSolidCard, textSecondary } from '@ui-kit/tokens';

import { HistoryProps } from '../ApprovalCenter.types';
import { isNotNullOrUndefined } from '../ApprovalCenter.utils';
import { iconByHistoryItemStatus } from '../constants';
import {
  HistoryActions,
  HistoryContainer,
  HistoryDate,
  HistoryDay,
} from '../styled';

const History = (props: HistoryProps) => {
  const { historyByDay } = props;

  return (
    <HistoryContainer>
      {historyByDay.map((day) => (
        <HistoryDay key={day.date}>
          <HistoryDate>
            <Badge
              size="m"
              text={day.date}
              view="light"
              customColor={textSecondary}
              customBackgroundColor={surfaceSolidCard}
            />
          </HistoryDate>

          <HistoryActions>
            {day.actions.map((action) => {
              const actionKey = `${action.time}-${action.title}`;
              // `false` из `content={condition && <Diff />}` — тоже «нет содержимого»
              const isThereContent =
                isNotNullOrUndefined(action.content) &&
                action.content !== false;

              return isThereContent ? (
                <Accordion
                  key={actionKey}
                  size="s"
                  view="clear"
                  defaultActiveEventKey={action.open ? [0] : []}
                >
                  <AccordionItem
                    eventKey={0}
                    contentLeft={iconByHistoryItemStatus[action.status]}
                    title={
                      <Cell
                        size="s"
                        title={action.title}
                        subtitle={action.time}
                      />
                    }
                    defaultIconContent="chevron"
                  >
                    {action.content}
                  </AccordionItem>
                </Accordion>
              ) : (
                <Cell
                  key={actionKey}
                  size="s"
                  title={action.title}
                  subtitle={action.time}
                  contentLeft={iconByHistoryItemStatus[action.status]}
                />
              );
            })}
          </HistoryActions>
        </HistoryDay>
      ))}
    </HistoryContainer>
  );
};

export { History };
