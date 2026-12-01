/* The learning path: one place to start. Today (Up next + 2/5/10-minute sets), Course (Med-surg float units built from
   existing content, with completion rules read from the real learning records), Practice (every drill and review in one
   place), Reference (one tap to anything you look up on shift) and a combined progress number.
   Own record in profile.path (optional; old backups import unchanged):
   { v:1, course:"medsurg"|"icu", seen:{key:t}, esc:{i:[tries,lastOk,t]}, sessions:[{m,n,ok,t}] }
   Rhythm and med answers made inside a set are written to profile.floor exactly as the Floor drills write them. */
const PATH_ID=/^[a-z0-9:/-]{1,40}$/;
const emptyPath=()=>({v:1,course:"medsurg",seen:{},esc:{},sessions:[]});
const pth=()=>profile.path||(profile.path=emptyPath());
function validPath(p){const o=x=>x&&typeof x==="object"&&!Array.isArray(x),int=Number.isSafeInteger,tm=t=>int(t)&&t>0&&t<=Date.now()+400*864e5;
 if(!o(p)||p.v!==1||!["medsurg","icu"].includes(p.course)||!o(p.seen)||!o(p.esc)||!Array.isArray(p.sessions)||p.sessions.length>5000)return false;
 if(!Object.entries(p.seen).every(([k,v])=>PATH_ID.test(k)&&tm(v)))return false;
 if(!Object.entries(p.esc).every(([k,v])=>/^\d{1,3}$/.test(k)&&Array.isArray(v)&&v.length===3&&v.every(int)))return false;
 for(const f of ["drip","pump","shift"])if(p[f]!==undefined&&!(Array.isArray(p[f])&&p[f].length===2&&p[f].every(x=>int(x)&&x>=0)&&p[f][0]<=p[f][1]))return false;
 return p.sessions.every(s=>s&&int(s.m)&&int(s.n)&&int(s.ok)&&s.ok<=s.n&&tm(s.t))}
function pathMerge(a,b){if(!a)return b||emptyPath();if(!b)return a;const m=emptyPath();m.course=b.course||a.course;
 for(const k of new Set([...Object.keys(a.seen),...Object.keys(b.seen)]))m.seen[k]=Math.max(a.seen[k]||0,b.seen[k]||0);
 for(const k of new Set([...Object.keys(a.esc),...Object.keys(b.esc)])){const x=a.esc[k],y=b.esc[k];m.esc[k]=!x?y:!y?x:(y[2]>=x[2]?y:x)}
 for(const f of ["drip","pump","shift"]){const x=a[f]||[0,0],y=b[f]||[0,0];if(a[f]||b[f])m[f]=x[1]>=y[1]?x:y}
 m.sessions=[...new Map([...a.sessions,...b.sessions].map(s=>[s.t,s])).values()].sort((p,q)=>p.t-q.t);return m}
function pathSeen(key){if(!PATH_ID.test(key))return;const p=pth();if(!p.seen[key]){p.seen[key]=Date.now();save()}}
const seenCount=prefix=>Object.keys(pth().seen).filter(k=>k.startsWith(prefix)).length;

// Every Floor page visit counts as "seen" for the course (labs individually).
{const _fp=floorPage;floorPage=function(p){const [,a,b]=p.split("/");if(a==="labs"&&b)pathSeen("lab:"+b);else if(a&&["esc","chat","push","gear","ref","tele","labs","meds"].includes(a))pathSeen("floor/"+a);return _fp(p)}}

// ---------------------------------------------------------------- records read by the course
const escStats=()=>{const v=Object.values(pth().esc);return{n:v.length,ok:v.filter(x=>x[1]).length}};
const medStats=()=>{const v=FM_MEDS.map(m=>fl().mq[m.id]).filter(Boolean);return{n:v.length,ok:v.filter(x=>x[1]).length}};
const rhStats=()=>{const s=FE_RHYTHMS.map(r=>rhState(r.id));return{seen:s.filter(x=>x.n).length,strong:s.filter(x=>x.box>=4).length,due:rhDue().length}};
const calOk=()=>(fl().cal||[]).filter(c=>c.ok).length;
const simBest=id=>(fl().sims[id]||[0,0,0])[1];
const resusLvl=id=>{try{return RUNIT(id)?rLevel(id).lvl:0}catch{return 0}};
const resusDue=()=>{try{const R=rs(),t=Date.now();return rPool("all").filter(id=>R.cards[id]&&R.cards[id][1]<=t).length}catch{return 0}};
const frac=(a,b)=>Math.max(0,Math.min(1,b?a/b:0));

