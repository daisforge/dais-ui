import {
  dataBlue,
  onLightDataArctic,
  onLightDataElectricBlue,
  onLightDataFuchsia,
  onLightDataGray,
  onLightDataGreen,
  onLightDataMalachite,
  onLightDataOrange,
  onLightDataOrchid,
  onLightDataPink,
  onLightDataRed,
  onLightDataSpring,
  onLightDataYellow,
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

// Для свечения нужны яркие оттенки. В тёмной теме это те же цвета, что у inverse-data.
export const chartCardAccents: Record<ChartCardAccent, string> = {
  blue: dataBlue,
  'electric-blue': onLightDataElectricBlue,
  malachite: onLightDataMalachite,
  arctic: onLightDataArctic,
  green: onLightDataGreen,
  spring: onLightDataSpring,
  yellow: onLightDataYellow,
  orange: onLightDataOrange,
  red: onLightDataRed,
  pink: onLightDataPink,
  fuchsia: onLightDataFuchsia,
  orchid: onLightDataOrchid,
  gray: onLightDataGray,
};
