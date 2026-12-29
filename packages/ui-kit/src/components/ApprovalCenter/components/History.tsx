import { Accordion, AccordionItem } from '@ui-kit/components/Accordion';
import { Badge } from '@ui-kit/components/Badge';
import { Cell } from '@ui-kit/components/Cell';
import { surfaceSolidCard, textSecondary } from '@ui-kit/tokens';

import styles from '../ApprovalCenter.module.css';
import { HistoryProps } from '../ApprovalCenter.types';
import {
  isNotNullOrUndefined,
  withHistoryActionKeys,
} from '../ApprovalCenter.utils';
import { iconByHistoryItemStatus } from '../constants';

const History = (props: HistoryProps) => {
  const { historyByDay } = props;

  return (
    <div className={styles.history}>
      {historyByDay.map((day) => (
        <div key={day.date} className={styles.historyDay}>
          <div className={styles.historyDate}>
            <Badge
              size="m"
              text={day.date}
              view="light"
              customColor={textSecondary}
              customBackgroundColor={surfaceSolidCard}
            />
          </div>

          <div className={styles.historyActions}>
            {withHistoryActionKeys(day.actions).map(({ action, key }) => {
              // `false` из `content={condition && <Diff />}` — тоже «нет содержимого»
              const isThereContent =
                isNotNullOrUndefined(action.content) &&
                action.content !== false;

              return isThereContent ? (
                <Accordion
                  key={key}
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
                  key={key}
                  size="s"
                  title={action.title}
                  subtitle={action.time}
                  contentLeft={iconByHistoryItemStatus[action.status]}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export { History };
