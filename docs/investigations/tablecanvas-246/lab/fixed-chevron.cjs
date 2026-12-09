// Run from the lab directory with TABLE_LAB_ROOT and CHROME_156_PATH as documented in README.md.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

function observe() {
  const sources = new WeakMap(), seen = new Map(), draw = CanvasRenderingContext2D.prototype.drawImage;
  const stats = {partial:0, full:0, skipped:0, skippedFrames:0, frames:0, suspect:[], copyChecks:0, copyAlphaMismatch:0, lateAlphaMismatch:0};
  let target, glyphDraws=0, glyphsAtFrame=0, startDraws=0, lastPhase='setup';
  function alpha(canvas) {
    return canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data.filter((_,i)=>i%4===3);
  }
  function verify(canvas, first) {
    const tile=document.createElement('canvas');
    tile.width=canvas.width;tile.height=canvas.height;
    draw.call(tile.getContext('2d'),canvas,0,0);
    const direct=alpha(canvas), cloned=alpha(tile);
    stats.copyChecks++;
    if (!direct.every((v,i)=>v===cloned[i]))stats.copyAlphaMismatch++;
    if (!direct.every((v,i)=>v===first[i]))stats.lateAlphaMismatch++;
  }
  CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
    const value=draw.call(this,src,...args);
    if(src instanceof HTMLImageElement && !this.canvas.isConnected && this.canvas.width===this.canvas.height && this.canvas.width<=96){
      const kind=src.src.includes('M7.96967')?'closed':src.src.includes('M9.36813')?'warning':null;
      if(kind){const first=alpha(this.canvas);sources.set(this.canvas,{kind,first});verify(this.canvas,first);}
    }
    const s=sources.get(src);
    if(s && args.length===4 && this.canvas.matches?.('[data-testid="data-grid-canvas"]')){
      const [x,y,w,h]=args,m=this.getTransform();
      const p={c:this.canvas,x:Math.round(m.a*x+m.e),y:Math.round(m.d*y+m.f),w:Math.round(m.a*w),h:Math.round(m.d*h)};
      if(s.kind==='closed' && p.y>35*this.canvas.height/this.canvas.clientHeight && p.y+p.h<this.canvas.height){
        seen.set(p.y,p);
        if(target&&p.y===target.y&&p.x===target.x){glyphDraws++;verify(src,s.first);}
      }
    }
    return value;
  };
  function bytes(){return target.c.getContext('2d').getImageData(target.x,target.y,target.w,target.h).data;}
  // Use relative darkness so normal hover colour and uniform row background can change.
  function mask(rgba){
    const lum=i=>(rgba[i]*3+rgba[i+1]*6+rgba[i+2])/10;
    const bg=lum(0),d=[];
    for(let i=0;i<rgba.length;i+=4)d.push(Math.max(0,bg-lum(i)));
    const peak=Math.max(...d);return d.map(v=>peak>=12&&v>=peak*.55?'1':'0').join('');
  }
  let baseMask, signatures;
  function sample(where) {
    const m=mask(bytes());
    signatures.set(m,(signatures.get(m)||0)+1);
    const ink=m.split('1').length-1,removed=Array.from(baseMask).filter((v,i)=>v==='1'&&m[i]==='0').length;
    if((ink===0 || removed>=3) && stats.suspect.length<15)
      stats.suspect.push({where,phase:lastPhase,ink,removed,dpr:devicePixelRatio});
  }
  window.beforePass=()=>{startDraws=glyphDraws;};
  window.endPass=(damage)=>{
    if(!target)return;
    if(damage){stats.partial++;if(glyphDraws===startDraws){stats.skipped++;sample('untouched-pass');}}
    else stats.full++;
  };
  window.startWatch=()=>{
    target=Array.from(seen.values()).sort((a,b)=>a.y-b.y)[0];
    if(!target)return null;
    signatures=new Map();baseMask=mask(bytes());if(!baseMask.includes('1'))return null;
    const rect=target.c.getBoundingClientRect();
    const tick=()=>{stats.frames++;if(glyphsAtFrame===glyphDraws)stats.skippedFrames++;glyphsAtFrame=glyphDraws;sample('raf');requestAnimationFrame(tick);};requestAnimationFrame(tick);
    return {x:rect.x+(target.x+target.w/2)*rect.width/target.c.width,y:rect.y+(target.y+target.h/2)*rect.height/target.c.height,
      backing:[target.x,target.y,target.w,target.h],dpr:devicePixelRatio,css:getComputedStyle(document.documentElement).zoom};
  };
  window.ready=()=>seen.size>0;
  window.phase=name=>{lastPhase=name;};
  window.check=()=>({mask:mask(bytes()),values:Array.from(bytes())});
  window.finishWatch=()=>({stats,baseMask,signatures:[...signatures],glyphDraws});
}

