const fs=require('node:fs'),path=require('node:path');
const [deps,base]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
const workload=require('../workload.cjs');

function install() {
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  const refs={badge:new Map(),arrow:new Map()}, pix=document.createElement('canvas');
  const read=pix.getContext('2d',{willReadFrequently:true});
  const state={frames:0,tests:0,incomplete:0,worst:0,records:[],example:null};
  let phase='start',active=false;
  function make(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
    const r=draw.call(this,src,...args);
    if(!(src instanceof HTMLCanvasElement)||args.length!==4||!this.canvas.matches('canvas[data-testid="data-grid-canvas"]'))return r;
    const [x,y,w,h]=args,m=this.getTransform(),c=this.canvas,scale=c.height/c.clientHeight;
    const py=(m.d*y+m.f)/scale,px=(m.a*x+m.e)/(c.width/c.clientWidth);
    if(py<215||py>430||!(w===14||w===24)||h!==w|| (w===24 && px>25))return r;
    const kind=w===14?'badge':'arrow';
    if(refs[kind].has(src))return r;
    const dst=make(Math.round(w*m.a),Math.round(h*m.d)),ctx=dst.getContext('2d');
    draw.call(ctx,src,0,0,dst.width,dst.height);
    const data=ctx.getImageData(0,0,dst.width,dst.height).data,points=[];
    for(let i=0;i<data.length;i+=4) if(data[i+3]>=128)points.push([(i/4)%dst.width,Math.floor(i/4/dst.width)]);
    if(points.length)refs[kind].set(src,{points,dst,px});
    return r;
  };
  function frame(){
    requestAnimationFrame(frame);
    const c=document.querySelector('canvas[data-testid="data-grid-canvas"]');
    if(!active||!c?.clientWidth||!refs.arrow.size||!refs.badge.size)return;
    const sx=c.width/c.clientWidth,sy=c.height/c.clientHeight;
    const top=Math.round(210*sy), height=Math.round(235*sy), width=Math.round(484*sx);
    if(pix.width!==width||pix.height!==height){pix.width=width;pix.height=height;}
    draw.call(read,c,0,top,width,height,0,0,width,height);
    const image=read.getImageData(0,0,width,height).data;
    const cell=(x,y)=>(y*width+x)*4;
    const isBadge=y=>{const i=cell(Math.round(451*sx),y);return image[i]>220&&image[i]-image[i+1]>7&&image[i+1]-image[i+2]>4;};
    state.frames++;
    // The test data has only closed root rows at these Y positions. Locate each
    // row from the badge background, independently of whether its glyph survived.
    for(let y=1;y<height-1;y++){
      if(!isBadge(y)||isBadge(y-1))continue;
      const start=y;
      while(y<height-1&&isBadge(y))y++;
      if(y-start<20*sy||y>=height-1)continue;
      const cy=(start+y)/2;
      for(const kind of ['arrow','badge']){
        let best;
        const bg=cell(Math.round((kind==='badge'?451:3)*sx),Math.round(cy));
        for(const ref of refs[kind].values()){
          const x0=Math.round(ref.px*sx),y0=Math.round(cy-ref.dst.height/2);
          for(let offsetY=-3;offsetY<=3;offsetY++)for(let offsetX=-2;offsetX<=2;offsetX++){
            let missing=0;
            for(const [dx,dy] of ref.points){
              const i=cell(x0+offsetX+dx,y0+offsetY+dy);
              if(kind==='arrow' ? image[bg+1]-image[i+1]<24 : image[bg+1]-image[i+1]<48)missing++;
            }
            const ratio=missing/ref.points.length;
            if(!best||ratio<best.ratio)best={ratio,missing,ref,x:x0+offsetX,y:y0+offsetY};
            if(ratio===0)break;
          }
        }
        state.tests++;
        if(best.ratio>0)state.incomplete++;
        if(best.ratio>state.worst||!state.example){
          const {dst,points}=best.ref;
          const piece=make(dst.width,dst.height);
          draw.call(piece.getContext('2d'),pix,best.x,best.y,dst.width,dst.height,0,0,dst.width,dst.height);
          state.worst=best.ratio;state.example={kind,phase,y:top+cy,core:points.length,missing:best.missing,
            sprite:dst.toDataURL(),cell:piece.toDataURL()};
        }
        if(best.ratio>.12&&state.records.length<16)state.records.push({phase,kind,y:top+cy,ratio:best.ratio});
      }
    }
  }
  requestAnimationFrame(frame);
  window.scan={start(){active=true;},phase(v){phase=v;},end(){active=false;return state;}};
}
async function main(){
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-gpu','--use-angle=d3d11']});
  const reports=[];
  try{
    for(const [dpr,css,busy] of [[1.1,1,false],[1.25,1,false],[1.1,.67,false],[1.25,.67,true],[1.5,.8,true]]){
      const p=await b.newPage({viewport:{width:1140,height:740},deviceScaleFactor:dpr});
      await p.addInitScript(install);await p.goto(base+'/v128/?tables='+(busy?12:1)+'&css='+css);
      await p.waitForSelector('canvas[data-testid="data-grid-canvas"]');await p.waitForTimeout(300);
      const box=await p.locator('canvas[data-testid="data-grid-canvas"]').first().boundingBox();
      const move=(x,y)=>p.mouse.move(box.x+x*css,box.y+y*css);
      if(busy)await p.evaluate(workload,{mode:'CPU+GPU',profile:'heavy-hw'});
      await p.evaluate(()=>window.scan.start());
      await p.evaluate(()=>window.scan.phase('hover'));
      for(let j=0;j<4;j++)for(const [x,y] of [[160,274],[10,274],[15/css,274],[160,274],[461,274]]){await move(x,y);await p.waitForTimeout(45);}
      await p.evaluate(()=>window.scan.phase('wheel'));
      for(const dy of [3,7,17,31,53,87,123,89,-8,-21,-65,-97,-200,-160]){
        await move(15/css,274);await p.mouse.wheel(0,dy);await p.waitForTimeout(80);await move(461,274);await p.waitForTimeout(45);
      }
      const state=await p.evaluate(()=>window.scan.end());
      if(!state.tests)throw Error('No evaluated rows');
      if(busy)await p.evaluate(()=>window.endLoad());
      for(const part of ['sprite','cell']){
        const name='frame-'+dpr+'-'+css+'-'+part+'.png';
        fs.writeFileSync(path.join(__dirname,name),Buffer.from(state.example[part].split(',')[1],'base64'));state.example[part]=name;
      }
      reports.push({dpr,css,busy,...state});fs.writeFileSync(path.join(__dirname,'frames.json'),JSON.stringify(reports,null,2));
      console.log(dpr,css,state.frames,state.tests,state.worst,JSON.stringify(state.example));
      await p.close();
    }
  }finally{await b.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
