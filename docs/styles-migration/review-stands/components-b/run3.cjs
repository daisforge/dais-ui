const WT = '/path/to/repo';
const { chromium } = require(require.resolve('playwright-core', { paths: [WT] }));
const d = require('./atoms.json');
(async () => {
  const b = await chromium.launch(); const page = await b.newPage();
  const snap = async (styles, html) => {
    await page.setContent(`<html><head>${styles.map((s) => `<style>${s}</style>`).join('')}</head><body>${html}</body></html>`);
    return page.evaluate(() => [...document.body.querySelectorAll('*')].map((e) => { const c = getComputedStyle(e); const o = {}; for (const p of c) if (!p.startsWith('--')) o[p] = c.getPropertyValue(p); return { tag: e.tagName + '.' + [...e.classList].filter((x) => x.startsWith('_') || /-|__/.test(x)).join('.'), o }; }));
  };
  const diff = (a, bb) => { const out = []; a.forEach((x, i) => { for (const k in x.o) if (x.o[k] !== bb[i].o[k]) out.push(`${i}:${x.tag} ${k}: ${x.o[k]} -> ${bb[i].o[k]}`); }); return out; };
  for (const c of d.cases) {
    // old-like: удвоенный класс корня схлопнут в одиночный, CSS идёт после атома (как sc-обёртка после sc-атома)
    const single = c.css.replace(/\.(_[A-Za-z]+_[A-Za-z0-9]+_\d+)\.\1/g, '.$1');
    const old = await snap([d.atomCss, single], c.html);
    const n1 = await snap([d.atomCss, c.css], c.html);
    const n2 = await snap([c.css, d.atomCss], c.html);
    console.log('==', c.name, 'elements', old.length);
    console.log(' old-like vs new(atom->chunk):', JSON.stringify(diff(old, n1).slice(0, 12)));
    console.log(' old-like vs new(chunk->atom):', JSON.stringify(diff(old, n2).slice(0, 12)));
  }
  await b.close();
})();
