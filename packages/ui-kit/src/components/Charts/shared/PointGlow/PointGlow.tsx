import { useId } from 'react';

interface PointGlowProps {
  cx?: number;
  cy?: number;
  color: string;
  ring: string;
  r?: number;
}

export function PointGlow({ cx, cy, color, ring, r = 4.5 }: PointGlowProps) {
  const id = `point-glow-${useId().replace(/:/g, '')}`;
  if (cx == null || cy == null) return null;

  const halo = r * 2.7;
  return (
    <g pointerEvents="none">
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
