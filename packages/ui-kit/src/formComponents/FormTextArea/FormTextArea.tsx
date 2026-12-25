import { TextArea } from '@ui-kit/components/TextArea';
import { mCls } from '@ui-kit/utils';
import React from 'react';
import type { FieldValues } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  getErrorHelper,
  getErrorView,
  getPriorityRequired,
  getRuleValue,
  useChangedFormContext,
} from '../utils';
import { RightContent } from './components/RightContent';
import styles from './FormTextArea.module.css';
import type { FormTextAreaProps } from './types';

export const FormTextArea = <TFieldValues extends FieldValues>({
  name,
  options,
  onChange: handleChange,
  label,
  leftHelper = '',
  onBlur: handleBlur,
  onFocus: handleFocus,
  view,
  showClearButton = true,
  required: propsRequired,
  className,
  ...rest
}: FormTextAreaProps<TFieldValues>): ReturnType<typeof TextArea> => {
  const newOptions = {
    ...options,
    required: getPriorityRequired({ options, ruleName: 'required' })
      ? options?.required
      : propsRequired,
  };
  // мб понадобится позже состояние фокуса в стейте
  // const [isFocused, setIsFocused] = useState(false);
  const formCtx = useChangedFormContext(newOptions);
  const { control, rules, remOptions, setValue } = formCtx;

  const maxCount = getRuleValue<number>({
    rule: rules.maxLength,
    typeValue: 'number',
  });

  return (
    <Controller
      control={control}
      name={name}
      {...remOptions}
      rules={rules}
      render={({
        field: { name: _fieldName, onBlur, onChange, ...fieldRest },
        fieldState: { error },
      }) => (
        <TextArea
          {...fieldRest}
          label={label}
          labelPlacement="outer"
          leftHelper={getErrorHelper(error, leftHelper)}
          leftHelperPlacement="inner"
          name={name}
          required={!!newOptions.required || undefined}
          requiredPlacement="right"
          hasRequiredIndicator={!!newOptions.required || undefined}
          rightHelper={
            !fieldRest.disabled &&
            !rest.disabled &&
            !rest.readOnly && (
              <RightContent
                currentCount={(fieldRest.value?.length as number) || 0}
                maxCount={maxCount as number}
                onClear={() => {
                  setValue(name as string, '', {
                    shouldDirty: true,
                  });
                  handleChange?.('', formCtx);
                }}
                showClearButton={showClearButton}
              />
            )
          }
          size="s"
          view={getErrorView(error, view)}
          onBlur={(e) => {
            if (e.relatedTarget) {
              return;
            }
            onBlur();
            handleBlur?.(e);
            // setIsFocused(false);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            handleChange?.(e.target.value, formCtx);
          }}
          onFocus={(e) => {
            // setIsFocused(true);
            handleBlur?.(e);
          }}
          {...(maxCount !== undefined && { maxLength: maxCount })}
          // типы конфликтуют из-за Omit<> и тп., хотя идентичны
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          {...(rest as any)}
          className={mCls(styles.textArea, className)}
        />
      )}
    />
  );
};
