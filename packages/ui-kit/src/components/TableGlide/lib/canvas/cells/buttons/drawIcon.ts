import { DrawBatcher } from '../../core/DrawBatcher';
import { getImage } from '../../primitives/image/image';
import { createSvgDataUrl, isInlineSvg } from '../iconSprites/utils';
import {
  type ButtonIcon,
  getIconImageDirect,
  getIconSprite,
} from '../iconSprites';

/**
 * Draw an icon using cached sprite or fallback to source image
 */
export function drawIcon(
  batcher: DrawBatcher,
  icon: ButtonIcon,
  x: number,
  y: number,
  size: number,
  color?: string,
  preferDecodedSvg = false
): void {
  if (!icon || size <= 0) return;

  if (
    preferDecodedSvg &&
    batcher.imageResources &&
    isInlineSvg(icon)
  ) {
    // Загрузчик связывает URL с ячейкой и запрашивает её перерисовку после decode.
    const image = getImage(createSvgDataUrl(icon, color), batcher.imageResources);
    if (image) batcher.drawImage(image, x, y, size, size);
    return;
  }

  const bitmap = getIconSprite(icon, size, color);
  if (bitmap) {
    batcher.drawImage(bitmap, x, y, size, size);
    return;
  }

  // Fallback to source image while bitmap is loading
  const img = getIconImageDirect(icon, color);
  if (img) {
    batcher.drawImage(img, x, y, size, size);
  }
}
