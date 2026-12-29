import { Image } from '@ui-kit/components/Image';
import { TextS } from '@ui-kit/components/Typography';
import { surfaceSolidTertiary } from '@ui-kit/tokens';
import React from 'react';

import styles from './no-rows-fallback.module.css';
import noRowsImage from './no-rows-image.png';

export const NoRowsFallback = ({ text }: { text?: string }) => (
  <div className={styles.container}>
    <Image
      className="img"
      src={noRowsImage}
      width="122px"
      height="98px"
      alt="Картинка для случая, когда в таблице нет данных"
    />
    <TextS className="text" color={surfaceSolidTertiary}>
      {text ?? 'Нет данных по заданным параметрам'}
    </TextS>
  </div>
);
