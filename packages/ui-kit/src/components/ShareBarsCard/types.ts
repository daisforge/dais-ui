import type { ChartCardPropsWithLoadState } from '@ui-kit/utils/chartCardState/types';
import type { BaseCompositionCardProps } from '@ui-kit/utils/compositionChart/types';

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
