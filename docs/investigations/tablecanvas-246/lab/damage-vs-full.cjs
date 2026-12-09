// Compare the visible body canvas after a native damage pass with a full replay of its arguments.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

function install() {
  const sources = new WeakMap(), points = new Map(), draws = new Set();
  let active = false;
  const draw = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function(src,...args){
    const value=draw.call(this,src,...args);
    if(src instanceof HTMLImageElement && !this.canvas.isConnected){
      const kind=src.src.includes('M7.96967')?'arrow':src.src.includes('M9.36813')?'badge':null;
      if(kind)sources.set(this.canvas,kind);
    }
    const kind=sources.get(src);
    if(kind && args.length===4 && this.canvas.matches?.('[data-testid="data-grid-canvas"]')){
      const [x,y,w,h]=args,m=this.getTransform();
      const left=Math.round(m.a*x+m.e),top=Math.round(m.d*y+m.f);
      const logical=top*this.canvas.clientHeight/this.canvas.height;
      if(logical>35 && logical<450){
        const key=kind+'-'+top;
        points.set(key,{kind,key,left,top,w:Math.round(w*m.a),h:Math.round(h*m.d),src,c:this.canvas});
        if(active)draws.add(key);
      }
    }
    return value;
  };
  window.startPass=()=>{draws.clear();active=true};
  window.pointer=()=>{
    const arrow=Array.from(points.values()).filter(v=>v.kind==='arrow').sort((a,b)=>a.top-b.top)[0];
    if(!arrow)return null;
    const rect=arrow.c.getBoundingClientRect();
    return {x:rect.x+(arrow.left+arrow.w/2)*rect.width/arrow.c.width,y:rect.y+(arrow.top+arrow.h/2)*rect.height/arrow.c.height};
  };
  const stats={passes:0,tested:0,captures:{},secondFullDiff:0,maxChannelDelta:0,pixelsOver16:0,samples:{},sourceChanges:0,changedPixels:0,examples:[]};
  const get=(c,x,y,w,h)=>c.getContext('2d').getImageData(x,y,w,h).data;
  window.afterPass=(arg,replay)=>{
    active=false;
    if(!arg.damage || !window.testOn)return;
    stats.passes++;
    const rows=[...draws].map(k=>points.get(k)).filter(v=>v && v.c===arg.canvasCtx.canvas);
    if(!rows.length)return;
    const before=rows.map(v=>({cell:get(v.c,v.left,v.top,v.w,v.h),src:get(v.src,0,0,v.src.width,v.src.height)}));
    replay();
    stats.tested++;
    const full=rows.map(v=>get(v.c,v.left,v.top,v.w,v.h));
    replay();
    rows.forEach((v,i)=>{
      const now=full[i], repeat=get(v.c,v.left,v.top,v.w,v.h),s=get(v.src,0,0,v.src.width,v.src.height);
      const diff=now.reduce((n,x,k)=>n+(k%4===0&&[0,1,2,3].some(j=>now[k+j]!==before[i].cell[k+j])),0);
      if(!s.every((x,k)=>x===before[i].src[k]))stats.sourceChanges++;
      stats.samples[v.kind]=(stats.samples[v.kind]||0)+1;stats.changedPixels+=diff;
      if(!now.every((x,k)=>x===repeat[k]))stats.secondFullDiff++;
      for(let k=0;k<now.length;k+=4){const d=Math.max(...[0,1,2,3].map(j=>Math.abs(now[k+j]-before[i].cell[k+j])));stats.maxChannelDelta=Math.max(stats.maxChannelDelta,d);if(d>16)stats.pixelsOver16++;}
      if(diff && !stats.captures[v.kind]){stats.captures[v.kind]={w:v.w,h:v.h,srcWidth:v.src.width,srcHeight:v.src.height,partial:Array.from(before[i].cell),full:Array.from(now),repeated:Array.from(repeat),source:Array.from(before[i].src)};}
      if(diff && stats.examples.length<8)stats.examples.push({kind:v.kind,key:v.key,diff});
    });
  };
  window.stats=stats;
}
async function main(){
  const root=process.env.TABLE_LAB_ROOT, wt=path.join(root,'v128');
  const bundled=await esbuild.build({absWorkingDir:wt,stdin:{contents:fs.readFileSync(path.join(__dirname,'Stand.tsx'),'utf8'),loader:'tsx',resolveDir:wt},tsconfig:path.join(wt,'tsconfig.base.json'),jsx:'automatic',write:false,outdir:'out',bundle:true,minify:true,define:{'process.env.NODE_ENV':'"production"','import.meta.env.DEV':'false','process.env':'{}'},loader:Object.fromEntries(['svg','ttf','woff','woff2','png','webp'].map(ext=>['.'+ext,'dataurl'])),alias:{'@glideappsfinal/glide-data-grid':path.join(root,'deps-v128','package')},nodePaths:[path.join(root,'historical','node_modules'),path.dirname(path.dirname(require.resolve('playwright/package.json')))],plugins:[{name:'observe-passes',setup(b){
    b.onLoad({filter:/[\\/]render[\\/]data-grid-render\.js$/},args=>{
      const s=fs.readFileSync(args.path,'utf8'),signature='export function drawGrid(arg, lastArg) {';
      if(!s.includes(signature))throw Error('Glide drawGrid signature changed');
      return {contents:s.replace(signature,`export function drawGrid(arg,lastArg){
        window.startPass();const result=renderOriginal(arg,lastArg);
        window.afterPass(arg,()=>renderOriginal({...arg,damage:undefined},undefined));return result;
      } function renderOriginal(arg,lastArg){`),loader:'js'};
    });}}]});
  const browser=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:['--enable-gpu','--use-angle=d3d11']});
  const result=[];
  try {
    for(const [dpr,zoom,hairline] of [[1,1,0],[1,1,1],[1,.67,0],[1,.67,1],[1.25,.8,0],[1.25,.8,1]]){
      const page=await browser.newPage({deviceScaleFactor:dpr,viewport:{width:1376,height:850}});
      const errors=[];page.on('pageerror',e=>errors.push(String(e)));
      await page.addInitScript(install);
      await page.route('http://table.test/**',r=>{
        const ext=path.extname(new URL(r.request().url()).pathname);
        if(!ext)return r.fulfill({contentType:'text/html',body:'<!doctype html><html style="zoom:'+zoom+'"><link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script src="/app.js"></script></html>'});
        const f=bundled.outputFiles.find(f=>f.path.endsWith(ext));
        return f?r.fulfill({body:Buffer.from(f.contents),contentType:ext==='.css'?'text/css':'text/javascript'}):r.fulfill({status:404,body:''});
      });
      await page.goto('http://table.test/v128/?tables=1&hairline='+hairline);await page.waitForFunction(()=>window.pointer());
      const point=await page.evaluate(()=>window.pointer());await page.evaluate(()=>window.testOn=true);
      for(let i=0;i<8;i++){
        for(const dx of [-5,0,4,36,250,450]){
          await page.mouse.move(point.x+dx,point.y);await page.waitForTimeout(38);
        }
      }
      const stats=await page.evaluate(()=>window.stats);console.log(dpr,zoom,hairline,stats.tested,stats.changedPixels,stats.secondFullDiff);
      if(errors.length || !stats.tested || !stats.samples.arrow)throw Error('Incomplete comparison: '+JSON.stringify({errors,stats}));
      for(const [kind,capture] of Object.entries(stats.captures)){
        const { PNG }=require('pngjs');
        const prefix='compare-'+dpr+'-'+zoom+'-'+hairline+'-'+kind;
        for(const stage of ['partial','full','repeated','source']){
          const img=new PNG({width:stage==='source'?capture.srcWidth:capture.w,height:stage==='source'?capture.srcHeight:capture.h});
          img.data=Buffer.from(capture[stage]);
          fs.mkdirSync(path.join(__dirname,'damage-pixels'),{recursive:true});
          fs.writeFileSync(path.join(__dirname,'damage-pixels',prefix+'-'+stage+'.png'),PNG.sync.write(img));
        }
        stats.captures[kind]=prefix;
      }
      result.push({version:browser.version(),dpr,zoom,hairline,...stats});await page.close();
    }
  }finally{await browser.close();}
  fs.writeFileSync(path.join(__dirname,'damage-vs-full.json'),JSON.stringify(result,null,2)+'\n');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
