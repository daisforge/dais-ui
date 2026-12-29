import { RadioGroup } from '@ui-kit/components/Radiobox';
import { TextField } from '@ui-kit/components/TextField';
import { BodyXS } from '@ui-kit/components/Typography';
import { getViewColor, mCls } from '@ui-kit/utils';
import type { ComponentType, HTMLAttributes } from 'react';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import { getIsRequired, useChangedFormContext } from '../utils';
import { formGroupRadioBoxClassNames as cls } from './classNames';
import styles from './FormRadioGroupBox.module.css';
import type {
  FormRadioboxProps,
  FormRadioGroupProps,
  NativeRadioGroupProps,
} from './types';

// В типах plasma у RadioGroup есть только children, но атом прокидывает
// остальные пропсы в корневой div (role="radiogroup"). Группа исторически
// передаёт туда поля react-hook-form и прочие пропсы — тип описывает это.
const RadioGroupRoot = RadioGroup as ComponentType<
  NativeRadioGroupProps &
    HTMLAttributes<HTMLDivElement> & { name?: string; disabled?: boolean }
>;

export const FormRadioGroup = <TFieldValues extends FieldValues>({
  name,
  children,
  options,
  onChange: handleChange,
  label,
  hintText,
  hintHasArrow = true,
  hintTrigger = 'hover',
  titleCaption,
  radioGroupMode,
  size = 's',
  ...rest
}: FormRadioGroupProps<TFieldValues>) => {
  // className нет в типах группы (у RadioGroup в plasma описаны только
  // children), но sc-обёртка склеивала его со своим классом — сохраняем
  const { className } = rest as { className?: string };
  const formCtx = useChangedFormContext(options);
  const { control, rules, remOptions } = formCtx;

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      {...remOptions}
      render={({
        field: { onChange, value, ...fieldRest },
        fieldState: { error },
      }) => (
        <RadioGroupRoot
          {...fieldRest}
          {...rest}
          className={mCls(styles.group, className)}
        >
          {(label || titleCaption) && (
            <TextField
              required={getIsRequired(options)}
              label={label}
              value={value}
              hintHasArrow={hintHasArrow}
              hintText={hintText ?? ''}
              hintTrigger={hintTrigger}
              className={mCls(styles.hiddenField, cls.hiddenInput)}
              titleCaption={titleCaption}
              size={size}
            />
          )}
          <div
            className={mCls(styles.groupBoxContainer, cls.groupBoxContainer)}
            data-mode={radioGroupMode}
          >
            {/* FormRadiobox передаются детьми — это API группы */}
            {/* eslint-disable-next-line @eslint-react/no-children-map */}
            {React.Children.map(children, (child) => {
              if (React.isValidElement(child)) {
                const isFormRadiobox =
                  child.props['data-component']?.toLowerCase() ===
                    'formradiobox' ||
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  (child.type as any)?.displayName?.toLowerCase() ===
                    'formradiobox' ||
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  (child.type as any)?.target?.displayName === 'formradiobox';

                if (!isFormRadiobox) {
                  return child;
                }

                const FormRadioboxComponent =
                  child.type as React.ComponentType<FormRadioboxProps>;

                return (
                  <FormRadioboxComponent
                    {...child.props}
                    name={name}
                    checked={child.props.value === value}
                    onChange={(e) => {
                      onChange(e.target.value);
                      handleChange?.(e.target.value, formCtx);
                    }}
                    $isError={!!error}
                  />
                );
              }
              return null;
            })}
          </div>
          <BodyXS color={getViewColor('negative')}>{error?.message}</BodyXS>
        </RadioGroupRoot>
      )}
    />
  );
};
