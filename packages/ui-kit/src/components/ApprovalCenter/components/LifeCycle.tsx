import { Accordion, AccordionItem } from '@ui-kit/components/Accordion';
import { Button } from '@ui-kit/components/Button';
import { LinkButton } from '@ui-kit/components/LinkButton';
import { Steps } from '@ui-kit/components/Steps';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { Typography } from '@ui-kit/components/Typography';
import { ViewContainer } from '@ui-kit/components/ViewContainer';
import { textPrimary, textSecondary } from '@ui-kit/tokens';

import styles from '../ApprovalCenter.module.css';
import { LifeCycleProps } from '../ApprovalCenter.types';
import { isNonEmptyArray, isNotNullOrUndefined } from '../ApprovalCenter.utils';
import {
  iconByStageStatus,
  itemViewByLifeCycleStatus,
  stepStatusByLifeCycleStatus,
} from '../constants';

const LifeCycle = (props: LifeCycleProps) => {
  const { lifeCycle } = props;

  const lifeCycleItems = lifeCycle.map((item) => ({
    title: item.title,
    status: stepStatusByLifeCycleStatus[item.status],
    completedItemView: itemViewByLifeCycleStatus[item.status],
    content: isNotNullOrUndefined(item.stages) ? (
      <>
        <Accordion
          size="s"
          view="clear"
          defaultActiveEventKey={item.stages.reduce(
            (accumulator: number[], stage, stageIndex) => {
              const isOpen = stage.open;

              if (isOpen) accumulator.push(stageIndex);

              return accumulator;
            },
            [],
          )}
        >
          {item.stages.map((stage, stageIndex) => (
            <AccordionItem
              key={stage.title}
              contentLeft={
                isNotNullOrUndefined(stage.tooltip) ? (
                  <ViewContainer view="onDark">
                    <Tooltip
                      maxWidth={250}
                      offset={[2, 11]}
                      target={iconByStageStatus[stage.status]}
                      trigger="hover"
                      placement="top-start"
                      text={stage.tooltip.text}
                    />
                  </ViewContainer>
                ) : (
                  iconByStageStatus[stage.status]
                )
              }
              title={
                <div className={styles.lifeCycleAccordionTitle}>
                  <Typography variant="TextS">{stage.title}</Typography>

                  {isNotNullOrUndefined(stage.mark) &&
                    (stage.mark.tooltip ? (
                      <ViewContainer view="onDark">
                        <Tooltip
                          maxWidth={250}
                          offset={[2, 11]}
                          target={stage.mark.icon}
                          trigger="hover"
                          placement="top-start"
                          text={stage.mark.tooltip.text}
                        />
                      </ViewContainer>
                    ) : (
                      stage.mark.icon
                    ))}
                </div>
              }
              eventKey={stageIndex}
            >
              <div className={styles.lifeCycleStageContent}>
                {isNonEmptyArray(stage.assignee) && (
                  <div className={styles.lifeCycleAssignees}>
                    {stage.assignee.map((assignee) => (
                      <Typography
                        key={assignee}
                        variant="TextXS"
                        bold
                        color={textPrimary}
                      >
                        {assignee}
                      </Typography>
                    ))}
                  </div>
                )}

                {isNotNullOrUndefined(stage.comment) && (
                  <Typography variant="TextXS" color={textPrimary}>
                    {stage.comment}
                  </Typography>
                )}

                {isNonEmptyArray(stage.buttons) && (
                  <div className={styles.lifeCycleStageButtons}>
                    {stage.buttons.map((button) => (
                      <LinkButton
                        key={button.text}
                        contentLeft={button.contentLeft}
                        text={button.text}
                        size="xxs"
                        onClick={button.onClick}
                      />
                    ))}
                  </div>
                )}

                {isNotNullOrUndefined(stage.actionTitle) && (
                  <Typography variant="TextXS" color={textSecondary}>
                    {stage.actionTitle}
                  </Typography>
                )}
              </div>
            </AccordionItem>
          ))}
        </Accordion>

        {isNonEmptyArray(item.buttons) && (
          <div className={styles.lifeCycleButtons}>
            {item.buttons.map((button, index) => (
              <Button
                // Список задаёт приложение и не переставляет, а text может
                // повторяться или быть пустым у кнопки-иконки
                // eslint-disable-next-line @eslint-react/no-array-index-key
                key={`${button.text}-${index}`}
                text={button.text}
                contentLeft={button.contentLeft}
                view="secondary"
                size="xs"
                onClick={button.onClick}
                className={styles.lifeCycleButton}
              />
            ))}
          </div>
        )}
      </>
    ) : (
      <div className={styles.lifeCycleStageContent}>
        <Typography variant="BodyXS" color={textSecondary}>
          {item.actionTitle}
        </Typography>

        {isNonEmptyArray(item.buttons) && (
          <div className={styles.lifeCycleButtons}>
            {item.buttons.map((button, index) => (
              <Button
                // Список задаёт приложение и не переставляет, а text может
                // повторяться или быть пустым у кнопки-иконки
                // eslint-disable-next-line @eslint-react/no-array-index-key
                key={`${button.text}-${index}`}
                text={button.text}
                contentLeft={button.contentLeft}
                view="secondary"
                size="xs"
                onClick={button.onClick}
                className={styles.lifeCycleButton}
              />
            ))}
          </div>
        )}
      </div>
    ),
  }));

  return (
    <div className={styles.lifeCycle}>
      <Steps
        style={{
          paddingTop: '1px',
          height: 'auto',
        }}
        items={lifeCycleItems}
        orientation="vertical"
        size="m"
      />
    </div>
  );
};

export { LifeCycle };
