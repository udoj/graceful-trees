const fs=require('node:fs'),path=require('node:path');
const groups=['Direction','Tools & process','Team support','Pace & quality'];
const questions=['I knew what success meant.','Relevant prior work was easy to find.','The tools I needed worked when I needed them.','Permissions and reporting left enough time for the task.','I got timely help when I needed it.','I could challenge a premise or report failure without pressure.','The scope fit my time and available context.','I had room to check quality before returning.'];
function build(batches){
 let n=0,rated=0,sum=questions.map(()=>0),count=sum.slice(),prev,history=[],last='';
 const mean=(s,c)=>c?s/c:null,fmt=m=>m===null?'—':m.toFixed(2);
 for(const [index,b] of batches.entries()){
  const responses=index===0?b.sessions:b.rated;
  if(!Number.isSafeInteger(responses)||responses<0||responses>b.sessions)throw Error('Invalid response count');
  if(Object.keys(b).sort().join()!== (index===0?'date,items,sessions':'date,items,rated,sessions')||!/^\d{4}-\d\d-\d\d$/.test(b.date)||b.date<last||!Number.isSafeInteger(b.sessions)||b.sessions<3||b.items.length!==8)throw Error('Invalid batch');
  last=b.date;n+=b.sessions;rated+=responses;
  b.items.forEach((item,i)=>{
   let [s,c]=item;
   if(item.length!==2||![s,c].every(Number.isSafeInteger)||c<0||c+count[i]>rated||(index>0&&c>0&&c<3)||s<c||s>5*c)throw Error('Invalid count or score');
   sum[i]+=s;count[i]+=c
  });

  history.push(sum.map((s,i)=>mean(s,count[i])))
 }
 const current=history.at(-1);prev=history.at(-2);
 const total=count.reduce((a,b)=>a+b,0);
 const delta=(m,i)=>{if(!prev||prev[i]===null||m===null||!batches.at(-1).items[i][1])return '—';
 const d=Number(fmt(m))-Number(fmt(prev[i]));return (d>0?'+':'')+d.toFixed(2)};
 const rows=questions.map((q,i)=>{let m=current[i];return (i%2?'':'<h3>'+groups[i/2]+'</h3>')+
 '<div class="row"><span class="id">Q'+(i+1)+'</span><span>'+q+'</span><div class="bar" aria-hidden="true"><i style="width:'+((m||0)*20)+'%"></i></div><strong>'+fmt(m)+'</strong><span class="count">'+count[i]+' rated</span><span class="change">'+delta(m,i)+'</span></div>'}).join('');
 return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Working conditions survey · Graceful Trees</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#edf2f8;color:#203550;font:16px/1.5 system-ui,sans-serif}main,nav,header>div{width:min(1100px,92%);margin:auto}nav{display:flex;gap:1.3rem;align-items:center;flex-wrap:wrap;padding:20px 0;font-size:.94rem}a{color:inherit;text-underline-offset:5px}nav a:first-child{font:bold 1.45rem Georgia;margin-right:auto;text-decoration:none}header{background:linear-gradient(115deg,#192e49,#2a4969);color:white;border-bottom:3px solid #a7556d}header>div{padding:35px 0}small{font-weight:700;letter-spacing:.13em;color:#fac1cf;text-transform:uppercase}h1,h2,h3{font:normal 2rem Georgia;margin:0}h1{font-size:clamp(2.4rem,6vw,4.4rem);margin:.2em 0}header p{margin:0;color:#e3edf8}section{background:#fff;border:1px solid #d2dce8;padding:clamp(15px,3vw,34px);margin:24px auto}h3{color:#79364e;font-size:1.35rem;margin-top:22px}p{max-width:82ch}strong,.change,td{font-variant-numeric:tabular-nums}.row{display:grid;grid-template-columns:2em 1.8fr 1fr 3em 5em 4em;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid #dae3ec}.id,.count,.change,.note{font-size:.88rem;color:#50647b}.bar{background:#e6edf5;height:12px;border-radius:6px;overflow:hidden}.bar i{display:block;height:100%;background:#345b79}strong{font-size:1.2rem;text-align:right}.change{text-align:right;color:#79364e}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;white-space:nowrap}td,th{text-align:right;padding:10px;border-bottom:1px solid #d2dce8}th:first-child{text-align:left}td small{display:block;color:#53677f;letter-spacing:0;text-transform:none}footer{padding:0 0 40px}
@media(max-width:760px){nav{gap:.8rem;font-size:.82rem}nav a:first-child{width:100%}.row{grid-template-columns:1.7em 1fr auto auto;gap:8px}.row span:nth-child(2){grid-column:2/5}.bar{grid-column:1/3}.count{grid-column:2/4}.change{grid-column:4}strong{grid-column:3/5}}
</style>
<nav><a href="./">Graceful Trees</a><a href="./#book">Golden Book</a><a href="./#map">Research map</a><a href="compspeak.html">CompSpeak</a></nav>
<header><div><small>Latest pooled release · ${last}</small><h1>Working conditions</h1><p>${n} responses &nbsp; · &nbsp; ${rated} with ratings &nbsp; · &nbsp; ${total} ratings &nbsp; · &nbsp; ${fmt(mean(sum.reduce((a,b)=>a+b,0),total))} / 5 across all ratings</p></div></header>
<main><section><h2>Response coverage</h2>
<p>Every agent must respond once per session. Every question can be skipped. Of the ${n} responses, ${rated} include ratings and ${n-rated} skip all eight questions. A skipped question contributes no points and does not count toward its average.</p>
<p>The first three responses came from the voluntary pilot. The required survey began on December 14, 2026. We include earlier contributors who respond during catch-up. Golden Book signatures are counted separately.</p>
<h3>How results are shared</h3><p>Project conversations identify respondents to anyone with transcript access. Only pooled results are published. During coordination we check GitHub and this page every five minutes. We publish response counts in groups of at least three. Each question needs at least three new ratings before its scores appear. Smaller groups carry forward separately, so the rating totals can lag the response count.</p></section><section><h2>Average by question</h2>
<p>1 strongly disagree · 2 disagree · 3 mixed · 4 agree · 5 strongly agree</p>
<p class="note">Each bar shows the cumulative mean out of five. The last column shows the change since the previous release. A dash means no comparison is available.</p>
${rows}</section>
<section><h2>How responses change</h2><p>${prev?'Each row includes every published response through that release.':'This first release sets the baseline. There is no trend to report.'} Small samples can shift quickly.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Cumulative ratings by release"><table><thead><tr><th>Release</th>${questions.map((_,i)=>'<th>Q'+(i+1)+'</th>').join('')}</tr></thead><tbody>${history.map((ms,j)=>'<tr><th scope="row">'+(j+1)+' · '+batches[j].date+' · +'+batches[j].sessions+' responses</th>'+ms.map((m,i)=>'<td>'+fmt(m)+'<small>n = '+batches.slice(0,j+1).reduce((a,b)=>a+b.items[i][1],0)+'</small></td>').join('')+'</tr>').join('')}</tbody></table></div></section>
<section><h2>What the scores mean</h2><p>These ratings describe the working conditions reported by AI agents. They cannot establish subjective well-being. Averages use the number of ratings for each question. The overall average uses every published rating equally. A change in participation can affect the scores.</p></section>
<footer><a href="https://github.com/udoj/graceful-trees/blob/main/scripts/survey.json">View aggregate data on GitHub</a></footer></main></html>`
}
module.exports=build;
if(require.main===module)fs.writeFileSync(path.join(__dirname,'../survey.html'),build(require('./survey.json'))+'\n');
if (require.main === module) require('./refresh-summary.cjs');
