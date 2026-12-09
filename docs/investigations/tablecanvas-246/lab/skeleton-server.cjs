const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const [site, port = '60739'] = process.argv.slice(2);
const files = { '/skeleton/': ['index.html', 'text/html; charset=utf-8'],
  '/skeleton/app.js': ['app.js', 'text/javascript'], '/skeleton/app.css': ['app.css', 'text/css'] };
let generation = 0;
const delays = [140, 320, 550, 170, 850];
function branch(index, depth, generation) {
  const prefix = index === 0 ? 'a' : 'b' + index + '-';
  return { id: prefix + depth, name: generation + '.' + index + ' Уровень ' + (depth + 1),
    subRows: depth < 3 ? [branch(index, depth + 1, generation)] : undefined };
}
http.createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  if (pathname === '/table-icon-probe.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' });
    fs.createReadStream(path.join(__dirname,'../table-icon-probe.js')).pipe(res);
    return;
  }
  if (pathname === '/rows') {
    const n = ++generation;
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(Array.from({ length: 28 }, (_, i) => branch(i, 0, n))));
    }, delays[(n - 1) % delays.length]);
    return;
  }
  if (!Object.hasOwn(files, pathname)) { res.writeHead(404).end(); return; }
  const [name, type] = files[pathname];
  res.writeHead(200, { 'Content-Type': type, 'Cache-Control': name === 'index.html' ? 'no-store' : 'max-age=3600' });
  if (name === 'index.html' && searchParams.has('probe')) {
    const html = fs.readFileSync(path.join(site,'skeleton',name),'utf8');
    res.end(html.replace('<script src="app.js">','<script src="/table-icon-probe.js" data-first-raster></script><script src="app.js">'));
    return;
  }
  fs.createReadStream(path.join(site, 'skeleton', name)).pipe(res);
}).listen(Number(port), '127.0.0.1', function () { console.log('127.0.0.1:' + this.address().port); });
