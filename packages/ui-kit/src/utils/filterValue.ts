export const isOptionValue = (value: unknown): value is string | number =>
  typeof value === 'string' || typeof value === 'number';

export const isOptionValues = (value: unknown): value is (string | number)[] =>
  Array.isArray(value) && value.every(isOptionValue);

export const isLegacyFilterValueActive = (
  value: unknown,
  clearedValue: unknown,
) =>
  (Array.isArray(value) ? value.length > 0 : Boolean(value)) &&
  value !== clearedValue;

export const isFilterValueActive = (
  value: unknown,
  clearedValue: unknown,
  compareWithClearedValue?: (clearedValue: unknown, value: unknown) => boolean,
) => {
  if (compareWithClearedValue)
    return !compareWithClearedValue(clearedValue, value);
  if (
    Object.is(value, clearedValue) ||
    value == null ||
    value === false ||
    value === ''
  ) {
    return false;
  }
  if (Array.isArray(value)) {
    return (
      value.length > 0 &&
      (!Array.isArray(clearedValue) ||
        value.length !== clearedValue.length ||
        value.some((entry, index) => !Object.is(entry, clearedValue[index])))
    );
  }
  return true;
};
