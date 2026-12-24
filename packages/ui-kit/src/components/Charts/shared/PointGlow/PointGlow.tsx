import { useId } from 'react';

interface PointGlowProps {
  cx?: number;
  cy?: number;
  color: string;
  ring: string;
  r?: number;
}

function Halo({
  id,
  cx,
  cy,
  color,
  r,
}: {
  id: string;
  cx: number;
  cy: number;
  color: string;
  r: number;
}) {
  const halo = r * 2.7;
  return (
    <>
      <defs>
        <filter id={id} x="-1" y="-1" width="3" height="3">
          <feGaussianBlur stdDeviation={halo * 0.42} />
        </filter>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={halo}
        fill={color}
        opacity={0.45}
        filter={`url(#${id})`}
      />
    </>
  );
}

/**
 * Только свечение точки, без неё самой. Нужно, когда выбранных точек несколько:
 * свечения рисуются слоем под всеми точками, и свечение одной не ложится на другую.
 */
export function PointHalo({
  cx,
  cy,
  color,
  r = 4.5,
}: Omit<PointGlowProps, 'ring'>) {
  const id = `point-glow-${useId().replace(/:/g, '')}`;
  if (cx == null || cy == null) return null;
  return (
    <g pointerEvents="none">
      <Halo id={id} cx={cx} cy={cy} color={color} r={r} />
    </g>
  );
}

export function PointGlow({ cx, cy, color, ring, r = 4.5 }: PointGlowProps) {
  const id = `point-glow-${useId().replace(/:/g, '')}`;
  if (cx == null || cy == null) return null;

  return (
    <g pointerEvents="none">
      <Halo id={id} cx={cx} cy={cy} color={color} r={r} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={color}
        stroke={ring}
        strokeWidth={2}
      />
    </g>
  );
}