// ---------------------------------------------------------------- the Med-surg float course
// Each step: what it is, where it goes, minutes, and how much of it is done (0–1) from the learning records.
const PC_UNITS=[
 {n:"Escalate and communicate",sub:"When to call, who to call, and how to message so they act on it.",steps:[
  {t:"When to call: rapid, Code SAT, Code Blue, phone or chat",k:"Learn",m:5,go:"floor/esc",done:()=>pth().seen["floor/esc"]?1:0},
  {t:"Escalation drill: 20 of the 25 cases, 80% right",k:"Practice",m:10,go:"session/esc",done:()=>{const s=escStats();return Math.min(frac(s.n,20),s.n>=20?frac(s.ok/s.n,0.8):1)}},
  {t:"Messaging the provider: Hillcrest chat rules and the 4-part message",k:"Learn",m:5,go:"floor/chat",done:()=>pth().seen["floor/chat"]?1:0},
  {t:"Write one message and have it checked",k:"Practice",m:4,go:"floor/chat",done:()=>pth().seen["chat:graded"]?1:0},
  {t:"Unit sheets: swabs and isolation, IDDSI",k:"Learn",m:3,go:"floor/ref",done:()=>pth().seen["floor/ref"]?1:0},
  {t:"First hour: sort two 5-patient assignments, first pick right",k:"Practice",m:6,go:"floor/shift",done:()=>frac((pth().shift||[0])[0],2)}]},
 {n:"Labs, meds and IV push",sub:"What a result means and who hears about it; pushing meds safely; high-alert drugs.",steps:[
  {t:"IV push safety: ISMP rules and label push rates",k:"Learn",m:6,go:"floor/push",done:()=>pth().seen["floor/push"]?1:0},
  {t:"Labs reader: open 8 labs (start with K, Na, glucose, Hgb, troponin, lactate)",k:"Learn",m:12,go:"floor/labs",done:()=>frac(seenCount("lab:"),8)},
  {t:"Med cards: 16 of 20 answered right",k:"Practice",m:15,go:"session/med",done:()=>frac(medStats().ok,16)},
  {t:"Drip math: 15 problems right",k:"Practice",m:15,go:"floor/drip",done:()=>frac((pth().drip||[0])[0],15)},
  {t:"IV pump: program 5 orders right",k:"Practice",m:10,go:"floor/pump",done:()=>frac((pth().pump||[0])[0],5)}]},
 {n:"Telemetry",sub:"Read a strip in five steps, name the rhythm, know what to do about it.",steps:[
  {t:"Telemetry trainer: the monitor and the 5-step strip read",k:"Learn",m:8,go:"floor/tele",done:()=>pth().seen["floor/tele"]?1:0},
  {t:"Rhythm sets: see all 19 rhythms",k:"Practice",m:15,go:"session/rhythm",done:()=>frac(rhStats().seen,19)},
  {t:"Calipers: 5 measurements within one small box",k:"Practice",m:6,go:"floor/cal",done:()=>frac(calOk(),5)},
  {t:"Mastery: 15 rhythms at Strong (comes from spaced review over about two weeks)",k:"Mastery",m:2,go:"session/rhythm",done:()=>frac(rhStats().strong,15)}]},
 {n:"Equipment and the deteriorating patient",sub:"The machines on your floor, then nine patients who get worse while you work. Pass each case at 80%.",steps:[
  {t:"Your unit's equipment: ZOLL, PageWriter TC70, VS30, MX40, BioButton",k:"Learn",m:8,go:"floor/gear",done:()=>pth().seen["floor/gear"]?1:0},
  ...[["afrvr-thr","New AFib with RVR after a hip replacement"],["sepsis-uti","Sepsis from a UTI"],["hypogly","Hypoglycemia after breakfast insulin"],["postop-bleed","Post-op knee: dropping pressure"],["hf-flare","Heart failure flare"],["copd","COPD flare: oxygen with a ceiling"],["code-sat","Code SAT: new weakness"],["stemi","Chest pain: inferior STEMI"],["gi-bleed","Upper GI bleed"]].map(([id,t])=>({t:"Case: "+t,k:"Case",m:14,go:"floor/sim/"+id,done:()=>frac(simBest(id),80)}))]},
 {n:"Code readiness (AHA 2025)",sub:"Adult BLS and ACLS to Proficient: quiz score, simulator run and spaced flashcards.",steps:[
  {t:"Adult BLS for health care professionals",k:"Mastery",m:15,go:"resus/u/abls",done:()=>frac(resusLvl("abls"),3)},
  {t:"Adult cardiac arrest",k:"Mastery",m:20,go:"resus/u/aca",done:()=>frac(resusLvl("aca"),3)},
  {t:"Bradycardia with a pulse",k:"Mastery",m:12,go:"resus/u/abrady",done:()=>frac(resusLvl("abrady"),3)},
  {t:"Tachyarrhythmia with a pulse",k:"Mastery",m:12,go:"resus/u/atachy",done:()=>frac(resusLvl("atachy"),3)},
  {t:"Post-cardiac arrest care",k:"Mastery",m:10,go:"resus/u/pcac",done:()=>frac(resusLvl("pcac"),3)}]}];
