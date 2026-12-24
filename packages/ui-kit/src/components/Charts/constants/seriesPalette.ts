import {
  dataArctic,
  dataBlue,
  dataGreen,
  dataOrange,
  dataOrchid,
  dataYellow,
} from '@ui-kit/tokens';

export const seriesPalette = [
  dataBlue,
  dataYellow,
  dataArctic,
  dataOrchid,
  dataGreen,
  dataOrange,
];

export function seriesColor(index: number) {
  return seriesPalette[index % seriesPalette.length] ?? dataBlue;
}
