const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const [root, deps, base] = process.argv.slice(2);
const {chromium} = require(path.join(deps,'playwright'));
const dir = path.join(__dirname,'multi');
fs.mkdirSync(dir,{recursive:true});
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
const digest = data => crypto.createHash('sha256').update(data).digest('hex');
// Фиксируем кадр до загрузки шрифта, которую в этом опыте контролирует тест.
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY='1';
function observe({delayed}) {
  const records = new Map(), events=[];
  window.probeEvents=events;
  for(const name of ['contextlost','contextrestored']) document.addEventListener(name,()=>events.push([name,performance.now()]),true);
  document.fonts.addEventListener('loadingdone',()=>events.push(['loadingdone',performance.now()]));
  if(delayed) {
    const face=new FontFace('SB Sans Text','url(/font-probe.woff2)');
    document.fonts.add(face);
    face.load().then(()=>events.push(['font-ready',performance.now()]));
    const decode=HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode=async function(){
      await decode.call(this);
      if(this.src.startsWith('data:image/svg')) await new Promise(resolve=>setTimeout(resolve,180));
    };
  }
  const proto=CanvasRenderingContext2D.prototype, draw=proto.drawImage;
  proto.drawImage=function(src,...args){
    const value=draw.call(this,src,...args);
    if(!(src instanceof HTMLCanvasElement) || args.length<4 || !this.canvas.isConnected) return value;
    const [x,y,w,h]=args.slice(-4);
    if(w!==h || (w!==14 && w!==24)) return value;
    const m=this.getTransform(), px=m.a*x+m.e, py=m.d*y+m.f;
    const logicalY=py*this.canvas.clientHeight/this.canvas.height;
    if(logicalY<34 || logicalY>60) return value;
    const section=this.canvas.closest('[data-probe-table]');
    if(!section) return value;
    const key=section.dataset.probeTable+':'+w;
    const scaleX=this.canvas.width/this.canvas.clientWidth, scaleY=this.canvas.height/this.canvas.clientHeight;
    records.set(key,{ctx:this,src,x:px/scaleX,y:py/scaleY,w:w*m.a/scaleX,h:h*m.d/scaleY,drawDpr:devicePixelRatio});
    return value;
  };
  window.probeCapture=()=>{
    for (const [key,record] of records) if (!record.ctx.canvas.isConnected) records.delete(key);
    const sources=new Map();
    return [...records].map(([key,{ctx,src,x,y,w,h,drawDpr}])=>{
      if(!sources.has(src)) sources.set(src,src.toDataURL());
      const scaleX=ctx.canvas.width/ctx.canvas.clientWidth, scaleY=ctx.canvas.height/ctx.canvas.clientHeight;
      x=Math.round(x*scaleX); y=Math.round(y*scaleY);
      // Берём только сам глиф раскрытия, правые пиксели квадрата могут содержать начало текста.
      w=Math.round((key.endsWith(':24') ? Math.min(w,12) : w)*scaleX); h=Math.round(h*scaleY);
      const crop=document.createElement('canvas');
      crop.width=w;crop.height=h;
      draw.call(crop.getContext('2d'),ctx.canvas,x,y,w,h,0,0,w,h);
      return {key,src:sources.get(src),pixels:crop.toDataURL(),x,y,w,h,drawDpr};
    });
  };
}
async function trial(tables, delayed) {
  const tag=tables+'-tables-'+(delayed?'slow':'normal');
  const ctx=await chromium.launchPersistentContext(fs.mkdtempSync(path.join(root,'multi-chrome-')),{
    executablePath:process.env.CHROME_PATH,viewport:null,
    args:['--force-device-scale-factor=1.25','--window-size=1280,800']});
  let releaseFont;
  try {
    const settings=await ctx.newPage();
    await settings.goto('chrome://settings/appearance');
    const gate=new Promise(resolve=>{releaseFont=resolve});
    const page=await ctx.newPage();
    const session=await ctx.newCDPSession(page);
    if(delayed) await session.send('Emulation.setCPUThrottlingRate',{rate:4});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.route('**/font-probe.woff2',async route=>{
      await gate;
      await route.fulfill({contentType:'font/woff2',path:path.join(root,'v128/packages/storybook/static/screenshot-fonts/SBSansText-Regular.woff2')});
    });
    await page.addInitScript(observe,{delayed});
    await page.goto(base+'/v128/?tables='+tables,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.probeCapture().length>0,null,{timeout:6000,polling:150})
      .catch(error=>{if(!delayed || error.name!=='TimeoutError') throw error;});
    const phases=[];
    async function capture(stage) {
      const rows=await page.evaluate(()=>window.probeCapture());
      const groups={};
      for(const row of rows){
        const [index,kind]=row.key.split(':');
        function storeImage(data,part) {
          const bytes=Buffer.from(data.split(',')[1],'base64'), hash=digest(bytes);
          const file=part+'-'+hash.slice(0,12)+'.png';
          if(!fs.existsSync(path.join(dir,file))) fs.writeFileSync(path.join(dir,file),bytes);
          return file;
        }
        const pair=[storeImage(row.src,'sprite'),storeImage(row.pixels,'cell')].join(' ');
        ((groups[kind]??={})[pair]??=[]).push(Number(index));
      }
      const state=await page.evaluate(()=>({dpr:devicePixelRatio,font:document.fonts.status,events:[...window.probeEvents],
        tables:document.querySelectorAll('[data-probe-table]').length}));
      phases.push({stage,...state,groups,drawDprs:[...new Set(rows.map(r=>r.drawDpr))]});
      await page.screenshot({path:path.join(dir,tag+'-'+stage+'.png'),clip:{x:0,y:0,width:650,height:180}});
      console.log(tag,stage,state.dpr,rows.length);
    }
    await capture('initial');
    releaseFont();
    await page.evaluate(()=>document.fonts.ready);
    await pause(500);
    await capture('settled');
    await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(.8));
    await page.waitForFunction(()=>Math.abs(devicePixelRatio-1)<.01);
    await pause(500);
    await capture('zoom80');
    await pause(1700);
    await capture('zoom80-settled');
    await page.mouse.move(350,160);
    await page.mouse.wheel(0,640);
    await pause(300);
    await page.mouse.wheel(0,-1000);
    await pause(500);
    await capture('scroll');
    return {tag,errors,phases};
  } finally {releaseFont?.();await ctx.close();}
}
module.exports={observe};
if(require.main===module) (async()=>{
  const result=[];
  for(const [count,slow] of [[1,false],[12,false],[1,true],[12,true]]) {
    result.push(await trial(count,slow));
    fs.writeFileSync(path.join(dir,'results.json'),JSON.stringify(result,null,2));
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
