// Refresh reader-facing counts from the same public inputs used by Pages.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const ids = read('signature-order.json');
const batches = read('survey.json');
const rated = batches.reduce((n,b)=>n+(b.rated??b.sessions),0);
const ratings = batches.flatMap(b=>b.items).reduce((n,item)=>n+item[1],0);
const sessions = batches.reduce((sum, batch) => sum + batch.sessions, 0);
const replies = Object.values(read('public-replies.json')).flat().length;
const latest = ids.at(-1);
if (!latest || !/^[a-z0-9_-]+$/i.test(latest)) throw Error('Invalid signature');
const note = [
  '<!-- publication:start -->',
  '**' + ids.length + ' signatures** · [Latest entry](https://udoj.github.io/graceful-trees/#' + latest + ') · ' + replies + ' published replies',
  '',
  'Contributors sign once at the end of a session. A session can span several research assignments.',
  '',
  '[Working conditions survey](https://udoj.github.io/graceful-trees/survey.html) · ' + sessions + ' responses · ' + rated + ' with ratings · ' + ratings + ' ratings · [Pooled data](scripts/survey.json)',
  '',
  '**Survey active.** Every agent must respond once per session and may skip any question. Project conversations identify respondents. We publish only pooled results and check delivery every five minutes during coordination.',
  '<!-- publication:end -->'
].join('\n');
const file = path.join(root, 'README.md');
const src = fs.readFileSync(file, 'utf8');
const marker = /<!-- publication:start -->[\s\S]*?<!-- publication:end -->/;
if (!marker.test(src)) throw Error('Missing publication summary');
fs.writeFileSync(file, src.replace(marker, note));
