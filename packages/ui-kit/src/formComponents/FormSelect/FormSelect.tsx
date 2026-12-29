import { Select } from '@ui-kit/components/Select';
import { mCls } from '@ui-kit/utils';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  getErrorHelper,
  getErrorView,
  getPriorityRequired,
  useChangedFormContext,
} from '../utils';
import styles from './FormSelect.module.css';
import type { FormSelectProps } from './types';

/**
 *  MutationSelect относится к группе mutation-form элементов. Он расширяет возможности
 *  компонента [Select] для использования в формах
 */

export const FormSelect = <TFieldValues extends FieldValues>({
  name,
  options,
  items,
  onChange: handleChange,
  onBlur: handleBlur,
  label,
  helperText = '',
  view,
  required: propsRequired,
  multiselect = false,
  className,
  ...rest
}: FormSelectProps<TFieldValues>): ReturnType<typeof Select> => {
  const newOptions = {
    ...options,
    required: getPriorityRequired({ options, ruleName: 'required' })
      ? options?.required
      : propsRequired,
  };

  const formCtx = useChangedFormContext(newOptions);
  const { control, rules, remOptions } = formCtx;

  return (
    <Controller
      control={control}
      name={name}
      {...remOptions}
      render={({
        field: { name: _fieldName, onBlur, ...fieldRest },
        fieldState: { error },
      }) => {
        const calcMultiselect = (multiselect
          ? true
          : Array.isArray(fieldRest.value)) as unknown as false;

        return (
          <Select
            {...fieldRest}
            multiselect={calcMultiselect}
            helperText={getErrorHelper(error, helperText)}
            items={items}
            label={label}
            size="s"
            chipView="secondary"
            view={getErrorView(error, view)}
            onChange={(newValue: string) => {
              fieldRest.onChange(newValue);
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              handleChange?.(newValue as any, formCtx);

              if (rest.closeAfterSelect ?? !calcMultiselect) {
                onBlur();
                handleBlur?.(
                  undefined as unknown as React.FocusEvent<
                    HTMLButtonElement,
                    Element
                  >,
                );
              }
            }}
            onBlur={(e) => {
              onBlur();
              handleBlur?.(e);
            }}
            required={!!newOptions.required || false}
            requiredPlacement="right"
            hasRequiredIndicator={!!newOptions.required || false}
            // типы конфликтуют из-за Omit<> и тп., хотя идентичны
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            {...(rest as any)}
            className={mCls(styles.select, className)}
          />
        );
      }}
      rules={rules}
    />
  );
};