const unitDone=u=>u.steps.reduce((a,s)=>a+s.done(),0)/u.steps.length;
const unitMin=u=>u.steps.reduce((a,s)=>a+s.m,0);
const icuPct=()=>LESSONS.length?(profile.read.length/LESSONS.length):0;
const coursePct=()=>Math.round(100*(pth().course==="icu"?icuPct():PC_UNITS.reduce((a,u)=>a+unitDone(u),0)/PC_UNITS.length));
function nextStep(){for(let i=0;i<PC_UNITS.length;i++){const u=PC_UNITS[i];for(const s of u.steps)if(s.done()<1)return {u:i,s}}return null}

// ---------------------------------------------------------------- Up next
function upNext(){const r=rhStats(),rd=resusDue(),icu=dueLessons().length;
 if(r.due)return {t:`Rhythm review: ${r.due} due`,m:Math.max(2,Math.min(10,r.due)),go:"session/due",why:"Spaced review is due. Clearing it now is what moves rhythms to Strong."};
 if(rd>=5)return {t:`Code flashcards: ${rd} due`,m:Math.min(10,Math.ceil(rd/2)),go:"resus/cards/due",why:"AHA numbers fade fast without review."};
 if(pth().course==="icu"){if(icu)return {t:`ICU review: ${icu} lesson${icu>1?"s":""} due`,m:Math.min(15,icu*3),go:"review",why:"Due for spaced review."};
  const l=LESSONS.find(x=>!profile.read.includes(x.id));if(l)return {t:l.title,m:10,go:"lesson/"+l.id,why:"Next lesson in ICU & CCRN depth."}}
 const n=nextStep();if(n)return {t:n.s.t,m:n.s.m,go:n.s.go,why:`Unit ${n.u+1}: ${PC_UNITS[n.u].n}. ${n.s.k} step.`};
 if(icu)return {t:`ICU review: ${icu} due`,m:Math.min(15,icu*3),go:"review",why:"Med-surg course done; keep the ICU lessons fresh."};
 return {t:"Mixed 5-minute set",m:5,go:"session/5",why:"Course complete. Short mixed sets keep it sharp."}}

// ---------------------------------------------------------------- sets (2/5/10 min, or focused)
let PS=null;
const rhItem=id=>({k:"rh",id,seed:Math.floor(Math.random()*1e9),opts:rhOptions(id),conf:null,ans:null});
function poolRh(n){const due=rhDue().map(r=>r.id),now=Date.now(),rest=FE_RHYTHMS.map(r=>r.id).filter(id=>!due.includes(id)).sort((a,b)=>{const x=rhState(a),y=rhState(b);return (x.n?1:0)-(y.n?1:0)||x.box-y.box||Math.random()-.5});return [...due,...rest].slice(0,n).map(rhItem)}
function poolEsc(n){const E=pth().esc;return FB_CASES.map((_,i)=>i).sort((a,b)=>{const x=E[a],y=E[b];return (x?(x[1]?2:1):0)-(y?(y[1]?2:1):0)||Math.random()-.5}).slice(0,n).map(i=>({k:"esc",i,ans:null}))}
function poolMed(n){return FM_MEDS.map(m=>m.id).sort((a,b)=>{const x=fl().mq[a],y=fl().mq[b];return (x?(x[1]?2:1):0)-(y?(y[1]?2:1):0)||Math.random()-.5}).slice(0,n).map(id=>({k:"med",id,ans:null}))}
function buildSet(kind){
 if(kind==="rhythm")return poolRh(10);if(kind==="esc")return poolEsc(10);if(kind==="med")return poolMed(10);
 if(kind==="due")return poolRh(Math.min(10,Math.max(1,rhDue().length)));
 const n=+kind||5,dueItems=poolRh(Math.min(rhDue().length,n)),rest=[];
 // Fill the rest weighted toward the unit you're on: escalation/meds early, rhythms once you're into telemetry.
 const u=(nextStep()||{u:2}).u,order=u===0?["esc","med","rh"]:u===1?["med","esc","rh"]:["rh","esc","med"],pools={esc:poolEsc(n),med:poolMed(n),rh:poolRh(19).filter(x=>!dueItems.some(y=>y.id===x.id))};
 for(let i=0;dueItems.length+rest.length<n&&i<60;i++){const p=pools[order[i%3]];if(p.length)rest.push(p.shift())}
 return [...dueItems,...shuffle(rest)]}
