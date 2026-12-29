import { mCls } from '@ui-kit/utils';

import styles from './styles/ChartCardArrow.module.css';

export interface ChartCardAction {
  /** Доступное название действия. */
  label: string;
  /** Вызывается при активации кнопки. */
  onClick: () => void;
}

export function ChartCardArrow({
  action,
  className,
}: {
  action?: ChartCardAction;
  className?: string;
}) {
  if (!action) return null;
  return (
    <button
      className={mCls(styles.arrow, className)}
      type="button"
      aria-label={action.label}
      onClick={() => action.onClick()}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
