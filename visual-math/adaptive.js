'use strict';
// The same key links all four retrieval modes, or all number sets for a math skill.
function skillKey(o){
 if(o.c)return 'w'+o.c.id;
 let key=o.t+'.'+o.j;
 if(m===2){
  // Use one history when the same rule is tested in both directions.
  key=({'11.1':'11.0','6.4':'6.3','1.1':'1.0','1.8':'1.0','5.8':'5.1','0.8':'0.2','7.8':'7.0','4.8':'4.0','9.8':'9.0','9.9':'7.4','6.9':'6.3','8.9':'8.6','5.9':'5.1','12.9':'12.0'})[key]||key;
 }
 return 'p'+key
}
const baseSkills=[
 ['Angle sums','Angle pairs','Equal halves','Turns','Points on a line','Angle equations','Complement comparison'],
 ['Triangle angles','Regular polygons','Triangle measures','Rectangle perimeter','Exterior angles & paths','Diagonals & squares','Perimeter comparison'],
 ['Radius and diameter','Circumference','Area and radius','Two circles','Sectors and wheels','Diameter from circumference','Circle comparison'],
 ['Box measures','Cube measures','Prism edges & faces','Vertices','Layers and height','Total edge length','Box comparison'],
 ['Metric length','Elapsed time','Area units','Composite figures','Capacity','Temperature and time','Unit comparison'],
 ['Map distance','Enlargements','Translations','Reflections','Rotations and folds','Matching scales','Scale comparison'],
 ['Place value','Rounding','Number patterns','Signed distance','Decimal order','Square numbers','Negative number comparison'],
 ['Operation order','Common factors','Multiples','Remainders','Powers and subtraction','Distribution','Expression comparison'],
 ['Shaded shares','Percents and halves','Equivalent ratios','Unit rates','Sharing in a ratio','Fraction and percent calculations','Fraction comparison'],
 ['Equations','Substitution','Sequences','Inequalities and equations','Coordinates','Function rules','Variable comparison'],
 ['Bar charts','Median and mode','Change and range','Missing values','Frequency','Pie charts','Mean and median comparison'],
 ['Token probability','Counting outcomes','Trials and totals','Favorable outcomes','Sampling','Equal outcomes','Likelihood comparison'],
 ['Discounts','Sales tax','Change and interest','Repeated payments','Multi-step prices','Original price','Savings comparison']
];
function skillName(o){return o.c?.word||(m===2?upperNames:baseSkills)[o.t][o.j]}
function recordDates(){
 let now=Date.now();
 for(const v of Object.values(db.stats))if(!Number.isSafeInteger(v.last)||v.last<=0||v.last>now)v.last=now;
}
function skillStates(now=Date.now()){
 const map=new Map();
 for(let [id,v] of Object.entries(db.stats)){
  const o=index[id];if(!o||!v.n)continue;
  let key=skillKey(o),r=map.get(key)||{o,key,correct:0,active:0,last:0,overdue:0,total:0};
  r.total++;
  if(weak(o)){r.active++;if(v.due<=now)r.overdue++}
  else if(v.ok)r.correct++;
  r.last=Math.max(r.last,v.last||now);
  map.set(key,r)
 }
 for(let r of map.values()){
  r.mastered=!r.active&&r.correct>=3;
  const days=r.correct<=1?1:r.correct===2?3:r.correct===3?14:30;
  r.until=r.last+days*DAY;
  r.rest=!r.active&&r.until>now;
 }
 return map
}
// Smart sets never fill unused spaces with a resting skill, even in a narrow filter.
function smartPick(pool,n){
 let states=skillStates(),urgent=[],fresh=[],follow=[],checks=[],keys=new Set();
 for(let o of shuffle(pool)){
  let r=states.get(skillKey(o));
  if(!r){fresh.push(o);continue}
  if(r.active){if(due(o))urgent.push(o);continue}
  if(r.rest)continue;
  (r.mastered?checks:follow).push(o)
 }
 let ids=[];
 function take(rows,limit=n){
  let count=0;
  for(let o of rows){
   if(ids.length>=n||count>=limit)break;
   let key=skillKey(o);if(keys.has(key))continue;
   ids.push(o.id);keys.add(key);count++
  }
 }
 const prioritize=(a,b)=>Number(seen(a))-Number(seen(b))||(stat(a)?.last||0)-(stat(b)?.last||0);
 urgent.sort((a,b)=>stat(a).due-stat(b).due);
 take(urgent);take(follow.sort(prioritize),Math.ceil(n/3));
 take(checks.sort(prioritize),Math.max(1,Math.floor(n/10)));
 // Keep both word and calculation practice in a mixed set.
 let maths=fresh.filter(o=>!o.c),words=fresh.filter(o=>o.c);
 if(m===2)words.sort((a,b)=>b.c.mid-a.c.mid);
 if(maths.length&&words.length){
  let target=Math.round((n-ids.length)*.65);take(maths,target);take(words)
 }
 take(fresh);take(follow);
 return ids
}
function skillPanel(){
 let rows=[...skillStates().values()].filter(r=>!r.active),mastered=rows.filter(r=>r.mastered).length;
 rows.sort((a,b)=>Number(b.mastered)-Number(a.mastered)||b.last-a.last);
 return `<section class="paper pad"><h2>Skill spacing</h2><p>${mastered} mastered · ${rows.filter(r=>r.rest).length} resting. A smart set includes at most one question per skill. After 1, 2, 3 or 4 different correct items, the next check waits 1, 3, 14 or 30 days. Misses go to Review.</p><details><summary>View skills and next checks</summary>${rows.map(r=>`<div class="item"><div><b>${esc(skillName(r.o))}</b><br><small>${r.correct} different items correct · ${r.mastered?'Mastered':'Learning'} · ${r.rest?'Next check '+new Date(r.until).toLocaleDateString():'Check available'}</small></div>${ln('Practice now','force:'+r.o.id)}</div>`).join('')||'<p>Answer a question to see your first skill.</p>'}</details></section>`
}
function info(){
 return `${deck.length} illustrated concepts × 4 review modes. Each of the 13 topics has ${m===2?8:6} math drills with 24 data sets each. ${m?'Includes '+(m===2?624:312)+' additional column comparisons. ':''}Figures are schematic. Use labels and markings.`
}
let pausedPool=[];
function start(pool,n,title,manual=false){
 if(!pool.length)return;
 const ids=manual?shuffle(pool).slice(0,n).map(o=>o.id):smartPick(pool,n);
 if(!ids.length){pausedPool=pool;
  show(`<div class="qbox paper stack"><div class="label">Smart practice</div><h2>Nothing due in this selection</h2><p>Your skills are resting. Try another topic or use Free practice to work on them now.</p><div class="ctrl">${go('Practice home','home')}${buttons('Free practice','free')}${buttons('Check progress','progress')}</div></div>`,'pause');return
 }
 if(db.session&&!confirm('Start a different set? All answers already checked will stay in your progress.'))return;
 db.session={ids,pos:0,title,miss:[],ok:0,cur:null,marked:null};save();quiz()
}

