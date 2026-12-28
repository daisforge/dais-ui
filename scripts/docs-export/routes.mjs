// Проверяет ссылки по локальному индексу обычной сборки Storybook без запуска сервера.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

import { resolveComponent } from '../../generators/meta-info/parsers/resolveComponent.js';

export function storybookEntries(root) {
  const require = createRequire(import.meta.url);
  const pkg = require.resolve('storybook/package.json');
  const cli = path.resolve(
    path.dirname(pkg),
    require('storybook/package.json').bin,
  );
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-index-'));
  const output = path.join(dir, 'index.json');
  try {
    execFileSync(
      process.execPath,
      [
        cli,
        'index',
        '--disable-telemetry',
        '--quiet',
        '-c',
        'packages/storybook/.storybook',
        '-o',
        output,
      ],
      {
        cwd: root,
        stdio: 'inherit',
        env: {
          ...process.env,
          NODE_ENV: 'production',
          STORYBOOK_SCREENSHOT_TEST: '0',
          npm_config_offline: 'true',
        },
      },
    );
    return Object.values(JSON.parse(fs.readFileSync(output, 'utf8')).entries);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Когда у раздела несколько MDX, выбираем основную страницу явно, независимо от порядка файлов.
const primary = new Map([
  ['TableContract', 'Docs.frontend.mdx'],
  ['Table/selecting', 'Table.selectingRow.mdx'],
]);

export function resolveRoutes({ components, pages }, entries, config, root) {
  const routes = new Set(entries.map(({ type, id }) => `/${type}/${id}`));
  const docs = entries.filter((e) => e.type === 'docs');
  const base = path.join(root, config.storiesBase);
  function check(item, label, files) {
    if (item.storybookUrl === null) return;
    const route = new URL(
      item.storybookUrl,
      'https://example.invalid',
    ).searchParams.get('path');
    if (route?.startsWith('/docs/') && routes.has(route)) return;
    const candidates = files().filter(
      (file) =>
        !primary.has(label) || path.basename(file) === primary.get(label),
    );
    const matches = docs.filter((e) =>
      candidates.includes(path.resolve(root, e.importPath)),
    );
    if (matches.length !== 1) {
      throw new Error(
        `Проверьте страницу Storybook для ${label} — найдено совпадений ${
          matches.length
        }`,
      );
    }
    item.storybookUrl = `/?path=/docs/${matches[0].id}`;
  }
  for (const [name, component] of Object.entries(components)) {
    const entry = config.components.find((c) => (c.name ?? c) === name);
    let resolved;
    const source = () => {
      resolved ??= resolveComponent(entry, base);
      return resolved;
    };
    check(component, name, () => source().docsMdx);
    for (const [key, feature] of Object.entries(component.features)) {
      check(
        feature,
        `${name}/${key}`,
        () => source().features.find((f) => f.name === key)?.docsMdx ?? [],
      );
    }
  }
  for (const [title, page] of Object.entries(pages)) {
    check(page, title, () =>
      config.pages
        .filter((p) => p.title === title)
        .map((p) => path.join(root, p.mdx)),
    );
  }
  return [...routes].sort();
}

// Независимая сверка по файлам Storybook замечает даже целиком пропущенное объявление.
// Три интерактивных проверки группировки повторяют SimpleTable и не имеют своего примера.
const groupingChecks = new Set([
  'ConfirmWide',
  'ConfirmNarrow',
  'ConfirmNarrowStacked',
]);
export function missingStories(components, entries, config, root) {
  const indexed = new Map();
  for (const entry of entries) {
    if (entry.type === 'story' && entry.exportName) {
      const file = path.resolve(root, entry.importPath);
      if (!indexed.has(file)) indexed.set(file, []);
      indexed.get(file).push(entry.exportName);
    }
  }
  const base = path.join(root, config.storiesBase);
  const missing = [];
  function compare(owner, files, stories) {
    // Имена могут совпадать у историй из разных файлов одного раздела.
    const names = stories.map((s) => s.exportName);
    for (const file of files) {
      for (const name of indexed.get(file) ?? []) {
        const position = names.indexOf(name);
        if (position >= 0) names.splice(position, 1);
        else if (
          owner !== 'TableCanvas/RowsGrouping' ||
          !groupingChecks.has(name)
        )
          missing.push(`${owner}/${name}`);
      }
    }
  }
  for (const entry of config.components) {
    const name = entry.name ?? entry;
    const c = components[name];
    if (c && fs.existsSync(path.join(base, name))) {
      const resolved = resolveComponent(entry, base);
      if (!entry.examples?.length)
        compare(name, resolved.storyFiles, c.stories);
      for (const feature of resolved.features ?? []) {
        if (!feature.examples?.length)
          compare(
            `${name}/${feature.name}`,
            feature.storyFiles,
            c.features[feature.name]?.stories ?? [],
          );
      }
    }
  }
  return missing;
}
