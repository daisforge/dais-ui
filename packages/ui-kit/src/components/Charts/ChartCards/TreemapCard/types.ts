import type { ChartCardPropsWithLoadState } from '@ui-kit/utils/chartCardState/types';
import type { BaseCompositionCardProps } from '@ui-kit/utils/compositionChart/types';

/** Карточка состава целого с прямоугольниками, площадь которых пропорциональна долям. */
export interface TreemapCardProps
  extends Omit<BaseCompositionCardProps, 'size'> {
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
