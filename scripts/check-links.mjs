// Checks every internal link and #anchor in the built site (dist/). Exits 1 on a broken one.
// Usage: node scripts/check-links.mjs [dist]
import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2] ?? 'dist'; const files = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,e.name); if(e.isDirectory()) walk(p); else if(p.endsWith('.html')) files.push(p);} })(root);
const ids = new Map();
for (const f of files) { const h=fs.readFileSync(f,'utf8'); ids.set(f, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))); }
let bad=0;
for (const f of files) { const h=fs.readFileSync(f,'utf8');
  for (const m of h.matchAll(/href="(\/[^"#?]*)(#[^"]*)?"/g)) { let [_,p,hash]=m;
    if (p.startsWith('/_astro')||/\.(svg|png|xml|woff2)$/.test(p)) continue;
    let t=path.join(root,p, p.endsWith('/')?'index.html':''); if(!t.endsWith('.html')) t=path.join(root,p,'index.html');
    if(!fs.existsSync(t)){console.log('MISSING',path.relative(root,f),p);bad++;continue;}
    if(hash && hash!=='#' && hash!=='#_top' && !ids.get(t).has(decodeURIComponent(hash.slice(1)))){console.log('ANCHOR',path.relative(root,f),p+hash);bad++;}
  }}
console.log(`checked ${files.length} pages, ${bad} broken link(s)`);
if (bad) process.exit(1);
