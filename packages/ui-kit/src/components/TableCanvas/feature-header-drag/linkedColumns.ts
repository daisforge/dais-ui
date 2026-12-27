import type { KeyTextMap } from '../feature-key-text/types';

// Индекс строится при изменении порядка. Внутренний стык закрыт даже для
// переноса третьей колонки, который начался за пределами связки.
export function linkedColumnsIndex(
  keys: readonly string[],
  links: readonly (readonly string[])[],
  pairs: KeyTextMap,
  blocked: Set<string>,
) {
  const positions = new Map(keys.map((key, i) => [key, i]));
  const blocks = new Map<string, readonly string[]>();
  const invalid = new Set<string>();
  const native = Array.from(new Set(pairs.values()), (pair) => [
    pair.keyKey,
    pair.textKey,
  ]);
  for (const list of [
    ...native.filter((pair) => pair.every((key) => positions.has(key))),
    ...links,
  ]) {
    const ordered = [...new Set(list)]
      .filter((k) => positions.has(k))
      .sort((a, b) => (positions.get(a) ?? 0) - (positions.get(b) ?? 0));
    const first = positions.get(ordered[0] ?? '');
    if (first === undefined) continue;
    // Один блок может присутствовать в списке тысячами своих участников.
    const overlap = new Set<string>();
    for (const key of ordered) {
      if (overlap.has(key)) continue;
      for (const part of blocks.get(key) ?? []) overlap.add(part);
    }
    if (
      ordered.length !== list.length ||
      (overlap.size > 0 && ordered.some((key) => !overlap.has(key))) ||
      ordered.some(
        (k, i) =>
          keys[first + i] !== k ||
          (blocks.has(k) && blocks.get(k)?.length !== ordered.length),
      )
    ) {
      for (const key of [...ordered, ...overlap]) invalid.add(key);
      continue;
    }
    for (const key of ordered) blocks.set(key, ordered);
  }
  for (const key of invalid) blocked.add(key);
  for (const list of new Set(blocks.values())) {
    if (list.some((k) => blocked.has(k)))
      for (const key of list) blocked.add(key);
  }
  function expand(input: readonly string[]) {
    const selected = new Set<string>();
    for (const key of input) {
      if (selected.has(key)) continue;
      selected.add(key);
      for (const part of blocks.get(key) ?? []) selected.add(part);
    }
    return keys.filter((k) => selected.has(k));
  }
  return { expand, blocks, invalid };
}

// Запрет индивидуального закрепления одинаков для списка и верхней панели.
// Для штатной пары учитываем также часть, скрытую текущим режимом keyText.
export function linkedKeys(
  links: readonly (readonly string[])[] | undefined,
  pairs: KeyTextMap,
) {
  const linked = new Set(links?.flat());
  for (const key of linked) {
    const pair = pairs.get(key);
    if (pair) {
      linked.add(pair.keyKey);
      linked.add(pair.textKey);
    }
  }
  return linked;
}
