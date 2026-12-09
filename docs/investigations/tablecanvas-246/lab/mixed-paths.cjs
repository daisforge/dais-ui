const fs=require('node:fs'),path=require('node:path');
const dep=path.dirname(path.dirname(require.resolve('playwright/package.json'))),{chromium}=require(dep+'/playwright'),{PNG}=require(dep+'/pngjs');
const root=process.env.TABLE_LAB_ROOT,dir=path.join(__dirname,'inputs');
const inputs=['2d41','51060'].map((prefix,i)=>({name:i?'badge':'arrow',dim:i?14:24,svg:fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(s=>s.startsWith(prefix)&&s.endsWith('.svg'))),'utf8')}));
async function mixed({inputs}){
 const losses=[],denied=[];let decoded=0;
 function surface(w,h){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;canvas.addEventListener('contextlost',()=>losses.push(performance.now()));return canvas}
 async function image(svg){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);try{await im.decode();decoded++}catch(e){denied.push(String(e));throw e}return im}
 function draw(im,n){const c=surface(n,n);c.getContext('2d').drawImage(im,0,0,n,n);return c}
 function mask(c){return c.getContext('2d').getImageData(0,0,c.width,c.height).data.filter((_,k)=>k%4===3).join(',')}
 const dest=surface(1024,1024),ctx=dest.getContext('2d');
 const control=[];for(const s of inputs)control.push(mask(draw(await image(s.svg),s.dim)));
 const probes=[];let variants=0;
 for(let wave=0;wave<12;wave++){
 const jobs=Array.from({length:96},async(_,idx)=>{
 const id=wave*96+idx,s=inputs[idx%2];const ratio=(1+(id%191)/311).toFixed(4);
 const svg=s.svg.replace('<path','<path transform="translate('+((id%17)/17).toFixed(3)+' 0) scale('+ratio+')"');
 const im=await image(svg);const tile=draw(im,14+id%41);ctx.drawImage(tile,(id*17)%900,(id*23)%900);variants++;
 });
 for(const [j,s] of inputs.entries()){
 jobs.splice(17,0,(async()=>{
 // Изменение метаданных даёт новый data URL при той же геометрии иконки.
 const im=await image(s.svg.replace('</svg>','<desc>sample '+wave+'</desc></svg>'));
 const tile=draw(im,s.dim);
 const copy=surface(s.dim,s.dim);copy.getContext('2d').drawImage(tile,0,0); // копия, без синхронного readback
 const late=()=>draw(im,s.dim);
 probes.push({wave,j,tile,copy,late});
 })());
 }
 await Promise.all(jobs);
 await new Promise(r=>requestAnimationFrame(r));
 }
 const result=probes.map(({wave,j,tile,copy,late})=>({wave,icon:inputs[j].name,firstCopy:mask(copy)===control[j],retained:mask(tile)===control[j],freshDraw:mask(late())===control[j]}));
 return {variants,decoded,denied,contextLoss:losses.length,result};
}
(async()=>{for(const mode of ['gpu','cpu']){
 const b=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:mode==='gpu'?['--enable-gpu','--use-angle=d3d11']:['--disable-gpu','--disable-accelerated-2d-canvas']});
 try{const p=await b.newPage();const report=await p.evaluate(mixed,{inputs});console.log(mode,report.variants,report.decoded,report.contextLoss,report.result.filter(s=>!s.firstCopy||!s.retained||!s.freshDraw));fs.writeFileSync(path.join(__dirname,'mixed-paths-'+mode+'.json'),JSON.stringify(report,null,2));}finally{await b.close()}
}})().catch(e=>{console.error(e);process.exitCode=1;});
