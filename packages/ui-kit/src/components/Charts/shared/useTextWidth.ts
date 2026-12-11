import { useEffect, useState } from 'react';

/**
 * Ширина текста шрифтом карточки по замеру на canvas. Нужна, чтобы заранее
 * решить, как разместить подписи: в SVG и плитках их нельзя переложить по месту.
 */
export function useTextWidth<T extends HTMLElement>() {
  const [node, ref] = useState<T | null>(null);
  const [measurement, setMeasurement] = useState<{
    context: CanvasRenderingContext2D;
    family: string;
  }>();

  useEffect(() => {
    if (!node) {
      setMeasurement(undefined);
      return undefined;
    }
    if (typeof CanvasRenderingContext2D === 'undefined') return undefined;
    const context = document.createElement('canvas').getContext('2d');
    if (!context) return undefined;
    const family = getComputedStyle(node).fontFamily;
    setMeasurement({ context, family });
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) setMeasurement({ context, family });
    });
    return () => {
      active = false;
    };
  }, [node]);

  const measure = (text: string, size = 12, weight = 400) => {
    if (!measurement) return text.length * size * 0.6;
    const { context, family } = measurement;
    context.font = `${weight} ${size}px ${family}`;
    return context.measureText(text).width;
  };

  return { ref, measure };
}
