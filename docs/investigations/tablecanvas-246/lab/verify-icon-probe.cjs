const fs=require('node:fs'),path=require('node:path');
const [deps,base]=process.argv.slice(2);
const {chromium}=require(path.join(deps,'playwright'));
const {PNG}=require(path.join(deps,'pngjs'));
const assert=require('node:assert/strict');
async function main(){
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH});
  const records=[];
  try{
    for (const [mode,css,index] of [['normal',1,0],['mark',.67,1],['late',1,0],['button',.67,1]]) {
      const p=await b.newPage({viewport:{width:1180,height:840},deviceScaleFactor:1.5});
      const late = mode==='late'||mode==='button';
      await p.goto(base+'/v128/?tables=2&css='+css+(late?'':'&diagnostics=1'));
      await p.waitForSelector('canvas[data-testid="data-grid-canvas"]');
      await p.waitForTimeout(500);
      const point=await p.evaluate(({index,mark})=>{
        const c=document.querySelectorAll('canvas[data-testid="data-grid-canvas"]')[index],r=c.getBoundingClientRect();
        const logicalX=461,logicalY=49;
        if(mark){
          const ctx=c.getContext('2d');ctx.save();
          ctx.setTransform(c.width/c.clientWidth,0,0,c.height/c.clientHeight,0,0);
          ctx.fillStyle='#ff00ff';ctx.fillRect(logicalX-4,logicalY-2,8,3);ctx.restore();
        }
        if(window.tableIconProbe) window.tableIconProbe.freeze();
        return {x:r.x+logicalX*r.width/c.clientWidth,y:r.y+logicalY*r.height/c.clientHeight};
      },{index,mark:mode==='mark'});
      if(late) {
        await p.addScriptTag({path:path.join(__dirname,'../table-icon-probe.js')});
        assert.equal(await p.locator('dialog[open]').count(),0);
        if(mode==='late') await p.keyboard.press('Control+Shift+Digit7');
        else {
          const button = p.getByRole('button',{name:'Снять через 5 секунд'});
          await button.click();
          await p.getByRole('button',{name:/Захват через/}).waitFor();
          await p.mouse.move(point.x,point.y);
          await p.locator('dialog[open]').waitFor({timeout:7000});
        }
      }
      const download=p.waitForEvent('download',{timeout:5000});
      await p.mouse.click(point.x,point.y);
      const html=fs.readFileSync(await (await download).path(),'utf8');
      const imgs=[...html.matchAll(/<img src="data:image\/png;base64,([^"]+)"/g)].map(m=>PNG.sync.read(Buffer.from(m[1],'base64')));
      if(mode!=='button') assert.equal(imgs.length,late?1:2,mode+' '+html.split('Координаты и время').at(-1));
      else assert.ok(imgs.length>=1);
      assert.equal(html.includes('M9.36813'),!late);
      assert.ok(html.includes('"tableIndex": '+index));
      const hasMark=png=>{for(let i=0;i<png.data.length;i+=4){if(png.data[i]===255&&png.data[i+1]===0&&png.data[i+2]===255)return true;}return false;};
      assert.equal(hasMark(imgs[0]),mode==='mark');
      if(imgs[1]) assert.equal(hasMark(imgs[1]),false);
      if(mode==='normal')fs.writeFileSync(path.join(__dirname,'icon-probe-example.html'),html);
      await p.evaluate(()=>window.tableIconProbe.stop());
      assert.equal(await p.evaluate(()=>Boolean(window.tableIconProbe)),false);
      assert.equal(await p.locator('[data-table-icon-probe]').count(),0);
      records.push({mode,css,index,images:imgs.length,markInCell:hasMark(imgs[0])});
      await p.close();
    }
  }finally{await b.close();}
  console.log(records);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
