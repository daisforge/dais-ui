const fs = require('node:fs');
const path = require('node:path');
const [root, dependencies, ...versions] = process.argv.slice(2);
const esbuild = require(path.join(dependencies, 'esbuild'));
async function build(tag) {
  const control = tag === 'v128-normalized';
  const trace = tag === 'queue-trace';
  const sourceTag = control || tag === 'skeleton' || trace ? 'v128' : tag;
  const wt = path.join(root, sourceTag);
  const target = path.join(root, 'site', tag);
  fs.mkdirSync(target, {recursive:true});
  const pkg = sourceTag === 'v128' ? '@glideappsfinal/glide-data-grid' : '@daisforge/glide-data-grid';
  const alias = tag === 'develop' ? {} : { [pkg]: path.join(root, 'deps-' + sourceTag, 'package') };
  // Контроль причины: меняем только координаты внутри ячейки в сборке эксперимента.
  const plugins = control ? [{name:'cell-event-coordinates', setup(build) {
    build.onLoad({filter:/[\\/]internal[\\/]data-grid[\\/]data-grid\.js$/},args=>{
      const source=fs.readFileSync(args.path,'utf8');
      const pattern=/localEvent([XY]): (pos[XY]) - (bounds|resizeBounds)\.([xy]),/g;
      if([...source.matchAll(pattern)].length !== 8) throw Error('Изменилась структура Glide');
      return {contents:source.replace(pattern,'localEvent$1: ($2 - $3.$4) / scale,'), loader:'js'};
    });
  }}] : [];
  if(trace) plugins.push({name:'observe-queue',setup(build){
    const points = [
      [/[\\/]use-animation-queue\.js$/, 'window.requestAnimationFrame(seq.current > 600', 'window.queueTrace.maxSeq=Math.max(window.queueTrace.maxSeq,seq.current); window.queueTrace.ticks++; window.requestAnimationFrame(seq.current > 600'],
      [/[\\/]data-grid-render\.js$/, 'const repairPad = getBodyDamagePad(', 'window.queueTrace.repairs++; const repairPad = getBodyDamagePad(']
    ];
    for (const [filter, token, replacement] of points) build.onLoad({filter},args=>{
      const source=fs.readFileSync(args.path,'utf8');
      if(source.split(token).length!==2) throw Error('Missing probe point in '+args.path);
      return {contents:source.replace(token,replacement),loader:'js'};
    });
  }});
  await esbuild.build({ absWorkingDir:wt, stdin:{ contents:fs.readFileSync(path.join(__dirname,'Stand.tsx'),'utf8'), loader:'tsx', resolveDir:wt },
    tsconfig:path.join(wt,'tsconfig.base.json'), jsx:'automatic', outfile:path.join(target,'app.js'), bundle:true, minify:true,
    define:{'process.env.NODE_ENV':'"production"', 'import.meta.env.DEV':'false','process.env':'{}'},
    loader:{'.svg':'dataurl','.ttf':'dataurl','.woff':'dataurl','.woff2':'dataurl','.png':'dataurl','.webp':'dataurl'},
    alias, plugins, nodePaths:sourceTag === 'v128' ? [path.join(root,'historical','node_modules'),dependencies] : [dependencies], logLimit:4 });
  fs.writeFileSync(path.join(target,'index.html'), '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="app.css"><style>body{margin:0}#root{width:min(1698px,100%);}</style><div id="root"></div><div id="portal"></div><script>document.documentElement.style.zoom=new URL(location.href).searchParams.get("css")||1</script><script src="app.js"></script>');
}
Promise.all(versions.map(build)).catch(() => {process.exitCode=1;});
