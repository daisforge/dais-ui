import assert from 'node:assert/strict';
import { mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

// eslint-disable-next-line import/extensions
import { extractMarkdownSection, parseMdx } from './parseMdx.js';

function parsePage(content) {
  const dir = mkdtempSync(join(tmpdir(), 'meta-mdx-'));
  const file = join(dir, 'Page.mdx');
  try {
    writeFileSync(file, content);
    return parseMdx(file, {}, null);
  } finally {
    unlinkSync(file);
    rmdirSync(dir);
  }
}

test('удаляет блоки Storybook и сохраняет Canvas-элементы', () => {
  const badge = '<Canvas.Badge text="Статус" />';
  const inline = 'Пример: `<Canvas />`.';
  const content = [
    "import { Canvas, Controls } from '@storybook/blocks';",
    '<Canvas of={Stories.Example} />',
    '<Controls',
    '  of={Stories.Example}',
    '/>',
    '<Stories/>',
    badge,
    inline,
  ].join('\n');

  assert.equal(parsePage(content), [badge, inline].join('\n'));
});

test('сохраняет содержимое примеров и не раскрывает Source из файла', () => {
  const sample = [
    '````tsx',
    "import { Canvas } from '@daisforge/ui';",
    '<Canvas />',
    '<Canvas.Badge />',
    '',
    '',
    '<Controls />',
    '```',
    '````',
    '~~~tsx',
    '<Stories />',
    '<Meta title="Пример" />',
    '~~~',
  ].join('\n');
  const source = '<Source code={example} />';
  const content = [
    "import example from './missing.tsx?raw';",
    sample,
    source,
  ].join('\n');

  assert.equal(parsePage(content), [sample, source].join('\n'));
});

test('возвращает раздел фичи с подразделами и пропускает заголовки внутри кода', () => {
  const section = [
    '### Динамика',
    'Описание фичи.',
    '#### Пример',
    '~~~~md',
    '### Заголовок в коде',
    '~~~',
    '## Ещё один заголовок в коде',
    '~~~~',
  ].join('\n');
  const content = [
    '# Карточка',
    '```md',
    '### Динамика',
    '```',
    '## Варианты',
    section,
    '### Прогноз',
    'Описание прогноза.',
  ].join('\n');

  assert.equal(extractMarkdownSection(content, 'Динамика'), section);
  assert.equal(
    extractMarkdownSection(content, 'Прогноз'),
    '### Прогноз\nОписание прогноза.',
  );
  assert.equal(extractMarkdownSection(content, 'Заголовок в коде'), '');
});
