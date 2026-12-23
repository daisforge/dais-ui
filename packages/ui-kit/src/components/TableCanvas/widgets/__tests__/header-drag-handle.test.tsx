import { HEADER_TOOLTIP_DRAG_ID } from '@ui-kit/components/TableCanvasSharedConstants';
import {
  buildCanvasTree,
  Canvas,
  CanvasContainer,
  THEME,
} from '@ui-kit/components/TableGlide';
import { expect, it } from 'vitest';

import { HEADER_LEFT_ICONS_CONFIG } from '../../renders/rowIconConfig';
import { renderHeaderWithHandle } from '../header-drag-handle';

// Для проверки расположения элементов достаточно фиксированной ширины буквы.
const ctx = {
  font: '',
  measureText: (text: string) => ({ width: text.length * 7 }),
} as unknown as CanvasRenderingContext2D;

it.each(['small', 'medium', 'big'] as const)(
  'сохраняет зазор и всю область захвата при обрезке группы, размер %s',
  (size) => {
    const { squareSize, gapToText } = HEADER_LEFT_ICONS_CONFIG[size];
    const padding = 16;
    const title = 'Подразделение';
    for (const content of [
      title,
      <Canvas.Text key="title">{title}</Canvas.Text>,
    ]) {
      for (const width of [210, 105, 80, 66, 55, 45, 40]) {
        const root = buildCanvasTree({
          element: renderHeaderWithHandle(
            content,
            size,
            padding,
            THEME.textHeader,
          ),
          theme: { ...THEME, baseFontFull: '12px sans-serif' },
        });
        if (!(root instanceof CanvasContainer))
          throw new Error('Ожидался контейнер шапки');
        // TableGlide задаёт style, а CellCanvasRoot перед измерением заполняет rect.
        root.style = { width, height: 66 };
        root.rect.width = width;
        root.rect.height = 66;
        root.performLayout(ctx);
        const [handle, label] = root.children;
        expect(handle?.rect.width).toBe(squareSize);
        expect(label?.rect.x).toBe(padding + squareSize + gapToText);
        expect(
          root
            .hitTest(padding + squareSize - 1, 33)
            .some((node) => node.id === HEADER_TOOLTIP_DRAG_ID),
        ).toBe(true);
      }
    }
  },
);
