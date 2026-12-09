const fs = require('node:fs'), path = require('node:path');
const [deps,base] = process.argv.slice(2);
const {chromium} = require(path.join(deps,'playwright'));
const workload = require('../workload.cjs');
function observe() {
  const proto=CanvasRenderingContext2D.prototype, draw=proto.drawImage;
  const glyphs=new WeakMap(), samples=new Map(), anomalies=[], examples={};
  const counts={direct:0,endOfPaint:0,blit:0,mismatch:0,peakPixels:0};
  let scheduled=false, seq=0, phase='initial';
  const colors=new Map();
  function surface(w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    return c.getContext('2d',{willReadFrequently:true});
  }
  function crop(c,x,y,w,h){
    const copy=surface(w,h); draw.call(copy,c,x,y,w,h,0,0,w,h); return copy;
  }
  function identify(src){
    if(!glyphs.has(src)){
      const pixels=src.getContext('2d').getImageData(0,0,src.width,src.height).data;
      const alpha=[],rgb=[];
      for(let i=0;i<pixels.length;i+=4){alpha.push(pixels[i+3]);if(pixels[i+3]>100)rgb.push([...pixels.slice(i,i+3)].join('/'));}
      const shape=alpha.reduce((h,a)=>Math.imul(h^a,16777619)>>>0,2166136261);
      glyphs.set(src,{shape:shape.toString(16),color:rgb[Math.floor(rgb.length/2)]});
    }
    return glyphs.get(src);
  }
  function check(s,stage) {
    const {c,x,y,w,h,src,ref,mask,kind}=s;
    const current=crop(c,x,y,w,h);
    const a=ref.getImageData(0,0,w,h).data,b=current.getImageData(0,0,w,h).data;
    let bad=0,ink=0;
    for(let i=0;i<a.length;i+=4){
      if(mask[i+3]<38) continue;
      ink++;
      if(Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>20)bad++;
    }
    counts[stage]++;counts.peakPixels=Math.max(counts.peakPixels,bad);
    const payload=()=>({stage,phase,dpr:devicePixelRatio,kind,ink,bad,x,y,w,h,...identify(src),
      sprite:src.toDataURL(),cell:current.canvas.toDataURL(),expected:ref.canvas.toDataURL()});
    if(bad>0){counts.mismatch++;if(anomalies.length<32)anomalies.push(payload());}
    if(!examples[kind] && ink>0 && stage==='endOfPaint')examples[kind]=payload();
  }
  proto.drawImage=function(src,...args){
    const c=this.canvas;
    if(!(c instanceof HTMLCanvasElement) || !c.matches('canvas[data-testid="data-grid-canvas"]'))return draw.call(this,src,...args);
    if(src instanceof HTMLCanvasElement && src.width>128){counts.blit++;return draw.call(this,src,...args);}
    const [dx,dy,w,h]=args;
    if(!(src instanceof HTMLCanvasElement)||args.length!==4||w!==h||![14,24].includes(w))return draw.call(this,src,...args);
    const m=this.getTransform();
    const x0=dx*m.a+m.e,y0=dy*m.d+m.f;
    const x=Math.floor(x0),y=Math.floor(y0),width=Math.ceil(x0+w*m.a)-x,height=Math.ceil(y0+h*m.d)-y;
    const logicalY=y*c.clientHeight/c.height;
    const kind=w===14?'badge':'arrow';
    const glyph=identify(src);
    const key=[phase,kind,glyph.shape,glyph.color].join(' ');
    colors.set(key,(colors.get(key)||0)+1);
    // Exclude the header and viewport edges where partial clipping is intentional.
    if(logicalY<36 || logicalY>c.clientHeight-32 || ++seq%3!==0 || samples.size>=10)
      return draw.call(this,src,...args);
    const ref=crop(c,x,y,width,height), mask=surface(width,height);
    for(const ctx of [ref,mask]){
      ctx.imageSmoothingEnabled=this.imageSmoothingEnabled;
      ctx.imageSmoothingQuality=this.imageSmoothingQuality;
      ctx.globalAlpha=this.globalAlpha;
      draw.call(ctx,src,x0-x,y0-y,w*m.a,h*m.d);
    }
    const s={c,src,x,y,w:width,h:height,ref,mask:mask.getImageData(0,0,width,height).data,kind};
    const result=draw.call(this,src,...args);
    check(s,'direct');
    samples.set(x+','+y,s);
    if(!scheduled){scheduled=true;queueMicrotask(()=>{
      scheduled=false;for(const sample of samples.values())check(sample,'endOfPaint');samples.clear();
    });}
    return result;
  };
  window.hoverScroll={phase:name=>{phase=name;},result:()=>({counts,anomalies,examples,colors:Object.fromEntries(colors)})};
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-gpu','--use-angle=d3d11']});
  const runs=[];
  try{
    for(const [dpr,css,busy] of [[1.1,1,false],[1.25,1,false],[1.1,.67,false],[1.25,.67,true],[1.5,.8,true]]){
      const page=await browser.newPage({viewport:{width:1140,height:740},deviceScaleFactor:dpr});
      const errors=[];page.on('pageerror',e=>errors.push(String(e)));
      await page.addInitScript(observe);
      await page.goto(base+'/v128/?tables='+(busy?12:1)+'&css='+css);
      await page.waitForSelector('canvas[data-testid="data-grid-canvas"]');
      await page.waitForTimeout(300);
      const origin=await page.locator('canvas[data-testid="data-grid-canvas"]').first().boundingBox();
      const move=(x,y)=>page.mouse.move(origin.x+x*css,origin.y+y*css);
      if(busy)await page.evaluate(workload,{mode:'CPU+GPU',profile:'heavy-hw'});
      const phase=name=>page.evaluate(n=>window.hoverScroll.phase(n),name);
      await phase('hover');
      for(let i=0;i<4;i++)for(const [x,y] of [[200,178],[10,178],[15/css,178],[200,178],[48,82],[52/css,82],[464,81],[200,81]]){
        await move(x,y);await page.waitForTimeout(40);
      }
      await phase('scroll');
      const scrolls=[];
      for(const delta of [3,7,17,31,53,87,123,89,-8,-21,-65,-97,-200,-160]){
        await move(15/css,178);await page.mouse.wheel(0,delta);
        await page.waitForTimeout(70);await move(464,177);await page.waitForTimeout(30);
        scrolls.push(await page.evaluate(()=>Math.max(...Array.from(document.querySelectorAll('div'),e=>e.scrollTop))));
      }
      await phase('exit');await move(350,400);await page.waitForTimeout(200);
      const result=await page.evaluate(()=>window.hoverScroll.result());
      const load=busy?await page.evaluate(()=>window.endLoad()):null;
      const prefix='dpr'+dpr+'-css'+css;
      // Save original sprite alongside the measured and reference pixels.
      for(const [id,p] of [...Object.entries(result.examples),...result.anomalies.map((a,i)=>['candidate'+i,a])]){
        for(const part of ['sprite','cell','expected']){
          const file=prefix+'-'+id+'-'+part+'.png';
          fs.writeFileSync(path.join(__dirname,file),Buffer.from(p[part].split(',')[1],'base64'));p[part]=file;
        }
      }
      runs.push({dpr,css,busy,errors,scrolls,load,...result});
      fs.writeFileSync(path.join(__dirname,'results.json'),JSON.stringify(runs,null,2));
      console.log(prefix,JSON.stringify(result.counts),Math.max(...scrolls));
      await page.close();
    }
  }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