const SET_NAME={2:"2-minute set",5:"5-minute set",10:"10-minute set",due:"Review set",rhythm:"Rhythm set",esc:"Escalation set",med:"Med card set"};
function sessionPage(kind){if(!SET_NAME[kind])kind="5";if(!PS||PS.kind!==kind||PS.finished&&PS.restart){PS={kind,items:buildSet(kind),i:0,ok:0,t0:Date.now()}}
 const it=PS.items[PS.i];
 if(!PS.items.length)return head("PRACTICE",SET_NAME[kind],"Nothing to review right now.")+`<div class="fl-row"><button class="btn" data-go="today">Back to Today</button></div>`;
 if(!it)return setSummary();
 const top=`<div class="ps-top"><button class="textbtn" data-ps="exit">${I("x",15)} End set</button><span class="ps-count">${PS.i+1} of ${PS.items.length}</span></div><div class="meter ps-meter"><i style="width:${Math.round(100*PS.i/PS.items.length)}%"></i></div>`;
 return `<div class="ps">${top}<span class="kicker">${esc(SET_NAME[kind]).toUpperCase()}</span>${it.k==="rh"?psRh(it):it.k==="esc"?psEsc(it):psMed(it)}</div>`}
function psNext(done){return done?`<div class="fl-row"><button class="btn mint ps-next" data-ps="next">${PS.i+1<PS.items.length?`Next ${I("arrow",15)}`:"Finish"}</button></div>`:""}
function psRh(it){const R=feById(it.id),st=feStrip(it.id,it.seed),done=it.ans!=null,ok=done&&it.ans===it.id;
 return `<h2 class="ps-q">Name the rhythm</h2><section class="fl-card">${feStripRows(st,{id:"pstrip"})}</section>
 <div class="fl-chips">${[["Guess",0],["Think so",1],["Sure",2]].map(([n,v])=>`<button class="fl-chip ${it.conf===v?"on":""}" data-ps="conf" data-v="${v}" ${done?"disabled":""}>${n}</button>`).join("")}</div>
 <div class="fl-opts">${it.opts.map(o=>`<button class="fl-opt ${done?(o===it.id?"right":o===it.ans?"wrong":""):""}" data-ps="rans" data-v="${o}" ${done||it.conf==null?"disabled":""}>${esc(feById(o).name)}</button>`).join("")}</div>${it.conf==null&&!done?`<p class="fl-note">How sure are you? Pick first.</p>`:""}
 ${done?`<div class="fl-card ${ok?"fl-ok":"fl-no"}" role="status"><b>${ok?"Right.":"It's "+esc(R.name)+"."}</b> ${esc(R.reg)}; P waves: ${esc(R.p)}; QRS: ${esc(R.qrs)}.<p><b>On the floor:</b> ${esc(R.floor)}</p></div>`:""}${psNext(done)}`}
function psEsc(it){const c=FB_CASES[it.i],done=it.ans!=null,lab=k=>FB_CALLS.find(x=>x[1]===k)[0];
 return `<h2 class="ps-q">${esc(c.s)}</h2><p class="fl-note">What do you call?</p><div class="fl-opts">${FB_CALLS.map(([t,k])=>`<button class="fl-opt ${done?(k===c.a?"right":k===it.ans?"wrong":""):""}" data-ps="eans" data-v="${k}" ${done?"disabled":""}>${esc(t)}</button>`).join("")}</div>
 ${done?`<div class="fl-card ${it.ans===c.a?"fl-ok":"fl-no"}" role="status"><b>${it.ans===c.a?"Right.":"Better: "+esc(lab(c.a))+"."}</b> ${esc(c.why)}</div>`:""}${psNext(done)}`}
