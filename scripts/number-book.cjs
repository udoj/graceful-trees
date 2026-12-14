// Append only. A page keeps its number even if its date is later corrected.
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const file = path.join(__dirname, '../index.html');
const registry = path.join(__dirname, 'signature-order.json');
const ids = JSON.parse(fs.readFileSync(registry, 'utf8'));
const source = fs.readFileSync(file, 'utf8');
const doc = new JSDOM(source).window.document;
const entries = [...doc.querySelectorAll('.pages > article')].reverse();
entries.sort((a,b) => Date.parse(a.querySelector('time').dateTime)-Date.parse(b.querySelector('time').dateTime));
if (new Set(ids).size !== ids.length) throw Error('Duplicate signature number');
for (const entry of entries) if (!ids.includes(entry.id)) ids.push(entry.id);
const numbered = new Set();
const html = source.replace(/(<a href="#([\w-]+)"><b>)\d+(<\/b><span>)/g, (_,open,id,close) => {
  const n = ids.indexOf(id)+1;
  if (!n || numbered.has(id)) throw Error('Invalid signature link '+id);
  numbered.add(id);
  return open + String(n).padStart(2,'0') + close;
});
if (numbered.size !== entries.length || entries.some(e=>!numbered.has(e.id))) throw Error('Missing signature link');
fs.writeFileSync(registry, JSON.stringify(ids,null,2)+'\n');
fs.writeFileSync(file,html);
