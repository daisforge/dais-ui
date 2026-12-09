// Из корня репозитория: node docs/investigations/tablecanvas-246/browser.cjs
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

function observe(inject) {
  const draw = CanvasRenderingContext2D.prototype.drawImage;
  const sprites = new WeakMap();
  window.iconSamples = {};
  CanvasRenderingContext2D.prototype.drawImage = function (source, ...args) {
    const result = draw.call(this, source, ...args);
    let kind = sprites.get(source);
    if (
      source instanceof HTMLImageElement &&
      source.src.startsWith('data:image/svg+xml')
    ) {
      // Сигнатуры двух path нужны только для выбора глифа в этом эксперименте.
      if (source.src.includes('M9.36813')) kind = 'badge';
      if (source.src.includes('M7.96967')) kind = 'chevron';
      if (
        kind &&
        !this.canvas.isConnected &&
        this.canvas.width === this.canvas.height
      ) {
        sprites.set(this.canvas, kind);
        if (inject)
          this.clearRect(
            0,
            0,
            this.canvas.width / 2,
            (this.canvas.height * 11) / 14,
          );
      }
    }
    if (
      kind &&
      !window.iconSamples[kind] &&
      this.canvas.matches?.('[data-testid="data-grid-canvas"]')
    ) {
      const [x, y, w, h] = args.slice(-4),
        m = this.getTransform();
      const left = Math.floor(m.a * x + m.e),
        top = Math.floor(m.d * y + m.f);
      const pixels = this.getImageData(
        left,
        top,
        Math.ceil(w * m.a),
        Math.ceil(h * m.d),
      );
      window.iconSamples[kind] = {
        source: source.constructor.name,
        box: [left, top, w, h],
        rgba: Array.from(pixels.data),
      };
    }
    return result;
  };
}

async function main() {
  const root = path.resolve(__dirname, '../../..');
  const build = await esbuild.build({
    absWorkingDir: root,
    entryPoints: [path.join(__dirname, 'fixture.tsx')],
    bundle: true,
    jsx: 'automatic',
    tsconfig: path.join(root, 'tsconfig.base.json'),
    outdir: 'out',
    write: false,
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta.env.DEV': 'false',
      'process.env': '{}',
    },
    loader: Object.fromEntries(
      ['svg', 'ttf', 'woff', 'woff2', 'png', 'webp'].map((ext) => [
        '.' + ext,
        'dataurl',
      ]),
    ),
  });
  const assets = new Map(
    build.outputFiles.map((f) => ['/' + path.basename(f.path), f.contents]),
  );
  const server = http.createServer((req, res) => {
    if (req.url === '/')
      return res.end(
        '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/fixture.css"><div id="root"></div><div id="portal"></div><script src="/fixture.js"></script>',
      );
    if (!assets.has(req.url)) return res.writeHead(404).end();
    res
      .writeHead(200, {
        'Content-Type': req.url.endsWith('.js')
          ? 'text/javascript'
          : 'text/css',
      })
      .end(assets.get(req.url));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CHROME_PATH || undefined,
      args: ['--disable-gpu'],
    });
    const samples = [];
    for (const inject of [false, true]) {
      const page = await browser.newPage({
        viewport: { width: 1250, height: 800 },
        deviceScaleFactor: 1,
      });
      await page.addInitScript(observe, inject);
      await page.goto('http://127.0.0.1:' + server.address().port);
      await page.waitForFunction(
        () => window.iconSamples.badge && window.iconSamples.chevron,
      );
      samples.push(await page.evaluate(() => window.iconSamples));
      await page.close();
    }
    for (const kind of ['badge', 'chevron']) {
      const normal = samples[0][kind],
        damaged = samples[1][kind];
      const difference = normal.rgba.filter(
        (v, i) => v !== damaged.rgba[i],
      ).length;
      console.log(
        kind,
        normal.source,
        'различающихся каналов RGBA:',
        difference,
      );
      assert.deepEqual(normal.box, damaged.box);
      assert.equal(normal.source, 'HTMLImageElement');
      assert.equal(difference, 0);
    }
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
