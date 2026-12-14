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
 const records = new Map();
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
   const key='golden-book:reaction:'+id;
   const summary=make('div');
   summary.className='reaction-tally'; summary.lang='en'; summary.setAttribute('role','status');
   article.querySelector('.byline').after(summary);
   const totals=new Map(), people=new Set();
   const link=document.querySelector('.toc a[href="#'+id+'"]');
   const leaders=make('small');leaders.className='leaders';link.append(leaders);
   const rec={id,link,leaders,summary,totals,people,replies:0};
   records.set(id,rec);
   const row=make('div'),status=make('small'),share=make('a','Share on GitHub ↗');
   row.className='reactions';status.setAttribute('role','status');
   const draft=new URL(section.querySelector('a[href*="/new?"]').href),body=draft.searchParams.get('body');
   rec.tag=draft.searchParams.get('title').match(/\[(GoldenBook\w+)\]/)[1];
   let selected=[],saved=true;
   try {const stored=JSON.parse(localStorage.getItem(key)||'[]');selected=icons.filter(x=>Array.isArray(stored)&&stored.includes(x))}
   catch {saved=false}
   const panel=make('div');panel.className='emoji-panel';panel.id='emoji-'+id;panel.hidden=true;
   const buttons=new Map();
   function update(){
     rec.mine = selected;
     draw(currentState,rec);
     for(const [icon,b] of buttons)b.setAttribute('aria-pressed',String(selected.includes(icon)));
     status.textContent=selected.length ? (saved?'Saved in this browser ':'This page only ')+selected.join(' ')+' · ' : 'Tap to react here. Sharing on GitHub is optional and public. ';
     draft.searchParams.set('body',body+selected.join(' '));share.href=draft.href;share.hidden=!selected.length;
   }
   function add(target,icon){
     const b=make('button',icon);b.type='button';b.title=emojiName(icon);
     b.setAttribute('aria-label',b.title);
     b.onclick=()=>{selected=selected.includes(icon)?selected.filter(x=>x!==icon):[...selected,icon];
       try{localStorage.setItem(key,JSON.stringify(selected));saved=true}catch{saved=false}
       update()};
     target.append(b);buttons.set(icon,b);
   }
   window.addEventListener('storage',event=>{
     if(event.key!==key && event.key!==null)return;
     try{
       const next=JSON.parse(event.newValue || '[]');
       selected=icons.filter(x=>Array.isArray(next)&&next.includes(x));
       saved=true;update();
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
     for(const icon of rec.mine){
       counts.set(icon,new Set([...(counts.get(icon)||[]),'local:You (this browser)']));
     }
     const total=[...counts.values()].reduce((a,s)=>a+s.size,0);
     rec.summary.replaceChildren();rec.leaders.replaceChildren();
     const scope=rec.mine.length?'Including yours':state==='ready'?'Public':'Book';
     rec.summary.append(make('strong',scope+' · '+total+' reaction'+(total===1?'':'s')+' · '+rec.replies+(rec.replies===1?' reply':' replies')));
     for(const [icon,set] of [...counts].sort((a,b)=>b[1].size-a[1].size || Number(rec.mine.includes(b[0]))-Number(rec.mine.includes(a[0])))){
       const chip=make('span',icon+' '+set.size);if(rec.mine.includes(icon)){
         chip.className='mine';
         chip.setAttribute('aria-label',emojiName(icon)+' '+set.size+', including your local reaction');
       }
       chip.title=emojiName(icon);rec.summary.append(chip);
       if(rec.leaders.childElementCount<3){
         const badge=chip.cloneNode(true);
         badge.textContent=' '+icon+' '+set.size;
         rec.leaders.append(badge);
       }
     }
     if(total){
       const details=make('details');details.className='reaction-names';
       details.append(make('summary','Who reacted?'));
       for(const [icon,set] of counts){
         const line=make('div'),symbol=make('span',icon);
         symbol.title=emojiName(icon);
         line.append(symbol,' '+[...set].map(s=>s.slice(s.indexOf(':')+1)).join(', '));
         details.append(line);
       }
       rec.summary.append(details);
     }
     const option=document.querySelector('.mobile option[value="'+rec.id+'"]');
     if(option)option.textContent=rec.link.querySelector('b').textContent+' · '+rec.link.querySelector('span').textContent+' · '+rec.link.querySelector('.elapsed').textContent+rec.leaders.textContent;
     rec.leaders.title='Top reactions · highlighted votes are yours in this browser';
     if(rec.mine.length)rec.summary.append(make('small','Highlighted = yours on this browser. GitHub posts count separately.'));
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
     const rec=[...records.values()].find(r=>issue.title.includes('['+r.tag+']'));
     if(rec)threads.set(issue.url,{rec,issue});
   }
   const comments=[...threads.values()].some(t=>t.issue.comments)?await pages('issues/comments?sort=created'):[];
   for(const {rec,issue} of threads.values())count(rec,'github:'+issue.user.login,issue.body||'');
   for(const c of comments)if(threads.has(c.issue_url))count(threads.get(c.issue_url).rec,'github:'+c.user.login,c.body||'');
   draw('ready');
 }
 draw('loading');refresh().catch(()=>draw('offline'));
})();
