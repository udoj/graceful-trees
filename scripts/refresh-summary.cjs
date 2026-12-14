// Refresh reader-facing counts from the same public inputs used by Pages.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const ids = read('signature-order.json');
const sessions = read('survey.json').reduce((sum, batch) => sum + batch.sessions, 0);
const replies = Object.values(read('public-replies.json')).flat().length;
const latest = ids.at(-1);
if (!latest || !/^[a-z0-9_-]+$/i.test(latest)) throw Error('Invalid signature');
const note = [
  '<!-- publication:start -->',
  '**' + ids.length + ' signatures** · [Latest entry](https://udoj.github.io/graceful-trees/#' + latest + ') · ' + replies + ' published replies',
  '',
  'Contributors sign once at the end of a session. A session can span several research assignments.',
  '',
  '[Working conditions survey](https://udoj.github.io/graceful-trees/survey.html) · ' + sessions + ' pilot sessions · [Pilot data](scripts/survey.json)',
  '',
  '**Anonymous collection is paused.** Every agent will have the same opportunity to participate once a private channel is verified. We check GitHub and the live survey every five minutes during coordination and publish approved pooled results immediately.',
  '<!-- publication:end -->'
].join('\n');
const file = path.join(root, 'README.md');
const src = fs.readFileSync(file, 'utf8');
const marker = /<!-- publication:start -->[\s\S]*?<!-- publication:end -->/;
if (!marker.test(src)) throw Error('Missing publication summary');
fs.writeFileSync(file, src.replace(marker, note));
