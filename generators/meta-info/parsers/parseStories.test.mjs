// Тест сборки примеров кода для MCP из .stories.tsx: подстановка
// getFuncAsString, getTypeAsString и переменных в шаблонных строках.
// Запуск: npm run meta:test
//
// Фикстуры — настоящие stories-файлы во временной папке: parseStories читает
// файл с диска. В шаблонах фикстур \${...} — текст stories, а ${...} —
// подстановка в самом тесте.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, it } from 'node:test';

// Node ESM требует расширение в относительном импорте, а парсер — .js-модуль
// eslint-disable-next-line import/extensions
import { parseStories } from './parseStories.js';

const STORIES = 'packages/storybook/src/stories/X/X.stories.tsx';
const TYPES = 'packages/ui-kit/src/components/X/types.ts';

const X_EXAMPLE = 'function XExample() {\n  return <X />;\n}';
const USE_HELPER = 'function useHelper() {}';
const X_PROPS = 'type XProps = { opened: boolean };';

const funcsMap = {
  [`${STORIES}$$$XExample`]: X_EXAMPLE,
  [`${STORIES}$$$useHelper`]: USE_HELPER,
  [`${STORIES}$$$TemplateExample`]: `const label = \`\${column}\`;`,
};
const typesMap = { [`${TYPES}$$$XProps`]: X_PROPS };

const IMPORTS = "import { X } from '@daisforge/ui';";

const dir = mkdtempSync(join(tmpdir(), 'meta-info-'));
after(() => rmSync(dir, { recursive: true, force: true }));

let fileIndex = 0;
function parseCode(content) {
  fileIndex += 1;
  const file = join(dir, `${fileIndex}.stories.tsx`);
  writeFileSync(file, content);
  const { stories } = parseStories(file, typesMap, funcsMap);
  assert.equal(stories.length, 1);
  return stories[0].code;
}

const sourceDocStory = `
export const Default: Story = {
  ...storySourceDoc({ code: code }),
};
`;

