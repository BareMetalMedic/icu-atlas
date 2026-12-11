/* Deep dives (2.3 → 2.4 rebuilt 2026-12-11): watch one video, climb the steps (each with two quick checks), take the
   basics quiz, then optionally go deeper to the specialist level. Saved on this device.
   Routes: #deep, #deep/<id>, #deep/<id>/quiz (basics), #deep/<id>/quiz2 (specialist). Content: deep-content.js + deep-basics.js. */
const DP_KEY="icu-deep-v1";
let DP={read:{},q:{},chk:{}};try{const x=JSON.parse(localStorage.getItem(DP_KEY));if(x&&x.read&&x.q)DP=Object.assign(DP,x)}catch{}
if(!DP.chk)DP.chk={};
const dpSave=()=>{try{localStorage.setItem(DP_KEY,JSON.stringify(DP))}catch{}};
const dpMod=id=>DEEP.find(m=>m.id===id);
const dpBank=(m,kind)=>kind==="deep"?m.quiz:m.steps.flatMap(s=>s.chk);
const dpKey=(m,kind)=>kind==="deep"?m.id:m.id+":b";
const dpStepDone=s=>s.chk.every((_,i)=>DP.chk[s.id+"."+i]!==undefined);
const dpQS=(m,kind)=>DP.q[dpKey(m,kind)]||{seen:[],miss:[],best:0,runs:0};
let DQ=null;
const dpShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function dpStart(id,kind,n=10){
 const m=dpMod(id),bank=dpBank(m,kind),st=dpQS(m,kind),all=bank.map((_,i)=>i);
 const miss=dpShuf(st.miss.filter(i=>i<all.length)),unseen=dpShuf(all.filter(i=>!st.seen.includes(i)&&!miss.includes(i))),rest=dpShuf(all.filter(i=>!miss.includes(i)&&!unseen.includes(i)));
 const order=[...miss,...unseen,...rest].slice(0,Math.min(n,all.length));
 DQ={id,kind,order,i:0,pick:null,right:0,opts:order.map(i=>dpShuf(bank[i].c.map((_,k)=>k)))};
}
function dpAnswer(k){
 if(!DQ||DQ.pick!==null)return;const m=dpMod(DQ.id),qi=DQ.order[DQ.i],q=dpBank(m,DQ.kind)[qi];DQ.pick=k;
 const key=dpKey(m,DQ.kind),st=DP.q[key]||(DP.q[key]={seen:[],miss:[],best:0,runs:0});
 if(!st.seen.includes(qi))st.seen.push(qi);
 if(k===q.a){DQ.right++;st.miss=st.miss.filter(x=>x!==qi)}else if(!st.miss.includes(qi))st.miss.push(qi);
 if(DQ.i===DQ.order.length-1){st.runs++;st.best=Math.max(st.best,Math.round(100*DQ.right/DQ.order.length))}
 dpSave();render();
}
const dpYT=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const dpProg=m=>{const d=m.steps.filter(dpStepDone).length,b=dpQS(m,"basic");return `${d}/${m.steps.length} steps${b.runs?` · basics best ${b.best}%`:""}`};
function dpCard(){
 return `<section class="dp-hero"><div class="dp-eyebrow">Tonight · Deep dive</div><h2>TPN and Troponin, from the ground up</h2><p>One short video, six plain-English steps each, quick checks as you go. The specialist level waits at the end.</p><div class="dp-row">${DEEP.map(m=>`<button class="dp-tile" data-go="deep/${m.id}"><b>${esc(m.title)}</b><span>${dpProg(m)}</span></button>`).join("")}</div></section>`;
}
function dpList(){
 return head("Deep dives","Tonight's modules","Watch first, then climb the steps. Each step ends with two quick checks.")+`<div class="dp-row">${DEEP.map(m=>`<button class="dp-tile big" data-go="deep/${m.id}"><b>${esc(m.title)}</b><span>${dpProg(m)}</span></button>`).join("")}</div>`;
}
function dpChk(s,i){
 const q=s.chk[i],key=s.id+"."+i,pick=DP.chk[key],done=pick!==undefined;
 return `<div class="dp-chk"><p class="dp-stem">${esc(q.q)}</p><div class="dp-opts">${q.c.map((c,k)=>{let cl="dp-opt";if(done){if(k===q.a)cl+=" ok";else if(k===pick)cl+=" bad"}return `<button class="${cl}" data-dpchk="${key}.${k}" ${done?"disabled":""}>${esc(c)}</button>`}).join("")}</div>${done?`<div class="dp-x ${pick===q.a?"ok":"bad"}"><b>${pick===q.a?"Right.":"Not quite."}</b> ${esc(q.x)}</div>`:""}</div>`;
}
function dpModPage(m){
 const done=m.steps.filter(dpStepDone).length,b=dpQS(m,"basic");
 return head("Deep dive",m.title,"Start at the top. Each step builds on the one before.")+`
 <article class="dp-sec dp-watch"><div class="dp-eyebrow dark">Watch first</div><h3>${esc(m.watch.t)}</h3><p>${esc(m.watch.note)}</p><a class="btn mint" target="_blank" rel="noopener" href="${dpYT(m.watch.q)}">▶ Find it on YouTube</a></article>
 <nav class="dp-toc">${m.steps.map(s=>`<a href="#deep/${m.id}" data-jump="${s.id}" class="${dpStepDone(s)?"done":""}">${esc(s.h)}</a>`).join("")}</nav>
 ${m.steps.map(s=>`<article class="dp-sec" id="dp-${s.id}"><h3>${esc(s.h)}</h3><div class="dp-body">${s.b}</div><div class="dp-rem"><b>Remember it:</b> ${esc(s.rem)}</div><div class="dp-eyebrow dark">Quick check</div>${s.chk.map((_,i)=>dpChk(s,i)).join("")}</article>`).join("")}
 <article class="dp-sec dp-watch"><h3>Lock it in</h3><p>${done}/${m.steps.length} steps checked. The basics quiz mixes every step, puts your misses first, and doesn't repeat until you've seen them all. Say each answer out loud before you tap it; it sticks better.</p><div class="dp-bar"><button class="btn mint" data-go="deep/${m.id}/quiz">Basics quiz</button>${b.runs?`<span>best ${b.best}%</span>`:""}</div></article>
 <details class="dp-deeper"><summary>Go deeper: specialist level (after the basics feel easy)</summary>
 <p class="dp-note">This is the physician-level layer: the same story in molecular detail, guideline numbers and the trials behind them. Come back once the basics quiz is 80% or better.</p>
 ${m.sections.map(x=>`<article class="dp-sec" id="dp-${x.id}"><h3>${esc(x.h)}</h3><div class="dp-body">${x.b}</div></article>`).join("")}
 <article class="dp-sec"><h3>Deeper videos</h3><ul class="dp-vids">${m.vids.map(v=>`<li><a target="_blank" rel="noopener" href="${dpYT(v.q)}">▶ ${esc(v.t)}</a></li>`).join("")}</ul></article>
 <div class="dp-bar"><button class="btn" data-go="deep/${m.id}/quiz2">Specialist quiz (${m.quiz.length} questions)</button></div>
 <p class="dp-note">Guideline numbers follow the named guideline; your hospital's lab, pharmacy and policies win.</p></details>`;
}
function dpQuizPage(m,kind){
 if(!DQ||DQ.id!==m.id||DQ.kind!==kind)dpStart(m.id,kind);
 const bank=dpBank(m,kind),qi=DQ.order[DQ.i],q=bank[qi],done=DQ.pick!==null,last=DQ.i===DQ.order.length-1;
 const opts=DQ.opts[DQ.i].map(k=>{let c="dp-opt";if(done){if(k===q.a)c+=" ok";else if(k===DQ.pick)c+=" bad"}return `<button class="${c}" data-dpans="${k}" ${done?"disabled":""}>${esc(q.c[k])}</button>`}).join("");
 const pct=Math.round(100*DQ.right/DQ.order.length);
 const end=done&&last?`<div class="dp-score">${DQ.right}/${DQ.order.length} correct (${pct}%)</div>${kind!=="deep"&&pct>=80?`<p>Solid. When you're ready, open "Go deeper" at the bottom of the module.</p>`:""}<div class="dp-bar"><button class="btn mint" data-dpagain="${m.id}|${kind}">Another round</button><button class="btn" data-go="deep/${m.id}">Back to the steps</button></div>`:"";
 return head(m.title+(kind==="deep"?" · specialist quiz":" · basics quiz"),`Question ${DQ.i+1} of ${DQ.order.length}`,`${DQ.right} right so far`)+`<article class="dp-sec dp-q"><p class="dp-stem">${esc(q.q)}</p><div class="dp-opts">${opts}</div>${done?`<div class="dp-x ${DQ.pick===q.a?"ok":"bad"}"><b>${DQ.pick===q.a?"Correct.":"Not quite."}</b> ${esc(q.x)}</div>`:""}${done&&!last?`<button class="btn mint" data-dpnext="1">Next</button>`:""}${end}</article>`;
}
function deepPage(id,sub){
 const m=id&&dpMod(id);if(!m)return dpList();
 return sub==="quiz"?dpQuizPage(m,"basic"):sub==="quiz2"?dpQuizPage(m,"deep"):dpModPage(m);
}
PATH_PAGES.deep=deepPage;
NAV.unshift(["deep","book","Tonight: TPN + Troponin"]);
{const t=PATH_PAGES.today;PATH_PAGES.today=(...a)=>dpCard()+t(...a)}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-dpchk],[data-dpans],[data-dpnext],[data-dpagain],[data-jump]");if(!b)return;
 if(b.dataset.jump){e.preventDefault();document.getElementById("dp-"+b.dataset.jump)?.scrollIntoView({behavior:"smooth"});return}
 e.preventDefault();e.stopPropagation();
 if(b.dataset.dpchk){const p=b.dataset.dpchk.split("."),k=+p.pop(),key=p.join(".");if(DP.chk[key]===undefined){DP.chk[key]=k;dpSave();const y=scrollY;render();scrollTo(0,y)}}
 else if(b.dataset.dpans)dpAnswer(+b.dataset.dpans);
 else if(b.dataset.dpnext){DQ.i++;DQ.pick=null;render();scrollTo(0,0)}
 else if(b.dataset.dpagain){const [id,kind]=b.dataset.dpagain.split("|");dpStart(id,kind);render();scrollTo(0,0)}
},true);
