import {
  dataArctic,
  dataBlue,
  dataElectricBlue,
  dataFuchsia,
  dataGray,
  dataGreen,
  dataMalachite,
  dataOrange,
  dataOrchid,
  dataPink,
  dataRed,
  dataSpring,
  dataYellow,
} from '@ui-kit/tokens';

/** Цвет акцента аналитических карточек из палитры данных SDDS. */
export type ChartCardAccent =
  | 'blue'
  | 'electric-blue'
  | 'malachite'
  | 'arctic'
  | 'green'
  | 'spring'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'
  | 'fuchsia'
  | 'orchid'
  | 'gray';

// Акцент берёт оттенок данных текущей темы SDDS.
export const chartCardAccents: Record<ChartCardAccent, string> = {
  blue: dataBlue,
  'electric-blue': dataElectricBlue,
  malachite: dataMalachite,
  arctic: dataArctic,
  green: dataGreen,
  spring: dataSpring,
  yellow: dataYellow,
  orange: dataOrange,
  red: dataRed,
  pink: dataPink,
  fuchsia: dataFuchsia,
  orchid: dataOrchid,
  gray: dataGray,
};