describe('parseStories: getFuncAsString в storySourceDoc', () => {
  it('подставляет многострочный вызов с запятой в конце', () => {
    const code = parseCode(`
const code = \`
${IMPORTS}

\${getFuncAsString(
  '${STORIES}',
  'XExample',
)}
\`;
${sourceDocStory}`);

    assert.equal(code, `${IMPORTS}\n\n${X_EXAMPLE}`);
  });

  it('подставляет однострочный вызов без запятой', () => {
    const code = parseCode(`
const code = \`
${IMPORTS}

\${getFuncAsString('${STORIES}', 'XExample')}
\`;
${sourceDocStory}`);

    assert.equal(code, `${IMPORTS}\n\n${X_EXAMPLE}`);
  });

  it('помечает ненайденную функцию, а не оставляет сырой вызов', () => {
    const code = parseCode(`
const code = \`\${getFuncAsString(
  '${STORIES}',
  'Missing',
)}\`;
${sourceDocStory}`);

    assert.match(code, /\[meta-info\] Missing не найдена/);
    assert.doesNotMatch(code, /getFuncAsString\(/);
  });

  it('не разбирает интерполяции внутри подставленного кода функции', () => {
    const code = parseCode(`
const column = \`не подставлять\`;

const code = \`\${getFuncAsString('${STORIES}', 'TemplateExample')}\`;
${sourceDocStory}`);

    assert.equal(code, funcsMap[`${STORIES}$$$TemplateExample`]);
  });
});

describe('parseStories: getTypeAsString', () => {
  it('подставляет многострочный вызов с запятой в конце', () => {
    const code = parseCode(`
const code = \`\${getTypeAsString(
  '${TYPES}',
  'XProps',
)}\`;
${sourceDocStory}`);

    assert.equal(code, X_PROPS);
  });

  it('с spaces = true оборачивает тип переносами строк', () => {
    const code = parseCode(`
const code = \`before\${getTypeAsString('${TYPES}', 'XProps', true)}after\`;
${sourceDocStory}`);

    assert.equal(code, `before\n${X_PROPS}\nafter`);
  });
});

describe('parseStories: переменные в шаблоне', () => {
  it('подставляет переменную, объявленную прямым вызовом getFuncAsString', () => {
    const code = parseCode(`
const helperSource = getFuncAsString(
  '${STORIES}',
  'useHelper',
);

const code = \`
\${helperSource}

\${getFuncAsString('${STORIES}', 'XExample')}
\`;
${sourceDocStory}`);

    assert.equal(code, `${USE_HELPER}\n\n${X_EXAMPLE}`);
  });

  it('резолвит интерполяции внутри подставленной шаблонной переменной', () => {
    const code = parseCode(`
const preCode = \`${IMPORTS}

\${getFuncAsString(
  '${STORIES}',
  'useHelper',
)}\`;

const code = \`
\${preCode}

\${getFuncAsString('${STORIES}', 'XExample')}
\`;
${sourceDocStory}`);

    assert.equal(code, `${IMPORTS}\n\n${USE_HELPER}\n\n${X_EXAMPLE}`);
  });

  it('не зацикливается на переменных, ссылающихся друг на друга', () => {
    const code = parseCode(`
const first = \`\${second}\`;
const second = \`\${first}\`;
const code = \`\${first}\`;
${sourceDocStory}`);

    assert.match(code, /^\$\{(first|second)\}$/);
  });
});

describe('parseStories: render: ИмяФункции', () => {
  it('берёт код функции из шаблона с многострочным вызовом', () => {
    const code = parseCode(`
const exampleCode = \`
${IMPORTS}

\${getFuncAsString(
  '${STORIES}',
  'XExample',
)}
\`;

export const Named: Story = {
  render: XExample,
};
`);

    assert.equal(code, `${IMPORTS}\n\n${X_EXAMPLE}`);
  });
});

describe('parseStories: meta', () => {
  function parseMeta(content) {
    fileIndex += 1;
    const file = join(dir, `${fileIndex}.stories.tsx`);
    writeFileSync(file, content);
    return parseStories(file, typesMap, funcsMap).meta;
  }

  it('берёт явный id из meta', () => {
    const meta = parseMeta(`
const meta: Meta<XProps> = {
  title: 'Atoms/Data Entry/X',
  id: 'atoms-data-entry-x-df',
  args: { id: 'field' },
};
export default meta;
`);

    assert.deepEqual(meta, {
      title: 'Atoms/Data Entry/X',
      category: 'Atoms/Data Entry',
      id: 'atoms-data-entry-x-df',
    });
  });

  it('не принимает id из вложенных объектов meta за id stories', () => {
    const meta = parseMeta(`
const meta: Meta<XProps> = {
  title: 'Organisms/X',
  args: {
    id: 'field',
  },
};
export default meta;

export const Default: Story = { args: { id: 'story' } };
`);

    assert.equal(meta.id, null);
  });
});

describe('parseStories: параметры из отдельного storySourceDoc', () => {
  it('для MCP выбирает короткий пример вместо полного кода демо', () => {
    const code = parseCode(`
const full = \`<FullDemo />\`;
const compact = \`<CompactExample />\`;
export const Default: Story = {
  ...storySourceDoc({ code: full, mcpCode: compact }),
  render: () => <FullDemo />,
};`);

    assert.equal(code, '<CompactExample />');
  });

  it('предпочитает код из переданных параметров чужому render', () => {
    const code = parseCode(`
const other = storySourceDoc({ code: wrongCode });
const wrongCode = \`<Wrong />\`;
const example = \`${IMPORTS}

<X />\`;
const docs = storySourceDoc(
  { code: example, previewSource: 'shown' },
  'all',
);
export const WithDocs: Story = {
  render: BasicStory.render,
  parameters: {
    ...('parameters' in docs ? docs.parameters : {}),
    custom: true,
  },
};`);

    assert.equal(code, `${IMPORTS}\n\n<X />`);
  });

  it('не берёт код соседнего вызова, если в параметрах есть только preCode', () => {
    const code = parseCode(`
const docs = storySourceDoc({ preCode: imports });
const other = storySourceDoc({ code: wrongCode });
const wrongCode = \`<Wrong />\`;
export const WithDocs: Story = {
  parameters: { ...docs.parameters },
  render: () => <Right />,
};`);

    assert.equal(code, '() => <Right />');
  });

  it('сохраняет авторский пример FiltersActions с кнопкой «Полезно знать»', () => {
    const file = new URL(
      '../../../packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx',
      import.meta.url,
    );
    const { stories } = parseStories(file, {}, {});
    const example = stories.find(
      (story) => story.exportName === 'WithUsefulKnowledge',
    );

    assert.match(example.code, /export function Example/);
    assert.match(example.code, /<FiltersActions\.UsefulKnowledgeButton/);
    assert.match(example.code, /contentId="my-tasks-list"/);
    assert.doesNotMatch(example.code, /\[meta-info\]/);
  });
});

describe('parseStories: объявления с типом функции', () => {
  it('сохраняет код простой группировки и имя истории, даже когда в типе есть стрелка', () => {
    const file = new URL(
      '../../../packages/storybook/src/stories/TableCanvas/TableCanvas.RowsGrouping/TableCanvas.rowsGrouping.stories.tsx',
      import.meta.url,
    );
    const { stories } = parseStories(file, {}, {});
    const example = stories.find((s) => s.exportName === 'SimpleTable');
    assert.ok(example);
    assert.equal(example.displayName, 'Простая группировка');
    assert.match(
      example.code,
      /const \[sourceRows\] = useState\(createRowsForGrouping\)/,
    );
    assert.match(example.code, /<TableCanvas/);
    assert.doesNotMatch(example.code, /MultipleFeaturesTable|\[meta-info\]/);
  });
});
