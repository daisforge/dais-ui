import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const files = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.module.css')) files.push(p);} })(root);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g,' '));
const pats = {
 '!important': /!important/g,
 'double .x.x (any)': /\.([A-Za-z_][\w-]*)\.\1(?![\w-])/g,
 'triple .x.x.x': /\.([A-Za-z_][\w-]*)\.\1\.\1(?![\w-])/g,
 ':where(': /:where\(/g,
 ':where([data-': /:where\(\s*\[data-/g,
 ':where(:not([data-': /:where\(\s*:not\(\[data-/g,
 ':where(.class': /:where\(\s*\./g,
 '[data-*] total': /\[data-[\w-]+/g,
 ':global(': /:global\(/g,
 ':global block': /:global\s*\{/g,
 ':has(': /:has\(/g, ':is(': /:is\(/g, ':not(': /:not\(/g,
 '@media': /@media/g, '@container': /@container/g, '@keyframes': /@keyframes/g, '@supports': /@supports/g, '@layer': /@layer/g, '@property': /@property/g,
 'will-change': /will-change\s*:/g, 'prefers-reduced-motion': /prefers-reduced-motion/g,
 'fill forwards/both': /animation[^;]*\b(forwards|both)\b/g, 'backwards': /\bbackwards\b/g,
 'transition: all': /transition:\s*all\b|[,\n]\s*all\s+[\d.]+m?s/g,
 'transition decls': /transition(-property)?\s*:/g, 'animation decls': /animation(-name)?\s*:/g,
 ':focus-visible': /:focus-visible/g, ':focus (plain)': /:focus(?![-\w])/g, ':focus-within': /:focus-within/g,
 'outline: none|0': /outline:\s*(none|0)\b/g, ':hover': /:hover/g, '(hover: hover)': /hover:\s*hover/g, 'forced-colors': /forced-colors/g, ':active': /:active/g,
 'z-index decl': /z-index\s*:/g, 'z-index literal number': /z-index\s*:\s*-?\d+/g,
 'token(': /token\(/g, 'typography: token': /typography\s*:\s*token/g, 'breakP(': /breakP\(/g, 'var(--': /var\(\s*--/g, 'var with fallback': /var\(\s*--[\w-]+\s*,/g,
 'composes': /composes\s*:/g, 'color-mix': /color-mix\(/g, 'inset:': /(?<![-\w])inset\s*:/g, 'gap decl': /(?<![-\w])(row-|column-)?gap\s*:/g, 'aspect-ratio': /aspect-ratio\s*:/g,
 '-webkit- (any)': /-webkit-/g, '::-webkit-scrollbar*': /::-webkit-scrollbar/g, '-webkit-box/line-clamp': /-webkit-(box|line-clamp)/g,
 'nested & lines': /^\s+&/gm,
 'logical props': /(?<![\w-])((margin|padding|border)-(inline|block)(-start|-end)?|inset-(inline|block)(-start|-end)?|inline-size|block-size)\s*:/g,
 'physical *-left/right': /(?<![\w-])((margin|padding)-(left|right)|left|right|border-(left|right)[\w-]*)\s*:/g,
 'text-align left/right': /text-align:\s*(left|right)/g,
 'rgb/rgba/hsl(': /\b(rgba?|hsla?)\(/g, 'hex literal': /#[0-9a-fA-F]{3,8}\b(?![\w-])/g,
 'px literal values': /(?<![\w.-])\d*\.?\d+px\b/g, 'rem literal': /(?<![\w.-])\d*\.?\d+rem\b/g,
 'border-radius decl': /border(-[a-z]+){0,2}-radius\s*:/g, 'border-radius with token': /border(-[a-z]+){0,2}-radius\s*:[^;]*token\(/g, 'border-radius literal px': /border(-[a-z]+){0,2}-radius\s*:\s*[^;]*\d+px/g,
 'font-size literal': /font-size\s*:\s*[\d.]+(px|rem)/g, 'font-weight literal': /font-weight\s*:\s*\d+/g, 'line-height literal': /line-height\s*:\s*[\d.]+/g, 'font-family literal': /font-family\s*:/g,
 'universal * selector': /(^|[\s>+~,(])\*(?=\s*([{,>+~:\[]|$))/gm,
 '> *': />\s*\*/g,
 ':root': /:root/g, 'html sel': /(^|[\s,(])html(?=[\[:.\s{])/gm, 'body sel': /(^|[\s,(])body(?=[\[:.\s{])/gm, '::view-transition': /::view-transition/g, 'view-transition-name': /view-transition-name/g,
 '100vh': /100vh/g, 'dvh': /\d+dvh/g,
 'duration literals (s/ms)': /(?<![\w.-])\d*\.?\d+m?s\b/g, 'cubic-bezier': /cubic-bezier/g,
 '@media max-width': /@media[^{]*max-width/g, '@media min-width': /@media[^{]*min-width/g, '@media literal px': /@media[^{]*\d+px/g, '@media range syntax': /@media[^{]*[<>]=?/g,
 'id selectors #x': /(^|[\s,>+~])#[A-Za-z][\w-]*(?=[^;{}]*\{)/gm,
 '[class*= / ^=] attr': /\[(class|id)[\^*$|~]?=/g,
};
const res = {}; let lines = 0, cmtLines = 0, size=0; const sizes = [];
for (const f of files) {
  const raw = fs.readFileSync(f,'utf8'); const src = strip(raw);
  const n = raw.split('\n').length; lines += n; sizes.push(n); size += raw.length;
  cmtLines += raw.split('\n').filter((l,i)=> src.split('\n')[i].trim()==='' && l.trim()!=='').length;
  for (const [k,re] of Object.entries(pats)) { const m = src.match(re); if (m) { (res[k] ??= {n:0,f:0}); res[k].n += m.length; res[k].f++; } else res[k] ??= {n:0,f:0}; }
}
sizes.sort((a,b)=>a-b);
console.log('files',files.length,'lines',lines,'comment-only lines',cmtLines,'median lines',sizes[sizes.length>>1],'>200 lines',sizes.filter(x=>x>200).length,'<=30 lines',sizes.filter(x=>x<=30).length, 'bytes', size);
for (const [k,v] of Object.entries(res)) console.log(k.padEnd(34), String(v.n).padStart(5), ' files', v.f);