function psMed(it){const m=fmById(it.id),done=it.ans!=null;
 return `<span class="ps-sub">${esc(m.name)}</span><h2 class="ps-q">${esc(m.q)}</h2><div class="fl-opts">${m.opts.map((o,i)=>`<button class="fl-opt ${done?(i===m.a?"right":i===it.ans?"wrong":""):""}" data-ps="mans" data-v="${i}" ${done?"disabled":""}>${esc(o)}</button>`).join("")}</div>
 ${done?`<div class="fl-card ${it.ans===m.a?"fl-ok":"fl-no"}" role="status"><b>${it.ans===m.a?"Right.":"Not quite."}</b> ${esc(m.why)} <button class="textbtn" data-go="floor/med/${m.id}">Open the card</button></div>`:""}${psNext(done)}`}
function setSummary(){if(!PS.saved){PS.saved=1;const p=pth();p.sessions.push({m:+PS.kind||0,n:PS.items.length,ok:PS.ok,t:Date.now()});if(p.sessions.length>5000)p.sessions.splice(0,500);save()}
 const n=upNext(),pct=Math.round(100*PS.ok/PS.items.length);
 return head("SET DONE",`${PS.ok} of ${PS.items.length} right`,`${Math.max(1,Math.round((Date.now()-PS.t0)/60000))} min. ${pct>=80?"Solid.":"The misses come back sooner, so they get fixed."}`)+
 `<section class="pt-hero"><span class="kicker">UP NEXT · ~${n.m} MIN</span><h2>${esc(n.t)}</h2><p>${esc(n.why)}</p><button class="btn mint" data-go="${n.go}">Start ${I("arrow",15)}</button></section>
 <div class="fl-row"><button class="soft" data-ps="again">Another ${esc(SET_NAME[PS.kind]).toLowerCase()}</button><button class="soft" data-go="today">Back to Today</button></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ps]");if(!b||b.disabled||!PS)return;const k=b.dataset.ps,v=b.dataset.v,it=PS.items[PS.i],rer=()=>{const y=scrollY;render();scrollTo(0,y)};
 if(k==="exit"){PS=null;move("today");return}
 if(k==="again"){PS=null;render();scrollTo(0,0);return}
 if(k==="next"){PS.i++;render();scrollTo(0,0);return}
 if(!it||it.ans!=null)return;
 if(k==="conf"){it.conf=+v;rer();return}
 if(k==="rans"){it.ans=v;const ok=v===it.id;if(ok)PS.ok++;rhRecord(it.id,ok,it.conf);rer();return}
 if(k==="eans"){it.ans=v;const ok=v===FB_CASES[it.i].a;if(ok)PS.ok++;const r=pth().esc[it.i]||[0,0,0];pth().esc[it.i]=[r[0]+1,ok?1:0,Date.now()];save();rer();return}
 if(k==="mans"){it.ans=+v;const m=fmById(it.id),ok=+v===m.a;if(ok)PS.ok++;const q=fl().mq[m.id]||[0,0,0];fl().mq[m.id]=[q[0]+1,ok?1:0,Date.now()];save();rer();return}});
// The Floor's own escalation drill and message grader count toward the course too.
document.addEventListener("click",e=>{const b=e.target.closest("[data-fb]");if(!b)return;
 if(b.dataset.fb==="call"&&typeof FBX!=="undefined"&&FBX.call){const i=FBX.call.i%FB_CASES.length,ok=b.dataset.v===FB_CASES[i].a,r=pth().esc[i]||[0,0,0];pth().esc[i]=[r[0]+1,ok?1:0,Date.now()];save()}
 if(b.dataset.fb==="grade")pathSeen("chat:graded")},true);

// ---------------------------------------------------------------- pages
const REF_ITEMS=[["Hillcrest policies","RRT, codes, stroke/TNK, sepsis, criticals, tele, blood","clipboard","floor/policy"],["Labs reader","Meaning, first action, who to call, recheck","flask","floor/labs"],["IV push safety","ISMP rules and push rates","drop","floor/push"],["When to call","Rapid, Code SAT, Code Blue, phone or chat","pulse","floor/esc"],["Messaging the provider","Hillcrest chat rules, the 4-part message","clipboard","floor/chat"],["Rhythm library","19 rhythms with criteria and floor actions","activity","floor/tele"],["Med cards","20 floor meds: hold, monitor, reverse","clipboard","floor/meds"],["Drip math","Rate = dose per hour ÷ concentration","target","floor/drip"],["IV pump","Primary, piggyback, concurrent, alarms","drop","floor/pump"],["Your unit's equipment","ZOLL, TC70, VS30, MX40, BioButton","device","floor/gear"],["Unit sheets","Swabs and isolation, IDDSI","flask","floor/ref"],["Resuscitation (AHA 2025)","Algorithms, doses, Code Blue","pulse","resus"],["Anatomy & pathophysiology","81 cell-to-organ articles","pulse","anatomy"],["Visual atlas","Interactive physiology models","layers","labs"],["Reference library","Sources and clinical scope","book","references"]];
const quickRef=()=>`<div class="pt-chips">${REF_ITEMS.slice(0,4).map(r=>`<button class="pt-chip" data-go="${r[3]}">${I(r[2],15)} ${esc(r[0])}</button>`).join("")}<button class="pt-chip" data-go="ref">All reference ${I("arrow",14)}</button></div>`;
function courseSwitch(){const c=pth().course;return `<div class="pt-seg" role="group" aria-label="Course"><button class="${c==="medsurg"?"on":""}" data-pt="course" data-v="medsurg" aria-pressed="${c==="medsurg"}">Med-surg float</button><button class="${c==="icu"?"on":""}" data-pt="course" data-v="icu" aria-pressed="${c==="icu"}">ICU & CCRN depth</button></div>`}
function todayPage(){const n=upNext(),pct=coursePct(),ns=nextStep(),r=rhStats(),rd=resusDue(),icu=dueLessons().length,c=pth().course;
 const dues=[[r.due,"rhythm"+(r.due>1?"s":"")+" due","session/due"],[rd,"code flashcard"+(rd>1?"s":"")+" due","resus/cards/due"],[icu,"ICU lesson"+(icu>1?"s":"")+" due","review"]].filter(d=>d[0]);
 return `<div class="heading pt-head"><span class="eyebrow">${c==="icu"?"ICU & CCRN DEPTH":"MED-SURG FLOAT · FIRST 90 DAYS"}</span><h1>Today</h1></div>`+
 `<section class="pt-hero"><span class="kicker">UP NEXT · ~${n.m} MIN</span><h2>${esc(n.t)}</h2><p>${esc(n.why)}</p><button class="btn mint pt-go" data-go="${n.go}">Start ${I("arrow",16)}</button></section>`+
 `<section class="pt-card"><span class="kicker">BETWEEN PATIENTS</span><div class="pt-quick">${[2,5,10].map(m=>`<button data-go="session/${m}"><b>${m}</b><small>min set</small></button>`).join("")}</div><p class="fl-note">Mixed questions: anything due first, then the unit you're on.</p></section>`+
 `<button class="pt-card pt-prog" data-go="course"><span class="kicker">COURSE</span><span class="pt-progline"><b>${pct}%</b><span>${c==="icu"?`${profile.read.length} of ${LESSONS.length} ICU lessons studied`:ns?`Unit ${ns.u+1} of ${PC_UNITS.length}: ${esc(PC_UNITS[ns.u].n)}`:"All units complete"}</span>${I("chev",14)}</span><span class="meter"><i style="width:${pct}%"></i></span></button>`+
 (dues.length?`<section class="pt-card"><span class="kicker">DUE FOR REVIEW</span>${dues.map(d=>`<button class="pt-row" data-go="${d[2]}"><b>${d[0]}</b> ${d[1]}${I("chev",13)}</button>`).join("")}</section>`:"")+
 `<section class="pt-card"><span class="kicker">LOOK SOMETHING UP</span>${quickRef()}</section>`+
 `<p class="pt-more"><button class="textbtn" data-go="home">ICU overview and the full library ${I("arrow",14)}</button></p>`}
