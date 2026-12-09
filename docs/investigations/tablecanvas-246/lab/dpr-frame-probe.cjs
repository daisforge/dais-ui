const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const [deps, base, run = 'hardware'] = process.argv.slice(2);
const {chromium} = require(path.join(deps, 'playwright'));
const {PNG} = require(path.join(deps, 'pngjs'));
const workload = require('./workload.cjs');
const output = path.join(__dirname, 'dpr-frames', run);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
fs.mkdirSync(output, {recursive:true});

function observe({delaySvg}) {
  const selector = 'canvas[data-testid="data-grid-canvas"]';
  const proto = CanvasRenderingContext2D.prototype;
  const draw = proto.drawImage;
  const draws = new WeakMap();
  const events = [];
  let pending = 0;
  const entered = new Set();
  document.addEventListener('contextlost', () => events.push(['contextlost',performance.now()]), true);
  document.fonts.addEventListener('loadingdone', () => events.push(['loadingdone',performance.now()]));
  if (delaySvg) {
    const decode = HTMLImageElement.prototype.decode;
    HTMLImageElement.prototype.decode = async function () {
      await decode.call(this);
      if (this.src.startsWith('data:image/svg')) {
        const dpr=window.devicePixelRatio;
        if(!entered.has(dpr)) {entered.add(dpr);events.push(['svg-delay',performance.now(),dpr]);}
        pending++;
        await new Promise(resolve => setTimeout(resolve, delaySvg===true?160:delaySvg));
        pending--;
      }
    };
    const face = new FontFace('SB Sans Text', 'url(/dpr-test-font.woff2)');
    document.fonts.add(face);
    face.load().catch(() => {});
  }
  proto.drawImage = function (src, ...args) {
    const result = draw.call(this, src, ...args);
    const target = this.canvas;
    if (!(src instanceof HTMLCanvasElement) || src.width > 100 || !target.matches(selector) || args.length!==4) return result;
    const [x,y,w,h] = args;
    if (w!==h || (w!==14 && w!==24)) return result;
    const m=this.getTransform();
    const logicalY=(m.d*y+m.f)*target.clientHeight/target.height;
    if (logicalY<34 || logicalY>54) return result;
    if (!draws.has(target)) draws.set(target,{});
    draws.get(target)[w] = {width:src.width,dpr:devicePixelRatio,t:performance.now(),
      x:m.a*x+m.e,y:m.d*y+m.f,scale:m.a};
    return result;
  };
  const crop = document.createElement('canvas');
  const ctx = crop.getContext('2d',{willReadFrequently:true});
  let samples = [];
  let captures = {};
  let armed = false;
  const boxes = {arrow:[5,41,16,19], badge:[452,40,19,19]};
  function sample() {
    const target=document.querySelector(selector);
    if (!target || !target.width || !target.clientWidth) return;
    const sx=target.width/target.clientWidth, sy=target.height/target.clientHeight;
    const rect=target.getBoundingClientRect();
    const icons={};
    for (const [kind,[x,y,w,h]] of Object.entries(boxes)) {
      const sw=Math.round(w*sx),sh=Math.round(h*sy);
      if (!sw || !sh || sw>128 || sh>128 || (x+w)*sx>target.width) continue;
      if (crop.width!==sw || crop.height!==sh) {crop.width=sw;crop.height=sh;}
      ctx.clearRect(0,0,sw,sh);
      draw.call(ctx,target,Math.round(x*sx),Math.round(y*sy),sw,sh,0,0,sw,sh);
      const bytes=ctx.getImageData(0,0,sw,sh).data;
      let n=0,key='',visibleBackground=false;
      for (let i=0;i<bytes.length;i+=4) {
        const [r,g,b,a]=bytes.subarray(i,i+4);
        const ink=a>220 && (kind==='badge' ? r>180 && g<180 && b<155 && r-g>55 : Math.max(r,g,b)<215);
        key+=ink?'1':'0';
        n+=Number(ink);
        visibleBackground ||= a>220;
      }
      const last=draws.get(target)?.[kind==='badge'?14:24];
      icons[kind]={sw,sh,n,key,visibleBackground,last};
    }
    const state={t:performance.now(),dpr:devicePixelRatio,css:+(document.documentElement.style.zoom||1),
      backing:target.width, client:target.clientWidth, rect:rect.width, icons};
    samples.push(state);
    if(delaySvg!==480 || !icons.arrow?.visibleBackground || !icons.badge?.visibleBackground) return;
    const kind=icons.arrow.n===0 && icons.badge.n===0 ? 'empty' : 'visible';
    const key=[state.dpr.toFixed(3),state.css,sx,kind].join('-');
    if(captures[key])return;
    const scene=document.createElement('canvas');
    scene.width=Math.min(target.width,Math.round(615*sx));
    scene.height=Math.min(target.height,Math.round(106*sy));
    draw.call(scene.getContext('2d'),target,0,0,scene.width,scene.height,0,0,scene.width,scene.height);
    captures[key]={t:state.t,png:scene.toDataURL()};
  }
  function frame() {
    if (armed && samples.length<1000) sample();
    requestAnimationFrame(frame);
  }
  window.frameProbe = {
    pending:()=>pending,
    arm(){samples=[];captures={};armed=true;},
    sample,
    stop(){armed=false;return {samples,captures,events:[...events]};}
  };
  window.frameProbe.arm();
  requestAnimationFrame(frame);
}

