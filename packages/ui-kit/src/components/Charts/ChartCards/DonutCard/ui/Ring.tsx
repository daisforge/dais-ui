import type { CompositionPart } from '@ui-kit/components/Charts/model/composition/parts';
import { mutedPartColor } from '@ui-kit/components/Charts/model/composition/parts';
import type { CompositionSelection } from '@ui-kit/components/Charts/shared/CompositionCard/useCompositionSelection';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import {
  Pie,
  PieChart,
  type PieLabelRenderProps,
  type PieSectorShapeProps,
  Sector,
} from 'recharts';

import styles from '../DonutCard.module.css';
import { ringGapAngle } from '../layout';
import { RingBox } from './RingBox';

const margin = { top: 0, right: 0, bottom: 0, left: 0 };

interface RingProps {
  parts: CompositionPart[];
  size: number;
  radius: number;
  thickness: number;
  spacing: number;
  selection: CompositionSelection;
  center?: ReactNode;
  label?: (props: PieLabelRenderProps) => React.ReactElement<SVGElement>;
  /** Сдвиг кольца вправо от левого края графика, px. */
  offset?: number;
}

export function Ring({
  parts,
  size,
  radius,
  thickness,
  spacing,
  selection,
  center,
  label,
  offset = 0,
}: RingProps) {
  const [entered, setEntered] = useState(false);
  const hole = radius - thickness;
  const gap = ringGapAngle(parts.length, radius, thickness, spacing);
  const hits = useMemo(() => {
    const availableAngle = 360 - parts.length * gap;
    return parts.map(({ key, fraction }) => ({
      key,
      value: fraction * availableAngle + gap,
    }));
  }, [gap, parts]);
  const arc = (props: PieSectorShapeProps) => {
    const part = parts.find(({ key }) => key === props.payload?.key);
    if (!part) return <g />;
    const faded = selection.active && selection.active.key !== part.key;
    return (
      <Sector
        className={styles.arc}
        cx={props.cx}
        cy={props.cy}
        innerRadius={props.innerRadius}
        outerRadius={props.outerRadius}
        startAngle={props.startAngle}
        endAngle={props.endAngle}
        cornerRadius={thickness / 2}
        fill={faded ? mutedPartColor(part.color) : part.color}
        stroke="none"
        pointerEvents="none"
      />
    );
  };
  const geometry = {
    cx: size / 2,
    cy: size / 2,
    innerRadius: hole,
    outerRadius: radius,
  };

  return (
    <RingBox size={size} offset={offset}>
      <PieChart
        width={size}
        height={size}
        margin={margin}
        accessibilityLayer={false}
        aria-hidden="true"
      >
        <Pie
          {...geometry}
          data={parts}
          dataKey="fraction"
          startAngle={90 - gap / 2}
          endAngle={-270 - gap / 2}
          paddingAngle={gap}
          label={label ?? false}
          labelLine={false}
          rootTabIndex={-1}
          shape={arc}
          isAnimationActive={entered ? false : 'auto'}
          animationDuration={700}
          onAnimationEnd={() => setEntered(true)}
        />
        {/* Слой без зазоров сохраняет наведение между соседними дугами. */}
        <Pie
          {...geometry}
          innerRadius={hole - 3}
          outerRadius={radius + 3}
          data={hits}
          dataKey="value"
          startAngle={90}
          endAngle={-270}
          fill="transparent"
          stroke="none"
          rootTabIndex={-1}
          isAnimationActive={false}
          onMouseEnter={(_, index) => {
            const part = parts[index];
            if (part) selection.hover(part.key);
          }}
          onMouseLeave={selection.leave}
          onClick={(_, index) => {
            const part = parts[index];
            if (part) selection.toggle(part.key);
          }}
        />
      </PieChart>
      {center}
    </RingBox>
  );
}
