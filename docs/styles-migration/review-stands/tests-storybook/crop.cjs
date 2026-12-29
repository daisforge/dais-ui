const fs=require('fs');const path=require('path');
const [,,root,a,b,out,x0,y0,x1,y1,sc]=process.argv;
const {PNG}=require(path.join(root,'node_modules/pngjs'));
const A=PNG.sync.read(fs.readFileSync(a)),B=PNG.sync.read(fs.readFileSync(b));
const X0=+x0,Y0=+y0,W=+x1-X0+1,H=+y1-Y0+1,s=+sc||2;
const O=new PNG({width:W*s,height:(H*2+4)*s});O.data.fill(255);
for(const [img,off] of [[A,0],[B,H+4]])for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=((Y0+y)*img.width+X0+x)*4;
 for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){const o=(((off+y)*s+dy)*O.width+x*s+dx)*4;O.data[o]=img.data[i];O.data[o+1]=img.data[i+1];O.data[o+2]=img.data[i+2];O.data[o+3]=255;}}
fs.writeFileSync(out,PNG.sync.write(O));
// profile: per-column ink sum offset estimation by cross-correlation of dark-pixel column histograms
function prof(img,axis){const n=axis==='x'?W:H;const p=new Float64Array(n);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=((Y0+y)*img.width+X0+x)*4;const bg=img.data[((Y0)*img.width+X0)*4];const v=Math.abs(img.data[i]-bg);p[axis==='x'?x:y]+=v;}return p;}
for(const ax of ['x','y']){const pa=prof(A,ax),pb=prof(B,ax);let best=0,bv=-1;for(let sh=-6;sh<=6;sh++){let c=0;for(let i=0;i<pa.length;i++){const j=i+sh;if(j>=0&&j<pb.length)c+=pa[i]*pb[j];}if(c>bv){bv=c;best=sh;}}
 // centroid
 const cen=p=>{let s=0,t=0;for(let i=0;i<p.length;i++){s+=p[i]*i;t+=p[i];}return (s/t).toFixed(3)};
 console.log(ax,'bestShift',best,'centroid old',cen(pa),'new',cen(pb),'ink old',pa.reduce((a,b)=>a+b,0).toFixed(0),'new',pb.reduce((a,b)=>a+b,0).toFixed(0));}
