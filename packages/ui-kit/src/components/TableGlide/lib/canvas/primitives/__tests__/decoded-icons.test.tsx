import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { getTheme } from '../../../../theming';
import { iconDrawFrames } from '../../core/iconDrawFrame';
import { defaultIconManager } from '../../cells/iconSprites';
import { buildCanvasTree, Canvas } from '../../components';
import { DrawBatcher } from '../../core/DrawBatcher';

const theme = { ...getTheme('medium'), baseFontFull: '14px sans-serif' };
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M1 1L4 4Z"/></svg>';
const ctx = {
  measureText: () => ({ width: 10 }),
} as unknown as CanvasRenderingContext2D;

describe('SVG предупреждения и кнопки дерева', () => {
  it.each([
    [
      'предупреждение',
      <Canvas.Badge view="warning" size="m" text="!" leftIcon={svg} />,
      14,
    ],
    [
      'правая иконка обычного бейджа',
      <Canvas.Badge view="default" size="m" text="A" rightIcon={svg} />,
      14,
    ],
    [
      'дерево',
      <Canvas.EmbedIconButton
        view="secondary"
        overrideIconSize={24}
        icon={svg}
      />,
      24,
    ],
  ] as const)(
    '%s рисуется из источника загрузчика в координатах ячейки',
    (_, element, size) => {
      const node = buildCanvasTree({ element, theme });
      const batcher = new DrawBatcher();
      const image = new Image();
      const loadOrGetImage = vi
        .fn()
        .mockReturnValueOnce(undefined)
        .mockReturnValue(image);
      iconDrawFrames.set(batcher, {
        iconRendering: 'decoded-svg',
        colIndex: 2,
        rowIndex: 3,
      });
      batcher.imageResources = {
        loader: { loadOrGetImage },
        colIndex: 2,
        rowIndex: 3,
      };
      const draw = vi.spyOn(batcher, 'drawImage');
      node.measure(ctx);
      node.onPaint(batcher, ctx);
      expect(draw).not.toHaveBeenCalled();
      node.onPaint(batcher, ctx);
      expect(draw).toHaveBeenCalledWith(
        image,
        expect.any(Number),
        expect.any(Number),
        size,
        size,
      );
      const [url, col, row] = loadOrGetImage.mock.calls[0]!;
      expect([col, row]).toEqual([2, 3]);
      expect(decodeURIComponent(url)).toContain('<path fill=');
      expect(decodeURIComponent(url)).not.toContain('currentColor');
    },
  );

  it('показывает готовый спрайт до загрузки контрольного SVG', () => {
    const fallback = document.createElement('canvas');
    const getSprite = vi
      .spyOn(defaultIconManager, 'getSprite')
      .mockReturnValue(fallback);
    try {
      const node = buildCanvasTree({
        element: <Canvas.Badge view="warning" text="A" leftIcon={svg} />,
        theme,
      });
      const batcher = new DrawBatcher();
      iconDrawFrames.set(batcher, {
        iconRendering: 'decoded-svg',
        colIndex: 2,
        rowIndex: 3,
      });
      batcher.imageResources = {
        loader: { loadOrGetImage: vi.fn().mockReturnValue(undefined) },
        colIndex: 2,
        rowIndex: 3,
      };
      const draw = vi.spyOn(batcher, 'drawImage');
      node.measure(ctx);
      node.onPaint(batcher, ctx);
      expect(draw).toHaveBeenCalledWith(
        fallback,
        expect.any(Number),
        expect.any(Number),
        expect.any(Number),
        expect.any(Number),
      );
    } finally {
      getSprite.mockRestore();
    }
  });

  it.each([
    <Canvas.Badge view="warning" text="A" leftIcon={svg} />,
    <Canvas.Badge view="warning" text="A" rightIcon={svg} />,
    <Canvas.EmbedIconButton view="secondary" icon={svg} />,
  ])('сохраняет прежний источник у остальных иконок', (element) => {
    const node = buildCanvasTree({ element, theme });
    const batcher = new DrawBatcher();
    const loadOrGetImage = vi.fn();
    batcher.imageResources = {
      loader: { loadOrGetImage },
      colIndex: 0,
      rowIndex: 0,
    };
    node.measure(ctx);
    node.onPaint(batcher, ctx);
    expect(loadOrGetImage).not.toHaveBeenCalled();
  });
});
