import { Typography } from '@ui-kit/components/Typography';
import { useEffect, useRef, useState } from 'react';

const STORY_PREFIX = 'локальные-компоненты-pagealert--';
/** Высота кадра: хедер и алерт. */
const FRAME_HEIGHT = 112;

const VARIANTS = [
  { id: 'variant-larger', title: 'Вариант 1. Картинка на размер больше' },
  { id: 'variant-smaller', title: 'Вариант 2. Картинка на размер меньше' },
  { id: 'variant-nearest', title: 'Вариант 3. Ближайшая (сейчас в newYear)' },
];

/**
 * Story в iframe заданной ширины: медиа-запросы смотрят на ширину окна,
 * поэтому разницу вариантов видно на любом мониторе. Кадр уменьшается
 * под ширину страницы.
 */
function StoryFrame({ id, width }: { id: string; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(1, entry.contentRect.width / width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} style={{ height: FRAME_HEIGHT * scale, overflow: 'hidden' }}>
      <iframe
        title={id}
        src={`iframe.html?viewMode=story&id=${encodeURIComponent(
          STORY_PREFIX + id,
        )}`}
        width={width}
        height={FRAME_HEIGHT}
        loading="lazy"
        style={{
          border: 0,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
        }}
      />
    </div>
  );
}

export function VariantsComparison({ widths }: { widths: number[] }) {
  return (
    <div style={{ display: 'grid', gap: 40, padding: 24 }}>
      {widths.map((width) => (
        <section key={width} style={{ display: 'grid', gap: 16 }}>
          <Typography variant="H4" bold>
            Экран {width} px
          </Typography>
          {VARIANTS.map(({ id, title }) => (
            <div key={id} style={{ display: 'grid', gap: 4 }}>
              <Typography variant="BodyS">{title}</Typography>
              <StoryFrame id={id} width={width} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
