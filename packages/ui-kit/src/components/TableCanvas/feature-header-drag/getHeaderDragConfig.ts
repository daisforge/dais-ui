import type { ColumnsControlConfig } from '../feature-column-control/types';
import type { HeaderDragConfig } from './types';

// В опубликованном API явное true и пропуск поля включают прежний перенос.
export function getHeaderDragConfig(
  control?: ColumnsControlConfig,
): HeaderDragConfig | undefined {
  return control?.enable && typeof control.reorderingHeader === 'object'
    ? control.reorderingHeader
    : undefined;
}
