import { useChartTextTooltip } from '@ui-kit/components/Charts/shared/ChartText/useChartTextTooltip';
import { withNonBreakingSpaces } from '@ui-kit/components/Charts/utils/numberFormat';
import {
  textAccent as accentText,
  textSecondary as secondaryText,
  textTertiaryActive as futureText,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import { createContext, useContext } from 'react';
import { useChartWidth, usePlotArea } from 'recharts';

import styles from '../TrendCard.module.css';
import { textWidth } from './ChartLabels';

export interface TickInfo {
  selected?: number;
  current?: number;
  longest: number;
  /** Шаг подписей кратен этому числу и идёт от первого периода (7 для дней: 1, 8, 15 окт) */
  every?: number;
  /** Месяцы не помещаются: кварталы «1 кв.» вместо подписей через шаг */
  quarters: boolean;
  count: number;
  /** Подписи всех периодов: ширина подписи выбранного нужна соседям */
  labels: string[];
  endSeries?: boolean;
  lastSelectable?: number;
  onTickHover?: (index: number | undefined) => void;
  onTickSelect?: (index: number) => void;
}
export const TickContext = createContext<TickInfo | null>(null);
type TickProps = {
  x?: number | string;
  y?: number | string;
  payload?: { value?: unknown; offset?: number };
};
// Если месяцы не помещаются, показываем кварталы. Выбранный месяц занимает место своего квартала.
// Будущие периоды бледнее прошлых, но читаются: textTertiary давал контраст 1,8:1.
function labelColor(future: boolean, current: boolean) {
  if (future) return futureText;
  return current ? accentText : secondaryText;
}

type CssVariables = Record<`--${string}`, string>;

function TruncatedTick({
  text,
  color,
  bold,
}: {
  text: string;
  color: string;
  bold: boolean;
}) {
  const popup = useChartTextTooltip<HTMLSpanElement>(text);
  const tickStyle: CssVariables = { '--trend-tick-color': color };
  return (
    <span
      ref={popup.ref}
      className={mCls(styles.ellipsis, styles.tickText)}
      style={tickStyle}
      data-bold={bold || undefined}
      onMouseEnter={popup.onMouseEnter}
      onMouseLeave={popup.onMouseLeave}
    >
      {withNonBreakingSpaces(text)}
      {popup.tooltip}
    </span>
  );
}

function FocusTick({ x: sourceX, y: sourceY, payload }: TickProps) {
  const info = useContext(TickContext);
  const plot = usePlotArea();
  const chartWidth = useChartWidth();
  if (!info) return null;
  const {
    current,
    selected: sel,
    longest,
    every,
    lastSelectable,
    labels,
    endSeries,
    onTickHover,
    onTickSelect,
    quarters,
    count,
  } = info;
  const tx = Number(sourceX ?? 0);
  const ty = Number(sourceY ?? 0);
  const index = Number(payload?.value ?? 0);
  const band = 2 * Number(payload?.offset ?? 0);
  const fs = 12;
  // С ровным шагом запас между подписями больше: первая сдвинута от края и ближе ко второй.
  // Минимальный шаг 30 px оставляет пробел между соседними месяцами.
  const need = every
    ? longest * fs * 0.58 + 14
    : Math.max(30, longest * fs * 0.58 + 6);
  let step = band > 0 ? Math.max(1, Math.ceil(need / band)) : 1;
  // Ровный шаг от начала: подписи стоят на месте, когда наведение двигает выбор
  if (every) step = Math.ceil(step / every) * every;
  const left = plot?.x ?? 0;
  // Подпись может зайти правее графика, если там пусто (под подписями рядов у концов линий)
  const right = (chartWidth ?? left + (plot?.width ?? 0)) - 2;
  const center = (i: number) => tx + (i - index) * band;
  // Выбранная подпись полужирная, она шире обычной примерно на 8%
  const selHalf =
    sel != null ? (textWidth(labels[sel] ?? '', fs) * 1.08) / 2 + 2 : 0;
  const selX =
    sel != null
      ? Math.min(right - selHalf, Math.max(left + selHalf, center(sel)))
      : 0;
  const cur = current;
  const y = ty + 13;
  const selectable = lastSelectable == null || index <= lastSelectable;
  const word = (
    text: string,
    x: number,
    anchor: 'middle' | 'start',
    color: string,
    bold: boolean,
    full?: string,
  ) =>
    full ? (
      // Подпись длиннее графика: HTML-текст с многоточием и подсказкой ДС вместо системной
      <foreignObject
        x={left}
        y={y - fs * 0.7}
        width={Math.max(0, right - left)}
        height={fs * 1.4}
      >
        <TruncatedTick text={full} color={color} bold={bold} />
      </foreignObject>
    ) : (
      <text
        className={styles.tick}
        data-selectable={(selectable && !!onTickSelect) || undefined}
        x={x}
        y={y}
        dy="0.35em"
        textAnchor={anchor}
        fontSize={fs}
        fill={color}
        fontWeight={bold ? 600 : undefined}
        pointerEvents={
          selectable && (onTickHover || onTickSelect)
            ? 'bounding-box'
            : undefined
        }
        onMouseEnter={
          selectable && onTickHover ? () => onTickHover?.(index) : undefined
        }
        onMouseLeave={
          selectable && lastSelectable != null && onTickHover
            ? () => onTickHover?.(undefined)
            : undefined
        }
        onClick={
          selectable && onTickSelect ? () => onTickSelect?.(index) : undefined
        }
      >
        {text}
      </text>
    );
  const displayText = labels[index] ?? '';
  const maxLength = endSeries
    ? Math.max(1, Math.floor((right - left) / (fs * 0.67)))
    : Infinity;
  const characters = Array.from(displayText);
  const text =
    characters.length > maxLength
      ? `${characters.slice(0, maxLength - 1).join('')}…`
      : displayText;
  const full = displayText !== text ? displayText : undefined;
  if (sel != null && index === sel)
    return word(text, selX, 'middle', accentText, true, full);

  if (quarters && !every && step > 1) {
    const q = Math.floor(index / 3);
    if (index % 3 !== 0 || (sel != null && Math.floor(sel / 3) === q))
      return <g />;
    // Раскладка всех кварталов слева направо: подпись после выбранного месяца сдвигается за него,
    // если места нет, не пишется
    let prevRight = -Infinity;
    let mine: number | undefined;
    for (let a = 0; a < count; a += 3) {
      if (sel != null && Math.floor(sel / 3) === a / 3) {
        a += 3;
        if (a >= count) break;
      }
      const w = textWidth(`${a / 3 + 1} кв.`, fs) - 6;
      let x = center(a) - band / 2 + 2;
      if (sel != null && selX < x + w && selX + selHalf + 6 > x)
        x = selX + selHalf + 6;
      const hit =
        sel != null && x < selX + selHalf + 5 && x + w > selX - selHalf - 5;
      const ok = !hit && x >= prevRight + 4 && x + w <= right;
      if (ok) prevRight = x + w;
      if (a === index) mine = ok ? x : undefined;
    }
    if (mine == null) return <g />;
    const end = Math.min(index + 2, count - 1);
    const isCur = cur != null && cur >= index && cur <= end;
    const isFut = cur != null && index > cur;
    return word(`${q + 1} кв.`, mine, 'start', labelColor(isFut, isCur), isCur);
  }

  // Через равный шаг от начала. Подписи у выбранного уступают ему место
  const isCur = cur != null && index === cur;
  const keepCurrent = endSeries && cur != null && sel !== cur;
  if (index % step !== 0 && !(keepCurrent && isCur)) return <g />;
  const half = (textWidth(text, fs) * (keepCurrent && isCur ? 1.08 : 1)) / 2;
  // Обе подписи прижаты к краю графика, сравниваем уже прижатые места
  const x = Math.min(right - half, Math.max(left + half, tx));
  if (sel != null && Math.abs(x - selX) < selHalf + half + 4) return <g />;
  if (keepCurrent && !isCur) {
    const curHalf = Math.min(
      (right - left) / 2,
      (textWidth(labels[cur] ?? '', fs) * 1.08) / 2,
    );
    const curX = Math.min(
      right - curHalf,
      Math.max(left + curHalf, center(cur)),
    );
    if (Math.abs(x - curX) < curHalf + half + 4) return <g />;
  }
  const isFut = cur != null && index > cur;
  return word(text, x, 'middle', labelColor(isFut, isCur), isCur, full);
}
export const renderFocusTick = (props: TickProps) => <FocusTick {...props} />;
