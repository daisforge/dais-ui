const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {chromium} = require('playwright');
const {PNG} = require('pngjs');
const root = process.env.TABLE_LAB_ROOT;
const out = path.join(root,'fork-raster-results');
fs.mkdirSync(out,{recursive:true});
const data = path.join(__dirname,'inputs');
const icons = [
  {name:'triangle',size:14,key:'51060',bad:'2'},
  {name:'chevron',size:24,key:'2d41',bad:'1'}
].map(i=>({...i,svg:fs.readFileSync(path.join(data, fs.readdirSync(data).find(f=>f.startsWith(i.key)&&f.endsWith('.svg'))),'utf8')}));
const pixels = bytes => PNG.sync.read(bytes).data.filter((_,i)=> i%4===3);
const references = new Map(icons.map(i=>[i.name,pixels(fs.readFileSync(path.join(__dirname,'../evidence',i.bad+'-sprite.png')))]));
function install() {
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  const records = new Map();
  CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
    const r=draw.call(this,src,...args);
    if(src instanceof HTMLImageElement && [14,24].includes(this.canvas.width) && src.src.startsWith('data:image/svg+xml')) {
      records.set(this.canvas,{svg:decodeURIComponent(src.src.split(',').slice(1).join(',')),uses:0,first:this.canvas.toDataURL()});
    }
    if(records.has(src) && this.canvas.matches?.('canvas[data-testid="data-grid-canvas"]')) records.get(src).uses++;
    return r;
  };
  window.sources=()=>[...records].filter(([,v])=>v.uses).map(([c,v])=>({...v,later:c.toDataURL()}));
}
async function replay({svg,size,shape,priming}) {
  const url = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  const image = new Image();
  image.src=url;
  await image.decode();
  function surface() {
    const c=document.createElement('canvas');
    c.width=c.height=size;
    return [c,c.getContext('2d',{willReadFrequently:shape==='readback'})];
  }
  if(priming){
    const [,ctx]=surface();
    ctx.beginPath();
    ctx.rect(size/2,0,size/2,size);
    ctx.clip();
    ctx.drawImage(image,0,0,size,size);
    ctx.canvas.toDataURL();
  }
  const [canvas,ctx]=surface();
  if(shape==='path') {
    const doc=new DOMParser().parseFromString(svg,'image/svg+xml');
    const [x,y,w,h]=doc.documentElement.getAttribute('viewBox').split(/\s+/).map(Number);
    ctx.scale(size/w,size/h);ctx.translate(-x,-y);
    const p=doc.querySelector('path');
    ctx.fillStyle=p.getAttribute('fill');
    ctx.fill(new Path2D(p.getAttribute('d')),p.getAttribute('fill-rule')||'nonzero');
  } else ctx.drawImage(image,0,0,size,size);
  return canvas.toDataURL();
}
async function main(){
  const [version,backend]=process.argv.slice(2);
  const browser=await chromium.launch({executablePath:version==='156'?process.env.CHROME_156_PATH:process.env.CHROME_PATH,
    headless:false,args:backend==='cpu'?['--disable-gpu','--disable-accelerated-2d-canvas','--disable-gpu-rasterization']:['--enable-gpu','--use-angle=d3d11']});
  try{
    const info=(await (await browser.newBrowserCDPSession()).send('SystemInfo.getInfo')).gpu;
    const log={version:browser.version(),backend,features:info.featureStatus,items:[]};
    function check(icon,url,phase,extra={}){
      const bytes=Buffer.from(url.split(',')[1],'base64'), alpha=pixels(bytes), ref=references.get(icon.name);
      let overlap=0,union=0,different=0,inkMissing=0,inkExtra=0;
      for(let j=0;j<ref.length;j++){
        const a=alpha[j]>32,b=ref[j]>32;
        if(a&&b)overlap++; if(a||b)union++;
        if(b&&!a) inkMissing++; if(a&&!b)inkExtra++;
        if(alpha[j]!==ref[j])different++;
      }
      const id=crypto.createHash('sha256').update(alpha).digest('hex').slice(0,12);
      fs.writeFileSync(path.join(out,icon.name+'-'+id+'.png'),bytes);
      log.items.push({icon:icon.name,id,phase,...extra,different,inkMissing,inkExtra,overlap:overlap/union});
    }
    const p=await browser.newPage({viewport:{width:1476,height:897},deviceScaleFactor:1});
    await p.addInitScript(install);
    for (const hairline of [0,1]) for(let i=0;i<5;i++){
      if(i===0) await p.goto('http://127.0.0.1:60740/skeleton/?hairline='+hairline); else await p.reload();
      await p.waitForFunction(()=>window.sources().length>=3);
      const r=await p.locator('canvas[data-testid="data-grid-canvas"]').first().boundingBox();
      await p.mouse.move(r.x+15,r.y+172);
      await p.mouse.wheel(0,172); await p.waitForTimeout(100);
      await p.mouse.wheel(0,-172); await p.waitForTimeout(100);
      const rows=await p.evaluate(()=>window.sources());
      for(const icon of icons){
        const row=rows.find(v=>v.svg===icon.svg);
        if(!row) throw Error('Missing target '+icon.name);
        check(icon,row.first,'grid-first',{hairline,i});
        check(icon,row.later,'grid-after-scroll',{hairline,i,uses:row.uses});
      }
    }
    const isolated=await browser.newPage();
    for(const icon of icons)for(const shape of ['image','readback','path'])for(const priming of [false,true]){
      check(icon,await isolated.evaluate(replay,{...icon,shape,priming}),'isolated',{shape,priming});
    }
    fs.writeFileSync(path.join(out,version+'-'+backend+'.json'),JSON.stringify(log,null,2));
    console.log(log.version,backend,info.featureStatus['2d_canvas'],'observations',log.items.length,
      'unique masks',Array.from(new Set(log.items.map(v=>v.icon+' '+v.id+' diff='+v.different))));
  }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