function coursePage(){const c=pth().course;
 if(c==="icu")return head("COURSE","ICU & CCRN depth","Optional depth for when the floor feels routine: 125 ICU lessons, 81 foundation articles and the CCRN module map.")+courseSwitch()+
  `<button class="pt-card pt-prog" data-go="route"><span class="kicker">PROGRESS</span><span class="pt-progline"><b>${coursePct()}%</b><span>${profile.read.length} of ${LESSONS.length} lessons studied</span>${I("chev",14)}</span><span class="meter"><i style="width:${coursePct()}%"></i></span></button>`+
  `<div class="list">${[["route","layers","Guided path","8 stages, cell to bedside, in order"],["curriculum","book","All pathways","12 body systems, 125 lessons"],["floor","activity","CCRN module map","Modules 0–12 weighted to AACN's Adult CCRN test plan (bottom of the Floor page)"],["review","repeat","Review queue","Lessons due for spaced review"],["practice","flask","Practice lab","Mixed cases and clinical rounds"]].map(([g,i,t,s])=>`<button class="listitem" data-go="${g}"><span class="tileicon">${I(i,18)}</span><span class="itemtext"><b>${t}</b><small>${s}</small></span>${I("chev",13)}</button>`).join("")}</div>`;
 const ns=nextStep();
 return head("COURSE","Med-surg float: first 90 days","Five units built from what's already in the app. Learn, practice, then prove it. Work them in order or jump to what you need tonight.")+courseSwitch()+
 `<div class="pt-units">${PC_UNITS.map((u,i)=>{const d=Math.round(100*unitDone(u)),cur=ns&&ns.u===i;return `<button class="pt-unit ${cur?"cur":""} ${d===100?"done":""}" data-go="course/u/${i+1}"><span class="pt-un">${pad(i+1)}</span><span class="itemtext"><b>${esc(u.n)}</b><small>${esc(u.sub)}</small><span class="meter"><i style="width:${d}%"></i></span></span><span class="pt-badge">${d===100?"Done":cur?"Next":d?d+"%":"~"+unitMin(u)+" min"}</span></button>`}).join("")}</div>`+
 ``}
