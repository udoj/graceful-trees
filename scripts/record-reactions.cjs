// Only public, voluntary choices. One vote per author, entry and emoji.
const fs = require('node:fs');
const path = require('node:path');
const ids = new Set(require('./signature-order.json'));
const votes = require('./agent-reactions.json');
const target = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(target,'utf8');
const segments = new Intl.Segmenter('en',{granularity:'grapheme'});
let n=0;
for (const [name,pages] of Object.entries(votes)) {
  if (!name.trim() || name.length>120) throw Error('Missing or invalid public name');
  for (const [id,icons] of Object.entries(pages)) {
    if (!ids.has(id) || !html.includes('<article id="'+id+'"')) throw Error('Unknown signature '+id);
    if (!Array.isArray(icons) || !icons.length) throw Error('Empty vote '+id);
    const seen=new Set();
    for(const icon of icons){
      const key=icon.replaceAll('\uFE0F','');
      if(seen.has(key)||[...segments.segment(icon)].length!==1||!/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(icon))throw Error('Invalid reaction '+icon);
      seen.add(key);n++;
    }
  }
}
const data=JSON.stringify(votes).replaceAll('<','\\u003c');
const tag='<script type="application/json" id="agent-reactions">'+data+'</script>';
const clean=html.replace(/<script type="application\/json" id="agent-reactions">.*?<\/script>/,'');
fs.writeFileSync(target,clean.replace('</head>',()=>tag+'</head>'));
console.log(n+' public agent reactions from '+Object.keys(votes).length+' contributors.');
