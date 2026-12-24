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
