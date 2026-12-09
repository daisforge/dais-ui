const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const esbuild = require('esbuild');
const { PNG } = require('pngjs');
const root = process.env.TABLE_LAB_ROOT;
const dir = path.join(__dirname,'inputs');
const managerPath=path.join(root,'v128/packages/ui-kit/src/components/TableGlide/lib/canvas/cells/iconSprites/IconSpriteManager.ts');
const sources = ['2d41','51060'].map((prefix,i) => {
  const name=fs.readdirSync(dir).find(n=>n.startsWith(prefix)&&n.endsWith('.svg'));
  const ref=PNG.sync.read(fs.readFileSync(path.join(__dirname,'../evidence', (i+1)+'-sprite.png')));
  return {svg:fs.readFileSync(path.join(dir,name),'utf8'), size:ref.width, reported:Array.from(ref.data.filter((_,k)=>k%4===3))};
});
async function experiment({sources,steps}) {
  const events={decode:0,decodeRejected:0,ctxNull:0,lost:0,restored:0};
  const get=HTMLCanvasElement.prototype.getContext,decode=HTMLImageElement.prototype.decode;
  const seen=new WeakSet();
  HTMLCanvasElement.prototype.getContext=function(...args){
    const c=get.apply(this,args);
    if(!c)events.ctxNull++;
    if(!seen.has(this)){seen.add(this);this.addEventListener('contextlost',()=>events.lost++);this.addEventListener('contextrestored',()=>events.restored++);}
    return c;
  };
  HTMLImageElement.prototype.decode=async function(){events.decode++;try{return await decode.call(this)}catch(e){events.decodeRejected++;throw e}};
  const m=new window.Manager();
  const next=()=>new Promise(r=>setTimeout(r,5));
  async function drain(){const t=performance.now();while(m.getStats().inFlight){if(performance.now()-t>20000)throw Error('decode timeout');await next()}}
  const alpha=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.filter((_,i)=>i%4===3);
  const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  const request=(s,color)=>m.getSprite(s.svg,s.size,color);
  for(const s of sources)request(s,'#010101');
  await drain();
  const control=sources.map(s=>alpha(request(s,'#010101')));
  const result={controls:control.map((c,i)=>({size:sources[i].size,ink:c.filter(x=>x>0).length,equalsReported:same(c,sources[i].reported)})),rounds:[]};
  const surfaces=Array.from({length:steps.pressure},(_,i)=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
    const c=canvas.getContext('2d');c.fillStyle='rgb('+i+',40,80)';c.fillRect(0,0,512,512);return c;
  });
  const retained=[];
  const mismatches=[];
  function check(c,i,phase,seq){if(!c){mismatches.push({phase,seq,missing:true});return}const a=alpha(c);if(!same(a,control[i]))mismatches.push({phase,seq,equalsReported:same(a,sources[i].reported),diff:a.reduce((n,x,k)=>n+(x!==control[i][k]),0)});}
  for(let wave=0;wave<8;wave++){
    const inputs=[];
    for(let i=0;i<64;i++){
      const color='#'+(i+wave*64+128).toString(16).padStart(6,'0');
      for(const [j,s] of sources.entries()){request(s,color);inputs.push([s,color,j]);}
    }
    for(const c of surfaces)c.drawImage(surfaces[0].canvas,1,1,400,400);
    await drain();
    for(const [s,color,j] of inputs){const c=request(s,color);check(c,j,'new',color);if(c)retained.push([new WeakRef(c),j]);}
    for(const [j,s] of sources.entries())check(request(s,'#010101'),j,'cached',wave);
    result.rounds.push({wave,...m.getStats()});
  }
  window.holdManager=m;
  result.retainedBeforeClear=retained.filter(([ref])=>ref.deref()).length;
  result.afterAllocation={...events,ctxLostAtRead:surfaces.filter(c=>c.isContextLost()).length};
  await next();
  for(const [ref,j] of retained)check(ref.deref(),j,'late',j);
  result.mismatches=mismatches;
  result.mapsBeforeClear=[m.spriteCache.size,m.svgDataUrlCache.size,m.pendingLoads.size,m.loadListeners.size];
  window.weakCanvases=retained.map(([ref])=>ref);
  m.clearSpriteCache();
  result.mapsAfterClear=[m.spriteCache.size,m.svgDataUrlCache.size,m.pendingLoads.size,m.loadListeners.size];
  return result;
}
async function races(s){
  const m=new window.Manager(), orig=Image.prototype.decode, release=[];
  Image.prototype.decode=function(){const done=orig.call(this);return new Promise((ok,fail)=>{release.push(()=>done.then(ok,fail))})};
  const sleep=()=>new Promise(r=>setTimeout(r,16));
  try{
    m.getSprite(s.svg,s.size);
    m.clearSpriteCache();m.getSprite(s.svg,s.size);
    await release[1]();await sleep();
    const newer=m.getSprite(s.svg,s.size);
    await release[0]();await sleep();
    const late=m.getSprite(s.svg,s.size);
    const pixels=c=>Array.from(c.getContext('2d').getImageData(0,0,c.width,c.height).data).join();
    const beforeReset={oldCompletionReplacedNew:late!==newer,identicalPixels:pixels(late)===pixels(newer),stats:m.getStats()};
    m.clearSpriteCache();m.getSprite(s.svg,s.size);m.reset();await release[2]();await sleep();
    return {beforeReset,afterReset:{stats:m.getStats(),cached:m.spriteCache.size,pending:m.pendingLoads.size}};
  }finally{Image.prototype.decode=orig}
}
async function main(){
 const code=(await esbuild.build({stdin:{contents:'import {IconSpriteManager} from '+JSON.stringify(managerPath.split(path.sep).join('/'))+';window.Manager=IconSpriteManager;',resolveDir:process.cwd()},bundle:true,write:false})).outputFiles[0].text;
 for(const mode of ['gpu','cpu']){
 const b=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:mode==='gpu'?['--enable-gpu','--use-angle=d3d11']:['--disable-gpu','--disable-accelerated-2d-canvas']});
 try{
 const gpu=(await(await b.newBrowserCDPSession()).send('SystemInfo.getInfo')).gpu;
 const result={version:b.version(),gpu:gpu.featureStatus['2d_canvas'],device:gpu.devices[0].deviceString,groups:[]};
 for(const pressure of [0,96]){
 const p=await b.newPage();await p.addScriptTag({content:code});
 const data=await p.evaluate(experiment,{sources,steps:{pressure}});
 const cdp=await p.context().newCDPSession(p);await cdp.send('HeapProfiler.collectGarbage');await p.waitForTimeout(100);await cdp.send('HeapProfiler.collectGarbage');
 data.spritesLiveAfterClearAndGC=await p.evaluate(()=>weakCanvases.filter(r=>r.deref()).length);
 const clean=await b.newPage();await clean.addScriptTag({content:code});const race=await clean.evaluate(races,sources[0]);await clean.close();
 result.groups.push({pressure,data,race}); await p.close();
 }
 fs.writeFileSync(path.join(__dirname,'retention-decode-'+mode+'.json'),JSON.stringify(result,null,2)); console.log(mode,result.gpu,result.groups.map(g=>({mismatch:g.data.mismatches.length,events:g.data.afterAllocation,retained:g.data.spritesLiveAfterClearAndGC,race:g.race})));
 assert.ok(result.groups.every(g=>g.data.controls.every(c=>c.ink>0&&!c.equalsReported)));
 }finally{await b.close()}
 }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
