import styled from 'styled-components';

export interface ChartCardAction {
  /** Доступное название действия. */
  label: string;
  /** Вызывается при активации кнопки. */
  onClick: () => void;
}

const ArrowRoot = styled.button`
  appearance: none;
  border: 0;
  padding: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`;

export function ChartCardArrow({
  action,
  className,
}: {
  action?: ChartCardAction;
  className?: string;
}) {
  if (!action) return null;
  return (
    <ArrowRoot
      className={className}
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
    </ArrowRoot>
  );
}
