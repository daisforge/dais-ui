import {
  type CompositionPart,
  formatShare,
} from '@ui-kit/components/Charts/model/composition/parts';
import { formatNumber } from '@ui-kit/components/Charts/utils/numberFormat';
import { textAccent, textPrimary, textSecondary } from '@ui-kit/tokens';

import styles from '../DonutCard.module.css';

interface ReadoutLine {
  key: 'caption' | 'total' | 'share' | 'unit';
  text: string;
  size: number;
  minSize: number;
  color: string;
  weight?: number;
  optional?: boolean;
  ellipsis?: boolean;
  /** Отбивка над строкой, px. */
  spaceBefore?: number;
}

interface RingReadoutProps {
  size: number;
  hole: number;
  active?: CompositionPart;
  total: number;
  unit?: string;
  digits: 0 | 1;
  valueDigits?: number;
  measure: (text: string, size?: number, weight?: number) => number;
}

const lineHeight = 1.18;
// Строка под крупным числом отбита от него: с общим межстрочным единица
// почти касается цифр.
const spaceAfterTotal = 3;

const lineSpan = (line: ReadoutLine) =>
  (line.spaceBefore ?? 0) + line.size * lineHeight;

function fitLines(
  lines: ReadoutLine[],
  radius: number,
  measure: RingReadoutProps['measure'],
) {
  // Доступная ширина — хорда отверстия на высоте строки.
  const result = lines.map((line) => ({ ...line }));
  for (let pass = 0; pass < 80; pass += 1) {
    let top = -result.reduce((sum, line) => sum + lineSpan(line), 0) / 2;
    const overflowing = result.find((line) => {
      top += line.spaceBefore ?? 0;
      const bottom = top + line.size * lineHeight;
      const reach = Math.max(Math.abs(top), Math.abs(bottom));
      top = bottom;
      const room = 2 * Math.sqrt(Math.max(0, radius ** 2 - reach ** 2));
      return measure(line.text, line.size, line.weight) > room;
    });
    if (!overflowing) break;
    const spare = [...result].reverse().find((line) => line.optional);
    if (overflowing.size > overflowing.minSize) {
      overflowing.size -= 1;
    } else if (spare && spare !== overflowing) {
      result.splice(result.indexOf(spare), 1);
    } else if (overflowing.ellipsis && overflowing.text.length > 3) {
      overflowing.text = `${overflowing.text.slice(0, -2).trimEnd()}…`;
    } else if (overflowing.optional) {
      result.splice(result.indexOf(overflowing), 1);
    } else {
      break;
    }
  }
  return result;
}

export function RingReadout({
  size,
  hole,
  active,
  total,
  unit,
  digits,
  valueDigits,
  measure,
}: RingReadoutProps) {
  const percentUnit = unit?.trim() === '%' ? '%' : '';
  const lines: ReadoutLine[] = [
    {
      key: 'caption',
      text: active?.name ?? 'Всего',
      size: 12,
      minSize: 10,
      color: textSecondary,
      ellipsis: Boolean(active),
      optional: !active,
    },
    {
      key: 'total',
      text: `${formatNumber(
        active?.value ?? total,
        valueDigits,
      )}${percentUnit}`,
      size: 32,
      minSize: 14,
      color: textPrimary,
    },
  ];
  if (active) {
    lines.push({
      key: 'share',
      text: formatShare(active.share, digits),
      size: 12,
      minSize: 10,
      color: textAccent,
      weight: 600,
      optional: true,
      spaceBefore: spaceAfterTotal,
    });
  } else if (unit && !percentUnit) {
    lines.push({
      key: 'unit',
      text: unit,
      size: 12,
      minSize: 10,
      color: textSecondary,
      optional: true,
      spaceBefore: spaceAfterTotal,
    });
  }
  const fitted = fitLines(lines, hole - 4, measure);
  let y = (size - fitted.reduce((sum, line) => sum + lineSpan(line), 0)) / 2;
  return (
    <svg
      className={styles.center}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
    >
      <text textAnchor="middle">
        {fitted.map((line) => {
          y += lineSpan(line);
          return (
            <tspan
              key={line.key}
              className={styles.centerLine}
              x={size / 2}
              y={y - line.size * 0.22}
              fill={line.color}
              fontSize={line.size}
              fontWeight={line.weight ?? 400}
              data-large={line.size >= 24 || undefined}
            >
              {line.text}
            </tspan>
          );
        })}
      </text>
    </svg>
  );
}
