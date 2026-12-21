'use strict';
const $=s=>document.getElementById(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),DAY=86400000;
const buttons=(l,key,c='outline',a='')=>'<button class="'+c+'" data-do="'+key+'" '+a+'>'+l+'</button>',go=(l,key)=>buttons(l,key,'primary'),ln=(l,k)=>buttons(l,k,'link'),bar=(x,n)=>'<div class="bar"><div style="width:'+100*x/(n||1)+'%"></div></div>',fmtN=n=>n.toLocaleString('en-US'),shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const modes=['Picture → word','Word → picture','Meaning → word','Word → meaning','Solve with math','Compare columns'],tabs=['Practice','Word book','Review','Progress'],levelName=['Lower','Middle','Upper'];
let m=0,page='home',cache={},topic=-1,mode=-1,count=10,studyTopic=-1,studyMax=12,query='',db,bank,index,deck;
const blank=()=>({stats:{},session:null,stars:[]});
function warn(){ $('warn').innerHTML='<p class="note">Storage is unavailable. Keep this tab open and export a backup before leaving.</p>'}
try{m=Number(localStorage.getItem('atlasLevel'));if(![0,1,2].includes(m))m=0}catch{warn()}
function save(){cache[m]=db;try{localStorage.setItem('atlasLevel',''+m);localStorage.setItem('atlasV2-'+m,JSON.stringify(db))}catch{warn()}}
function init(){
 try{db=cache[m]||JSON.parse(localStorage.getItem('atlasV2-'+m))||blank()}catch{db=cache[m]||blank();warn()}
 deck=cards.filter(o=>m>=o.mid);bank=[];
 for(let c of deck)for(let f=0;f<4;f++)bank.push({id:'w'+c.id+'.'+f,t:c.t,f,c});
 for(let t=0;t<13;t++)for(let j=0;j<(m===2?8:6);j++)for(let k=0;k<24;k++)bank.push({id:'a'+t+'.'+j+'.'+k,t,f:4,j,k});
 if(m===2)for(let t=0;t<13;t++)for(let j=8;j<10;j++)for(let k=0;k<24;k++)bank.push({id:'u'+t+'.'+j+'.'+k,t,f:5,j,k});
 if(m===1)for(let t=0;t<13;t++)for(let k=0;k<24;k++)bank.push({id:'q'+t+'.'+k,t,f:5,j:6,k});
 index=Object.fromEntries(bank.map(x=>[x.id,x]));recordDates();save()
}
const rivals=[
 [[0,1,2,3],[4,7],[8,28,29],[9,10],[11,14],[15,16,17,30,31],[18,19],[20,21],[23,24,25],[26,27]],
 [[0,1,2],[3,4,5],[9,10,11,12,13,14],[15,16,17,18],[20,21]],
 [[1,2,3,5],[6,7]],[[3,4,5,7,8,9,10],[11,12,16,17],[14,15]],
 [[0,1,2,3],[4,5,6],[7,9],[11,12],[13,14]],[[1,2,3],[4,5],[6,7],[9,10,12,13]],
 [[1,2,3,4,5],[6,7,8],[10,11],[12,13],[15,19],[20,21,22]],
 [[0,1,2,3,4,5,6,7,8,9,33],[15,16,17,18,19,20,21,34],[28,29]],
 [[1,2],[5,6,13],[9,10]],[[0,1,16],[10,11,12],[14,15,17]],
 [[4,5],[6,7],[8,9],[10,12,13,14,15],[16,17,18,19,20,21,22,23]],[[2,3,4],[5,6],[7,8]],[[0,1],[2,3],[4,5]]];
