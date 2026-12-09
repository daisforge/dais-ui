const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const [site,port] = process.argv.slice(2);
const tags = ['v128','develop','glide614','v128-normalized'];
const pressure = `<aside style="position:fixed;bottom:12px;right:12px;z-index:10000;background:white;border:1px solid #bdc9ce;padding:10px;font:14px Arial,sans-serif">
<button id="run-pressure">Нагрузить CPU и GPU на 8 секунд</button> <button id="stop-pressure" disabled>Остановить</button>
<div id="pressure-report" aria-live="polite">12 таблиц · до 512 МиБ текстур</div></aside>
<script>
const run=document.getElementById('run-pressure'),stop=document.getElementById('stop-pressure'),output=document.getElementById('pressure-report');
let timer;
stop.onclick=()=>{clearTimeout(timer);const s=window.endLoad?.();stop.disabled=true;run.disabled=false;
if(s)output.textContent='Готово · '+s.draws+' кадров WebGL · '+s.nominalMiB+' МиБ текстур · ошибок WebGL '+s.glError};
run.onclick=()=>{run.disabled=true;try{(${require('./workload.cjs').toString()})({mode:'CPU+GPU',profile:'heavy-hw'});
output.textContent='Нагрузка включена · можно менять масштаб браузера';stop.disabled=false;timer=setTimeout(()=>stop.click(),8000)}
catch(e){output.textContent=String(e);run.disabled=false}};
</script>`;
const toolbar = `<aside style="margin:12px;font:16px/1.6 Arial,sans-serif;color:#172734">
<label>Сборка <select id="version"><option value="v128">v1.28.0 · Glide 6.12.1</option><option value="glide614">Glide 6.14.0</option><option value="develop">develop · Glide 6.15.1</option><option value="v128-normalized">v1.28.0 · эксперимент с координатами</option></select></label>
<label>CSS zoom <select id="zoom"><option value="1">1</option><option value="0.67">0.67</option><option value="0.8">0.8</option><option value="1.25">1.25</option></select></label>
<button id="resetTree">Раскрыть три уровня</button><div id="metrics"></div>
<div>Для проверки в Chrome или Edge оставь CSS zoom = 1 и меняй масштаб браузера через меню.</div></aside>
<script>
const version=document.querySelector('#version'),zoom=document.querySelector('#zoom');
version.value=location.pathname.split('/')[1];zoom.value=String(Number(document.documentElement.style.zoom)||1);
version.onchange=()=>location.href='/'+version.value+'/?css='+zoom.value;
zoom.onchange=()=>{document.documentElement.style.zoom=zoom.value;history.replaceState(null,'','?css='+zoom.value);metrics()};
document.querySelector('#resetTree').onclick=()=>window.probeReset();
function metrics(){const c=document.querySelector('canvas');if(c) document.querySelector('#metrics').textContent='DPR '+devicePixelRatio.toFixed(2)+' · ширина canvas '+c.getBoundingClientRect().width.toFixed(1)+' · clientWidth '+c.clientWidth}
addEventListener('resize',metrics);setInterval(metrics,500);
</script>`;
const types={'app.js':'text/javascript','app.css':'text/css','index.html':'text/html; charset=utf-8'};
http.createServer((req,res)=>{
  const u=new URL(req.url,'http://127.0.0.1');
  if(u.pathname==='/table-icon-probe.js'){
    res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});
    fs.createReadStream(path.join(__dirname,'../table-icon-probe.js')).pipe(res);return;
  }
  if(u.pathname==='/'){res.writeHead(302,{Location:'/v128/'+u.search}).end();return;}
  const [,tag,name,...rest]=u.pathname.split('/');
  const file=name||'index.html';
  if(rest.length || !tags.includes(tag) || !Object.hasOwn(types,file)){res.writeHead(404).end();return;}
  const target=path.join(site,tag,file);
  if(!fs.existsSync(target)){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':types[file],'Cache-Control':'no-store'});
  if(file==='index.html'){
    let html=fs.readFileSync(target,'utf8');
    if(u.searchParams.get('diagnostics')==='1'){
      html=html.replace('<script src="app.js">','<script src="/table-icon-probe.js"></script><script src="app.js">');
      html+='<button type="button" onclick="window.tableIconProbe.freeze()">Снять иконку для отчёта</button>';
    }
    res.end(html+toolbar+(u.searchParams.get('stress')==='1'?pressure:''));return;
  }
  fs.createReadStream(target).pipe(res);
}).listen(Number(port)||0,'127.0.0.1',function(){console.log(this.address().port)});
