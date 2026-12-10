import { PopoverBeta } from '@ui-kit/components/PopoverBeta';
import { s } from '@ui-kit/constants';
import { FILTER_CHIP_MENU_OFFSET } from '@ui-kit/constants/filterChipMenu';
import React, { ReactElement, ReactNode, RefObject } from 'react';

function EditorContent({
  label,
  render,
}: {
  label: string;
  render: () => ReactNode;
}) {
  return (
    <div role="group" aria-label={label}>
      {render()}
    </div>
  );
}

export function FilterChipPopover({
  label,
  opened,
  render,
  portal,
  target,
  onToggle,
}: {
  label: string;
  render: () => ReactNode;
  opened: boolean;
  portal: RefObject<HTMLElement>;
  target: ReactElement;
  onToggle: (opened: boolean) => void;
}) {
  return (
    <PopoverBeta
      target={target}
      opened={opened}
      portal={portal}
      onToggle={onToggle}
      hasTail={false}
      placement="bottom-start"
      shift
      flip
      offset={FILTER_CHIP_MENU_OFFSET}
      style={{ borderRadius: `calc(${s.x4} + ${s.x1})` }}
    >
      {opened && <EditorContent label={label} render={render} />}
    </PopoverBeta>
  );
}
