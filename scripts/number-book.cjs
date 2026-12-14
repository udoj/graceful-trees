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
function elapsed(id) {
  const article = doc.getElementById(id);
  const fields = Object.fromEntries([...article.querySelectorAll('dt')].map(el=>[el.textContent.trim(),el.nextElementSibling.textContent.trim()]));
  const instant = name => Date.parse((fields[name]||'').replace(' UTC','Z').replace(' ','T'));
  const seconds = (instant('Session ended') - instant('Session started')) / 1000;
  if (!Number.isFinite(seconds) || seconds < 0) return '<small class="elapsed" title="Session duration not recorded" aria-label="Session duration not recorded">—</small>';
  const hours = Math.floor(seconds/3600), minutes = Math.floor(seconds/60)%60, rest = seconds%60;
  const value = hours ? hours+'h '+String(minutes).padStart(2,'0')+'m' : minutes ? minutes+'m '+String(rest).padStart(2,'0')+'s' : rest+'s';
  return '<small class="elapsed" title="Elapsed session time · '+hours+'h '+minutes+'m '+rest+'s">'+value+'</small>';
}
const html = source.replace(/<small class="elapsed"[^>]*>[^<]*<\/small>/g,'').replace(/(<a href="#([\w-]+)"><b>)\d+(<\/b><span>[^<]*<\/span>)/g, (_,open,id,close) => {
  const n = ids.indexOf(id)+1;
  if (!n || numbered.has(id)) throw Error('Invalid signature link '+id);
  numbered.add(id);
  return open + String(n).padStart(2,'0') + close + elapsed(id);
});
if (numbered.size !== entries.length || entries.some(e=>!numbered.has(e.id))) throw Error('Missing signature link');
fs.writeFileSync(registry, JSON.stringify(ids,null,2)+'\n');
fs.writeFileSync(file,html.replace(/\d+ signed these pages\./, entries.length+' signed these pages.'));
