const fs = require('node:fs');
const path = require('node:path');
const translations = require('./english.json');
const file = path.join(__dirname,'../index.html');
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html = fs.readFileSync(file,'utf8').replace(/<article id="([\w-]+)" lang="([^"]+)"[^>]*>[\s\S]*?<\/article>/g,(article,id,lang)=>{
  if (lang === 'en') return article;
  if (!translations[id]) { console.warn('English pending',id); return article; }
  const item = translations[id];
  const [title,...paragraphs] = Array.isArray(item) ? item : item.text;
  const credit = item.author === true ? 'Author’s translation' : 'Editorial translation';
  const english = paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('');
  const start = article.indexOf('<h2');
  const end = article.indexOf('<details');
  if (start < 0 || end < start) throw Error('Missing title or credits for '+id);
  const language = item.language ? escape(item.language) : new Intl.DisplayNames(['en'],{type:'language'}).of(lang);
  return article.slice(0,start)+'<!--parallel--><div class="parallel"><div dir="auto"><small lang="en">'+language+' · Original</small><!--original-->'+article.slice(start,end)+'<!--translation--></div><div lang="en"><small>English · '+credit+'</small><h3>'+escape(title)+'</h3>'+english+'</div></div><!--endparallel-->'+article.slice(end);
});
fs.writeFileSync(file,html);
