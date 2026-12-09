const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const root=process.env.TABLE_LAB_ROOT;
const reportDir=path.join(root,'fork-raster-results');
const expected=PNG.sync.read(fs.readFileSync(path.join(__dirname,'../evidence/2-sprite.png')));
async function main(){
  const b=await chromium.launch({executablePath:process.env.CHROME_156_PATH,headless:false,args:['--disable-gpu']});
  try{
    const results=[];
    for (const [hairline,simulate] of [[0,false],[1,false],[1,true]]){
      const p=await b.newPage({viewport:{width:1476,height:897},deviceScaleFactor:1});
      await p.addInitScript(()=>{
        window.queueTrace={maxSeq:0,ticks:0,repairs:0};
        const draw=CanvasRenderingContext2D.prototype.drawImage;
        const sprites=new WeakMap();
        window.badgeSources=new Set();
        CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
          const value=draw.call(this,src,...args);
          if(src instanceof HTMLImageElement && this.canvas.width===14 && src.src.includes('M9.36813')) sprites.set(this.canvas,true);
          if(sprites.has(src) && this.canvas.matches?.('canvas[data-testid="data-grid-canvas"]')) window.badgeSources.add(src);
          return value;
        };
      });
      await p.route('**/skeleton/app.js',r=>r.fulfill({path:path.join(root,'site/queue-trace/app.js'),contentType:'text/javascript'}));
      let release;
      const pending=new Promise(resolve=>{release=resolve;});
      await p.route('**/rows*',async r=>{await pending;await r.continue();});
      await p.goto('http://127.0.0.1:60740/skeleton/?hairline='+hairline+(simulate?'&simulateBadgeLoss=1':''),{waitUntil:'domcontentloaded'});
      const reached=await p.waitForFunction(()=>window.queueTrace.maxSeq>600,null,{timeout:35000}).then(()=>true,e=>{if(e.name!=='TimeoutError')throw e;return false;});
      const before=await p.evaluate(()=>({...window.queueTrace}));
      release();
      await p.waitForFunction(()=>window.badgeSources.size>0);
      const r=await p.locator('canvas[data-testid="data-grid-canvas"]').first().boundingBox();
      await p.mouse.move(r.x+15,r.y+170);
      await p.mouse.wheel(0,200);await p.waitForTimeout(140);await p.mouse.wheel(0,-200);await p.waitForTimeout(180);
      const capture=await p.evaluate(()=>({counters:window.queueTrace,source:[...window.badgeSources][0].toDataURL()}));
      const src=PNG.sync.read(Buffer.from(capture.source.split(',')[1],'base64'));
      let different=0;
      for(let j=3;j<src.data.length;j+=4) if(src.data[j]!==expected.data[j]) different++;
      if(simulate) {
        await p.screenshot({path:path.join(reportDir,'simulated-badge.png'),clip:{x:r.x+435,y:r.y+28,width:220,height:70}});
        if(different!==0) throw Error('Synthetic reference mismatch: '+different);
      }
      results.push({hairline,simulate,reached,before,after:capture.counters,different});
      fs.writeFileSync(path.join(reportDir,'queue.json'),JSON.stringify(results,null,2));
      console.log(results.at(-1));await p.close();
    }
  }finally{await b.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