function unitPage2(n){const u=PC_UNITS[n-1];if(!u)return coursePage();const d=Math.round(100*unitDone(u)),first=u.steps.findIndex(s=>s.done()<1);
 return back("course","Course")+head(`UNIT ${pad(n)} · ~${unitMin(u)} MIN`,u.n,u.sub)+`<div class="pt-card"><span class="pt-progline"><b>${d}%</b><span>${u.steps.filter(s=>s.done()>=1).length} of ${u.steps.length} steps done</span></span><span class="meter"><i style="width:${d}%"></i></span></div>`+
 `<div class="pt-steps">${u.steps.map((s,i)=>{const f=s.done();return `<button class="pt-step ${f>=1?"done":i===first?"cur":""}" data-go="${s.go}"><span class="pt-sk">${f>=1?I("check",16):i+1}</span><span class="itemtext"><small>${s.k.toUpperCase()} · ~${s.m} MIN</small><b>${esc(s.t)}</b>${f>0&&f<1?`<span class="meter"><i style="width:${Math.round(100*f)}%"></i></span>`:""}</span>${I("chev",13)}</button>`}).join("")}</div>`+
 (n<PC_UNITS.length?`<div class="fl-row"><button class="textbtn" data-go="course/u/${n+1}">Unit ${n+1}: ${esc(PC_UNITS[n].n)} ${I("arrow",14)}</button></div>`:"")}
function trainPage(){const r=rhStats(),e=escStats(),m=medStats(),rd=resusDue(),icu=dueLessons().length;
 const t=(g,i,ti,s)=>`<button class="listitem" data-go="${g}"><span class="tileicon">${I(i,18)}</span><span class="itemtext"><b>${ti}</b><small>${s}</small></span>${I("chev",13)}</button>`;
 return head("PRACTICE","Practice","Every drill and review in one place. Sets save as you go; stop whenever a call light goes off.")+
 `<section class="pt-card"><span class="kicker">QUICK MIXED SET</span><div class="pt-quick">${[2,5,10].map(x=>`<button data-go="session/${x}"><b>${x}</b><small>min set</small></button>`).join("")}</div></section>`+
 section("Focused sets","Ten questions each, weakest first")+`<div class="list">${t("session/rhythm","activity","Rhythms",`${r.seen}/19 seen · ${r.strong} strong${r.due?` · ${r.due} due`:""}`)}${t("session/esc","pulse","When to call",`${e.n}/${FB_CASES.length} cases tried · ${e.ok} right`)}${t("session/med","clipboard","Med cards",`${m.n}/${FM_MEDS.length} tried · ${m.ok} right`)}</div>`+
 section("Due reviews")+`<div class="list">${t("session/due","repeat","Rhythm review",r.due?`${r.due} due now`:"Nothing due")}${t("resus/cards/due","repeat","Code flashcards (AHA)",rd?`${rd} due now`:"Nothing due")}${t("review","repeat","ICU lesson review",icu?`${icu} due now`:"Nothing due")}</div>`+
 section("Cases and simulators")+`<div class="list">${t("floor/sims","case","Floor cases",`${FS_SCEN.length} cases: live monitor, SBAR, MAR, SOAP note`)}${t("floor/drip","target","Drip math","Generated problems, work shown")}${t("floor/pump","drop","IV pump","Program primary, piggyback, concurrent")}${t("floor/shift","users","First hour","Who do you see first?")}${t("floor/cal","target","Caliper practice","Measure R–R and PR")}${t("resus","pulse","Code simulators","Adult BLS/ACLS drills and random Code Blue")}${t("practice","flask","ICU practice lab","Mixed ICU cases and clinical rounds")}</div>`}
