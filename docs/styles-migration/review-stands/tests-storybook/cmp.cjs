const fs=require('fs');const path=require('path');
const root=process.argv[2];
const {PNG}=require(path.join(root,'node_modules/pngjs'));
(async()=>{
const pm=(await import(path.join(root,'node_modules/pixelmatch/index.js'))).default;
const [,,,a,b,out]=process.argv;
const A=PNG.sync.read(fs.readFileSync(a)),B=PNG.sync.read(fs.readFileSync(b));
console.log('size',A.width,A.height,'vs',B.width,B.height);
if(A.width!==B.width||A.height!==B.height){console.log('SIZE DIFFERS');return;}
const d=new PNG({width:A.width,height:A.height});
const n=pm(A.data,B.data,d.data,A.width,A.height,{threshold:0.02,includeAA:false});
const nAA=pm(A.data,B.data,null,A.width,A.height,{threshold:0.02,includeAA:true});
// bbox of raw differing pixels, and row histogram
let minx=1e9,miny=1e9,maxx=-1,maxy=-1,raw=0;const rows={};
for(let y=0;y<A.height;y++)for(let x=0;x<A.width;x++){const i=(y*A.width+x)*4;
 const dd=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));
 if(dd>8){raw++;minx=Math.min(minx,x);maxx=Math.max(maxx,x);miny=Math.min(miny,y);maxy=Math.max(maxy,y);const k=Math.floor(y/10)*10;rows[k]=(rows[k]||0)+1;}}
console.log('pixelmatch(noAA)',n,'withAA',nAA,'raw>8',raw,'pct',(n/(A.width*A.height)*100).toFixed(3),'bbox',minx,miny,maxx,maxy);
console.log('rows',JSON.stringify(rows));
if(out)fs.writeFileSync(out,PNG.sync.write(d));
})();
