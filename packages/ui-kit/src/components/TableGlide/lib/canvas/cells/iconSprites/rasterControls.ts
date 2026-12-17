/** Повторный decode использует те же байты data URL под отдельным ключом изображения. */
export async function decodeControlSvg(
  url: string,
  id: number,
): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = url.replace(
    /^data:image\/svg\+xml/i,
    'data:image/svg+xml;tablecanvas-control=' + id,
  );
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      image.decode(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('decode-timeout')), 2500);
      }),
    ]);
    return image;
  } finally {
    clearTimeout(timer);
  }
}

export function pixelDifference(
  first: string,
  reference: string,
  width: number,
) {
  const actual = atob(first);
  const control = atob(reference);
  let significantAlpha = 0;
  let changed = 0,
    missingAlpha = 0,
    addedAlpha = 0;
  let left = width,
    top = Infinity,
    right = -1,
    bottom = -1;
  for (let i = 0; i < actual.length; i += 4) {
    if (actual.slice(i, i + 4) === control.slice(i, i + 4)) continue;
    changed += 1;
    const alpha = actual.charCodeAt(i + 3),
      expected = control.charCodeAt(i + 3);
    if (Math.abs(alpha - expected) >= 96) significantAlpha += 1;
    if (alpha === 0 && expected > 0) missingAlpha += 1;
    if (alpha > 0 && expected === 0) addedAlpha += 1;
    const x = (i / 4) % width,
      y = Math.floor(i / 4 / width);
    left = Math.min(left, x);
    top = Math.min(top, y);
    right = Math.max(right, x);
    bottom = Math.max(bottom, y);
  }
  return {
    changed,
    significantAlpha,
    missingAlpha,
    addedAlpha,
    bounds: changed ? [left, top, right - left + 1, bottom - top + 1] : null,
  };
}
