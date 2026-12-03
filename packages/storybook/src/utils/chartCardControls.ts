import {
  type ChartCardAccent,
  chartCardAccents,
} from '@ui-kit/components/Charts/constants/chartCardAccents';

const accentLabels: Record<ChartCardAccent, string> = {
  blue: 'Синий',
  'electric-blue': 'Электрик',
  malachite: 'Малахитовый',
  arctic: 'Арктический',
  green: 'Зелёный',
  spring: 'Весенний',
  yellow: 'Жёлтый',
  orange: 'Оранжевый',
  red: 'Красный',
  pink: 'Розовый',
  fuchsia: 'Фуксия',
  orchid: 'Орхидея',
  gray: 'Серый',
};

export const chartCardAccentControl = {
  name: 'Акцент',
  options: Object.keys(chartCardAccents),
  control: { type: 'select' as const, labels: accentLabels },
};

export const chartCardGlowControl = {
  name: 'Свечение карточки',
  description: 'Интенсивность фонового свечения. 0 отключает свечение.',
  control: { type: 'range' as const, min: 0, max: 1, step: 0.05 },
};

export const chartCardValueDigitsControl = {
  name: 'Точность значений',
  description: 'Число знаков после запятой у значений и абсолютных разниц.',
  control: { type: 'number' as const, min: 0, max: 20, step: 1 },
};

export function chartCardControlNames<Key extends string>(
  argTypes: Partial<Record<Key, { name?: string }>> | undefined,
  keys: readonly Key[],
) {
  // Storybook фильтрует Controls по ключу или отображаемому имени аргумента.
  return keys.flatMap((key) => {
    const name = argTypes?.[key]?.name;
    return name && name !== key ? [key, name] : [key];
  });
}
