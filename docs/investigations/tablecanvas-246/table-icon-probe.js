// Временная диагностика v1.28.0. Запустить до монтирования TableCanvas
// или выполнить целиком в DevTools Snippets, когда дефект уже виден.
(() => {
  if (window.tableIconProbe) {
    console.info('TableCanvas: Snippet уже активен. Чтобы подключить новую версию, сначала вызовите window.tableIconProbe.stop().');
    return;
  }
  const readyMessage = 'TableCanvas: наблюдение включено. На странице справа внизу есть кнопка «Снять через 5 секунд».';
  const selector = 'canvas[data-testid="data-grid-canvas"]';
  const proto = CanvasRenderingContext2D.prototype;
  const original = proto.drawImage;
  const sourceSvg = new WeakMap();
  // Включается отдельным атрибутом у script до загрузки приложения.
  const captureFirstRaster = document.currentScript?.hasAttribute('data-first-raster');
  const firstRasters = new WeakMap();
  const histories = new WeakMap();
  let sequence = 0;
  let cancelPicker;
  let captureTimer;
  let countdownTimer;
  const start = performance.now();
  const captureButton = document.createElement('button');
  const captureLabel = 'Снять через 5 секунд';
  captureButton.type = 'button';
  captureButton.textContent = captureLabel;
  captureButton.setAttribute('data-table-icon-probe', 'capture');
  captureButton.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;padding:8px 12px;border:1px solid #536a7c;border-radius:6px;background:#172734;color:#fff;font:14px system-ui;cursor:pointer;';

  function showCaptureButton() { document.body.append(captureButton); }
  function clearCountdown() {
    clearTimeout(captureTimer);
    clearInterval(countdownTimer);
    captureTimer = undefined;
    captureButton.textContent = captureLabel;
  }
  captureButton.addEventListener('click', () => {
    if (captureTimer !== undefined) return;
    const deadline = performance.now() + 5000;
    const updateLabel = () => {
      captureButton.textContent = 'Захват через ' + Math.max(1, Math.ceil((deadline - performance.now()) / 1000)) + ' с';
    };
    updateLabel();
    countdownTimer = setInterval(updateLabel, 200);
    captureTimer = setTimeout(freeze, 5000);
    captureButton.blur();
  });

  function drawImage(source, ...args) {
    const result = original.call(this, source, ...args);
    try {
      const target = this.canvas;
      if (!(target instanceof HTMLCanvasElement)) return result;
      if (source instanceof HTMLImageElement && target.width <= 128 && target.height <= 128) {
        const url = source.currentSrc || source.src;
        if (url.startsWith('data:image/svg+xml')) {
          sourceSvg.set(target, url);
          if (captureFirstRaster && !firstRasters.has(target)) {
            firstRasters.set(target, { png:target.toDataURL(), at:performance.now(),
              fonts:document.fonts.status, dpr:devicePixelRatio, args:[...args],
              naturalSize:[source.naturalWidth,source.naturalHeight] });
          }
        }
        else sourceSvg.delete(target);
      }
      if (!(source instanceof HTMLCanvasElement) || source.width > 128 ||
          source.height > 128 || args.length < 4 || !target.matches(selector)) return result;
      const [x,y,w,h] = args.slice(-4);
      if (w <= 0 || h <= 0 || w > 48 || h > 48) return result;
      const m = this.getTransform();
      if (m.b || m.c || m.a <= 0 || m.d <= 0) return result;
      const box = [m.a*x+m.e,m.d*y+m.f,m.a*w,m.d*h];
      let history = histories.get(target);
      if (!history) { history = new Map(); histories.set(target, history); }
      const key = box.join(',');
      history.delete(key);
      history.set(key, {box, source, svg:sourceSvg.get(source), seq:++sequence,
        time:performance.now(), backing:[target.width,target.height], dpr:devicePixelRatio,
        args:[...args], transform:[m.a,m.b,m.c,m.d,m.e,m.f]});
      if (history.size > 768) history.delete(history.keys().next().value);
    } catch { /* Сбор диагностики не должен прерывать отрисовку приложения. */ }
    return result;
  }
  proto.drawImage = drawImage;

  function copy(source, x, y, w, h) {
    const c = document.createElement('canvas');
    c.width=w; c.height=h;
    original.call(c.getContext('2d'),source,x,y,w,h,0,0,w,h);
    return c;
  }
  function freeze() {
    clearCountdown();
    cancelPicker?.();
    const at = performance.now(), viewport = [innerWidth,innerHeight];
    const shots = [], sprites = new WeakMap();
    for (const [index,c] of [...document.querySelectorAll(selector)].entries()) {
      const r=c.getBoundingClientRect();
      const left=Math.max(0,r.left),top=Math.max(0,r.top);
      const right=Math.min(innerWidth,r.right),bottom=Math.min(innerHeight,r.bottom);
      if(right<=left || bottom<=top || !c.width || !c.height || !c.checkVisibility()) continue;
      const sx=c.width/r.width, sy=c.height/r.height;
      const x=Math.floor((left-r.left)*sx),y=Math.floor((top-r.top)*sy);
      const w=Math.min(c.width-x,Math.ceil((right-r.left)*sx)-x);
      const h=Math.min(c.height-y,Math.ceil((bottom-r.top)*sy)-y);
      if(w<=0 || h<=0) continue;
      const canvas=copy(c,x,y,w,h);
      const records=[...(histories.get(c)?.values()||[])].filter(p=>p.backing[0]===c.width && p.backing[1]===c.height).reverse();
      for (const p of records) if (!sprites.has(p.source)) sprites.set(p.source,copy(p.source,0,0,p.source.width,p.source.height));
      shots.push({index,canvas,left:r.left+x/sx,top:r.top+y/sy,sx,sy,x,y,records,
        rect:r.toJSON(),backing:[c.width,c.height],client:[c.clientWidth,c.clientHeight]});
    }
    if(!shots.length){console.info('TableCanvas: в этом документе нет видимой таблицы. Проверьте iframe и положение прокрутки.');return;}
    const meta={date:new Date().toISOString(),at,started:start,viewport,dpr:devicePixelRatio,
      rootZoom:getComputedStyle(document.documentElement).zoom,fonts:document.fonts.status,userAgent:navigator.userAgent};
    const dialog=document.createElement('dialog');
    dialog.setAttribute('aria-label','Выбор иконки для диагностики');
    dialog.style.cssText='position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100vh;max-width:none;max-height:none;overflow:hidden;background:#e4eaee;cursor:crosshair;';
    // Координаты содержимого задаются относительно размера dialog, включая CSS zoom документа.
    for(const shot of shots){
      const c=shot.canvas;
      c.style.cssText='position:absolute;display:block;max-width:none;max-height:none;';
      c.style.left=100*shot.left/viewport[0]+'%';c.style.top=100*shot.top/viewport[1]+'%';
      c.style.width=100*c.width/shot.sx/viewport[0]+'%';c.style.height=100*c.height/shot.sy/viewport[1]+'%';
      dialog.append(c);
      c.onclick=e=>{
        const r=c.getBoundingClientRect();
        const localX=(e.clientX-r.left)*c.width/r.width,localY=(e.clientY-r.top)*c.height/r.height;
        const px=localX+shot.x,py=localY+shot.y;
        const hit=shot.records.find(({box:[x,y,w,h]})=>px>=x&&px<x+w&&py>=y&&py<y+h);
        const [bx,by,bw,bh]=hit?hit.box:[px-12*shot.sx,py-12*shot.sy,24*shot.sx,24*shot.sy];
        const x=Math.max(0,Math.floor(bx)-shot.x),y=Math.max(0,Math.floor(by)-shot.y);
        const w=Math.min(c.width-x,Math.ceil(bx+bw)-shot.x-x),h=Math.min(c.height-y,Math.ceil(by+bh)-shot.y-y);
        try {
          const bitmap=copy(c,x,y,w,h).toDataURL();
          const sprite=hit?sprites.get(hit.source).toDataURL():undefined;
          let svg;
          if(hit?.svg){const i=hit.svg.indexOf(',');svg=hit.svg.slice(0,i).includes(';base64')?atob(hit.svg.slice(i+1)):decodeURIComponent(hit.svg.slice(i+1));}
          const details={...meta,tableIndex:shot.index,canvasRect:shot.rect,client:shot.client,backing:shot.backing,
            cropBacking:[x+shot.x,y+shot.y,w,h],lastObservedDraw:hit?{seq:hit.seq,ageMs:at-hit.time,
              dpr:hit.dpr,args:hit.args,transform:hit.transform,sourceSize:[hit.source.width,hit.source.height]}:null};
          const first=hit && firstRasters.get(hit.source);
          if(first){
            const {png,...creation}=first;
            details.firstRaster=creation;
          }
          download(bitmap,sprite,svg,details,first?.png);
        } catch(error){console.warn('Не удалось прочитать пиксели canvas.',error);}
        cancelPicker();
      };
    }
    const hint=document.createElement('span');
    hint.style.cssText='position:absolute;bottom:0;right:0;background:#172734;color:white;padding:6px 12px;font:14px system-ui;pointer-events:none';
    hint.textContent='Кадр зафиксирован. Нажмите на иконку для скачивания отчёта. Esc — закрыть.';
    dialog.append(hint);
    document.body.append(dialog);
    cancelPicker=()=>{dialog.remove();cancelPicker=undefined;};
    dialog.oncancel=cancelPicker;
    dialog.showModal();
    const displayed=dialog.getBoundingClientRect(), computed=getComputedStyle(dialog);
    const width=parseFloat(computed.width)*viewport[0]/displayed.width;
    const height=parseFloat(computed.height)*viewport[1]/displayed.height;
    dialog.style.width=width+'px'; dialog.style.height=height+'px';
    console.info('Кадр зафиксирован. Нажмите на иконку на снимке для скачивания отчёта. Esc — закрыть.');
  }
  function download(bitmap,sprite,svg,details,firstRaster) {
    const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    const img=(url,name)=>'<h2>'+name+'</h2><img src="'+url+'" alt="'+name+'">';
    const html='<!doctype html><meta charset="utf-8"><title>TableCanvas · иконка</title>'+
      '<style>body{font:16px system-ui;margin:32px;max-width:60rem}img{width:128px;image-rendering:pixelated;background:#eee}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style>'+
      '<h1>Диагностика иконки TableCanvas</h1>'+img(bitmap,'Пиксели выбранной области canvas в момент захвата')+
      (sprite?img(sprite,'Спрайт последнего наблюдавшегося drawImage в этой точке'):'<p>Вызов drawImage для этой точки не наблюдался.</p>')+
      (firstRaster?img(firstRaster,'Первый растр сразу после drawImage из SVG'):'')+
      '<h2>SVG, использованный при создании спрайта</h2><pre>'+esc(svg||'Создание этого спрайта не наблюдалось.')+'</pre>'+
      '<h2>Координаты и время</h2><pre>'+esc(JSON.stringify(details,null,2))+'</pre>';
    const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='tablecanvas-icon-'+Date.now()+'.html';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1200);
  }
  function key(event) {
    if (!event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey || event.code !== 'Digit7') return;
    event.preventDefault();
    if (!event.repeat) freeze();
  }
  window.addEventListener('keydown',key,true);
  window.tableIconProbe={freeze,stop(){
    clearCountdown();
    cancelPicker?.();window.removeEventListener('keydown',key,true);
    document.removeEventListener('DOMContentLoaded', showCaptureButton);
    captureButton.remove();
    if(proto.drawImage===drawImage)proto.drawImage=original;
    delete window.tableIconProbe;
  }};
  if (document.body) showCaptureButton();
  else document.addEventListener('DOMContentLoaded', showCaptureButton, {once:true});
  console.info(readyMessage);
})();
