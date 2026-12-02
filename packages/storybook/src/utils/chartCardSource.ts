/** Собирает пример JSX из тех же сериализуемых пропсов, которые получила карточка. */
export function chartCardElement(
  componentName: string,
  props: object,
  expressions: Record<string, string> = {},
): string {
  const values = Object.fromEntries(
    Object.entries(props).map(([key, value]) => [
      key,
      JSON.stringify(value, null, 2),
    ]),
  );
  const attributes = Object.entries({ ...values, ...expressions })
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `  ${key}={${value}}`);
  return [`<${componentName}`, ...attributes, '/>'].join('\n');
}

export function chartCardSource(
  componentName: string,
  props: object,
  expressions?: Record<string, string>,
): string {
  return [
    `import { ${componentName} } from '@daisforge/ui';`,
    '',
    'export default function Example() {',
    '  return (',
    chartCardElement(componentName, props, expressions).replace(/^/gm, '    '),
    '  );',
    '}',
  ].join('\n');
}
