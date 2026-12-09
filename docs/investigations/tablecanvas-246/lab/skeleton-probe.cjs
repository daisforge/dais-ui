const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { PNG } = require('pngjs');
const [out, mode = 'early', count = '30', peer = ''] = process.argv.slice(2);
const digest = data => crypto.createHash('sha256').update(data).digest('hex');
const alpha = png => PNG.sync.read(png).data.filter((_, i) => i % 4 === 3);
const buf = url => Buffer.from(url.split(',')[1], 'base64');
const reference = [1, 2].map(n => alpha(fs.readFileSync(path.join(__dirname, '../evidence', n + '-sprite.png'))));

function install(mode) {
  const proto = CanvasRenderingContext2D.prototype;
  const draw = proto.drawImage, gradient = proto.createLinearGradient;
  const sprites = new Map();
  const grid = 'canvas[data-testid="data-grid-canvas"]';
  let gradients = 0, firstGradient = null, lastGradient = null;
  proto.createLinearGradient = function (...args) {
    if (this.canvas.matches?.(grid) && this.canvas.closest('[data-loading="true"]')) {
      gradients++;
      lastGradient = performance.now();
      firstGradient ??= lastGradient;
    }
    return gradient.apply(this, args);
  };
  function crop(canvas, x, y, w, h) {
    const tile = document.createElement('canvas');
    tile.width = Math.ceil(x + w) - Math.floor(x);
    tile.height = Math.ceil(y + h) - Math.floor(y);
    draw.call(tile.getContext('2d'), canvas, -Math.floor(x), -Math.floor(y));
    return tile.toDataURL();
  }
  proto.drawImage = function (src, ...args) {
    const result = draw.call(this, src, ...args);
    const target = this.canvas;
    if (src instanceof HTMLImageElement && [14, 24].includes(target.width) &&
      target.height === target.width && src.src.startsWith('data:image/svg+xml')) {
      const svg = src.src.includes(';base64,') ? atob(src.src.split(',')[1]) : decodeURIComponent(src.src.slice(src.src.indexOf(',') + 1));
      sprites.set(target, { svg, at: performance.now(), fonts: document.fonts.status,
        natural: [src.naturalWidth, src.naturalHeight], args, size: target.width,
        first: mode === 'early' ? target.toDataURL() : null, uses: 0 });
    }
    const rec = sprites.get(src);
    if (rec && target.matches?.(grid) && args.length === 4 && target.closest('[data-probe-table="1"]')) rec.peerUses = (rec.peerUses ?? 0) + 1;
    if (rec && target.matches?.(grid) && args.length === 4 && target.closest('[data-probe-table="0"]')) {
      rec.uses++;
      if (!rec.box) {
        const [x,y,w,h] = args, m = this.getTransform();
        rec.box = [m.a*x+m.e,m.d*y+m.f,m.a*w,m.d*h];
        rec.grid = target;
        if (mode === 'early') rec.firstCell = crop(target, ...rec.box);
      }
    }
    return result;
  };
  window.skeletonProbe = {
    ready: () => [14,24].every(size => [...sprites.values()].some(r => r.size === size && r.uses)),
    sample: () => {
      const canvas = document.querySelector(grid), rect = canvas.getBoundingClientRect();
      return { gradients, firstGradient, lastGradient, peerDraws:[...sprites.values()].reduce((n,r)=>n+(r.peerUses??0),0), readyAt: performance.getEntriesByName('rows-ready')[0]?.startTime,
        dpr: devicePixelRatio, zoom: getComputedStyle(document.documentElement).zoom, fonts: document.fonts.status,
        viewport: [innerWidth, innerHeight], rect: [rect.x,rect.y,rect.width,rect.height],
        backing: [canvas.width,canvas.height], icons: [...sprites].filter(([,r]) => r.uses).map(([src,r]) => {
          const {grid, ...fields} = r;
          return {...fields, later: src.toDataURL(), cell: crop(grid,...r.box)};
        }) };
    }
  };
}
async function main() {
  fs.mkdirSync(out,{recursive:true});
  const browser = await chromium.launch({executablePath: process.env.SKELETON_BROWSER || process.env.CHROME_PATH,
    headless: false, args:['--enable-gpu','--use-angle=d3d11']});
  try {
    const gpu = (await (await browser.newBrowserCDPSession()).send('SystemInfo.getInfo')).gpu;
    const report = {mode, peer, browser: browser.version(), gpu:gpu.devices.map(d => d.deviceString), features:gpu.featureStatus, runs:[]};
    const context = await browser.newContext({deviceScaleFactor:1, viewport:{width:1476,height:897}});
    await context.addInitScript(install,mode);
    const p = await context.newPage();
    p.on('pageerror', e => console.error(e));
    const known = new Map();
    for (let i=0; i<Number(count); i++) {
      if (i === Math.floor(Number(count)/2)) await p.setViewportSize({width:1429,height:897});
      if (i === 0) await p.goto('http://127.0.0.1:60740/skeleton/?peer='+encodeURIComponent(peer));
      else await p.reload();
      await p.waitForFunction(() => window.skeletonProbe.ready(), null, {timeout:12000});
      await p.waitForTimeout(100);
      const sample = await p.evaluate(() => window.skeletonProbe.sample());
      assert.ok(sample.gradients && sample.firstGradient < sample.readyAt, 'No skeleton paint before data');
      assert.equal(sample.dpr,1);
      assert.equal(Number(sample.zoom),1);
      assert.equal(sample.fonts,'loaded');
      if (peer) assert.ok(sample.peerDraws, 'Peer did not draw');
      const flags = [];
      for (const icon of sample.icons) {
        const key = digest(icon.svg).slice(0,12)+'-'+icon.size;
        const later = alpha(buf(icon.later));
        const first = icon.first && alpha(buf(icon.first));
        const ref = reference.find(mask => mask.length === later.length);
        const hash = digest(later);
        icon.key = key;
        icon.maskHash = hash;
        icon.reportedAlphaDifference = [...ref].filter((a,j) => a !== later[j]).length;
        if (later.equals(ref)) flags.push('reported mask '+key);
        if (first && !first.equals(later)) flags.push('sprite changed '+key);
        if (known.has(key) && known.get(key)!==hash) flags.push('different from previous loads '+key);
        if (peer !== 'shared' && (icon.at < sample.readyAt || icon.fonts!=='loaded')) flags.push('unexpected timing '+key);
        const file = path.join(out,key);
        fs.writeFileSync(file+'.svg',icon.svg);
        delete icon.svg;
        for (const field of ['first','later','firstCell','cell']) {
          if (!icon[field]) continue;
          const bytes = buf(icon[field]);
          const filename = path.basename(file)+'-'+field+'-'+digest(bytes).slice(0,12)+'.png';
          if (!fs.existsSync(path.join(out,filename))) fs.writeFileSync(path.join(out,filename),bytes);
          icon[field] = filename;
        }
        known.set(key,hash);
      }
      report.runs.push({...sample,flags});
      fs.writeFileSync(path.join(out,'runs.json'),JSON.stringify(report,null,2));
      if ((i+1)%10===0 || flags.length || i===0) console.log(mode,i+1,sample.rect,sample.icons.map(r=>[r.size,r.key,r.reportedAlphaDifference]),flags);
      if (flags.length) { await p.screenshot({path:path.join(out,'flagged.png')}); break; }
    }
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
