import { iconObjectId } from '../iconSprites/IconTrace';
import { iconDrawFrames } from '../../core/iconDrawFrame';
import { DrawBatcher } from '../../core/DrawBatcher';
import { getImage } from '../../primitives/image/image';
import {
  type ButtonIcon,
  defaultIconManager,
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
): void {
  if (!icon || size <= 0) return;

  const frame = iconDrawFrames.get(batcher);
  const iconTrace = frame?.trace;
  const resources = batcher.imageResources;
  const url =
    resources && frame?.iconRendering === 'decoded-svg'
      ? defaultIconManager.decodedSvgUrl(icon, color)
      : undefined;
  if (resources && url && typeof icon === 'string') {
    // Загрузчик связывает URL с ячейкой и запрашивает её перерисовку после decode.
    const image = getImage(url, resources);
    if (image) {
      if (iconTrace) {
        const id = iconObjectId(image);
        iconTrace.resource(
          id,
          'decoded-svg',
          0,
          defaultIconManager.getSvg(icon) ?? icon,
          url,
        );
        iconTrace.event('direct-image', id);
      }
      batcher.drawImage(image, x, y, size, size);
      return;
    }
  }

  // Пока Glide декодирует контрольный SVG, можно показать уже готовый спрайт.
  // Дополнительная растеризация здесь изменила бы условия сравнения двух режимов.
  const bitmap = url
    ? defaultIconManager.getSprite(icon, size, color, iconTrace, 'skip')
    : getIconSprite(icon, size, color, iconTrace);
  if (bitmap) {
    if (url && iconTrace)
      iconTrace.event('direct-pending-sprite', iconObjectId(bitmap));
    batcher.drawImage(bitmap, x, y, size, size);
    return;
  }

  // Fallback to source image while bitmap is loading
  const img = getIconImageDirect(icon, color);
  if (img) {
    if (iconTrace) {
      const id = iconObjectId(img);
      iconTrace.resource(id, 'fallback-image', 0, '', img.src);
      iconTrace.event('fallback-image', id);
    }
    batcher.drawImage(img, x, y, size, size);
  }
}
