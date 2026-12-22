import { strict as assert } from 'node:assert';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { test } from 'node:test';

import { copyTypeAsStringSync } from './copy-types-as-string.js';

test('возвращает обе ветви условного типа после закрывающей скобки', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'storybook-type-source-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, 'types.ts');
  const source = 'type Result<T> = T extends object ? (T & { id: string }) : never;';
  writeFileSync(file, source + '\nexport type Next = number;');

  assert.equal(copyTypeAsStringSync(relative(process.cwd(), file), 'Result'), source);
});

test('при совпадении начала имени извлекает точный тип, интерфейс и константу', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'storybook-type-name-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, 'types.ts');
  const declarations = [
    'type RowInstrument<T> = { /** Команда */ onClick: (row: T) => void };',
    'interface Row { id: string }',
    'export const item = { label: "Открыть" } as const;',
  ];
  writeFileSync(file, [
    'export type RowInstrumentsDropdownItemOption = { value: string };',
    'interface RowDetails { title: string }',
    'const itemLabel = "Открыть";',
    ...declarations,
  ].join('\n'));

  for (const [index, name] of ['RowInstrument', 'Row', 'item'].entries()) {
    assert.equal(copyTypeAsStringSync(relative(process.cwd(), file), name), declarations[index]);
  }
});
