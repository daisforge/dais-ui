const fs=require('fs');const path=require('path');
const [,,root,out,scaleS,...files]=process.argv;const {PNG}=require(path.join(root,'node_modules/pngjs'));
const sc=+scaleS;const imgs=files.map(f=>PNG.sync.read(fs.readFileSync(f)));
const cols=3;const cw=Math.max(...imgs.map(i=>Math.ceil(i.width/sc)));const rowsH=[];
for(let r=0;r*cols<imgs.length;r++)rowsH.push(Math.max(...imgs.slice(r*cols,r*cols+cols).map(i=>Math.ceil(i.height/sc)))+6);
const W=cw*cols+6*(cols-1),H=rowsH.reduce((a,b)=>a+b,0);const O=new PNG({width:W,height:H});
for(let i=0;i<O.data.length;i+=4){O.data[i]=255;O.data[i+1]=0;O.data[i+2]=255;O.data[i+3]=255;}
let y0=0;imgs.forEach((im,k)=>{const r=Math.floor(k/cols),c=k%cols;if(c===0&&k>0)y0+=rowsH[r-1];const x0=c*(cw+6);
 const w=Math.floor(im.width/sc),h=Math.floor(im.height/sc);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let R=0,G=0,B=0;for(let dy=0;dy<sc;dy++)for(let dx=0;dx<sc;dx++){const i=((y*sc+dy)*im.width+x*sc+dx)*4;const a=im.data[i+3]/255;R+=im.data[i]*a+255*(1-a);G+=im.data[i+1]*a+255*(1-a);B+=im.data[i+2]*a+255*(1-a);}
  const o=((y0+y)*W+x0+x)*4;const n=sc*sc;O.data[o]=R/n;O.data[o+1]=G/n;O.data[o+2]=B/n;O.data[o+3]=255;}});
fs.writeFileSync(out,PNG.sync.write(O));console.log(W,H,files.map((f,i)=>i+':'+path.basename(f).slice(0,60)+' '+imgs[i].width+'x'+imgs[i].height).join('\n'));