function fingerprint(row) {
  return [row.dpr.toFixed(3), row.css, (row.backing/row.client).toFixed(2)].join('/');
}
function difference(a,b) {
  if (a.sw!==b.sw || a.sh!==b.sh) return 1;
  let diff=0,union=0;
  for(let i=0;i<a.key.length;i++){
    diff+=Number(a.key[i]!==b.key[i]);
    union+=Number(a.key[i]==='1'||b.key[i]==='1');
  }
  return union ? diff/union : 0;
}
function saveMask(data,file) {
  const png = new PNG({width:data.sw*5,height:data.sh*5});
  for(let y=0;y<png.height;y++) for(let x=0;x<png.width;x++) {
    const color=data.key[Math.floor(y/5)*data.sw+Math.floor(x/5)]==='1'?20:240;
    const i=(y*png.width+x)*4;
    png.data[i]=png.data[i+1]=png.data[i+2]=color;png.data[i+3]=255;
  }
  fs.writeFileSync(file,PNG.sync.write(png));
}

async function main() {
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tablecanvas-dpr-'));
  const software=run==='software';
  const race=run==='race';
  const ctx=await chromium.launchPersistentContext(temp,{
    viewport:null,executablePath:process.env.CHROME_PATH,
    args:['--force-device-scale-factor=1.25','--window-size=1280,850','--enable-gpu',
      ...(software?['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-accelerated-2d-canvas','--disable-gpu-rasterization']:['--use-angle=d3d11'])]
  });
  try {
    const settings=await ctx.newPage();
    await settings.goto('chrome://settings/appearance');
    const fonts=process.env.TABLE_DPR_PROBE_FONT;
    const report={run,stages:[],errors:[],controls:{},anomalies:[]};
    const baselines = new Map(), frames=[];
    async function pageFor(delaySvg=false) {
      const page=await ctx.newPage();
      page.on('pageerror',err=>report.errors.push(String(err)));
      await page.addInitScript(observe,{delaySvg});
      if(delaySvg && fonts) await page.route('**/dpr-test-font.woff2',async route=>{
        await wait(1000);
        await route.fulfill({contentType:'font/woff2',path:fonts});
      });
      return page;
    }
    const open=(p,css,n)=>p.goto(base+'/v128/?tables='+n+'&css='+css,{waitUntil:'domcontentloaded'});
    const metrics=(cdp,dpr)=>cdp.send('Emulation.setDeviceMetricsOverride',{width:1180,height:770,deviceScaleFactor:dpr,mobile:false});
    const setCss=(p,css)=>p.evaluate(value=>{
      document.documentElement.style.zoom=value;
      const selector=document.getElementById('zoom');
      if(selector)selector.value=String(value);
    },css);
    async function finish(p,label,{control=false,screenshot=false}={}) {
      const {samples,events,captures}=await p.evaluate(()=>window.frameProbe.stop());
      const last=samples.at(-1);
      if(!last) throw Error('Нет кадров '+label);
      const focus=samples.filter(s=>fingerprint(s)===fingerprint(last));
      if (control || !baselines.has(fingerprint(last))) baselines.set(fingerprint(last),last);
      frames.push({label,samples,control});
      report.stages.push({label,frames:samples.length,matchingState:focus.length,dpr:last.dpr,css:last.css,
        backingScale:last.backing/last.client,stableInk:Object.fromEntries(Object.entries(last.icons).map(([k,v])=>[k,v.n])),
        canvasRectWidth:last.rect,events});
      const key=[last.dpr.toFixed(3),last.css,last.backing/last.client].join('-');
      const pair=['empty','visible'].map(kind=>{
        const capture=captures[key+'-'+kind];
        if(!capture)return null;
        const name=label+'-'+kind+'.png';
        fs.writeFileSync(path.join(output,name),Buffer.from(capture.png.split(',')[1],'base64'));
        return {name,t:capture.t};
      });
      if(pair.some(Boolean)) report.stages.at(-1).captures=pair;
      if(screenshot) {
        const session=await ctx.newCDPSession(p);
        const {data}=await session.send('Page.captureScreenshot',{format:'png',fromSurface:true});
        await session.detach();
        const surface=PNG.sync.read(Buffer.from(data,'base64'));
        const image=new PNG({width:Math.min(1040,surface.width),height:Math.min(300,surface.height)});
        PNG.bitblt(surface,image,0,0,image.width,image.height,0,0);
        fs.writeFileSync(path.join(output,label+'.png'),PNG.sync.write(image));
      }
      console.log(run,label,samples.length,last.dpr,last.css,JSON.stringify(report.stages.at(-1).stableInk));
    }
    if(race){
      for (const [from,to,css] of [[.999,1.1,1],[1.1,.999,.67],[1.25,1.1,.8]]) {
        const page=await pageFor(480);
        await page.addInitScript(workload,{mode:'CPU+GPU',profile:'heavy-hw'});
        const session=await ctx.newCDPSession(page);
        await metrics(session,from);
        await open(page,1,12);
        await page.waitForFunction(()=>window.frameProbe.pending()>0,{},{timeout:8000});
        const at=await page.evaluate(()=>({pending:window.frameProbe.pending(),dpr:devicePixelRatio,t:performance.now()}));
        await metrics(session,to);
        await setCss(page,css);
        await wait(1450);
        await finish(page,'race-'+from+'-to-'+to+'-css'+css,{screenshot:true});
        report.stages.at(-1).changeDuringDecode=at;
        await page.evaluate(()=>window.endLoad());
        await page.close();
      }
    } else {
    const desktop=await pageFor();
    const cdp=await ctx.newCDPSession(desktop);
    for (const dpr of [1,1.1,1.25,1.5]) for (const css of [1,.8,.67]) {
      await metrics(cdp,dpr);
      await open(desktop,css,1);await wait(330);
      await finish(desktop,'cold-dpr'+dpr+'-css'+css,{control:true,screenshot:css===1||dpr===1.1});
    }
    await desktop.close();
    const live=await pageFor(true);
    const liveCdp=await ctx.newCDPSession(live);
    await metrics(liveCdp,1);
    await open(live,1,12);
    await wait(1350);
    await finish(live,'loaded-cold',{screenshot:true});
    await live.evaluate(workload,{mode:'CPU+GPU',profile:software?'heavy-sw':'heavy-hw'});
    for (const [dpr,css] of [[1.1,1],[1.25,.67],[1,.8],[1.5,1],[1.1,.67],[1,1],[1.25,1]]) {
      await live.evaluate(()=>window.frameProbe.arm());
      await metrics(liveCdp,dpr);await setCss(live,css);
      await wait(550);
      await finish(live,'live-dpr'+dpr+'-css'+css,{screenshot:dpr===1.1});
    }
    report.loadEmulated=await live.evaluate(()=>window.endLoad());
    await live.close();
    const native=await pageFor(true);
    await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(1));
    await open(native,1,12);await native.bringToFront();await wait(1350);
    await finish(native,'native-cold',{screenshot:true});
    await native.evaluate(workload,{mode:'CPU+GPU',profile:software?'heavy-sw':'heavy-hw'});
    for (const [zoom,css] of [[.9,1],[.8,1],[1,.67],[.8,.67],[1,1],[1.25,.8],[.8,1]]) {
      await native.evaluate(()=>window.frameProbe.arm());
      await settings.evaluate(value=>chrome.settingsPrivate.setDefaultZoom(value),zoom);
      await setCss(native,css);await native.bringToFront();await wait(550);
      await finish(native,'browser'+zoom+'-css'+css,{screenshot:css===.67||zoom===.9});
    }
    report.loadNative=await native.evaluate(()=>window.endLoad());
    }
    const saved=new Set();
    for (const {label,samples} of frames) {
      const stats={};
      for (const s of samples) {
        const ref=baselines.get(fingerprint(s));
        if(!ref)continue;
        for(const [kind,v] of Object.entries(s.icons)){
          const expected=ref.icons[kind];
          if(!expected?.n || !v.visibleBackground)continue;
          const diff=difference(v,expected);
          if(!diff)continue;
          const category=v.n===0?'empty':diff>.28?'shape':'minor';
          const field=kind+'-'+category;
          stats[field]=(stats[field]||0)+1;
          const key=[kind,fingerprint(s),category,v.key].join('/');
          if(category==='minor'||saved.has(key)||report.anomalies.length>=48)continue;
          saved.add(key);
          const name='candidate-'+report.anomalies.length+'-'+kind+'-'+category;
          saveMask(v,path.join(output,name+'.png'));
          saveMask(expected,path.join(output,name+'-ref.png'));
          report.anomalies.push({name,label,t:s.t,dpr:s.dpr,css:s.css,diff,ink:v.n,refInk:expected.n,last:v.last});
        }
      }
      report.stages.find(row=>row.label===label && !row.comparison).comparison=stats;
    }
    report.controls=[...baselines.keys()];
    fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2));
    console.log(run,'total',frames.reduce((n,f)=>n+f.samples.length,0),'saved',report.anomalies.length,'errors',report.errors);
  } finally {await ctx.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