async function bundle(){
 const root=process.env.TABLE_LAB_ROOT, wt=path.join(root,'v128');
 const stand=fs.readFileSync(path.join(__dirname,'Stand.tsx'),'utf8')
   .replace('const columns = [',"const columns = [{key:'group', name:'Группа',width:100},")
   .replace('return { id, name:',"return { id, group:'Группа '+Math.floor((Number(prefix.match(/\\d+/)?.[0])||0)/3), name:")
   .replace('tableConfig={{ isLoading:',"tableConfig={{ rowMarkers:{startIndex:1},mergeCells:{mergeByCellValues:['group']}, isLoading:");
 return esbuild.build({absWorkingDir:wt,stdin:{contents:stand,loader:'tsx',resolveDir:wt},
   tsconfig:path.join(wt,'tsconfig.base.json'),jsx:'automatic',write:false,outdir:'out',bundle:true,minify:true,
   define:{'process.env.NODE_ENV':'"production"','import.meta.env.DEV':'false','process.env':'{}'},
   loader:Object.fromEntries(['svg','ttf','woff','woff2','png','webp'].map(ext=>['.'+ext,'dataurl'])),
   alias:{'@glideappsfinal/glide-data-grid':path.join(root,'deps-v128','package')},
   nodePaths:[path.join(root,'historical','node_modules'),path.dirname(path.dirname(require.resolve('playwright/package.json')))],
   plugins:[{name:'pass-control',setup(b){b.onLoad({filter:/[\\/]render[\\/]data-grid-render\.js$/},args=>{
     const src=fs.readFileSync(args.path,'utf8'),sig='export function drawGrid(arg, lastArg) {';
     assert.ok(src.includes(sig));
     return {contents:src.replace(sig,`export function drawGrid(arg,lastArg){
       window.beforePass();const convert=arg.damage && window.fullControl;
       const result=originalGrid(convert?{...arg,damage:undefined}:arg,convert?undefined:lastArg);
       window.endPass(Boolean(arg.damage&&!convert));return result;
     }function originalGrid(arg,lastArg){`),loader:'js'};
   });}}]});
}
async function main(){
 const build=await bundle();
 const browser=await chromium.launchPersistentContext('',{viewport:null,executablePath:process.env.CHROME_156_PATH,args:['--enable-gpu','--use-angle=d3d11','--force-device-scale-factor=1.25','--window-size=1280,850','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
 const results=[];
 try{
   const settings=await browser.newPage();await settings.goto('chrome://settings/appearance');
   for(const [browserZoom,css,hairline] of [[1,1,0],[.8,1,0],[.8,1,1],[1,.67,0],[1,.67,1]]){
     await settings.evaluate(n=>chrome.settingsPrivate.setDefaultZoom(n),browserZoom);
     const runs=[];
     // Sequential independent pages avoid Chromium throttling an inactive comparison tab.
     for(const force of [false,true]){
       const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
       await p.addInitScript(observe);
       await p.route('http://table.test/**',r=>{
         const ext=path.extname(new URL(r.request().url()).pathname);
         if(!ext)return r.fulfill({contentType:'text/html',body:'<!doctype html><html style="zoom:'+css+'"><link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script>window.fullControl='+force+'</script><script src="/app.js"></script></html>'});
         const f=build.outputFiles.find(f=>f.path.endsWith(ext));
         return f?r.fulfill({body:Buffer.from(f.contents),contentType:ext==='.css'?'text/css':'text/javascript'}):r.fulfill({status:404,body:''});
       });
       await p.goto('http://table.test/v128/?tables=1&hairline='+hairline);await p.bringToFront();
       await p.waitForFunction(()=>window.ready());await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
       const pos=await p.evaluate(()=>window.startWatch());assert.ok(pos);
       const checkpoints=[];
       for(let turn=0;turn<3;turn++){
         for(const [dx,dy] of [[0,0],[0,38],[-100,38],[-140,-40],[290,0],[445,-42],[0,0]]){
           await p.evaluate(s=>window.phase(s),[turn,dx,dy].join('/'));
           await p.mouse.move(pos.x+dx,pos.y+dy);await p.waitForTimeout(180);
           checkpoints.push(await p.evaluate(()=>window.check()));
         }
       }
       const capture=await p.evaluate(()=>window.finishWatch());
       assert.ok(!errors.length && capture.glyphDraws>0 && (force||capture.stats.skipped>0));
       runs.push({pos,...capture,checkpoints});await p.close();
     }
     assert.deepEqual(runs[0].pos.backing,runs[1].pos.backing);
     let maskDiff=0,maxDelta=0;
     const comparison=runs[0].checkpoints.map((c,i)=>{
       const other=runs[1].checkpoints[i],different=Array.from(c.mask).filter((v,k)=>v!==other.mask[k]).length;
       const delta=c.values.reduce((n,v,k)=>Math.max(n,Math.abs(v-other.values[k])),0);
       maskDiff=Math.max(maskDiff,different);maxDelta=Math.max(maxDelta,delta);
       return {different,delta};
     });
     for(const run of runs)delete run.checkpoints;
     results.push({browserZoom,css,hairline,version:browser.browser().version(),runs,comparison,maskDiff,maxDelta});
     console.log(browserZoom,css,hairline,runs[0].stats.skipped,runs[0].stats.frames,maskDiff,maxDelta,runs[0].stats.suspect.length);
   }
 }finally{await browser.close();}
 fs.writeFileSync(path.join(__dirname,'fixed-chevron.json'),JSON.stringify(results,null,2)+'\n');
}
module.exports={bundle};
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
