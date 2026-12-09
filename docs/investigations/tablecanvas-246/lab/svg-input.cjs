// node svg-input.cjs. CHROME_156_PATH selects the browser binary.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { PNG } = require('pngjs');

const inputs = ['2d41bc55832b-24.svg','51060c462757-14.svg'].map((file, i) => {
  const sprite = PNG.sync.read(fs.readFileSync(path.join(__dirname, '../evidence', (i + 1) + '-sprite.png')));
  return { file, size: sprite.width, svg: fs.readFileSync(path.join(__dirname, 'inputs', file), 'utf8'),
    reference: Array.from(sprite.data.filter((_, n) => n % 4 === 3)) };
});

async function examine({file, svg, size, reference}) {
  const uri = text => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(text);
  const original = svg.match(/\sd="([^"]+)"/)[1];
  async function raster(url) {
    const image = new Image();
    image.src = url;
    try { await image.decode(); } catch (e) { return {error: e.name}; }
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, size, size);
    return { alpha: ctx.getImageData(0, 0, size, size).data.filter((_, i) => i % 4 === 3) };
  }
  const difference = (a,b) => a.reduce((n,v,i) => n + (v !== b[i]), 0);
  const full = (await raster(uri(svg))).alpha;
  const cases = [];
  for (const [kind, url] of [
    ['inline',uri(svg)], ['large-inline',uri(svg.replace('</svg>','<desc>'+'x'.repeat(1024*1024)+'</desc></svg>'))],
    ['cut-inline',uri(svg.slice(0,svg.indexOf(original)+Math.floor(original.length/2)))],
    ['http-complete', '/slow/'+file], ['http-truncated-xml', '/cut/'+file],
    ['http-short-path-valid-xml','/short/'+file]
  ]) {
    const result = await raster(url);
    cases.push({kind, urlLength:url.length, ...result.error ? {error:result.error} :
      {diffFromFull:difference(result.alpha,full),diffFromReported:difference(result.alpha,reference)}});
  }
  // Shortened commands can still be accepted when the enclosing XML is valid.
  let decoded=0, exact=0, changed=0, best=null;
  for(let n=1;n<original.length;n++) {
    const r=await raster(uri(svg.replace('d="'+original+'"','d="'+original.slice(0,n)+'"')));
    if(!r.alpha) continue;
    decoded++;
    if(difference(r.alpha,full))changed++;
    const diff=difference(r.alpha,reference);
    if(!diff)exact++;
    if(!best||diff<best.diff)best={n,diff};
  }
  return {file, pathLength:original.length, cases, prefixes:{decoded,changed,exact,best}};
}

async function main() {
  const server=http.createServer((req,res)=>{
    const [,mode,file]=req.url.split('/');
    const input=inputs.find(v=>v.file===file);
    if(!input){res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>SVG test</title>');return;}
    const {svg}=input, d=svg.match(/\sd="([^"]+)"/)[1], half=Math.floor(d.length/2);
    const split=svg.indexOf(d)+half;
    res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'no-store'});
    if(mode==='short')res.end(svg.replace('d="'+d+'"','d="'+d.slice(0,half)+'"'));
    else if(mode==='cut')res.end(svg.slice(0,split));
    else {res.write(svg.slice(0,split));setTimeout(()=>res.end(svg.slice(split)),120);}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const results=[];
  try {
    for(const mode of ['software','hardware']){
      const browser=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:mode==='software'?['--disable-gpu','--disable-accelerated-2d-canvas']:['--enable-gpu','--use-angle=d3d11']});
      try{
        const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port);
        const gpu=(await(await browser.newBrowserCDPSession()).send('SystemInfo.getInfo')).gpu;
        for(const input of inputs){
          const result=await page.evaluate(examine,input);
          results.push({mode,version:browser.version(),canvas2d:gpu.featureStatus['2d_canvas'],svgSha256:crypto.createHash('sha256').update(input.svg).digest('hex'),...result});
          console.log(mode,input.file,result.prefixes,result.cases);
        }
      }finally{await browser.close();}
    }
  }finally{server.close();}
  fs.writeFileSync(path.join(__dirname,'svg-input.json'),JSON.stringify(results,null,2)+'\n');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
