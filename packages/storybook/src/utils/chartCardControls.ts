export function chartCardControlNames<Key extends string>(
  argTypes: Partial<Record<Key, { name?: string }>> | undefined,
  keys: readonly Key[],
) {
  // Storybook фильтрует Controls по ключу или отображаемому имени аргумента.
  return keys.flatMap((key) => {
    const name = argTypes?.[key]?.name;
    return name && name !== key ? [key, name] : [key];
  });
}
