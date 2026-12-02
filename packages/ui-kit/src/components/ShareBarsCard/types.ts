import type { BaseCompositionCardProps } from '@ui-kit/utils/compositionChart/types';

/** Карточка состава целого с горизонтальными полосами долей. */
export interface ShareBarsCardProps extends BaseCompositionCardProps {
  /** Закрепить первую видимую категорию при первом показе карточки. */
  initialSelection?: 'first';
}
