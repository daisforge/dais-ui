export const defaultCardGlow = 0.35;

export function cardGlowPercent(intensity = defaultCardGlow) {
  const normalized = Number.isFinite(intensity)
    ? Math.max(0, Math.min(1, intensity))
    : defaultCardGlow;
  return Math.round(normalized * 26);
}