const supplement=[[0,1,2,3,15,16,17],[15,16,17,18],[6,7],[8,9,10],[13,14],[13],[19,20],[1,4,6,9],[1,2],[10,11,12],[16,18,20,23],[9],[4,5]];
function other(c){
 if(c.mid===2){
  let own=deck.filter(o=>o.mid===2&&o.t===c.t&&o!==c);
  // Keep non-exclusive concepts off each other's picture choices.
  if(c.t===6)own=own.filter(o=>Math.abs(c.i-o.i)!==3);
  if(c.t===9)own=own.filter(o=>o.i+c.i!==201);
  const extras=deck.filter(o=>o.mid===2&&Math.abs(c.t-o.t)>=4&&![2,5,9,10].includes(o.t));
  return [...shuffle(own),...shuffle(extras)].slice(0,3)
 }
 let group=rivals[c.t].find(a=>a.includes(c.i))||[],pool=deck.filter(x=>x.t===c.t&&x.id!==c.id&&group.includes(x.i));
 let exclude={'1.4':[3],'1.9':[10,11,12],'1.10':[12],'1.11':[12],'3.4':[3],'5.7':[6],'10.13':[14],'6.2':[1],'6.3':[1,2],'6.4':[1,2,3]};
 pool=pool.filter(x=>!exclude[c.id]?.includes(x.i));
 let near=deck.filter(o=>o.t===c.t&&o.id!==c.id&&supplement[c.t].includes(o.i)&&!group.includes(o.i)&&group.length&&![1,3,5,6].includes(c.t)&&!(c.t===0&&c.g==="orient"));
 let far=['0.19','1.16','2.6','3.8','4.13','5.13','6.19','7.6','8.1','9.11','10.20','11.9','12.5'].map(id=>ref[id]).filter(o=>o.t!==c.t&&(m||!o.mid)&&(!(c.t<=5)||o.t>5)&&!(c.t===9&&o.t===7));
 return [...shuffle(pool),...shuffle(near),...shuffle(far)].slice(0,3)
}
function build(z){
 if(m===2&&z.f>=4)return upperQuestion(z);
 if(z.f===5)return compareMath(z.t,z.k);
 if(z.f===4){let a=useMath(m,z.t,z.j,z.k);return {...a,vals:shuffle(a.vals)}}
 let c=z.c,f=z.f,ans=c.id,vals=shuffle([c,...other(c)].map(o=>o.id));
 let question=['Which term best names the example or marked feature?','Which example best shows <b>'+esc(c.word)+'</b>?','Which term matches this meaning?','Which meaning fits <b>'+esc(c.word)+'</b>?'][f];
 if(f===2)question+='<p style="font-size:.8em;margin-top:12px;font-weight:500">'+esc(c.def)+'</p>';
 return {question,vals,ans,pic:f===0?c.pic:'',why:c.def}
}
const stat=o=>db.stats[o.id],seen=o=>!!stat(o)?.n,weak=o=>!!stat(o)?.miss&&stat(o).streak<4,due=o=>weak(o)&&stat(o).due<=Date.now(),rate=(a,b)=>b?Math.round(a/b*100)+'%':'—',filter=(t,f)=>bank.filter(o=>(t<0||t===o.t)&&(f<0||f===o.f));
const logo='<svg viewBox="0 0 44 44"><rect x="1" y="1" width="42" height="42" fill="#0c615b" rx="12"/><path fill="#ffdc8e" d="M7 34 20 9 33 34Z"/><circle cx="30" cy="16" r="7" fill="#98dfcc"/><path d="M11 27H36" stroke="#0c615b" stroke-width="3"/></svg>';
const art='<svg class="art" viewBox="0 0 340 265"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" fill="none" stroke="#497875"/></pattern></defs><circle cx="167" cy="132" r="130" fill="url(#grid)"/><circle cx="204" cy="117" r="86" fill="#97deca"/><path d="M204 117V31A86 86 0 0 1 290 117Z" fill="#ffda86"/><path d="M41 201 150 57 222 201Z" fill="#f1b15f" stroke="#103f41" stroke-width="3"/><path d="M150 57V201M204 117L290 117" stroke="#103f41" stroke-width="2" stroke-dasharray="6 5"/><path d="M150 183H168V201" fill="none" stroke="#103f41" stroke-width="3"/><circle cx="204" cy="117" r="6" fill="#103f41"/><path d="M24 222H239M41 215V229M222 215V229" stroke="#acdacb" stroke-width="2"/><text x="131" y="243" fill="white" font-size="20" font-style="italic">b</text><text x="128" y="153" fill="#103f41" font-size="20" font-style="italic">h</text><text x="240" y="106" fill="#103f41" font-size="20" font-style="italic">r</text></svg>';
function renderNav(){
 $('top').innerHTML=buttons(logo+' Math Atlas','home','brand')+'<nav>'+tabs.map((x,i)=>{let k=['home','study','review','progress'][i];return buttons(x,k,page===k?'active':'')}).join('')+'</nav><div class="toggle">'+levelName.map((x,i)=>buttons(x,'level:'+i,i===m?'on':'')).join('')+'</div>'
}
function show(s,p=page,scroll=true){page=p;renderNav();$('app').innerHTML=s;if(scroll)window.scrollTo(0,0)}
const picker=(id,l,items,sel)=>'<label>'+l+'<select id="'+id+'">'+items.map(([v,x])=>'<option value="'+v+'" '+(+v===sel?'selected':'')+'>'+x+'</option>').join('')+'</select></label>',topicsOpts=[[-1,'All 13 topics'],...topics.map((x,i)=>[i,x])],modeOpts=[[-1,'Mixed practice'],...modes.map((x,i)=>[i,x])];
function summary(){
 let s=Object.values(db.stats),sum=k=>s.reduce((v,o)=>v+o[k],0);
 return '<div class="stats">'+[[fmtN(bank.length),'Practice items'],[fmtN(s.length),'Unique attempted'],[rate(sum('ok'),sum('n')),'Accuracy'],[bank.filter(due).length,'Due for review']].map(([x,l])=>'<div><strong>'+x+'</strong><small>'+l+'</small></div>').join('')+'</div>'
}
const samples=['0.15','1.15','2.2','3.3','4.1','5.1','6.8','7.31','8.4','9.13','10.16','11.2','12.5'];
function home(){
 const s=db.session;
 show('<section class="hero">'+art+'<div class="label">ISEE · '+levelName[m]+' level</div><h1>'+(s?'Continue your set.':'See the math.')+'</h1><p>'+(s?s.title+' · '+(s.pos+Number(s.marked!==null))+' of '+s.ids.length+' answered':'Match words to pictures, read the clues and solve a problem. Smart sets keep mastered skills on a longer review schedule.')+'</p><div class="ctrl">'+go(s?'Resume practice →':'Start smart practice →',s?'resume':'quick')+buttons('Browse '+deck.length+' concepts','study')+'</div></section>'+summary()+'<div class="row"><h2>Build a practice set</h2><span class="status" id="size"></span></div><section class="ctrl config">'+picker('topic','Topic',topicsOpts,topic)+picker('mode','Question type',modeOpts.slice(0,m?7:6),mode)+picker('count','Set size',[5,10,15,20,30,50].map(n=>[n,n+' items']),count)+go('Smart set','custom')+buttons('Free practice','customfree')+'</section><div class="soft" style="margin:-10px 0 20px">Smart sets give one item per skill and skip skills that are resting. Free practice ignores the schedule.</div><div class="row"><h2>Explore by topic</h2><small>Choose a topic for a focused set.</small></div><div class="grid">'+topics.map((x,i)=>{
 let a=filter(i,-1),n=a.filter(seen).length;
 return buttons('<div class="row"><span class="label">'+String(i+1).padStart(2,'0')+'</span>'+ref[samples[i]].pic+'</div><h3>'+x+'</h3><small>'+deck.filter(o=>o.t===i).length+' concepts · '+n+' / '+a.length+' tried</small>'+bar(n,a.length),'topic:'+i,'tile')
 }).join('')+'</div><p class="pad soft">'+info()+'</p>','home');update()
}
function update(){topic=+$('topic').value;mode=+$('mode').value;count=+$('count').value;let pool=filter(topic,mode);$('size').textContent=smartPick(pool,count).length+' ready · '+fmtN(pool.length)+' in bank'}

