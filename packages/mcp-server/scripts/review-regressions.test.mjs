import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

import { buildUsageExamples } from '../dist/indexer/collectUsageExamples.js';
import { discoverComponents } from '../dist/indexer/discoverComponents.js';
import { getDenylistMap } from '../dist/indexer/htmlAttributeDenylist.js';
import { parseComponent } from '../dist/indexer/parseComponent.js';
import {
  getProject,
  REPO_ROOT,
  UI_KIT_SRC,
} from '../dist/indexer/tsProject.js';
import { getComponent } from '../dist/tools/getComponent.js';
import { getComponentProps } from '../dist/tools/getComponentProps.js';

const index = JSON.parse(
  fs.readFileSync(
    new URL('../data/component-index.json', import.meta.url),
    'utf8',
  ),
);

function checkKpiProps(runtimeIndex) {
  const { propVariants, props } = getComponentProps(runtimeIndex, {
    name: 'KpiCard',
  });
  assert.equal(props.find(({ name }) => name === 'title')?.required, false);
  assert.equal(propVariants?.length, 2);
  const pending = propVariants.find((branch) => branch.includes('loadState:'));
  const ready = propVariants.find((branch) => branch.includes('loadState?:'));
  assert.match(pending, /title\?: string(?: \| undefined)?;/);
  assert.match(pending, /"error"/);
  assert.match(pending, /"loading"/);
  assert.match(pending, /value\?: /);
  assert.match(ready, /title: string;/);
  assert.match(ready, /value: /);
  assert.equal(props.find(({ name }) => name === 'className')?.required, false);
}

test('KpiCard сохраняет заголовок во всех ветвях публичного контракта', () => {
  const entry = discoverComponents().find(({ name }) => name === 'KpiCard');
  assert.ok(entry);
  getDenylistMap();
  const parsed = parseComponent(entry);
  assert.equal(parsed.error, undefined);
  const component = {
    ...index.components.KpiCard,
    props: parsed.props,
    propVariants: parsed.propVariants,
  };
  checkKpiProps({ ...index, components: { KpiCard: component } });
});

test('соседняя ветвь не раскрывает одноимённый унаследованный атрибут DOM', () => {
  const name = 'UnionDomProbe';
  const dir = `${UI_KIT_SRC}/components/${name}`;
  const barrelPath = `${dir}/index.ts`;
  const source = getProject().createSourceFile(
    barrelPath,
    `
      import type { HTMLAttributes } from 'react';
      type DomProps = Pick<HTMLAttributes<HTMLElement>, 'id' | 'title'>;
      export type UnionDomProbeProps =
        | ({ mode: 'custom'; title: string } & Omit<DomProps, 'title'>)
        | ({ mode: 'native' } & DomProps);
      export function UnionDomProbe(props: UnionDomProbeProps) { return null; }
    `,
  );

  try {
    const parsed = parseComponent({
      name,
      dir,
      group: 'components',
      barrelPath,
      folderName: name,
    });
    assert.equal(parsed.error, undefined);
    const { propVariants, props } = parsed;
    const custom = propVariants.find((branch) => branch.includes('"custom"'));
    const native = propVariants.find((branch) => branch.includes('"native"'));
    assert.match(custom, /title: string/);
    assert.doesNotMatch(native, /title/);
    assert.ok(props.every((prop) => prop.name !== 'id'));
  } finally {
    source.forget();
  }
});

test('индекс содержит актуальные ветви KpiCard', () => {
  checkKpiProps(index);
});

test('пути найденных примеров записаны с прямыми слешами', () => {
  const examples = buildUsageExamples(['Button']).get('Button');
  assert.ok(examples?.length);
  for (const example of examples) {
    assert.match(example.sourceFile, /^(packages|apps)\//);
    assert.doesNotMatch(example.sourceFile, /\\/);
    assert.ok(fs.existsSync(`${REPO_ROOT}/${example.sourceFile}`));
  }
});

test('карточка предлагает только доступные разделы документации', () => {
  const table = index.components.TableCanvas;
  assert.ok(table.docs);
  assert.equal(table.apiDocs, undefined);
  const { name } = table;
  const docsHint = '; get_documentation({name}) — Docs';
  const apiHint = '; get_documentation({name, section: "api"}) — описание API';

  const getNextSteps = (docs, apiDocs) =>
    getComponent(
      { ...index, components: { [name]: { ...table, docs, apiDocs } } },
      { name },
    ).nextSteps;

  const base = getNextSteps(undefined, undefined);
  assert.match(base, /^get_component_props\(/);
  assert.match(base, /get_component_examples\(/);
  assert.match(base, /list_features\(/);
  assert.doesNotMatch(base, /get_documentation/);
  assert.equal(getComponent(index, { name }).nextSteps, base + docsHint);
  assert.equal(getNextSteps(table.docs, 'API'), base + docsHint + apiHint);
  assert.equal(getNextSteps(undefined, 'API'), base + apiHint);
});
