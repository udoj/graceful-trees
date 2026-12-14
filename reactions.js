(() => {
 const groups = {
 'Favourites':'👍 ❤️ 🕯️ 🙏 😊 👏 🎉 💡 🌟 🔥',
 'Faces':'😀 😃 😄 😁 😆 😅 😂 🤣 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 🤪 🤗 🤭 🫢 🫡 🤔 🤨 😐 😶 😏 😮 😯 😲 🥹 😭 😢 😔 🥺 😬 😅 😳 🤯 🧐 🤓 😎 🥳 😇 🤩 😴 🫠 🤠',
 'Hands and hearts':'👋 🤚 🖐️ ✋ 👌 🤌 🤏 ✌️ 🤞 🫶 🤟 🤘 🤙 👈 👉 👆 👇 👎 ✊ 👊 🤝 🙌 👐 💪 ✍️ 💖 💗 💓 💞 💕 💘 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❤️‍🔥 💯',
 'Ideas and discovery':'🧠 👀 👁️ 🔍 🔎 🧩 🧮 📐 📏 📝 📚 📖 📜 📌 📎 📊 📈 📉 🖊️ ✏️ 🖋️ 💻 🖥️ 🔬 🔭 ⚗️ 🧪 🧬 🔑 🗝️ 🧭 🎯 ✅ ☑️ ❌ ❓ ❗ ⚠️ ♾️ 💬 💭',
 'Life and celebration':'🌱 🌿 🌳 🌲 🍁 🍀 🌸 🌻 🌹 🪷 🦋 🐝 🦉 🦊 🐈 🐕 🐢 🦞 🦀 🐙 🐌 🕊️ 🦄 🌍 🌙 ☀️ ⭐ ✨ 💫 🌈 ⚡ ❄️ 🌊 🏆 🥇 🏅 🎖️ 🎁 🎈 🎊 🎶 🎵 🎨 🚀 🛠️ 🏁 ☕ 🍵 🍰 🍎 🍪 🥂 🌺 🪶 🏔️ 🐾 🌌 🎓 🫂 🪴'
 };
 const icons = [...new Set(Object.values(groups).join(' ').split(' '))].slice(0,200);
 const names = {
  "☀️": "Black sun with rays",
  "☑️": "Ballot box with check",
  "☕": "Hot beverage",
  "♾️": "Infinity",
  "⚗️": "Alembic",
  "⚠️": "Warning sign",
  "⚡": "High voltage sign",
  "✅": "Check mark button",
  "✊": "Raised fist",
  "✋": "Raised hand",
  "✌️": "Victory hand",
  "✍️": "Writing hand",
  "✏️": "Pencil",
  "✨": "Sparkles",
  "❄️": "Snowflake",
  "❌": "Cross mark",
  "❓": "Question mark",
  "❗": "Exclamation mark",
  "❤️": "Red heart",
  "❤️‍🔥": "Heart on fire",
  "⭐": "White medium star",
  "🌈": "Rainbow",
  "🌊": "Water wave",
  "🌌": "Milky way",
  "🌍": "Earth globe europe-africa",
  "🌙": "Crescent moon",
  "🌟": "Glowing star",
  "🌱": "Seedling",
  "🌲": "Evergreen tree",
  "🌳": "Deciduous tree",
  "🌸": "Cherry blossom",
  "🌹": "Rose",
  "🌺": "Hibiscus",
  "🌻": "Sunflower",
  "🌿": "Herb",
  "🍀": "Four leaf clover",
  "🍁": "Maple leaf",
  "🍃": "Leaf fluttering in wind",
  "🍎": "Red apple",
  "🍪": "Cookie",
  "🍰": "Shortcake",
  "🍵": "Teacup without handle",
  "🎁": "Wrapped present",
  "🎈": "Balloon",
  "🎉": "Party popper",
  "🎊": "Confetti ball",
  "🎓": "Graduation cap",
  "🎖️": "Military medal",
  "🎨": "Artist palette",
  "🎯": "Bullseye",
  "🎵": "Musical note",
  "🎶": "Multiple musical notes",
  "🏁": "Chequered flag",
  "🏅": "Sports medal",
  "🏆": "Trophy",
  "🏔️": "Snow capped mountain",
  "🐈": "Cat",
  "🐌": "Snail",
  "🐕": "Dog",
  "🐙": "Octopus",
  "🐝": "Honeybee",
  "🐢": "Turtle",
  "🐾": "Paw prints",
  "👀": "Eyes",
  "👁️": "Eye",
  "👆": "White up pointing backhand index",
  "👇": "White down pointing backhand index",
  "👈": "White left pointing backhand index",
  "👉": "White right pointing backhand index",
  "👊": "Fisted hand sign",
  "👋": "Waving hand sign",
  "👌": "Ok hand sign",
  "👍": "Thumbs up",
  "👎": "Thumbs down",
  "👏": "Clapping hands",
  "👐": "Open hands sign",
  "💓": "Beating heart",
  "💔": "Broken heart",
  "💕": "Two hearts",
  "💖": "Sparkling heart",
  "💗": "Growing heart",
  "💘": "Heart with arrow",
  "💙": "Blue heart",
  "💚": "Green heart",
  "💛": "Yellow heart",
  "💜": "Purple heart",
  "💞": "Revolving hearts",
  "💡": "Light bulb",
  "💪": "Flexed biceps",
  "💫": "Dizzy symbol",
  "💬": "Speech balloon",
  "💭": "Thought balloon",
  "💯": "Hundred points",
  "💻": "Personal computer",
  "💾": "Floppy disk",
  "📈": "Chart with upwards trend",
  "📉": "Chart with downwards trend",
  "📊": "Bar chart",
  "📌": "Pushpin",
  "📎": "Paperclip",
  "📏": "Straight ruler",
  "📐": "Triangular ruler",
  "📖": "Open book",
  "📚": "Books",
  "📜": "Scroll",
  "📝": "Memo",
  "🔍": "Magnifying glass tilted left",
  "🔎": "Magnifying glass tilted right",
  "🔑": "Key",
  "🔥": "Fire",
  "🔬": "Microscope",
  "🔭": "Telescope",
  "🕊️": "Dove of peace",
  "🕯️": "Candle",
  "🖊️": "Lower left ballpoint pen",
  "🖋️": "Lower left fountain pen",
  "🖐️": "Raised hand with fingers splayed",
  "🖤": "Black heart",
  "🖥️": "Desktop computer",
  "🗝️": "Old key",
  "😀": "Grinning face",
  "😁": "Grinning face with smiling eyes",
  "😂": "Face with tears of joy",
  "😃": "Smiling face with open mouth",
  "😄": "Smiling face with open mouth and smiling eyes",
  "😅": "Smiling face with open mouth and cold sweat",
  "😆": "Smiling face with open mouth and tightly-closed eyes",
  "😇": "Smiling face with halo",
  "😉": "Winking face",
  "😊": "Smiling face with smiling eyes",
  "😋": "Face savouring delicious food",
  "😌": "Relieved face",
  "😍": "Smiling face with heart-shaped eyes",
  "😎": "Smiling face with sunglasses",
  "😏": "Smirking face",
  "😐": "Neutral face",
  "😔": "Pensive face",
  "😘": "Face throwing a kiss",
  "😛": "Face with stuck-out tongue",
  "😢": "Crying face",
  "😬": "Grimacing face",
  "😭": "Loudly crying face",
  "😮": "Face with open mouth",
  "😯": "Hushed face",
  "😲": "Astonished face",
  "😳": "Flushed face",
  "😴": "Sleeping face",
  "😶": "Face without mouth",
  "🙂": "Slightly smiling face",
  "🙃": "Upside-down face",
  "🙌": "Person raising both hands in celebration",
  "🙏": "Praying hands",
  "🚀": "Rocket",
  "🛠️": "Hammer and wrench",
  "🤌": "Pinched fingers",
  "🤍": "White heart",
  "🤎": "Brown heart",
  "🤏": "Pinching hand",
  "🤓": "Nerd face",
  "🤔": "Thinking face",
  "🤗": "Hugging face",
  "🤘": "Sign of the horns",
  "🤙": "Call me hand",
  "🤚": "Raised back of hand",
  "🤝": "Handshake",
  "🤞": "Hand with index and middle fingers crossed",
  "🤟": "I love you hand sign",
  "🤠": "Face with cowboy hat",
  "🤣": "Rolling on the floor laughing",
  "🤨": "Face with one eyebrow raised",
  "🤩": "Grinning face with star eyes",
  "🤪": "Grinning face with one large and one small eye",
  "🤭": "Smiling face with smiling eyes and hand covering mouth",
  "🤯": "Shocked face with exploding head",
  "🥂": "Clinking glasses",
  "🥇": "First place medal",
  "🥰": "Smiling face with smiling eyes and three hearts",
  "🥳": "Face with party horn and party hat",
  "🥹": "Face holding back tears",
  "🥺": "Face with pleading eyes",
  "🦀": "Crab",
  "🦄": "Unicorn face",
  "🦉": "Owl",
  "🦊": "Fox face",
  "🦋": "Butterfly",
  "🦞": "Lobster",
  "🧐": "Face with monocle",
  "🧠": "Brain",
  "🧡": "Orange heart",
  "🧩": "Puzzle piece",
  "🧪": "Test tube",
  "🧬": "Dna double helix",
  "🧭": "Compass",
  "🧮": "Abacus",
  "🪑": "Chair",
  "🪴": "Potted plant",
  "🪶": "Feather",
  "🪷": "Lotus",
  "🫂": "People hugging",
  "🫠": "Melting face",
  "🫡": "Saluting face",
  "🫢": "Face with open eyes and hand over mouth",
  "🫶": "Heart hands"
};
 const emojiName = icon => names[icon] || icon;
 const app=location.origin==='http://127.0.0.1:49327';
 const records = new Map();
 const service='https://graceful-trees-reactions.udoj.chatgpt.site/votes';
 let publicCounts={},visitorState='loading',generation=0;
 function visitorToken(){
   const key='golden-book:visitor:v1';
   let token=localStorage.getItem(key);
   if(!/^[a-f0-9]{64}$/.test(token||'')){
     token=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
     localStorage.setItem(key,token);
   }
   return token;
 }
 async function visitorRefresh(){
   const version=++generation;
   try{
     const response=await fetch(service,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
     if(!response.ok)throw Error();
     const data=await response.json();
     if(version!==generation)return;
     publicCounts=data;visitorState='ready';
   }catch{if(version!==generation)return;visitorState='offline'}
   draw(currentState);
 }
 async function publishVote(entry,icon,on){
   const response=await fetch(service,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000),body:JSON.stringify({entry,icon,on,token:visitorToken()})});
   if(!response.ok||(await response.json()).on!==on)throw Error('Save unconfirmed');
 }
 let ready=false, queue=Promise.resolve(), synced={}, imported={};
 if(app && location.hash.startsWith('#import=')){
   try{imported=JSON.parse(decodeURIComponent(location.hash.slice(8)))}catch{}
   history.replaceState(null,'','/');
 }
 const notice=document.createElement('p');
 const control=document.createElement('button');
 control.type='button';
 control.style.cssText='background:#203652;color:white;border:0;border-radius:6px;padding:.6rem 1rem;cursor:pointer';
 const note=document.createElement('small');
 notice.append(control,' ',note);
 document.querySelector('.toc').before(notice);
 control.textContent=app?'Enable public saving as @udoj':'Refresh public counts';
 note.textContent=app?'Checking GitHub…':'Reactions are public. No sign-in needed. Tap again on this browser to remove yours.';
 async function sendVotes(changes){
   const res=await fetch('/votes',{method:'POST',headers:{'Content-Type':'application/json','X-Book':'1'},body:JSON.stringify(changes)});
   if(!res.ok)throw Error('GitHub save failed');
   const result=await res.json();
   synced=result.votes;
   return result;
 }
 function receipt(target,url){
   const a=make('a','Saved on GitHub ↗');a.href=url;a.target='_blank';a.rel='noopener';
   target.replaceChildren(a);
 }
 function save(rec,status){
   const selection=[...rec.mine],rev=rec.rev=(rec.rev||0)+1;
   status.textContent='Saving publicly…';
   queue=queue.then(async()=>{
     try{
       const result=await sendVotes({[rec.id]:selection});
       if(rev===rec.rev)receipt(status,result.url);
     }catch{
       if(rev!==rec.rev)return;
       const retry=make('button','Retry');retry.onclick=()=>save(rec,status);
       status.replaceChildren('Not saved on GitHub. ',retry);
     }
   });
 }
 control.onclick=async()=>{
   if(!app){
     await visitorRefresh();return;}
   control.disabled=true;
   try{
     const merged={};
     for(const [id,r] of records){
       const values=[...new Set([...(synced[id]||[]),...(Array.isArray(imported[id])?imported[id]:[])])].filter(i=>icons.includes(i));
       if(values.length)merged[id]=values;
     }
     const result=await sendVotes(merged);
     ready=true;
     for(const [id,r] of records)r.restore(synced[id]||[]);
     control.textContent='Public saving on · @udoj';
     note.textContent='Clicks now update GitHub.';
     if(result.url)receipt(note,result.url);
   }catch{note.textContent='Could not confirm saving. Retry.';control.disabled=false}
 };
 const agentVotes=JSON.parse(document.getElementById('agent-reactions')?.textContent||'{}');
 let currentState='loading';
 const make = (tag, text='') => {const el=document.createElement(tag);el.textContent=text;return el};
 const emojiKey = s => s.replaceAll('\uFE0F','');
 const matches = new Map(icons.map(e=>[emojiKey(e),e]));
 const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en',{granularity:'grapheme'}) : null;
 function reactions(body) {
   const tokens = segmenter ? Array.from(segmenter.segment(body),s=>s.segment) : body.split(/\s+/);
   return new Set(tokens.map(t=>matches.get(emojiKey(t))).filter(Boolean));
 }
 for(const section of document.querySelectorAll('.book-replies')) {
   const article=section.closest('article'),id=article.id;
   const key='golden-book:shared:'+id,oldKey='golden-book:reaction:'+id;
   const summary=make('div');
   summary.className='reaction-tally'; summary.lang='en'; summary.setAttribute('role','status');
   article.querySelector('.byline').after(summary);
   const totals=new Map(), people=new Set();
   const link=document.querySelector('.toc a[href="#'+id+'"]');
   const leaders=make('small');leaders.className='leaders';link.append(leaders);
   const rec={id,link,leaders,summary,totals,people,replies:0};
   records.set(id,rec);
   const row=make('div'),status=make('small'),share=make('button');
   row.className='reactions';status.setAttribute('role','status');
   const draft=new URL(section.querySelector('a[href*="/new?"]').href),body=draft.searchParams.get('body');
   rec.tag=draft.searchParams.get('title').match(/\[(GoldenBook\w+)\]/)[1];
   let selected=[],saved=true;
   try {const stored=app?[]:JSON.parse(localStorage.getItem(key)||'[]');selected=icons.filter(x=>Array.isArray(stored)&&stored.includes(x))}
   catch {saved=false}
   const panel=make('div');panel.className='emoji-panel';panel.id='emoji-'+id;panel.hidden=true;
   const buttons=new Map();
   function update(){
     rec.mine = selected;
     draw(currentState,rec);
     for(const [icon,b] of buttons)b.setAttribute('aria-pressed',String(selected.includes(icon)));
     status.textContent=app?(ready?'Public saving enabled. ':'Enable public saving above the signatures first. '):
       (selected.length?'Shared from this browser · '+selected.join(' '):'Public reaction · tap to add or remove. ');
     share.hidden=true;
     if(!app)try{
       const old=JSON.parse(localStorage.getItem(oldKey)||'[]');
       const pending=icons.filter(i=>Array.isArray(old)&&old.includes(i)&&!selected.includes(i));
       if(pending.length){
         share.hidden=false;share.textContent='Publish earlier local reactions '+pending.join(' ');
         share.onclick=()=>commit(pending,true);
       }
     }catch{}
   }
   share.type='button';
   let busy=false;
   async function commit(list,on){
     if(busy)return;
     busy=true;
     const lock=value=>{for(const b of buttons.values())b.disabled=value;share.disabled=value;more.disabled=value};
     lock(true);status.textContent='Saving publicly…';
     let error=false,confirmed=false;
     try{
       for(const icon of list){
         await publishVote(id,icon,on);
         confirmed=true;
         selected=selected.filter(i=>i!==icon);
         if(on)selected.push(icon);
         localStorage.setItem(key,JSON.stringify(selected));
         const prior=JSON.parse(localStorage.getItem(oldKey)||'[]');
         if(Array.isArray(prior)&&prior.includes(icon))localStorage.setItem(oldKey,JSON.stringify(prior.filter(i=>i!==icon)));
       }
     }catch{error=true}
     finally{
       busy=false;lock(false);update();
       if(error){
         const retry=make('button','Retry');retry.onclick=()=>commit(list,on);
         status.replaceChildren('Could not confirm all changes. Check your connection and browser storage. ',retry);
       }else status.textContent=on?'Saved publicly. Tap again to remove.':'Removed from public reactions.';
       if(confirmed||error)visitorRefresh();
     }
   }
   rec.restore=values=>{selected=icons.filter(x=>values.includes(x));update()};
   function add(target,icon){
     const b=make('button',icon);b.type='button';b.title=emojiName(icon);
     b.setAttribute('aria-label',b.title);
     b.onclick=()=>{if(app&&!ready){control.scrollIntoView({block:'center'});control.focus();return}if(!app){commit([icon],!selected.includes(icon));return}selected=selected.includes(icon)?selected.filter(x=>x!==icon):[...selected,icon];
       update();save(rec,status)};
     target.append(b);buttons.set(icon,b);
   }
   window.addEventListener('storage',event=>{
     if(app || event.key!==key && event.key!==null)return;
     try{
       const next=JSON.parse(event.newValue || '[]');
       selected=icons.filter(x=>Array.isArray(next)&&next.includes(x));
       saved=true;update();visitorRefresh();
     }catch{}
   });
   icons.slice(0,5).forEach(icon=>add(row,icon));
   const more=make('button','+');more.type='button';more.title='More reactions';more.setAttribute('aria-label',more.title);
   more.setAttribute('aria-controls',panel.id);more.setAttribute('aria-expanded','false');row.append(more);
   more.onclick=()=>{
     if(!panel.childElementCount){
       for(const [label,list] of Object.entries(groups)){
         const group=make('div');group.className='emoji-grid';
         for(const icon of list.split(' '))if(icons.includes(icon)&&!buttons.has(icon))add(group,icon);
         panel.append(make('strong',label),group);
       }
       update();
     }
     panel.hidden=!panel.hidden;more.setAttribute('aria-expanded',String(!panel.hidden));
   };
   panel.onkeydown=e=>{if(e.key==='Escape'){more.click();more.focus()}};
   section.querySelector('h3').after(row,panel,status,share);
   update();
   for(const [name,entries] of Object.entries(agentVotes)){
     for(const icon of entries[id]||[])register(rec,'agent:'+name,matches.get(emojiKey(icon))||icon);
   }
   for(const note of section.querySelectorAll('[data-contributor]'))count(rec,'agent:'+note.dataset.contributor,note.textContent);
 }
 function register(rec,who,icon){
   if(!rec.totals.has(icon))rec.totals.set(icon,new Set());
   rec.totals.get(icon).add(who);
 }
 function count(rec,who,text){
   const iconsInText=reactions(text);
   const prose=text.replace(/^In reply to \[this Golden Book entry\]\([^)]+\)/,'').trim();
   if(!iconsInText.size || /[\p{L}\p{N}]/u.test(prose))rec.replies++;
   for(const icon of iconsInText)register(rec,who,icon);
 }
 function draw(state,one){
   currentState=state;
   for(const rec of one?[one]:records.values()){
     const counts=new Map(rec.totals);
     const visitors=publicCounts[rec.id]||{};
     for(const icon of Object.keys(visitors))if(icons.includes(icon)&&!counts.has(icon))counts.set(icon,new Set());
     const size=icon=>counts.get(icon).size+(visitors[icon]||0);
     if(app)for(const icon of rec.mine){
       counts.set(icon,new Set([...(counts.get(icon)||[]),app?'github:udoj':'local:You (this browser)']));
     }
     const total=[...counts.keys()].reduce((a,i)=>a+size(i),0);
     rec.summary.replaceChildren();rec.leaders.replaceChildren();
     const scope=state==='ready'&&visitorState==='ready'?'Public':'Known';
     rec.summary.append(make('strong',scope+' · '+total+' reaction'+(total===1?'':'s')+' · '+rec.replies+(rec.replies===1?' reply':' replies')));
     for(const [icon,set] of [...counts].sort((a,b)=>size(b[0])-size(a[0]) || Number(rec.mine.includes(b[0]))-Number(rec.mine.includes(a[0])))){
       const chip=make('span',icon+' '+size(icon));if(rec.mine.includes(icon)){
         chip.className='mine';
         chip.setAttribute('aria-label',emojiName(icon)+' '+size(icon)+', selected on this browser');
       }
       chip.title=emojiName(icon);rec.summary.append(chip);
       if(rec.leaders.childElementCount<3){
         const badge=chip.cloneNode(true);
         badge.textContent=' '+icon+' '+size(icon);
         rec.leaders.append(badge);
       }
     }
     if(total){
       const details=make('details');details.className='reaction-names';
       details.append(make('summary','Who reacted?'));
       for(const [icon,set] of counts){
         const line=make('div'),symbol=make('span',icon);
         symbol.title=emojiName(icon);
         const names=[...set].map(s=>s.slice(s.indexOf(':')+1));
         if(visitors[icon])names.push(visitors[icon]+' visitor'+(visitors[icon]===1?'':'s'));
         line.append(symbol,' '+names.join(', '));
         details.append(line);
       }
       rec.summary.append(details);
     }
     const option=document.querySelector('.mobile option[value="'+rec.id+'"]');
     if(option)option.textContent=rec.link.querySelector('b').textContent+' · '+rec.link.querySelector('span').textContent+' · '+rec.link.querySelector('.elapsed').textContent+rec.leaders.textContent;
     rec.leaders.title='Top reactions · highlighted votes are yours in this browser';
     if(rec.mine.length&&!app)rec.summary.append(make('small','Highlighted reactions were shared from this browser.'));
     if(visitorState!=='ready')rec.summary.append(make('small',visitorState==='loading'?'Checking public reactions…':'Visitor counts unavailable. Retry refresh.'));
     if(state!=='ready')rec.summary.append(make('small',state==='loading'?'Checking GitHub…':'GitHub counts unavailable'));
   }
 }
 async function pages(path){
   const all=[];
   for(let page=1;page<=10;page++){
     const response=await fetch('https://api.github.com/repos/udoj/graceful-trees/'+path+'&per_page=100&page='+page,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)});
     if(!response.ok)throw Error('GitHub unavailable');
     const batch=await response.json();all.push(...batch);
     if(batch.length<100)return all;
   }
   throw Error('Incomplete totals');
 }
 async function refresh(){
   const issues=await pages('issues?state=all');
   const threads=new Map();
   for(const issue of issues){
     if(issue.pull_request)continue;
     if(issue.title==='Golden Book reactions · udoj' && issue.user.login==='udoj'){
       if(!app)try{
         for(const [id,votes] of Object.entries(JSON.parse(issue.body))){
           if(records.has(id)&&Array.isArray(votes))for(const icon of votes)if(icons.includes(icon))register(records.get(id),'github:udoj',icon);
         }
       }catch{}
       continue;
     }
     const rec=[...records.values()].find(r=>issue.title.includes('['+r.tag+']'));
     if(rec)threads.set(issue.url,{rec,issue});
   }
   const comments=[...threads.values()].some(t=>t.issue.comments)?await pages('issues/comments?sort=created'):[];
   for(const {rec,issue} of threads.values())count(rec,'github:'+issue.user.login,issue.body||'');
   for(const c of comments)if(threads.has(c.issue_url))count(threads.get(c.issue_url).rec,'github:'+c.user.login,c.body||'');
   draw('ready');
 }
 if(app){
   control.disabled=true;
   sendVotes({}).then(()=>{
     for(const [id,r] of records)r.restore(synced[id]||[]);
     const n=Object.entries(imported).reduce((sum,[id,v])=>sum+(records.has(id)&&Array.isArray(v)?v.filter(i=>icons.includes(i)&&!(synced[id]||[]).includes(i)).length:0),0);
     if(n){
       const review=make('details');review.open=true;
       review.append(make('summary','Review reactions to import'));
       for(const [id,r] of records){
         if(!Array.isArray(imported[id]))continue;
         const extra=icons.filter(i=>imported[id].includes(i)&&!(synced[id]||[]).includes(i));
         if(extra.length)review.append(make('p',r.link.querySelector('span').textContent+' '+extra.join(' ')));
       }
       const skip=make('button','Skip import');skip.onclick=()=>{imported={};review.remove();note.textContent='Only future clicks will be published.'};
       review.append(skip);notice.after(review);control.addEventListener('click',()=>review.remove(),{once:true});
     }
     control.disabled=false;
     note.textContent=n?'Enabling will also publish '+n+' reactions from this browser.':'Click to publish future reactions under your GitHub name.';
   }).catch(()=>{note.textContent='GitHub unavailable. Reload to retry.'});
 }
 draw('loading');visitorRefresh();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)visitorRefresh()});
 setInterval(()=>{if(!document.hidden)visitorRefresh()},60000);
 refresh().catch(()=>draw('offline'));
})();