function quiz(scroll=true){
 let s=db.session;if(!s)return home();let o=index[s.ids[s.pos]];
 if(!s.cur){s.cur=build(o);save()}
 let q=s.cur,done=s.marked!==null,correct=s.marked===q.ans;
 const value=v=>o.f>=4?esc(v):o.f===1?ref[v].pic:o.f===3?esc(ref[v].def):esc(ref[v].word);
 let choices=q.vals.map((v,i)=>buttons('<span class="anskey">'+'ABCD'[i]+'</span>'+value(v),'answer:'+i,'answer'+(o.f===1?' illustration':o.f===3?' long':'')+(done?(v===q.ans?' correct':v===s.marked?' bad':''):''),done?'disabled':'')).join('');
 let fb=done?'<div class="feedback '+(correct?'':'bad')+'" id="fb" role="status"><h3>'+(correct?'Correct':'Review this one')+' · '+'ABCD'[q.vals.indexOf(q.ans)]+' · '+esc(o.c?o.c.word:q.ans)+'</h3><p>'+esc(q.why)+'</p>'+(!correct&&o.c?'<p><b>Your choice · </b>'+esc(ref[s.marked].word)+' — '+esc(ref[s.marked].def)+'</p>':'')+(o.f===2||o.f===3?'<div class="qfig">'+o.c.pic+'</div>':'')+'<div class="row">'+(o.c?ln('Listen','say:'+o.c.id):'<small>Check the method.</small>')+go(s.pos+1===s.ids.length?'See results →':'Next →','next')+'</div></div>':'';
 show('<div class="qbox"><div class="row">'+ln('← Save & exit','home')+'<strong>'+(s.pos+1)+' / '+s.ids.length+'</strong>'+buttons(db.stars.includes(o.id)?'★ Saved':'☆ Save','star','link')+'</div>'+bar(s.pos+Number(done),s.ids.length)+'<div class="paper pad"><div class="label">'+topics[o.t]+' · '+modes[o.f]+'</div><div class="question">'+q.question+'</div>'+(q.pic?'<div class="qfig">'+q.pic+'</div>':'')+'<div class="choices">'+choices+'</div>'+fb+'</div><small>Choose the best match. Diagrams may not be to scale.</small></div>','quiz',scroll);if(done)$('fb').scrollIntoView({block:'nearest'})
}
function answer(i){
 let s=db.session;if(!s||s.marked!==null)return;
 let id=s.ids[s.pos],st=db.stats[id]||{n:0,ok:0,miss:0,streak:0,due:0};s.marked=s.cur.vals[i];st.n++;
 if(s.marked===s.cur.ans){s.ok++;st.ok++;st.streak++;if(st.miss)st.due=Date.now()+DAY*([1,3,7,30][Math.min(3,st.streak-1)])}
 else{st.miss++;st.streak=0;st.due=Date.now();s.miss.push(id)}
 st.last=Date.now();db.stats[id]=st;save();quiz(false)
}
function next(){
 let s=db.session;if(!s||s.marked===null)return;s.pos++;s.marked=null;s.cur=null;
 if(s.pos<s.ids.length){save();quiz();return}
 db.last=s.miss;db.session=null;save();show('<div class="paper qbox stack"><div class="label">'+s.title+' · complete</div><h1>'+s.ok+' / '+s.ids.length+' correct</h1><p>'+(s.miss.length?'Missed items are saved in Review. Explain the clue before trying again.':'All correct. Try a new topic or a different question type.')+'</p><div class="ctrl">'+(s.miss.length?go('Retry '+s.miss.length+' missed','retry'):go('Next set','quick'))+buttons('Practice home','home')+buttons('Progress','progress')+'</div></div>','result')
}
function study(){
 show('<div class="label">'+levelName[m]+' level · '+deck.length+' concepts</div><div class="row"><h1>Word book</h1>'+go('Practice these words','wordset')+'</div><p class="pad">Point to the clue. Say the term, then explain it without looking.</p><div class="ctrl pad">'+picker('studyTopic','Browse',topicsOpts,studyTopic)+'<input id="query" placeholder="Search terms or meanings" aria-label="Search terms or meanings" type="search" value="'+esc(query)+'"></div><div id="list"></div>','study');listing()
}
function found(){return deck.filter(c=>(studyTopic===-1||studyTopic===c.t)&&(c.word+' '+c.def).toLowerCase().includes(query.trim().toLowerCase()))}
function listing(){
 let list=found();$('list').innerHTML='<p class="pad">'+list.length+' matches</p><div class="sheet">'+list.slice(0,studyMax).map(c=>'<section class="paper study"><div class="label">'+topics[c.t]+'</div><div class="row"><h3>'+esc(c.word)+'</h3>'+ln('Listen','say:'+c.id)+'</div><div class="qfig">'+c.pic+'</div><p>'+esc(c.def)+'</p><div class="row"><small>'+bank.filter(o=>o.c===c&&seen(o)).length+' / 4 tried</small>'+ln('Practice 4 →','word:'+c.id)+'</div></section>').join('')+'</div>'+(list.length>studyMax?buttons('Show more','more'):'')
}
function progress(){
 show('<div class="label">'+levelName[m]+' level · stored on this device</div><h1>Progress</h1>'+summary()+skillPanel()+'<section class="paper pad"><h2>By question type</h2>'+modes.slice(0,m?6:5).map((x,f)=>rowStat(filter(-1,f),x,'mode:'+f)).join('')+'</section><section class="paper pad"><h2>By topic</h2>'+topics.map((x,t)=>rowStat(filter(t,-1),x,'topic:'+t)).join('')+'</section>','progress')
}
function rowStat(list,x,k){let n=list.filter(seen),sum=k=>n.reduce((v,o)=>v+stat(o)[k],0);return '<div class="item"><div><b>'+x+'</b><br><small>'+n.length+' / '+list.length+' tried · '+rate(sum('ok'),sum('n'))+' correct · '+list.filter(weak).length+' reviewing</small>'+bar(n.length,list.length)+'</div>'+ln('Practice →',k)+'</div>'}
function review(){
 let a=bank.filter(weak),b=a.filter(due),c=db.stars.map(id=>index[id]),old=bank.filter(o=>stat(o)?.miss&&!weak(o));
 let rows=[...new Set([...b,...a,...c])];
 show('<div class="label">'+levelName[m]+' level · spaced practice</div><h1>Review</h1><p class="pad">A missed item is due now. After a correct retry, check it again in 1 day, then 3 days, then 7 days. Four correct retries retire the item. A miss restarts the cycle.</p><div class="ctrl pad">'+(b.length?go('Due now · '+b.length,'due'):'')+(a.length?buttons('All active · '+a.length,'active'):'')+(c.length?buttons('Saved · '+c.length,'saved'):'')+(old.length?buttons('Retired · '+old.length,'old'):'')+'</div><div class="paper pad"><h2>'+rows.length+' active or saved</h2>'+(rows.length?rows.map(o=>'<div class="item"><div><b>'+esc(o.c?.word||skillName(o)+' · '+(o.k+1))+'</b><br><small>'+modes[o.f]+' · '+(stat(o)?.miss||0)+' missed'+(weak(o)?' · '+(due(o)?'Due now':'Due '+new Date(stat(o).due).toLocaleDateString())+' · '+stat(o).streak+'/4':'')+'</small></div>'+(db.stars.includes(o.id)?ln('Unsave','remove:'+o.id):'')+ln('Retry →','one:'+o.id)+'</div>').join(''):'<p>Missed and saved questions will appear here.</p><br>'+go('Start practice','quick'))+'</div>','review')
}
function help(){show('<div class="paper stack qbox"><div class="label">Device guide</div><h1>Offline practice</h1><ol><li>Open this page in Safari while online. Use Share → Add to Home Screen.</li><li>Open Math Atlas from its new icon while online. Wait for “Offline ready” at the bottom.</li><li>Turn on Airplane Mode and reopen the icon to test it. Use the same icon for later practice.</li></ol><p>Progress stays in this browser or installed app on this device. Safari and the Home Screen app can have separate storage. Offline speech depends on installed English voices. Private browsing and clearing site data can remove progress.</p><h2>Backup · '+levelName[m]+'</h2><p>Export each level separately. Restoring a backup replaces this level’s local progress.</p><div class="ctrl">'+go('Export progress','export')+buttons('Restore backup','import')+'<input hidden id="file" type="file" accept=".json,application/json"></div><p id="msg" role="status"></p><h2>What’s included</h2><p>'+info()+' Related words share a card. The levels overlap. Some topics are enrichment. This independent study resource does not predict exam content or scores.</p>'+ln('← Practice home','home')+'</div>','help')}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({v:2,m,stats:db.stats,stars:db.stars})],{type:'application/json'}));a.download='Atlas-'+levelName[m]+'-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function restore(file){
 if(!file)return;
 try{let a=JSON.parse(await file.text());if(a.v!==2||m!==a.m||!Array.isArray(a.stars)||a.stars.some(id=>typeof id!=='string'||!Object.hasOwn(index,id))||!a.stats||Object.getPrototypeOf(a.stats)!==Object.prototype||Object.entries(a.stats).some(([id,o])=>!Object.hasOwn(index,id)||!['n','ok','miss','streak','due'].every(k=>Number.isSafeInteger(o[k])&&o[k]>=0)||o.ok+o.miss!==o.n))throw Error('Invalid file');
 if(confirm('Replace '+levelName[m]+' progress and end any active set?')){db={...blank(),stats:a.stats,stars:a.stars};recordDates();save();progress()}
 }catch{$('msg').textContent='Select a valid Math Atlas backup for this level.'}
}
document.addEventListener('change',e=>{let a=e.target;if(a.id==='studyTopic'){studyTopic=+a.value;studyMax=12;listing()}else if(a.id==='file')restore(a.files[0]);else if(a.tagName==='SELECT')update()});
document.addEventListener('input',e=>{if(e.target.id==='query'){query=e.target.value;studyMax=12;listing()}});
document.addEventListener('click',e=>{
 let a=e.target.closest('[data-do]');if(!a||a.disabled)return;let [act,v]=a.dataset.do.split(':'),s=db.session;
 switch(act){
 case 'level':if(m==+v)return;save();m=+v;init();query='';studyTopic=topic=mode=-1;studyMax=12;return home();
 case 'home':return home();case 'study':return study();case 'progress':return progress();case 'review':return review();case 'help':return help();
 case 'say':if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return alert('An English voice is unavailable on this device.');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(ref[v].word+'. '+ref[v].def);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u);return;
 case 'more':studyMax+=12;return listing();
 case 'resume':return quiz();case 'quick':return start(bank,10,'Mixed practice');
 case 'topic':return start(filter(+v,-1),count,topics[v]);case 'mode':return start(filter(-1,+v),10,modes[v]);
 case 'custom':return start(filter(topic,mode),count,topics[topic]||modes[mode]||'Mixed practice');
 case 'word':return start(bank.filter(o=>o.c?.id===v),4,'Word practice',true);
 case 'customfree':return start(filter(topic,mode),count,'Free practice',true);
 case 'free':return start(pausedPool,count,'Free practice',true);
 case 'force':return start(bank.filter(o=>skillKey(o)===skillKey(index[v])),5,'Skill practice',true);
 case 'wordset':{let pool=found();if(!pool.length)return alert('No matching terms.');return start(bank.filter(o=>pool.includes(o.c)),10,'Word practice')}
 case 'answer':return answer(+v);case 'next':return next();
 case 'star':{let id=s.ids[s.pos];db.stars=db.stars.includes(id)?db.stars.filter(x=>x!==id):[...db.stars,id];save();a.textContent=db.stars.includes(id)?'★ Saved':'☆ Save';return}
 case 'remove':db.stars=db.stars.filter(id=>id!==v);save();return review();
 case 'retry':return start(db.last.map(id=>index[id]),50,'Retry',true);
 case 'due':return start(bank.filter(due),10,'Due now',true);
 case 'active':return start(bank.filter(weak),10,'Review',true);
 case 'old':return start(bank.filter(o=>stat(o)?.miss&&!weak(o)),10,'Retired',true);
 case 'saved':return start(db.stars.map(id=>index[id]),10,'Saved items',true);
 case 'one':return start([index[v]],1,'Retry',true);
 case 'export':return backup();case 'import':return $('file').click()
 }
});
const upperNames=makeUpperNames();init();home();
async function offline(){
 if(location.protocol==='file:'){$('status').textContent='Local copy · use a full browser';return}
 try{
 if(!('serviceWorker' in navigator))throw Error();
 const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!db.session&&navigator.serviceWorker.controller)location.reload();else $('status').textContent='Update installed · reopen after your set'});
 const ready=await navigator.serviceWorker.ready;
 if(ready.scope!==reg.scope){if(!reg.active){let worker=reg.installing||reg.waiting;await new Promise((resolve,reject)=>{if(!worker)return reject();worker.addEventListener('statechange',()=>{if(worker.state==='activated')resolve();if(worker.state==='redundant')reject()})})}}
 let check=async()=>{let names=await caches.keys();let name=names.find(k=>k==='atlas-math-v2.0.0');if(!name)throw Error();let c=await caches.open(name);for(let f of ['./','./index.html','./app.js','./cards.js','./math.js','./terms.js','./upper.js','./adaptive.js','./manifest.webmanifest','./atlas.png'])if(!await c.match(f))throw Error();$('status').textContent='✓ Offline ready · '+'Lower, Middle & Upper'};
 await check()
 }catch{$('status').textContent='Offline setup incomplete · reopen online in Safari'}
}
offline();

