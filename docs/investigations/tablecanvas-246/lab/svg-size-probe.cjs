const fs=require('node:fs'),path=require('node:path');
const [deps,base]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
async function main(){
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-gpu','--use-angle=d3d11']});
  try{
    const p=await b.newPage();
    await p.addInitScript(()=>{
      window.badgeSvg='';
      const decode=HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode=async function(){
        await decode.call(this);
        if(!this.src.startsWith('data:image/svg+xml'))return;
        const svg=decodeURIComponent(this.src.slice(this.src.indexOf(',')+1));
        if(svg.includes('M9.36813 2.55766')) window.badgeSvg=svg;
      };
    });
    await p.goto(base+'/v128/');await p.waitForFunction(()=>window.badgeSvg);
    const results=await p.evaluate(async()=>{
      const svg=window.badgeSvg;
      const doc=new DOMParser().parseFromString(svg,'image/svg+xml'),root=doc.documentElement;
      const original=[root.getAttribute('width'),root.getAttribute('height'),root.getAttribute('viewBox')];
      root.setAttribute('width','16');root.setAttribute('height','16');
      const fixed=new XMLSerializer().serializeToString(root);
      async function raster(xml,size){
        const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
        await img.decode();const c=document.createElement('canvas');c.width=c.height=size;
        const ctx=c.getContext('2d');ctx.drawImage(img,0,0,size,size);
        return {natural:[img.naturalWidth,img.naturalHeight],data:ctx.getImageData(0,0,size,size).data};
      }
      const results=[];
      for(const size of [14,28,42]){
        const a=await raster(svg,size),b=await raster(fixed,size);
        let changedPixels=0,maxAlphaDelta=0,solidToTransparent=0;
        for(let i=0;i<a.data.length;i+=4){
          const delta=Math.abs(a.data[i+3]-b.data[i+3]);
          if(delta||a.data[i]!==b.data[i]||a.data[i+1]!==b.data[i+1]||a.data[i+2]!==b.data[i+2])changedPixels++;
          maxAlphaDelta=Math.max(delta,maxAlphaDelta);if(delta>220)solidToTransparent++;
        }
        results.push({size,originalNatural:a.natural,fixedNatural:b.natural,changedPixels,maxAlphaDelta,solidToTransparent});
      }
      return {original,paths:root.querySelectorAll('path').length,results};
    });
    fs.writeFileSync(path.join(__dirname,'multi/load/svg-size.json'),JSON.stringify(results,null,2));
    console.log(JSON.stringify(results));
  }finally{await b.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
