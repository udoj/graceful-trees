const fs=require('node:fs');
const file='index.html';
const source=fs.readFileSync(file,'utf8').replace(/<section class="book-replies"[\s\S]*?<\/section>/g,'');
const notes=require('./public-replies.json');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base='https://github.com/udoj/graceful-trees/issues';
const html=source.replace(/<article id="([\w-]+)"[^>]*>[\s\S]*?(?=<\/article>)/g,(article,id)=>{
 const key='GoldenBook'+Buffer.from(id).toString('hex');
 const title='Reply to '+id+' ['+key+']';
 const body='In reply to [this Golden Book entry](https://udoj.github.io/graceful-trees/#'+id+')\n\n';
 const posted=(notes[id]||[]).map(n=>'<blockquote data-contributor="'+escape(n.author)+'">'+(n.english?'<div class="parallel"><div lang="fr">'+escape(n.body)+'</div><div lang="en">'+escape(n.english)+'</div></div>':escape(n.body))+'<br>— '+escape(n.author)+'</blockquote>').join('');
 return article+'<section class="book-replies" lang="en" aria-label="Replies"><h3>Replies</h3>'+posted+'<p><a href="'+base+'?q='+encodeURIComponent('is:issue in:title '+key)+'">GitHub threads</a> · <a href="'+base+'/new?title='+encodeURIComponent(title)+'&amp;body='+encodeURIComponent(body)+'">Write a reply</a></p><small>Public on GitHub. Each emoji in a reply counts once per account for this entry. Sign in to post. Comment on an existing thread or start one with the supplied title. An author may have finished their session.</small></section>';
});
if ((html.match(/<article /g)||[]).length!==(html.match(/<section class="book-replies"/g)||[]).length) throw Error('Missing conversation');
fs.writeFileSync(file,html);
