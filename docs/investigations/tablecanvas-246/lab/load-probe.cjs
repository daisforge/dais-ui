const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const [root,deps,base,profile]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
const {PNG}=require(path.join(deps,'pngjs'));
const {observe}=require('./multi-probe.cjs');
const heavy=profile==='heavy-hw'||profile==='heavy-sw';
const out=path.join(__dirname,'multi','load',heavy?profile:'');
fs.mkdirSync(out,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const workload=require('./workload.cjs');
async function main(){
  const ctx=await chromium.launchPersistentContext(fs.mkdtempSync(path.join(root,'load-chrome-')),{viewport:null,
    executablePath:process.env.CHROME_PATH,
    args:['--force-device-scale-factor=1.25','--window-size=1280,800','--enable-gpu',
      ...(profile==='heavy-sw'?['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-accelerated-2d-canvas','--disable-gpu-rasterization']:['--use-angle=d3d11'])]});
  try{
    const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
    const browserCdp=await ctx.browser().newBrowserCDPSession();
    const info=await browserCdp.send('SystemInfo.getInfo');
    const result={gpu:info.gpu.devices.map(d=>({name:d.deviceString,driver:d.driverVersion})),features:info.gpu.featureStatus,modes:[],cycles:[]};
    const page=await ctx.newPage();const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await page.addInitScript(observe,{delayed:false});
    const cdp=await ctx.newCDPSession(page);
    const snap=async label=>{
      const rows=await page.evaluate(()=>window.probeCapture());
      const groups={};
      for(const row of rows){
        const [index,kind]=row.key.split(':');
        const hash=data=>crypto.createHash('sha256').update(data).digest('hex').slice(0,12);
        const img=PNG.sync.read(Buffer.from(row.pixels.split(',')[1],'base64'));
        const values=new Set();
        for(let i=0;i<img.data.length;i+=4)values.add(img.data.readUInt32BE(i));
        const key=[kind,row.drawDpr,hash(row.src),hash(img.data),values.size].join('/');
        (groups[key]??=[]).push(Number(index));
      }
      return {label,t:await page.evaluate(()=>performance.now()),groups};
    };
    for(const mode of (heavy?['idle','CPU+GPU']:['idle','CPU','GPU','CPU+GPU'])){
      await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(1));
      if(heavy) await page.addInitScript(workload,{mode,profile});
      await page.goto(base+'/v128/?tables=12');await page.bringToFront();
      await page.waitForFunction(()=>window.probeCapture().length===24);
      const samples=[await snap('before')];
      if(!heavy) await page.evaluate(workload,{mode});
      await pause(500);samples.push(await snap('loaded'));
      await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(.8));
      await page.waitForFunction(()=>Math.abs(devicePixelRatio-1)<.01);
      for(let i=0;i<8;i++){samples.push(await snap('zoom-'+i));await pause(100);}
      await page.mouse.move(350,160);await page.mouse.wheel(0,650);await pause(200);await page.mouse.wheel(0,-1000);
      if(heavy){
        for(const zoom of [1.25,.8,1,.8]){
          await settings.evaluate(n=>chrome.settingsPrivate.setDefaultZoom(n),zoom);
          await pause(250);samples.push(await snap('change-'+zoom));
        }
      }
      await pause(450);samples.push(await snap('scrolled'));
      const load=await page.evaluate(()=>window.endLoad());await pause(600);samples.push(await snap('after'));
      await page.screenshot({path:path.join(out,mode+'.png'),clip:{x:0,y:0,width:650,height:180}});
      result.modes.push({mode,load,samples,events:await page.evaluate(()=>window.probeEvents)});
      fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(result,null,2));
      console.log(mode,JSON.stringify(load));
    }
    async function setCount(n){
      await page.evaluate(n=>window.probeTableCount(n),n);
      await page.waitForFunction(n=>window.probeCapture().length===2*n && document.querySelectorAll('[data-probe-table]').length===n,n);
      await pause(280);
    }
    for(let i=0;!heavy && i<=6;i++){
      if(i) await setCount(12);
      await setCount(1);
      await cdp.send('HeapProfiler.collectGarbage');
      result.cycles.push({cycle:i,heap:await cdp.send('Runtime.getHeapUsage'),dom:await cdp.send('Memory.getDOMCounters')});
    }
    result.errors=errors;
    fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(result,null,2));
    console.log('cycles',result.cycles.map(r=>[r.heap.usedSize,r.dom.nodes,r.dom.jsEventListeners]));
  }finally{await ctx.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
