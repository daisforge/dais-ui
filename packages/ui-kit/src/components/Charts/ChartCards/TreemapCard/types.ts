import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import type { BaseCompositionCardProps } from '@ui-kit/components/Charts/model/composition/types';

/** Карточка состава целого с прямоугольниками, площадь которых пропорциональна долям. */
export interface TreemapCardProps extends Omit<
  BaseCompositionCardProps,
  'size'
> {
  /** Размер M, 510 × 250 px. @default 'm' */
  size?: 'm';
  /** Закрепить наибольшую видимую категорию при первом показе карточки. */
  initialSelection?: 'first';
}

/** Пропсы мозаики для всех состояний загрузки. */
export type TreemapCardInputProps = ChartCardPropsWithLoadState<
  TreemapCardProps,
  'data'
>;
