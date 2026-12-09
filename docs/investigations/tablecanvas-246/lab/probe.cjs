const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const [root, dependencies, ...versions] = process.argv.slice(2);
const {chromium} = require(path.join(dependencies,'playwright'));
const {PNG} = require(path.join(dependencies,'pngjs'));
const artifacts = __dirname;
const allowed = new Set(['app.js','index.html','app.css']);
const server = http.createServer((req,res) => {
  const [tag,file] = new URL(req.url,'http://localhost').pathname.split('/').slice(1);
  if (!versions.includes(tag) || !allowed.has(file)) {res.writeHead(404).end();return;}
  res.setHeader('content-type', {'app.js':'text/javascript','app.css':'text/css','index.html':'text/html'}[file]);
  fs.createReadStream(path.join(root,'site',tag,file)).pipe(res);
});
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
function glyphCenter(png, dpr, box) {
  const xs=[],ys=[];
  // Глиф шеврона серый; игнорируем фон и соседнюю текстовую метку.
  for(let y=Math.round((box.y+box.height*.2)*dpr);y<(box.y+box.height*.8)*dpr;y++) {
    for(let x=Math.round(box.x*dpr);x<(box.x+box.width*.84)*dpr;x++) {
      const i=(y*png.width+x)*4;
      if(png.data[i]<215 && png.data[i+1]<220 && png.data[i+2]<225) { xs.push(x);ys.push(y); }
    }
  }
  if(!xs.length) throw Error('Нет пикселей шеврона в области '+JSON.stringify(box));
  const columns = [...new Set(xs)].sort((a,b)=>a-b);
  const gap = columns.findIndex((v,i)=>i>0 && v-columns[i-1]>1);
  const right = columns[gap === -1 ? columns.length-1 : gap-1];
  const glyphY=ys.filter((_,i)=>xs[i]<=right);
  return {x:(columns[0]+right+1)/(2*dpr), y:(Math.min(...glyphY)+Math.max(...glyphY)+1)/(2*dpr)};
}
async function hits(page,meta,png,css) {
  const checks=[];
  const primary=meta.canvases[0].rect;
  const boxes=meta.samples.filter(b=>b.x<150 && b.y>primary.y+32*css && b.y<primary.y+130*css).sort((a,b)=>a.y-b.y);
  for(const [level,box] of boxes.slice(0,3).entries()) {
    const center=glyphCenter(png,meta.dpr,box);
    const xs=[],hover=[];
    const id='a'+level;
    for(let x=Math.max(1,Math.floor(box.x-7));x<=Math.ceil((box.x+box.width)/css+7);x++) {
      await page.mouse.move(x,center.y);
      await page.evaluate(()=>new Promise(requestAnimationFrame));
      const cursor=await page.evaluate(([x,y])=>getComputedStyle(document.elementFromPoint(x,y)).cursor,[x,center.y]);
      if(cursor==='pointer') hover.push(x);
      await page.mouse.click(x,center.y);
      const active=await page.evaluate(async id=>{
        await new Promise(requestAnimationFrame);
        const hit=!window.probeIds.includes(id);
        if(hit) {
          window.probeReset();
          await new Promise(requestAnimationFrame);
        }
        return hit;
      },id);
      if(active) xs.push(x);
    }
    const range=list=>list.length?[list[0],list.at(-1)]:null;
    checks.push({level:level+1,visibleCenter:center,clickRange:range(xs),cursorRange:range(hover),
      clickAtVisibleCenter:xs.includes(Math.round(center.x)),firstClickableOffset:xs.length?Math.max(0,xs[0]-center.x):null});
  }
  return checks;
}
async function main() {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(root,'chrome-')),{viewport:null,executablePath:process.env.CHROME_PATH,
    args:['--force-device-scale-factor=1.5','--window-size=1280,800']});
  try {
    const settings = await ctx.newPage();
    await settings.goto('chrome://settings/appearance');
    const page = await ctx.newPage();
    page.on('pageerror',err=>console.error('page error',String(err).slice(0,320)));
    await page.addInitScript(()=>{
      window.samples = {};
      const prototype = CanvasRenderingContext2D.prototype;
      const orig = prototype.drawImage;
      prototype.drawImage = function(img,...args) {
        const c=this.canvas;
        if(c.isConnected && c.clientWidth > 200 && args.length>=4) {
          const [x,y,w,h]=args.slice(-4);
          if(w<=48 && h<=48) {
            const m=this.getTransform();
            const r=c.getBoundingClientRect();
            const px=r.x+(m.a*x+m.e)*r.width/c.width;
            const py=r.y+(m.d*y+m.f)*r.height/c.height;
            const width=w*m.a*r.width/c.width, height=h*m.d*r.height/c.height;
            window.samples[[px,py].join(',')]={x:px,y:py,width,height};
          }
        }
        return orig.call(this,img,...args);
      };
    });
    const result=[];
    for (const tag of versions) {
      for (const [zoom,css] of [[1,1],[1,.67],[.8,1]]) {
        await settings.evaluate(f=>chrome.settingsPrivate.setDefaultZoom(f),zoom);
        const url='http://127.0.0.1:'+server.address().port+'/'+tag+'/index.html?css='+css;
        await page.mouse.move(380,310);
        await page.goto(url);
        await page.waitForSelector('canvas',{state:'visible', timeout:12000});
        await page.evaluate(()=>document.fonts.ready);
        await pause(450);
        const meta = await page.evaluate(()=>({dpr:devicePixelRatio, viewport:innerWidth, pinch:visualViewport.scale,
          ids:window.probeIds, canvases:[...document.querySelectorAll('canvas')].map(c=>({client:c.clientWidth,width:c.width,rect:c.getBoundingClientRect().toJSON()})), samples:Object.values(window.samples)}));
        const slug=tag+'-'+(css===1?'browser'+Math.round(zoom*100):'css67');
        const snap=await page.screenshot({path:path.join(artifacts,slug+'.png'),clip:{x:0,y:0,width:Math.min(800,meta.viewport),height:330}});
        meta.checks=await hits(page,meta,PNG.sync.read(snap),css);
        await page.mouse.move(380,310);
        console.log(slug,JSON.stringify(meta.checks));
        result.push({slug,...meta});
        fs.writeFileSync(path.join(artifacts,'measurements-'+tag+'.json'),JSON.stringify(result.filter(r=>r.slug.startsWith(tag+'-')),null,2));
      }
      // Тот же документ: перезагрузка при смене масштаба скрыла бы ошибки кэша.
      await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(1));
      await page.reload();
      await page.waitForSelector('canvas',{state:'visible'});
      await pause(450);
      await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(.8));
      await page.waitForFunction(()=>Math.abs(devicePixelRatio-1.2)<.01);
      await pause(450);
      const clip={x:0,y:0,width:800,height:330};
      await page.screenshot({path:path.join(artifacts,tag+'-live80.png'),clip});
      await page.mouse.move(360,220);
      await page.mouse.wheel(0,480);
      await pause(250);
      await page.mouse.wheel(0,-1000);
      await pause(350);
      await page.screenshot({path:path.join(artifacts,tag+'-live80-scroll.png'),clip});
    }
  } finally {await ctx.close();server.close();}
}
main().catch(e=>{console.error(e);server.close();process.exitCode=1;});
