const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=process.env.TABLE_LAB_ROOT;
function install(){
 const rec={events:[],samples:[],sprites:[],loss:0};window.trace=rec;
 const sources=new WeakMap(), tracked=new WeakSet();let target,selected;
 const get=HTMLCanvasElement.prototype.getContext;
 HTMLCanvasElement.prototype.getContext=function(...a){const c=get.apply(this,a);if(!tracked.has(this)){tracked.add(this);this.addEventListener('contextlost',()=>rec.loss++)}return c};
 const draw=CanvasRenderingContext2D.prototype.drawImage;
 function density(values,w,h){const ink=[];for(let y=0;y<h;y++){let n=0;for(let x=0;x<w;x++)if(values[y*w+x])n++;ink.push(n)}let a=ink.findIndex(n=>n),b=ink.findLastIndex(n=>n);if(a<0)return null;const half=Math.floor((b-a+1)/2);const sum=v=>v.reduce((p,n)=>p+n,0);return {ratio:sum(ink.slice(a,a+half))/Math.max(1,sum(ink.slice(b-half+1,b+1))),ink:sum(ink)};}
 function alpha(canvas){const d=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;return Array.from(d.filter((_,k)=>k%4===3)).join(',');}
 CanvasRenderingContext2D.prototype.drawImage=function(src,...a){const r=draw.call(this,src,...a);
 if(src instanceof HTMLImageElement && src.src.includes('M7.96967') && this.canvas.width===this.canvas.height && !this.canvas.isConnected){
 const first=alpha(this.canvas);const id=rec.sprites.length;sources.set(this.canvas,{first,id});rec.sprites.push({id,dpr:devicePixelRatio,w:this.canvas.width,first,changed:false});}
 const source=sources.get(src);if(source && this.canvas.matches('canvas[data-testid="data-grid-canvas"]') && this.canvas.closest('[data-probe-table="0"]') && a.length===4){
 const [x,y,w,h]=a,m=this.getTransform(),px=Math.round(m.a*x+m.e),py=Math.round(m.d*y+m.f),dw=Math.round(m.a*w),dh=Math.round(m.d*h);
 const logical=py/this.canvas.height*this.canvas.clientHeight;
 if(logical>=35 && logical<450 && (!selected || logical<=selected.logical+2 || selected.width!==this.canvas.width)){
 target=this; selected={x:px,y:py,w:dw,h:dh,logical,width:this.canvas.width,source:src,id:source.id};}
 }
 return r;};
 function frame(){if(target&&selected){const s=selected;const d=target.getImageData(s.x,s.y,s.w,s.h).data;
 const bg=[...d.slice(0,3)];const vals=[];for(let i=0;i<d.length;i+=4)vals.push(d[i+3]>180&&bg[0]-d[i]>30&&bg[1]-d[i+1]>25);
 const summary=density(vals,s.w,s.h);const entry=rec.sprites[s.id];if(!entry.changed)entry.changed=alpha(s.source)!==entry.first;
 rec.samples.push({t:performance.now(),dpr:devicePixelRatio,id:s.id,backing:target.canvas.width,client:target.canvas.clientWidth,summary});}requestAnimationFrame(frame)}requestAnimationFrame(frame);
}
async function run(dsf){
 const ctx=await chromium.launchPersistentContext('',{viewport:null,executablePath:process.env.CHROME_156_PATH,args:['--force-device-scale-factor='+dsf,'--enable-gpu','--use-angle=d3d11','--window-size=1280,850']});
 try{
 const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
 const p=await ctx.newPage();await p.addInitScript(install);const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('http://table.test/**',async route=>{
 const name=new URL(route.request().url()).pathname.split('/').pop()||'index.html';
 if(!['app.js','app.css','index.html'].includes(name))return route.fulfill({status:404,body:''});
 return route.fulfill({path:path.join(root,'site/v128',name),contentType:name.endsWith('html')?'text/html':name.endsWith('js')?'text/javascript':'text/css'});});
 await p.goto('http://table.test/v128/?tables=12'); await p.waitForFunction(()=>trace.samples.some(s=>s.summary?.ink>0),null,{timeout:20000});const cdp=await ctx.newCDPSession(p);
 const stages=[];for(let turn=0;turn<16;turn++){
 const zoom=turn%2===0?.8:1;const first=await p.evaluate(()=>trace.samples.length);
 await settings.evaluate(v=>chrome.settingsPrivate.setDefaultZoom(v),zoom);await p.bringToFront();
 if(turn===4||turn===9)await cdp.send('Memory.simulatePressureNotification',{level:'critical'});
 await p.mouse.move(110,turn%2?54:220);await p.waitForTimeout(330);
 const data=await p.evaluate(start=>trace.samples.slice(start),first);
 stages.push({zoom,pressure:[4,9].includes(turn),samples:data});}
 const info=await p.evaluate(()=>({tables:document.querySelectorAll('section[data-probe-table]').length,lost:trace.loss,sprites:trace.sprites}));
 const result={dsf,...info,stages,errors};
 fs.writeFileSync(path.join(__dirname,'native-closed-zoom-'+dsf+'.json'),JSON.stringify(result));console.log(dsf,info.tables,info.lost,info.sprites.map(v=>[v.w,v.changed]),stages.map(s=>[s.zoom,s.samples.length,s.samples.at(-1)?.dpr,s.samples.at(-1)?.summary]),errors);
 }finally{await ctx.close();}
}
(async()=>{for(const dsf of [1,1.25])await run(dsf)})().catch(e=>{console.error(e);process.exitCode=1;});
