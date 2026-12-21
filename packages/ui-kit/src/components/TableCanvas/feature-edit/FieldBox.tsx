import type { ReactNode } from 'react';

import styles from './CellEditor.module.css';
import {
  type CellFieldGeometry,
  type FieldVerticalAlign,
  getCellFieldVariables,
} from './cellFieldStyles';

/**
 * Обёртка поля шириной с ячейку.
 * Рядом с шевроном дерева или кнопкой деталей она берёт оставшуюся ширину.
 * Нужна потому, что className у Combobox попадает на внутренний TextField,
 * а не на внешний блок, и ширину через него не задать.
 * В ячейке выше обычной строки поле встаёт по выравниванию блока, иначе по центру.
 */
export const FieldBox = ({
  geometry,
  verticalAlign,
  children,
}: {
  geometry: CellFieldGeometry;
  verticalAlign?: FieldVerticalAlign | undefined;
  children: ReactNode;
}) => (
  <div
    className={styles.fieldBox}
    data-vertical-align={verticalAlign}
    style={{ ...getCellFieldVariables(geometry) }}
  >
    {children}
  </div>
);
