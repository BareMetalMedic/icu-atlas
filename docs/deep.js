/* Deep dives (2026-12-10): specialist-level modules (TPN, Troponin). Read → watch → quiz. Saved on this device.
   Route #deep, #deep/<module>, #deep/<module>/quiz. Content lives in deep-content.js. */
const DP_KEY="icu-deep-v1";
let DP={read:{},q:{}};try{const x=JSON.parse(localStorage.getItem(DP_KEY));if(x&&x.read&&x.q)DP=x}catch{}
const dpSave=()=>{try{localStorage.setItem(DP_KEY,JSON.stringify(DP))}catch{}};
const dpMod=id=>DEEP.find(m=>m.id===id);
const dpStat=m=>{const r=m.sections.filter(s=>DP.read[s.id]).length,q=DP.q[m.id]||{seen:[],miss:[],best:0,runs:0};return{r,n:m.sections.length,q,seen:new Set(q.seen).size,miss:q.miss.length}};
let DQ=null;
const dpShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function dpStart(id,n=10){
 const m=dpMod(id),st=DP.q[id]||{seen:[],miss:[],best:0,runs:0},all=m.quiz.map((_,i)=>i);
 const miss=dpShuf(st.miss.filter(i=>i<all.length)),unseen=dpShuf(all.filter(i=>!st.seen.includes(i)&&!miss.includes(i))),rest=dpShuf(all.filter(i=>!miss.includes(i)&&!unseen.includes(i)));
 const order=[...miss,...unseen,...rest].slice(0,Math.min(n,all.length));
 DQ={id,order,i:0,pick:null,right:0,opts:order.map(i=>dpShuf(m.quiz[i].c.map((_,k)=>k)))};
}
function dpAnswer(k){
 if(!DQ||DQ.pick!==null)return;const m=dpMod(DQ.id),qi=DQ.order[DQ.i],q=m.quiz[qi];DQ.pick=k;
 const st=DP.q[DQ.id]||(DP.q[DQ.id]={seen:[],miss:[],best:0,runs:0});
 if(!st.seen.includes(qi))st.seen.push(qi);
 if(k===q.a){DQ.right++;st.miss=st.miss.filter(x=>x!==qi)}else if(!st.miss.includes(qi))st.miss.push(qi);
 if(DQ.i===DQ.order.length-1){st.runs++;st.best=Math.max(st.best,Math.round(100*DQ.right/DQ.order.length))}
 dpSave();render();
}
const dpYT=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
function dpCard(){
 return `<section class="dp-hero"><div class="dp-eyebrow">Tonight · Deep dive</div><h2>TPN and Troponin, molecule to bedside</h2><p>Specialist-level reading, videos and quizzes that don't repeat until you've seen them all.</p><div class="dp-row">${DEEP.map(m=>{const s=dpStat(m);return `<button class="dp-tile" data-go="deep/${m.id}"><b>${esc(m.title)}</b><span>${s.r}/${s.n} read · ${s.seen}/${m.quiz.length} quizzed${s.q.runs?` · best ${s.q.best}%`:""}</span></button>`}).join("")}</div></section>`;
}
function dpList(){
 return head("Deep dives","Specialist modules","Read every section, watch the videos, then quiz until nothing is left in your missed pile.")+`<div class="dp-row">${DEEP.map(m=>{const s=dpStat(m);return `<button class="dp-tile big" data-go="deep/${m.id}"><b>${esc(m.title)}</b><em>${esc(m.sub)}</em><span>${s.r}/${s.n} sections read · ${s.seen}/${m.quiz.length} questions seen · ${s.miss} to fix</span></button>`}).join("")}</div>`;
}
function dpModPage(m){
 const s=dpStat(m);
 return head("Deep dive",m.title,m.sub)+`<div class="dp-bar"><button class="btn mint" data-go="deep/${m.id}/quiz">Quiz me (10)</button>${s.miss?`<span>${s.miss} missed question${s.miss>1?"s":""} come first</span>`:""}<span>${s.r}/${s.n} read</span></div>
 <nav class="dp-toc">${m.sections.map(x=>`<a href="#deep/${m.id}" data-jump="${x.id}" class="${DP.read[x.id]?"done":""}">${esc(x.h)}</a>`).join("")}</nav>
 ${m.sections.map(x=>`<article class="dp-sec" id="dp-${x.id}"><h3>${esc(x.h)}</h3><div class="dp-body">${x.b}</div><button class="btn ${DP.read[x.id]?"":"mint"}" data-dpread="${x.id}">${DP.read[x.id]?"✓ Read":"Mark read"}</button></article>`).join("")}
 <article class="dp-sec"><h3>Videos</h3><p class="dp-note">Each opens a YouTube search for that exact topic: pick the top result from the named channel or a lecture from a medical school.</p><ul class="dp-vids">${m.vids.map(v=>`<li><a target="_blank" rel="noopener" href="${dpYT(v.q)}">▶ ${esc(v.t)}</a></li>`).join("")}</ul></article>
 <p class="dp-note">Guideline numbers (cut-offs, rates, filters) follow the named guideline; your hospital's lab, pharmacy and policies win.</p>
 <div class="dp-bar"><button class="btn mint" data-go="deep/${m.id}/quiz">Quiz me (10)</button><button class="btn" data-go="deep">All deep dives</button></div>`;
}
function dpQuizPage(m){
 if(!DQ||DQ.id!==m.id)dpStart(m.id);
 const qi=DQ.order[DQ.i],q=m.quiz[qi],done=DQ.pick!==null,last=DQ.i===DQ.order.length-1;
 if(DQ.i>=DQ.order.length)return "";
 const opts=DQ.opts[DQ.i].map(k=>{let c="dp-opt";if(done){if(k===q.a)c+=" ok";else if(k===DQ.pick)c+=" bad"}return `<button class="${c}" data-dpans="${k}" ${done?"disabled":""}>${esc(q.c[k])}</button>`}).join("");
 const end=done&&last?`<div class="dp-score">${DQ.right}/${DQ.order.length} correct (${Math.round(100*DQ.right/DQ.order.length)}%)</div><div class="dp-bar"><button class="btn mint" data-dpagain="${m.id}">Another 10</button><button class="btn" data-go="deep/${m.id}">Back to reading</button></div>`:"";
 return head(m.title+" quiz",`Question ${DQ.i+1} of ${DQ.order.length}`,`${DQ.right} right so far`)+`<article class="dp-sec dp-q"><p class="dp-stem">${esc(q.q)}</p><div class="dp-opts">${opts}</div>${done?`<div class="dp-x ${DQ.pick===q.a?"ok":"bad"}"><b>${DQ.pick===q.a?"Correct.":"Not quite."}</b> ${esc(q.x)}</div>`:""}${done&&!last?`<button class="btn mint" data-dpnext="1">Next</button>`:""}${end}</article>`;
}
function deepPage(id,sub){
 const m=id&&dpMod(id);if(!m)return dpList();
 return sub==="quiz"?dpQuizPage(m):dpModPage(m);
}
PATH_PAGES.deep=deepPage;
NAV.unshift(["deep","book","Tonight: TPN + Troponin"]);
{const t=PATH_PAGES.today;PATH_PAGES.today=(...a)=>dpCard()+t(...a)}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-dpread],[data-dpans],[data-dpnext],[data-dpagain],[data-jump]");if(!b)return;
 if(b.dataset.jump){e.preventDefault();document.getElementById("dp-"+b.dataset.jump)?.scrollIntoView({behavior:"smooth"});return}
 e.preventDefault();e.stopPropagation();
 if(b.dataset.dpread){const k=b.dataset.dpread;if(DP.read[k])delete DP.read[k];else DP.read[k]=Date.now();dpSave();const y=scrollY;render();scrollTo(0,y)}
 else if(b.dataset.dpans)dpAnswer(+b.dataset.dpans);
 else if(b.dataset.dpnext){DQ.i++;DQ.pick=null;render();scrollTo(0,0)}
 else if(b.dataset.dpagain){dpStart(b.dataset.dpagain);render();scrollTo(0,0)}
},true);
