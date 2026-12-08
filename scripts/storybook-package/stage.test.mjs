import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterEach, describe, expect, it } from 'vitest';

const STAGE = fileURLToPath(new URL('./stage.mjs', import.meta.url));
/** Тот же корень, что вычисляет stage.mjs, — путь «сборочной машины». */
const REPO_ROOT = path.resolve(path.dirname(STAGE), '../..');

const tmpDirs = [];
const makeTmp = (files = {}) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stage-test-'));
  tmpDirs.push(dir);
  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
  return dir;
};

afterEach(() => {
  while (tmpDirs.length) {
    fs.rmSync(tmpDirs.pop(), { recursive: true, force: true });
  }
});

/** Мини-статика Storybook с относительной базой. */
const makeStorybook = (files = {}) =>
  makeTmp({
    'index.html': `window['STORYBOOK_FRAMEWORK'] = "@storybook/react-vite";`,
    'iframe.html': '<script src="./assets/iframe.js"></script>',
    'index.json': JSON.stringify({ v: 4, entries: {} }),
    ...files,
  });

/** stage.mjs выполняется при импорте, поэтому запускаем его процессом. */
const stage = (storybookDir) => {
  const outDir = path.join(makeTmp(), 'package');
  const result = spawnSync(process.execPath, [STAGE], {
    env: { ...process.env, STORYBOOK_DIR: storybookDir, OUT_DIR: outDir },
    encoding: 'utf8',
  });
  return { ...result, outDir };
};

describe('stage', () => {
  it('собирает пакет из статики без путей сборки, без source maps', () => {
    const { status, stderr, outDir } = stage(
      makeStorybook({
        // В пакет source maps не попадают, поэтому и не проверяются.
        'assets/iframe.js.map': JSON.stringify({ sources: [REPO_ROOT] }),
      }),
    );

    expect(stderr).toBe('');
    expect(status).toBe(0);
    expect(
      fs.readFileSync(path.join(outDir, 'static', 'index.html'), 'utf8'),
    ).toContain('"@storybook/react-vite"');
    expect(
      fs.existsSync(path.join(outDir, 'static', 'assets', 'iframe.js.map')),
    ).toBe(false);
  });

  it('не собирает пакет, если в статике остался путь репозитория', () => {
    const { status, stderr, outDir } = stage(
      makeStorybook({
        'index.html': [
          '<script>',
          `window['STORYBOOK_FRAMEWORK'] = "${REPO_ROOT}/node_modules/@storybook/react-vite";`,
          '</script>',
        ].join('\n'),
      }),
    );

    expect(status).toBe(1);
    expect(stderr).toContain(`остался путь сборки ${REPO_ROOT}`);
    expect(stderr).toContain('index.html:2:');
    expect(fs.existsSync(outDir)).toBe(false);
  });
});
