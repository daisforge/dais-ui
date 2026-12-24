import {
  dataArctic,
  dataBlue,
  dataElectricBlue,
  dataFuchsia,
  dataMalachite,
  dataOrchid,
  dataSpring,
  dataYellow,
} from '@ui-kit/tokens';

/** Цвет семейства аналитической карточки. */
export type ChartCardAccent =
  | 'blue'
  | 'electric-blue'
  | 'orchid'
  | 'fuchsia'
  | 'malachite'
  | 'arctic'
  | 'spring'
  | 'yellow';

// Акцент берёт оттенок данных текущей темы SDDS.
export const chartCardAccents: Record<ChartCardAccent, string> = {
  blue: dataBlue,
  'electric-blue': dataElectricBlue,
  orchid: dataOrchid,
  fuchsia: dataFuchsia,
  malachite: dataMalachite,
  arctic: dataArctic,
  spring: dataSpring,
  yellow: dataYellow,
};
