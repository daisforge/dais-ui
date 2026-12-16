// eslint-disable-next-line no-restricted-imports -- обёртка над Mask из sdds-finai
import { Mask as BaseMask } from '@salutejs/sdds-finai/css';
import { getContentRight } from '@ui-kit/shared/utils/inputs';
import type { ComponentPropsWithoutRef } from 'react';
import React, { forwardRef } from 'react';

type MaskProps = ComponentPropsWithoutRef<typeof BaseMask>;

const MaskWithRef = forwardRef<HTMLInputElement, MaskProps>((props, ref) => {
  const { disabled, readOnly, size, contentRight } = props;

  // Пропсы передаются объектом целиком: деструктуризация объединения пропсов
  // sdds-finai теряет связь appearance с остальными пропсами.
  return (
    <BaseMask
      {...props}
      ref={ref}
      contentRight={getContentRight({ disabled, readOnly, size, contentRight })}
    />
  );
});

MaskWithRef.displayName = 'Mask';

// Тип sdds-finai сохраняет публичную сигнатуру: пропсы и ref те же.
export const Mask: typeof BaseMask = MaskWithRef;
