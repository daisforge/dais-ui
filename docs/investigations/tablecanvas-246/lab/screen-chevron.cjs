const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright'),{PNG}=require('pngjs');
const {bundle}=require('./fixed-chevron.cjs');

function locate(){
  const kinds=new WeakMap(),draw=CanvasRenderingContext2D.prototype.drawImage,points=new Map();
  window.beforePass=()=>{};window.endPass=()=>{};
  CanvasRenderingContext2D.prototype.drawImage=function(src,...a){
    const value=draw.call(this,src,...a);
    if(src instanceof HTMLImageElement && !this.canvas.isConnected){
      if(src.src.includes('M7.96967'))kinds.set(this.canvas,'arrow');
      if(src.src.includes('M9.36813'))kinds.set(this.canvas,'badge');
    }
    const kind=kinds.get(src),c=this.canvas;
    if(kind && a.length===4 && c.matches?.('[data-testid="data-grid-canvas"]')){
      const [x,y,w,h]=a,t=this.getTransform(),px=t.a*x+t.e,py=t.d*y+t.f;
      const logical=py*c.clientHeight/c.height,k=[kind,c.width,c.height].join('/');
      if(logical>35 && logical<450 && (!points.has(k)||py<=points.get(k).py))points.set(k,{c,px,py,w:t.a*w,h:t.d*h});
    }
    return value;
  };
  window.positions=()=>{
    const c=document.querySelector('[data-testid="data-grid-canvas"]');if(!c)return;
    const rect=c.getBoundingClientRect(),items={};
    for(const kind of ['arrow','badge']){
      const p=points.get([kind,c.width,c.height].join('/'));if(!p)return;
      items[kind]={x:rect.x+p.px*rect.width/c.width,y:rect.y+p.py*rect.height/c.height,w:p.w*rect.width/c.width,h:p.h*rect.height/c.height};
    }
    return {viewport:[innerWidth,innerHeight],items,dpr:devicePixelRatio};
  };
}
function project(img,pos){
 const items={};for(const [kind,v] of Object.entries(pos.items)){
   const sx=img.width/pos.viewport[0],sy=img.height/pos.viewport[1];
   const x=Math.floor(v.x*sx),y=Math.floor(v.y*sy);
   items[kind]={x,y,w:Math.ceil((v.x+v.w)*sx)-x,h:Math.ceil((v.y+v.h)*sy)-y};
 }return items;
}
function crop(img,r){
 const v=new PNG({width:r.w,height:r.h});
 PNG.bitblt(img,v,r.x,r.y,r.w,r.h,0,0);return v;
}
function difference(a,b){let peak=0,over16=0;for(let i=0;i<a.data.length;i+=4){const d=Math.max(...[0,1,2].map(j=>Math.abs(a.data[i+j]-b.data[i+j])));peak=Math.max(peak,d);if(d>16)over16++;}return {peak,over16};}
// Compare layout anchors outside the two measured glyphs, near the header and first rows.
function anchors(a,b,exclude){
 if(a.width!==b.width||a.height!==b.height)return 255;
 let total=0,n=0;
 for(let y=10;y<Math.min(390,a.height);y+=3)for(let x=10;x<Math.min(960,a.width);x+=4){
   if(exclude.some(r=>x>=r.x-2&&x<r.x+r.w+2&&y>=r.y-2&&y<r.y+r.h+2))continue;
   const i=(y*a.width+x)*4;total+=Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2]);n+=3;
 }return total/n;
}
async function main(){
 const build=await bundle(),ctx=await chromium.launchPersistentContext('',{viewport:null,executablePath:process.env.CHROME_156_PATH,args:['--enable-gpu','--use-angle=d3d11','--force-device-scale-factor=1.25','--window-size=1280,850']});
 try{
 const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
 const zoom=z=>settings.evaluate(v=>chrome.settingsPrivate.setDefaultZoom(v),z);
 const p=await ctx.newPage();await p.addInitScript(locate);const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('http://table.test/**',r=>{
   const ext=path.extname(new URL(r.request().url()).pathname);
   if(!ext)return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script src="/app.js"></script>'});
   const f=build.outputFiles.find(f=>f.path.endsWith(ext));
   return f?r.fulfill({body:Buffer.from(f.contents),contentType:ext==='.css'?'text/css':'text/javascript'}):r.fulfill({status:404,body:''});
 });
 await p.goto('http://table.test/v128/?tables=1&hairline=1');await p.bringToFront();await p.mouse.move(1050,650);
 const cdp=await ctx.newCDPSession(p),record=[],refs=[];let last,stage=-1;
 cdp.on('Page.screencastFrame',e=>{cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{});last=e.data;if(stage>=0)record.push({stage,time:e.metadata.timestamp,encoded:e.data});});
 await cdp.send('Page.startScreencast',{format:'png',everyNthFrame:1});
 for(const z of [.8,1]){
   await zoom(z);await p.waitForFunction(d=>Math.abs(devicePixelRatio-d)<.01&&window.positions(),z*1.25);await p.waitForTimeout(500);
   assert.ok(last);const img=PNG.sync.read(Buffer.from(last,'base64')),pos=await p.evaluate(()=>window.positions());const items=project(img,pos);
   const shapes={};for(const [kind,r] of Object.entries(items)){
     const cut=crop(img,r);const ink=Array.from(cut.data).filter((v,i)=>i%4===0&&(kind==='arrow'?cut.data[0]-v>28:v-cut.data[i+2]>100)).length;
     assert.ok(ink>=4,'Missing '+kind+' at zoom '+z);shapes[kind]={cut,ink};
   }
   refs.push({img,items,z,shapes});
 }
 const exclude=refs.flatMap(r=>Object.values(r.items)),separation=anchors(refs[0].img,refs[1].img,exclude);assert.ok(separation>1);
 for(let i=0;i<16;i++){stage=i;await zoom(i%2?1:.8);await p.waitForTimeout(300);}
 stage=-1;await cdp.send('Page.stopScreencast');
 const frames=[],examples=[],saved=new Set();const captures=path.join(__dirname,"screen-frames");fs.mkdirSync(captures,{recursive:true});for(const ref of refs)fs.writeFileSync(path.join(captures,"ref-"+ref.z+".png"),PNG.sync.write(ref.img));
 for(const raw of record){
   const img=PNG.sync.read(Buffer.from(raw.encoded,'base64')),errs=refs.map(ref=>anchors(img,ref.img,exclude));
   const idx=errs[0]<errs[1]?0:1,ref=refs[idx];
   const matched=errs[idx]<1&&errs[1-idx]-errs[idx]>1;
   const result={turn:raw.stage,time:raw.time,anchorError:errs,zoom:matched?ref.z:null};
   if(matched)for(const [kind,r] of Object.entries(ref.items)){
     const cut=crop(img,r),base=ref.shapes[kind].cut,metric=difference(cut,base);
     result[kind]=metric;if(metric.over16>0&&examples.length<10)examples.push({kind,turn:raw.stage,zoom:ref.z,crop:PNG.sync.write(cut).toString('base64'),baseline:PNG.sync.write(base).toString('base64')});
   }
   if(!matched&&!saved.has(raw.stage%2)){saved.add(raw.stage%2);fs.writeFileSync(path.join(captures,"transition-"+(raw.stage%2)+".png"),PNG.sync.write(img));}
   frames.push(result);
 }
 assert.ok(!errors.length && refs.every(r=>frames.some(f=>f.zoom===r.z)));
 const result={version:ctx.browser().version(),separation,controls:refs.map(r=>({zoom:r.z,items:r.items,ink:Object.fromEntries(Object.entries(r.shapes).map(([k,s])=>[k,s.ink]))})),frames,examples};
 fs.writeFileSync(path.join(__dirname,'screen-chevron.json'),JSON.stringify(result,null,2)+'\n');
 console.log('frames',frames.length,'matched',frames.filter(f=>f.zoom!==null).length,'turns',new Set(frames.map(f=>f.turn)).size,'examples',examples.length,'max',Math.max(...frames.map(f=>f.arrow?.peak||0)));
 }finally{await ctx.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
