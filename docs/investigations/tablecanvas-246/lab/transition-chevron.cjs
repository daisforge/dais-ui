// Compare each sampled frame with the independently learned resting image at its geometry.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {bundle}=require('./fixed-chevron.cjs');
function observeTransitions(){
  const nodes=new WeakMap(), positions=new Map(), controls=new Map(), frames=[], unknown=new Map();
  let grid, active=false, turn=0, draws=0, previousDraws=0, examples=[];
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  function geometry(c){return [c.width,c.height,c.clientWidth,c.clientHeight].join('/');}
  function alpha(c){return c.getContext('2d').getImageData(0,0,c.width,c.height).data.filter((_,k)=>k%4===3);}
  const sourceStats={created:0,lateMatches:0,lateMismatch:0,copyMismatch:0};
  CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
    const value=draw.call(this,src,...args);
    if(src instanceof HTMLImageElement && src.src.includes('M7.96967') && this.canvas.width===this.canvas.height && !this.canvas.isConnected){
      nodes.set(this.canvas,alpha(this.canvas));sourceStats.created++;
    }
    const original=nodes.get(src),c=this.canvas;
    if(original && c.matches?.('[data-testid="data-grid-canvas"]') && args.length===4){
      grid=c;
      const t=this.getTransform(),[x,y,w,h]=args;
      const p={x:Math.round(t.a*x+t.e),y:Math.round(t.d*y+t.f),w:Math.round(w*t.a),h:Math.round(h*t.d)};
      const g=geometry(c),current=positions.get(g);
      if(p.y*c.clientHeight/c.height>35 && (!current||p.y<=current.y)){
        positions.set(g,p);draws++;
        if(active){
          const direct=alpha(src);
          if(direct.every((v,k)=>v===original[k]))sourceStats.lateMatches++;else sourceStats.lateMismatch++;
          const copy=document.createElement('canvas');copy.width=src.width;copy.height=src.height;
          draw.call(copy.getContext('2d'),src,0,0);
          if(!alpha(copy).every((v,k)=>v===direct[k])) sourceStats.copyMismatch++;
        }
      }
    }
    return value;
  };
  window.beforePass=()=>{};window.endPass=()=>{};
  const pixels=p=>grid.getContext('2d').getImageData(p.x,p.y,p.w,p.h).data;
  function measure(){
    requestAnimationFrame(measure);
    if(!active||!grid)return;
    const g=geometry(grid),ref=controls.get(g);
    if(!ref){unknown.set(g,(unknown.get(g)||0)+1);return;}
    const v=pixels(ref.p);let peak=0,over16=0;
    for(let i=0;i<v.length;i+=4){const d=Math.max(...[0,1,2,3].map(j=>Math.abs(v[i+j]-ref.data[i+j])));peak=Math.max(peak,d);if(d>16)over16++;}
    frames.push({turn,g,dpr:devicePixelRatio,redrawn:draws!==previousDraws,peak,over16});
    if(over16 && examples.length<12)examples.push({frame:frames.length-1,rgba:[...v],expected:[...ref.data],p:ref.p});
    previousDraws=draws;
  }
  requestAnimationFrame(measure);
  window.hasArrow=()=>grid&&positions.has(geometry(grid));
  window.calibrate=()=>{
    const g=geometry(grid),p=positions.get(g),data=pixels(p);
    if(!data.some((v,i)=>i%4===0&&v<data[0]-30))throw Error('Missing arrow in geometry control');
    controls.set(g,{p,data});return {g,p,dpr:devicePixelRatio};
  };
  window.beginTurns=()=>{previousDraws=draws;active=true;};window.setTurn=v=>{turn=v;};
  window.stopTurns=()=>{active=false;return {frames,unknown:[...unknown],examples,sourceStats};};
}
async function main(){
 const build=await bundle(),results=[];
 const ctx=await chromium.launchPersistentContext('',{viewport:null,executablePath:process.env.CHROME_156_PATH,args:['--enable-gpu','--use-angle=d3d11','--force-device-scale-factor=1.25','--window-size=1280,850']});
 try{
  const settings=await ctx.newPage();await settings.goto('chrome://settings/appearance');
  const zoom=z=>settings.evaluate(v=>chrome.settingsPrivate.setDefaultZoom(v),z);
  for(const full of [false,true]){
    const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
    await p.addInitScript(observeTransitions);
    await p.route('http://table.test/**',r=>{
      const ext=path.extname(new URL(r.request().url()).pathname);
      if(!ext)return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script>window.fullControl='+full+'</script><script src="/app.js"></script>'});
      const f=build.outputFiles.find(f=>f.path.endsWith(ext));
      return f?r.fulfill({body:Buffer.from(f.contents),contentType:ext==='.css'?'text/css':'text/javascript'}):r.fulfill({status:404,body:''});
    });
    await zoom(1);await p.goto('http://table.test/v128/?tables=1&hairline=1');await p.bringToFront();await p.mouse.move(950,650);
    const controls=[];
    for(const z of [1,.8,1]){
      await zoom(z);await p.waitForFunction(d=>Math.abs(devicePixelRatio-d)<.01,1.25*z);
      await p.waitForFunction(()=>window.hasArrow());await p.waitForTimeout(500);controls.push(await p.evaluate(()=>window.calibrate()));
    }
    assert.notEqual(controls[0].g,controls[1].g);assert.deepEqual(controls[0],controls[2]);
    await p.evaluate(()=>window.beginTurns());
    for(let i=1;i<=16;i++){await p.evaluate(n=>window.setTurn(n),i);await zoom(i%2?.8:1);await p.waitForTimeout(240);}
    const report=await p.evaluate(()=>window.stopTurns());
    assert.ok(!errors.length&&report.frames.length>32&&report.frames.some(f=>!f.redrawn));
    results.push({full,version:ctx.browser().version(),controls,...report});
    console.log(full,report.frames.length,'max delta',Math.max(...report.frames.map(f=>f.peak)),'different',report.frames.filter(f=>f.over16).length,'unknown',report.unknown,'sources',report.sourceStats);await p.close();
  }
 }finally{await ctx.close();}
 fs.writeFileSync(path.join(__dirname,'transition-chevron.json'),JSON.stringify(results)+'\n');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
