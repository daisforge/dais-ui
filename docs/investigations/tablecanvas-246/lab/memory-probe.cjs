const fs=require('node:fs'),path=require('node:path');
const [deps,base]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function heapSummary(cdp) {
  const chunks=[];
  const chunk=({chunk})=>chunks.push(chunk);
  cdp.on('HeapProfiler.addHeapSnapshotChunk',chunk);
  try {await cdp.send('HeapProfiler.takeHeapSnapshot',{reportProgress:false});}
  finally {cdp.off('HeapProfiler.addHeapSnapshotChunk',chunk);}
  const {snapshot,nodes,strings}=JSON.parse(chunks.join(''));
  const f=snapshot.meta.node_fields, types=snapshot.meta.node_types[f.indexOf('type')];
  const result=new Map();
  for(let i=0;i<nodes.length;i+=f.length){
    const type=types[nodes[i+f.indexOf('type')]];
    const name=type==='object'||type==='native'? type+' '+strings[nodes[i+f.indexOf('name')]]:type;
    const row=result.get(name)||{count:0,bytes:0};
    row.count++;row.bytes+=nodes[i+f.indexOf('self_size')];result.set(name,row);
  }
  return result;
}
async function main(){
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-gpu','--use-angle=d3d11']});
  const report={};
  try{
    for(const mode of ['idle','remount']){
      const ctx=await b.newContext(),p=await ctx.newPage(), cdp=await ctx.newCDPSession(p);
      await p.goto(base+'/v128/?tables=1');await p.waitForSelector('canvas');await pause(600);
      async function setCount(n){
        await p.evaluate(n=>window.probeTableCount(n),n);
        await p.waitForFunction(n=>document.querySelectorAll('section[data-probe-table] canvas').length>=n &&
          document.querySelectorAll('section[data-probe-table]').length===n,n);
        await pause(180);
      }
      const readings=[];
      let before;
      for(let i=0;i<=36;i++){
        if(i){await setCount(mode==='remount'?12:1);await setCount(1);}
        if(i%6===0){
          await cdp.send('HeapProfiler.collectGarbage');
          readings.push({cycle:i,heap:await cdp.send('Runtime.getHeapUsage'),dom:await cdp.send('Memory.getDOMCounters')});
        }
        if(i===0) before=await heapSummary(cdp);
      }
      await pause(1500);await cdp.send('HeapProfiler.collectGarbage');
      readings.push({cycle:'settled',heap:await cdp.send('Runtime.getHeapUsage'),dom:await cdp.send('Memory.getDOMCounters')});
      const after=await heapSummary(cdp);
      const changes=[...after].map(([name,v])=>({name,bytes:v.bytes-(before.get(name)?.bytes||0),count:v.count-(before.get(name)?.count||0)}));
      report[mode]={readings,largest:changes.toSorted((a,b)=>b.bytes-a.bytes).slice(0,12),
        canvases:changes.filter(v=>/canvas|renderingcontext/i.test(v.name))};
      fs.writeFileSync(path.join(__dirname,'multi/load/memory.json'),JSON.stringify(report,null,2));
      console.log(mode,readings.map(r=>Math.round(r.heap.usedSize/1024)));
      await ctx.close();
    }
  }finally{await b.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
