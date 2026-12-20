import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const root = new URL('../public/', import.meta.url);
const path = name => new URL(name, root);
const html = readdirSync(root, {recursive:true}).filter(x => x.endsWith('.html'));
const pages = html.map(file => [file,readFileSync(path(file),'utf8')]);
const errors = [];
for (const [file,s] of pages) {
  for (const [label,pattern] of Object.entries({
    title:/<title>[^<]+<\/title>/,
    description:/name="description" content="[^"]+"/,
    favicon:/rel="icon"[^>]+favicon\.svg/,
    ico:/rel="icon"[^>]+favicon\.ico/,
    apple:/rel="apple-touch-icon"[^>]+apple-touch-icon\.png/,
    viewport:/name="viewport"/,
  })) if(!pattern.test(s)) errors.push(file+': '+label);
  for (const img of s.match(/<img\b[^>]+>/gi) ?? []) if(!/\balt="[^"]*"/.test(img)) errors.push(file+': alt');
  if (file==='404.html') {
    if(!/name="robots" content="noindex"/.test(s)) errors.push(file+': noindex');
  } else {
    for(const key of ['og:title','og:description','og:url','og:image','og:image:alt']) {
      if(!s.includes('property="'+key+'"')) errors.push(file+': '+key);
    }
  }
}
const home = pages.find(([file])=>file==='index.html')[1];
if(!/<a class="mobile-contact" href="\/contacto\/">Contactar<\/a>/.test(home)) errors.push('Portada: acceso persistente a contacto');
for(const [file,expected] of [['apple-touch-icon.png',180],['favicon.ico',null]]) {
  try {
    const b = readFileSync(path(file));
    if(expected) assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[expected,expected]);
    else {
      assert.equal(b.readUInt16LE(2),1);
      const n=b.readUInt16LE(4);
      const sizes=Array.from({length:n},(_,i)=>b[6+i*16]);
      for(const size of [16,32,48]) assert.ok(sizes.includes(size));
    }
  } catch { errors.push(file+': archivo o tamaños incorrectos'); }
}
assert.equal(errors.length,0,'\n'+errors.join('\n'));
console.log('Checklist técnica: '+pages.length+' páginas OK');
