const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {PNG} = require('pngjs');
const root=process.env.TABLE_LAB_ROOT;
const out=path.join(root,'fork-raster-results');
const svg=fs.readFileSync(path.join(__dirname,'inputs/51060c462757-14.svg'),'utf8');
const reported=fs.readFileSync(path.join(__dirname,'../evidence/2-sprite.png'));
const support=PNG.sync.read(reported);
const uri=bytes=>'data:image/png;base64,'+bytes.toString('base64');
async function experiment({svg,mode}) {
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  function surface(){
    const c=document.createElement('canvas');
    c.width=c.height=14;
    return c.getContext('2d',{willReadFrequently:true});
  }
  function drawOutsideCorner(ctx,src){
    ctx.save();ctx.beginPath();
    ctx.rect(7,0,7,14);ctx.rect(0,11,7,3);ctx.clip();
    ctx.drawImage(src,0,0,14,14);ctx.restore();
  }
  const sprite=surface(), cell=surface();
  if(mode==='prime'){
    const old=surface();
    drawOutsideCorner(old,image);
    old.getImageData(0,0,14,14);
    await new Promise(resolve=>requestAnimationFrame(resolve));
  }
  if(mode==='source')drawOutsideCorner(sprite,image);
  else sprite.drawImage(image,0,0,14,14);
  if(mode==='erase')sprite.clearRect(0,0,7,11);
  if(mode==='cell')drawOutsideCorner(cell,sprite.canvas);
  else cell.drawImage(sprite.canvas,0,0,14,14);
  return {source:sprite.canvas.toDataURL(),cell:cell.canvas.toDataURL()};
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_156_PATH,args:['--disable-gpu']});
  try{
    const p=await browser.newPage();
    const rows=[];
    for(const mode of ['full','prime','cell','source','erase']){
      const {source,cell}=await p.evaluate(experiment,{svg,mode});
      const compare=url=>{
        const img=PNG.sync.read(Buffer.from(url.split(',')[1],'base64'));
        let alpha=0,rgba=0;
        for(let i=0;i<196;i++){
          if(img.data[i*4+3]!==support.data[i*4+3])alpha++;
          if(!img.data.subarray(4*i,4*i+4).equals(support.data.subarray(4*i,4*i+4)))rgba++;
        }
        return {alpha,rgba};
      };
      rows.push({mode,source,cell,sourceDifference:compare(source),cellDifference:compare(cell)});
    }
    console.log(rows.map(({mode,sourceDifference,cellDifference})=>({mode,sourceDifference,cellDifference})));
    const captions={full:'Полный drawImage',prime:'Предыдущий кадр был обрезан в другом canvas',cell:'Ограничена область назначения в ячейке',source:'Ограничена область первой записи в спрайт',erase:'В готовом спрайте очищен прямоугольник 7 × 11'};
    const title='Треугольник 14 × 14. Контроль области рисования в Chrome 156';
    const img=url=>'<img alt="" src="'+url+'">';
    fs.writeFileSync(path.join(__dirname,'partial-raster-controls.html'),'<!doctype html><meta charset="utf-8"><title>'+title+'</title><style>body{font:16px system-ui;margin:32px;color:#243340}table{border-collapse:collapse}td,th{padding:10px;border:1px solid #ccc;text-align:left}img{width:84px;image-rendering:pixelated;background:#f8eee8}</style><h1>'+title+'</h1><p>Спрайт разработчика '+img(uri(reported))+'</p><p>В двух контрольных опытах задана область рисования, исключающая верхний левый прямоугольник 7 × 11. Числа показывают, в скольких из 196 пикселей альфа отличается от спрайта разработчика.</p><table><tr><th>Опыт</th><th>Спрайт</th><th>Изображение в ячейке на прозрачном фоне</th><th>Различия по альфе, спрайт / ячейка</th></tr>'+rows.map(r=>'<tr><td>'+captions[r.mode]+'</td><td>'+img(r.source)+'</td><td>'+img(r.cell)+'</td><td>'+r.sourceDifference.alpha+' / '+r.cellDifference.alpha+'</td></tr>').join('')+'</table>');
  }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
