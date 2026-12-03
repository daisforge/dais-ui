import type { ChartCardPropsWithLoadState } from '@ui-kit/components/Charts/model/cardLoadState';
import type { BaseCompositionCardProps } from '@ui-kit/components/Charts/model/composition/types';

/** Карточка состава целого с горизонтальными полосами долей. */
export interface ShareBarsCardProps extends BaseCompositionCardProps {
  /** Закрепить первую видимую категорию при первом показе карточки. */
  initialSelection?: 'first';
}

/** Пропсы карточки долей для всех состояний загрузки. */
export type ShareBarsCardInputProps = ChartCardPropsWithLoadState<
  ShareBarsCardProps,
  'data'
>;
