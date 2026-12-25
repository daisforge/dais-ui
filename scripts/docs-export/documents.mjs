// Читает MDX и готовит метаданные компонентов для переноса между проектами.
import fs from 'node:fs';
import path from 'node:path';

// В шапках справочника встречаются строки, флаги и плоские списки.
// Не угадываем типы дат и версий и не пропускаем неизвестную разметку.
export function parseDocument(text, source) {
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(
    text.replace(/\r\n?/g, '\n'),
  );
  if (!match || !match[2].trim())
    throw new Error(`${source} — нет шапки или текста`);
  const fields = {};
  let list;
  for (const line of match[1].split('\n')) {
    if (!line.trim()) continue;
    const item = /^\s+-\s+(.+)$/.exec(line);
    if (item && list) {
      list.push(item[1].trim());
      continue;
    }
    const field = /^([a-zA-Z]\w*):\s*(.*?)\s*$/.exec(line);
    if (!field || Object.hasOwn(fields, field[1])) {
      throw new Error(`${source} — проверьте поле ${line}`);
    }
    const [, name, value] = field;
    list = undefined;
    if (['tags', 'related'].includes(name)) {
      if (value && value !== '[]')
        throw new Error(`${source} — ожидался список ${name}`);
      fields[name] = [];
      if (!value) list = fields[name];
    } else if (value.startsWith('"')) {
      fields[name] = JSON.parse(value);
    } else if (/^has[A-Z]/.test(name) && /^(true|false)$/.test(value)) {
      fields[name] = value === 'true';
    } else {
      if (!value || /^[>|'[\]{}]/.test(value))
        throw new Error(`${source} — проверьте поле ${name}`);
      fields[name] = value;
    }
  }
  for (const key of [
    'id',
    'title',
    'type',
    'version',
    'status',
    'lastUpdated',
  ]) {
    if (!fields[key]?.trim()) throw new Error(`${source} — нет поля ${key}`);
  }
  return { tags: [], related: [], ...fields, source, content: match[2].trim() };
}

export function readDocuments(root, directory, suffix) {
  const ids = new Set();
  const files = fs
    .readdirSync(path.join(root, directory), { recursive: true })
    .filter((name) => name.endsWith(suffix))
    .map((name) => name.split(path.sep).join('/'))
    .sort();
  if (!files.length) throw new Error(`Нет документов в ${directory}`);
  return files.map((name) => {
    const source = `${directory}/${name}`;
    const doc = parseDocument(
      fs.readFileSync(path.join(root, source), 'utf8'),
      source,
    );
    if (ids.has(doc.id)) throw new Error(`${source} — повтор id ${doc.id}`);
    ids.add(doc.id);
    return doc;
  });
}

// Адрес конкретной установки задаёт потребитель. Путь сохраняется с исходным кодированием.
export function relativeStories(meta, base) {
  if (!base) throw new Error('Не задан storybookBaseUrl');
  const { components, pages } = meta;
  return JSON.parse(JSON.stringify({ components, pages }).replaceAll(base, ''));
}

// Диагностика парсера Storybook не должна стать примером кода у потребителя.
export function collectStoryWarnings(components) {
  const skipped = [];
  function filter(owner, item) {
    item.stories = item.stories.filter(({ code, exportName }) => {
      if (code?.trim() && !code.includes('[meta-info]')) return true;
      skipped.push([owner, exportName].join('/'));
      return false;
    });
  }
  for (const [name, component] of Object.entries(components)) {
    filter(name, component);
    for (const [key, feature] of Object.entries(component.features)) {
      filter([name, key].join('/'), feature);
    }
  }
  return skipped;
}

export function publicApi(index, version) {
  if (index.libVersion !== version || !Object.keys(index.components).length) {
    throw new Error('Обновите индекс командой npm run mcp:build-index');
  }
  return Object.fromEntries(
    Object.entries(index.components).map(([name, entry]) => {
      if (entry.error) throw new Error(`Ошибка индекса для ${name}`);
      const { importPath, propsTypeName, props, inheritedProps } = entry;
      return [name, { importPath, propsTypeName, props, inheritedProps }];
    }),
  );
}
