// Local experiment only. Keep the decoded SVG, the initial raster and its mutable canvas apart.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { PNG } = require('pngjs');
const root = process.env.TABLE_LAB_ROOT;
const files = fs.readdirSync(path.join(__dirname,'inputs'));
const chevronFile = files.find(name => name.startsWith('2d41') && name.endsWith('.svg'));
const chevron = fs.readFileSync(path.join(root, 'skeleton-matched-early', chevronFile), 'utf8');

function install({fault, method, chevron}) {
  const proto = CanvasRenderingContext2D.prototype;
  const draw = proto.drawImage;
  const sprites = new WeakMap();
  const ready = new Set();
  const visible = {};
  function tile(canvas, x, y, w, h) {
    const tile = document.createElement('canvas');
    tile.width = Math.ceil(x+w)-Math.floor(x);
    tile.height = Math.ceil(y+h)-Math.floor(y);
    draw.call(tile.getContext('2d'), canvas, -Math.floor(x), -Math.floor(y));
    return tile.toDataURL();
  }
  function damage(c) {
    // Both glyphs are controls. Only the triangle's rectangle models the reported mask.
    c.getContext('2d').clearRect(0,0,c.width/2,Math.ceil(c.height*11/14));
  }
  proto.drawImage = function(src,...args) {
    if(src instanceof HTMLImageElement && src.src.startsWith('data:image/svg+xml')) {
      const svg=decodeURIComponent(src.src.slice(src.src.indexOf(',')+1));
      const name=svg === chevron ? 'chevron' : svg.includes('M9.36813') ? 'triangle' : null;
      if(name && !this.canvas.isConnected && this.canvas.width === (name==='triangle'?14:24)) {
        draw.call(this,src,...args);
        const c=this.canvas;
        if(fault==='early') damage(c);
        const entry={name,img:src,first:c.toDataURL()};
        sprites.set(c,entry);
        createImageBitmap(c).then(bitmap=>{
          entry.bitmap=bitmap;
          if(fault==='late') damage(c);
          ready.add(name);
        });
        return;
      }
    }
    const rec=sprites.get(src);
    if(!rec?.bitmap || !this.canvas.matches?.('canvas[data-testid="data-grid-canvas"]'))
      return draw.call(this,src,...args);
    const selected=method==='bitmap'?rec.bitmap:method==='svg'?rec.img:src;
    draw.call(this,selected,...args);
    const [x,y,w,h]=args.slice(-4), m=this.getTransform();
    const box=[m.a*x+m.e,m.d*y+m.f,m.a*w,m.d*h];
    if(box[1]>=0 && box[1]+box[3]<this.canvas.height && !visible[rec.name]) {
      visible[rec.name]={box,first:rec.first,cached:src.toDataURL(),cell:tile(this.canvas,...box)};
    }
  };
  window.stageProbe={ready,visible};
}

async function main() {
  const b=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:['--disable-gpu']});
  const digest=url=>crypto.createHash('sha256').update(PNG.sync.read(Buffer.from(url.split(',')[1],'base64')).data).digest('hex');
  const report=[];
  try {
    for(const fault of ['none','early','late']) for(const method of ['canvas','bitmap','svg']) {
      const p=await b.newPage({viewport:{width:1476,height:897},deviceScaleFactor:1});
      await p.addInitScript(install,{fault,method,chevron});
      await p.goto('http://127.0.0.1:60740/skeleton/');
      await p.waitForFunction(()=>window.stageProbe.ready.size===2);
      await p.setViewportSize({width:1466,height:897});
      await p.waitForFunction(()=>Object.keys(window.stageProbe.visible).length===2);
      const records=await p.evaluate(()=>window.stageProbe.visible);
      for(const [name,r] of Object.entries(records)) {
        const row={name,fault,method,box:r.box,first:digest(r.first),cached:digest(r.cached),cell:digest(r.cell)};
        const base=report.find(i=>i.fault==='none' && i.method==='canvas' && i.name===name) || row;
        assert.deepEqual(row.box,base.box);
        row.firstOK=row.first===base.first;
        row.cachedOK=row.cached===base.cached;
        row.cellOK=row.cell===base.cell;
        report.push(row);
        console.log(name,fault,method,row.firstOK,row.cachedOK,row.cellOK);
      }
      await p.close();
    }
  }finally{await b.close();}
  fs.writeFileSync(path.join(root,'fork-raster-results','stage-ab.json'),JSON.stringify(report,null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