function refPage(){return head("REFERENCE","Look it up","One tap from anywhere: the Ref button is always in the top bar.")+`<div class="list">${REF_ITEMS.map(([t,s,i,g])=>`<button class="listitem" data-go="${g}"><span class="tileicon">${I(i,18)}</span><span class="itemtext"><b>${esc(t)}</b><small>${esc(s)}</small></span>${I("chev",13)}</button>`).join("")}</div>`}
function pathProgressPanel(){const ms=PC_UNITS.map(u=>Math.round(100*unitDone(u))),s=pth().sessions,wk=s.filter(x=>x.t>Date.now()-7*864e5);
 return head("PROGRESS","Where you stand","One number for the course you're on, built from everything you've done: floor drills, med cards, cases, lessons and code readiness.")+
 `<div class="pt-card"><span class="kicker">MED-SURG FLOAT</span><span class="pt-progline"><b>${Math.round(ms.reduce((a,b)=>a+b,0)/ms.length)}%</b><span>${wk.length} set${wk.length===1?"":"s"} this week · ${wk.reduce((a,x)=>a+x.ok,0)} right</span></span><span class="meter"><i style="width:${Math.round(ms.reduce((a,b)=>a+b,0)/ms.length)}%"></i></span></div>`+
 `<div class="list">${PC_UNITS.map((u,i)=>`<button class="listitem" data-go="course/u/${i+1}"><span class="num">${pad(i+1)}</span><span class="itemtext"><b>${esc(u.n)}</b><span class="meter" style="margin-top:6px"><i style="width:${ms[i]}%"></i></span></span><span class="pill ${ms[i]===100?"t4":ms[i]?"t1":""}">${ms[i]}%</span></button>`).join("")}</div>`+
 `<div class="pt-card"><span class="kicker">ICU & CCRN DEPTH</span><span class="pt-progline"><b>${Math.round(100*icuPct())}%</b><span>${profile.read.length} of ${LESSONS.length} lessons studied</span></span></div>`+
 `<p class="fl-note">Backup lives in <button class="textbtn" data-go="settings">Settings & backup</button>. ICU lesson detail follows below.</p>`}
const PATH_PAGES={today:todayPage,course:(id,sub)=>id==="u"?unitPage2(+sub):coursePage(),train:trainPage,session:id=>sessionPage(id||"5"),ref:refPage};
document.addEventListener("click",e=>{const b=e.target.closest("[data-pt]");if(!b)return;if(b.dataset.pt==="course"){pth().course=b.dataset.v;save();render()}});

// ---------------------------------------------------------------- tab bar (phone) and Ref button
const PT_TABS=[["today","target","Today"],["course","layers","Course"],["train","repeat","Practice"],["progress","chart","Progress"]];
function pathChrome(base){let bar=document.getElementById("pt-tabs");if(!bar){bar=document.createElement("nav");bar.id="pt-tabs";bar.setAttribute("aria-label","Main");document.body.appendChild(bar)}
 const act=({session:"train",course:"course",train:"train",today:"today",progress:"progress"})[base];
 bar.innerHTML=PT_TABS.map(([g,i,t])=>`<button data-go="${g}" class="${act===g?"on":""}" ${act===g?'aria-current="page"':""}>${I(i,20)}<span>${t}</span></button>`).join("");
 document.body.classList.toggle("pt-insession",base==="session");
 const tr=document.querySelector("#top .topright");if(tr&&!tr.querySelector(".pt-ref"))tr.insertAdjacentHTML("afterbegin",`<button class="pt-ref" data-go="ref" aria-label="Reference">${I("clipboard",16)} Ref</button>`)}
