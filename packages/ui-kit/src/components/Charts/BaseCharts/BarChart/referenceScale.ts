/** Ось с ориентиром включает ноль и заканчивается на круглых делениях. */
export function referenceScale(low: number, high: number) {
  const rawStep = (high - low || 1) / 5;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = [1, 2, 2.5, 5, 10]
    .map((factor) => factor * magnitude)
    .find((candidate) => candidate >= rawStep * 0.999);
  const from = step ? Math.floor(low / step + 1e-9) * step : low;
  const to = step ? Math.ceil(high / step - 1e-9) * step : high;
  if (!step || !Number.isFinite(step) || !Number.isFinite(to - from)) {
    return { domain: [low, high] as [number, number], ticks: [low, high] };
  }
  if (from === to) {
    return {
      domain: [from, from + step] as [number, number],
      ticks: [from, from + step],
    };
  }
  const ticks = Array.from(
    { length: Math.round((to - from) / step) + 1 },
    (_tick, index) => Number((from + index * step).toPrecision(12)),
  );
  return { domain: [from, to] as [number, number], ticks };
}
