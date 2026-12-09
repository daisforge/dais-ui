const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const [deps,base]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
const {PNG}=require(path.join(deps,'pngjs'));
const dir=path.join(__dirname,'dpr-frames','screen');
fs.mkdirSync(dir,{recursive:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));

function crop(source,meta,kind,row,logicalWidth=16){
  const {rect,client}=meta;
  const deviceX=source.width/meta.viewport.width,deviceY=source.height/meta.viewport.height;
  const sx=rect.width/client.width*deviceX,sy=rect.height/client.height*deviceY;
  const x=Math.floor(rect.x*deviceX+(kind==='badge'?454:5)*sx);
  const y=Math.floor(rect.y*deviceY+(41+row*32)*sy);
  const w=Math.ceil(logicalWidth*sx),h=Math.ceil(18*sy);
  const png=new PNG({width:w,height:h});
  PNG.bitblt(source,png,x,y,w,h,0,0);
  return png;
}
function shape(png,kind,cutoff){
  const {data,width,height}=png;
  const ink=new Set();
  for(let i=0;i<width*height;i++){
    const r=data[i*4],g=data[i*4+1],b=data[i*4+2];
    if(kind==='arrow'?Math.max(r,g,b)<cutoff:r>180&&g<cutoff&&r-g>48)ink.add(i);
  }
  const counts=[];
  while(ink.size){
    const first=ink.values().next().value;
    const pending=[first];
    ink.delete(first);
    for(let i=0;i<pending.length;i++){
      const id=pending[i], x=id%width, y=Math.floor(id/width);
      for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++){
        if(x+ox>=0&&x+ox<width&&y+oy>=0&&y+oy<height){
          const next=(y+oy)*width+x+ox;
          if(ink.delete(next))pending.push(next);
        }
      }
    }
    counts.push(pending.length);
  }
  return counts.sort((a,b)=>b-a);
}
function compare(candidates,kind) {
  const focus=candidates.filter(r=>r.kind===kind && r.loose.length);
  const examples=focus.filter(r=>r.strict.length>=2).sort((a,b)=>b.strict[1]-a.strict[1]);
  const chosen=examples[0]||focus[0];
  if(!chosen)return null;
  const variation=focus.find(r=>r.setting===chosen.setting && r.row===chosen.row && r.offset!==chosen.offset);
  const shots=[chosen,variation].filter(Boolean);
  const out=new PNG({width:shots.length*220,height:200});
  out.data.fill(255);
  for(const [col,shot] of shots.entries()){
    const p=shot.png;
    for(let y=0;y<p.height*7;y++)for(let x=0;x<p.width*7;x++){
      const src=(Math.floor(y/7)*p.width+Math.floor(x/7))*4,dst=((y+12)*out.width+x+col*220+12)*4;
      p.data.copy(out.data,dst,src,src+4);
    }
  }
  fs.writeFileSync(path.join(dir,kind+'-detail.png'),PNG.sync.write(out));
  return shots.map(({png,...rest})=>rest);
}
async function main(){
  const ctx=await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(),'tablecanvas-composite-')),{
    viewport:null,executablePath:process.env.CHROME_PATH,
    args:['--force-device-scale-factor=1.25','--window-size=1280,850','--enable-gpu','--use-angle=d3d11']
  });
  try{
    const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
    const page=await ctx.newPage();await page.goto(base+'/v128/');await page.bringToFront();
    const session=await ctx.newCDPSession(page);
    const cands=[],cases=[];
    async function matrix(setting,cssValues){
      for(const css of cssValues)for(const offset of [0,.25,.5,.75]){
        await page.evaluate(({css,offset})=>{
          document.documentElement.style.zoom=css;
          const root=document.getElementById('root');
          root.style.marginTop=offset+'px';root.style.marginLeft=offset+'px';
        },{css,offset});
        await pause(120);
        const meta=await page.evaluate(()=>{
          const c=document.querySelector('canvas[data-testid="data-grid-canvas"]');
          return {dpr:devicePixelRatio,rect:c.getBoundingClientRect().toJSON(),viewport:{width:innerWidth,height:innerHeight},
            client:{width:c.clientWidth,height:c.clientHeight}};
        });
        const {data}=await session.send('Page.captureScreenshot',{format:'png',fromSurface:true});
        const png=PNG.sync.read(Buffer.from(data,'base64'));
        const tag=setting+'-css'+css;
        if(offset===0) {
          const sample=new PNG({width:Math.min(1050,png.width),height:Math.min(360,png.height)});
          PNG.bitblt(png,sample,0,0,sample.width,sample.height,0,0);
          fs.writeFileSync(path.join(dir,tag+'.png'),PNG.sync.write(sample));
        }
        for(const row of [0,4]) for(const kind of ['arrow','badge']){
          const detail=crop(png,meta,kind,row);
          cands.push({png:detail,setting:tag,dpr:meta.dpr,offset,row,kind,
            strict:shape(detail,kind,kind==='arrow'?214:170), loose:shape(detail,kind,kind==='arrow'?238:192)});
        }
        cases.push({tag,dpr:meta.dpr,offset,meta});
      }
      console.log(setting,cases.length);
    }
    for(const dpr of [1.1,1.25]) {
      await session.send('Emulation.setDeviceMetricsOverride',{width:1180,height:770,deviceScaleFactor:dpr,mobile:false});
      await matrix('emulated'+dpr,[1,.67]);
    }
    await session.send('Emulation.clearDeviceMetricsOverride');
    for(const zoom of [.8,.9,1]){
      await settings.evaluate(n=>chrome.settingsPrivate.setDefaultZoom(n),zoom);
      await page.bringToFront();await pause(150);
      await matrix('browser'+zoom,[1,.67]);
    }
    fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify({
      cases,candidates:cands.map(({png,...rest})=>rest),examples:['arrow','badge'].map(kind=>compare(cands,kind))
    },null,2));
  }finally{await ctx.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
