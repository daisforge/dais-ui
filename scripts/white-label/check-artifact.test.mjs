import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterEach, describe, expect, it } from 'vitest';

import { BrandError } from './brand.mjs';
import { checkArtifact } from './check-artifact.mjs';

const SCRIPT = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  'check-artifact.mjs',
);

const tmpDirs = [];
const makeTmp = (files) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-artifact-test-'));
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

describe('checkArtifact', () => {
  it('не меняет проверяемый каталог', () => {
    const dir = makeTmp({
      'index.mjs':
        "import '@daisforge/ui';\n//# sourceMappingURL=index.mjs.map\n",
      'index.mjs.map': '{}',
    });

    expect(checkArtifact(dir)).toEqual([]);
    expect(fs.readFileSync(path.join(dir, 'index.mjs'), 'utf8')).toContain(
      '@daisforge/ui',
    );
    expect(fs.existsSync(path.join(dir, 'index.mjs.map'))).toBe(true);
  });

  it('возвращает остатки бренда', () => {
    const dir = makeTmp({ 'a.js': 'title:"DAIS UI"' });
    expect(checkArtifact(dir)).toEqual(['a.js:1: title:"DAIS UI"']);
  });

  it('бросает BrandError, если каталога нет', () => {
    expect(() =>
      checkArtifact(path.join(os.tmpdir(), 'no-such-dir-check')),
    ).toThrowError(BrandError);
  });
});

describe('CLI', () => {
  const run = (args) =>
    execFileSync(process.execPath, [SCRIPT, ...args], {
      env: { PATH: process.env.PATH },
      encoding: 'utf8',
      stdio: 'pipe',
    });

  it('проходит без имён в окружении, если бренд переименовывается', () => {
    const dir = makeTmp({ 'a.js': "import '@daisforge/ui';" });
    expect(run([dir])).toContain('бренд переименовывается полностью');
  });

  it('--ignore пропускает базовый путь превью, но не бренд рядом с ним', () => {
    const base = '/dais-ui/pr-preview/pr-1/';
    const clean = makeTmp({ 'index.html': `<script src="${base}a.js">` });
    expect(run(['--ignore', base, clean])).toContain(
      'бренд переименовывается полностью',
    );

    const dirty = makeTmp({
      'index.html': `<script src="${base}a.js">DAIS UI</script>`,
    });
    expect(() => run(['--ignore', base, dirty])).toThrowError(/DAIS UI/);
  });

  it('падает с кодом 1 и списком строк, если бренд остался хотя бы в одном каталоге', () => {
    const clean = makeTmp({ 'a.js': "import '@daisforge/ui';" });
    const dirty = makeTmp({ 'b.js': 'title:"DAIS UI"' });
    let error;
    try {
      run([clean, dirty]);
    } catch (e) {
      error = e;
    }
    expect(error?.status).toBe(1);
    expect(error?.stderr).toContain('b.js:1: title:"DAIS UI"');
    expect(error?.stderr).toContain('createReplacements');
  });
});
