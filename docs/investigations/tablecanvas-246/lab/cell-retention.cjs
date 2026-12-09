const fs=require('node:fs'),path=require('node:path');
const dep=path.dirname(path.dirname(require.resolve('playwright/package.json'))),esbuild=require(dep+'/esbuild'),{chromium}=require(dep+'/playwright');
const root=process.env.TABLE_LAB_ROOT,wt=path.join(root,'v128');
async function main(){
 const source=fs.readFileSync(path.join(__dirname,'Stand.tsx'),'utf8').split('const mount =')[0].replace('length: 28','length: 600')
 .replace('const getSubRows =',`const plainBadge=()=> <Canvas.Badge size="m" view="default" text="OK"/>;
 const otherCols=[columns[0],{...columns[1],renderCell:plainBadge,renderSubRowCell:plainBadge,subRow:{renderSubRowCell:plainBadge}}];const getSubRows =`)
 .replace('columnConfig={columns}','columnConfig={index%2 ? otherCols : columns}');
 const hooks={name:'observe-retention',setup(b){
 b.onLoad({filter:/[\\/]renderer[\\/]canvasCellRenderer\.ts$/},a=>{
   let contents=fs.readFileSync(a.path,'utf8');
   contents='const probeOwners=new WeakMap();window.crossReads={own:0,other:0,keptOther:0};\n'+contents;
   const anchor='storeRenderData(cellId, cell, renderResult);';
   if(!contents.includes(anchor))throw Error('Missing draw point');
   contents=contents.replace(anchor,`const host=ctx.canvas.closest?.('[data-probe-table]');
   const prev=previousRenderData?.canvasRoot, owner=prev && probeOwners.get(prev);
   if(host && owner){if(host.dataset.probeId===owner)window.crossReads.own++;else {window.crossReads.other++;if(prev===renderResult?.canvasRoot)window.crossReads.keptOther++;}}
   if(host && renderResult?.canvasRoot){
     host.dataset.probeId??=String(window.probeHostCount=(window.probeHostCount??0)+1);
     probeOwners.set(renderResult.canvasRoot,host.dataset.probeId);
   }
   `+anchor);
   return {loader:'ts',contents};
 });
 b.onLoad({filter:/[\\/]canvas[\\/]cells[\\/]state\.ts$/},a=>({loader:'ts',contents:fs.readFileSync(a.path,'utf8')+
 '\nwindow.readStoredCells=()=>({keys:renderDataMap.size,roots:new Set(Array.from(renderDataMap.values(), v=>v.canvasRoot).filter(Boolean)).size});'}));
 b.onLoad({filter:/[\\/]cells[\\/]iconSprites[\\/]index\.ts$/},a=>({loader:'ts',contents:fs.readFileSync(a.path,'utf8')+
 '\nwindow.readIconCounts=()=>({sprites:defaultIconManager.spriteCache.size,listeners:defaultIconManager.loadListeners.size,pending:defaultIconManager.pendingLoads.size});'}));}};
 const bundled=await esbuild.build({absWorkingDir:wt,stdin:{contents:source+
 'const r=createRoot(document.getElementById("root"));window.mountTest=()=>r.render(<Stand/>);window.unmountTest=()=>r.render(null);window.mountTest();',loader:'tsx',resolveDir:wt},tsconfig:path.join(wt,'tsconfig.base.json'),jsx:'automatic',write:false,outdir:'out',bundle:true,minify:true,define:{'process.env.NODE_ENV':'"production"','import.meta.env.DEV':'false','process.env':'{}'},loader:Object.fromEntries(['svg','ttf','woff','woff2','png','webp'].map(e=>['.'+e,'dataurl'])),alias:{'@glideappsfinal/glide-data-grid':path.join(root,'deps-v128','package')},plugins:[hooks],nodePaths:[path.join(root,'historical','node_modules'),dep],logLevel:'silent'});
 const b=await chromium.launch({executablePath:process.env.CHROME_156_PATH});try{
 const p=await b.newPage();await p.route('http://table.test/**',r=>{const name=new URL(r.request().url()).pathname;const ext=path.extname(name);
 if(!ext)return r.fulfill({contentType:'text/html',body:'<link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script src="/app.js"></script>'});
 const f=bundled.outputFiles.find(i=>i.path.endsWith(ext));return f?r.fulfill({body:Buffer.from(f.contents),contentType:ext==='.css'?'text/css':'text/javascript'}):r.fulfill({status:404,body:''})});
 await p.addInitScript(()=>{
   const ids=new WeakMap(),draw=CanvasRenderingContext2D.prototype.drawImage;
   window.probeDrawCounts={};
   CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
     const result=draw.call(this,src,...args);
     if(src instanceof HTMLImageElement && src.src.includes('data:image/svg')){
       if(src.src.includes('M9.36813'))ids.set(this.canvas,'badge');
       if(src.src.includes('M7.96967')||src.src.includes('M4.46967'))ids.set(this.canvas,'tree');
     }
     const id=this.canvas.closest?.('[data-probe-table]')?.dataset.probeTable;
     if(id!==undefined && ids.has(src)){const key=id+'-'+ids.get(src);window.probeDrawCounts[key]=(window.probeDrawCounts[key]||0)+1;}
     return result;
   };
 });
 await p.goto('http://table.test/');await p.waitForFunction(()=>window.readStoredCells?.().roots>0);
 const cdp=await p.context().newCDPSession(p);const report=[];
 async function read(stage){await p.waitForTimeout(120);await cdp.send('HeapProfiler.collectGarbage');report.push(await p.evaluate(stage=>({stage,...readStoredCells(),...readIconCounts(),crossReads:{...crossReads},tables:document.querySelectorAll('section[data-probe-table]').length,canvases:document.querySelectorAll('canvas').length,scroll:Math.max(...Array.from(document.querySelectorAll('div'),e=>e.scrollTop))}),stage));}
 await read('mount');await p.evaluate(()=>probeTableCount(12));await p.waitForFunction(()=>document.querySelectorAll('section[data-probe-table]').length===12);await read('12');
 await p.evaluate(()=>probeTableCount(1));await p.waitForFunction(()=>document.querySelectorAll('section[data-probe-table]').length===1);await read('1');
 const scroller=p.locator('section[data-probe-table="0"] div').evaluateAll(nodes=>{const n=nodes.filter(e=>getComputedStyle(e).overflowY.match(/auto|scroll/)&&e.clientHeight>0&&e.scrollHeight>e.clientHeight).sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];if(!n)throw Error('missing scroller');n.dataset.retentionScroll='1';return n.scrollHeight;});await scroller;
 for(let i=1;i<=38;i++){await p.locator('[data-retention-scroll]').evaluate((e,i)=>e.scrollTop=i*640,i);await p.waitForTimeout(60);if(i%10===0||i===38)await read('scroll-'+i)}
 await p.evaluate(()=>unmountTest());await p.waitForFunction(()=>!document.querySelector('section[data-probe-table]'));await p.waitForTimeout(600);await read('unmount');await p.evaluate(()=>mountTest());await p.waitForSelector('canvas');await read('remount');
 const draws=await p.evaluate(()=>window.probeDrawCounts);
 console.log(JSON.stringify({last:report.at(-1),draws}));fs.writeFileSync(path.join(__dirname,'cell-retention.json'),JSON.stringify({report,draws},null,2));
 }finally{await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
