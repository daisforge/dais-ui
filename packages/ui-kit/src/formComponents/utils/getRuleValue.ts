import type { ValidationValue } from 'react-hook-form';

import type { TGetRuleValueProps } from './types';

export const getRuleValue = <T extends ValidationValue>({
  rule,
  typeValue,
}: TGetRuleValueProps<T>): T | undefined => {
  if (rule) {
    if (typeof rule === typeValue) {
      return rule as T;
    }
    if (typeof rule === 'object' && 'value' in rule) {
      return rule.value;
    }
  }
  return undefined;
};
