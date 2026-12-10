import { iconObjectId } from '../iconSprites/IconTrace';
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

  const resources = batcher.imageResources;
  const iconTrace = resources?.trace ?? batcher.headerIcons?.trace;
  const url =
    resources?.iconRendering === 'decoded-svg'
      ? defaultIconManager.decodedSvgUrl(icon, color)
      : undefined;
  if (resources && url && typeof icon === 'string') {
    // Загрузчик связывает URL с ячейкой и запрашивает её перерисовку после decode.
    const image = getImage(url, batcher.imageResources);
    if (image) {
      const { trace } = resources;
      if (trace) {
        const id = iconObjectId(image);
        trace.resource(
          id,
          'decoded-svg',
          0,
          defaultIconManager.getSvg(icon) ?? icon,
          url,
        );
        trace.event('direct-image', id);
      }
      batcher.drawImage(image, x, y, size, size);
    }
    return;
  }

  const bitmap = getIconSprite(icon, size, color, iconTrace);
  if (bitmap) {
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
