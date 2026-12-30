/* On the fly (2026-12-30): a reference shelf for odds and ends from work. #fly lists topics, #fly/<id> opens one.
   Nothing to complete, nothing scored; content lives in fly-content.js. Not part of the Hillcrest policy section. */
const FLY_K={trick:"Nurse trick",ask:"Check policy"};
const flyTopic=id=>FLY.find(t=>t.id===id);
function flyList(){
 const tags=[...new Set(FLY.map(t=>t.tag))];
 return head("On the fly","Odds and ends from work","Things you ran into on shift and wanted to understand. Reference pages: open one, read what you need, come back any time.")+
 `<input class="ln-in fly-q" id="fly-q" type="search" placeholder="Search topics" aria-label="Search On the fly topics">
 <div class="ln-areas fly-tags"><button class="ln-chip on" data-fly-tag="">All</button>${tags.map(t=>`<button class="ln-chip" data-fly-tag="${esc(t)}">${esc(t)}</button>`).join("")}</div>
 <div class="fly-list">${[...FLY].sort((a,b)=>b.added.localeCompare(a.added)).map(t=>`<button class="dp-tile fly-tile" data-go="fly/${t.id}" data-tag="${esc(t.tag)}" data-q="${esc((t.title+" "+t.sum+" "+t.tag).toLowerCase())}"><span class="fly-ic">${I(t.icon||"book",18)}</span><span class="fly-tx"><b>${esc(t.title)}</b><em>${esc(t.sum)}</em><span>${esc(t.tag)} · added ${date(t.added+"T12:00")}${t.tips?` · ${t.tips.length} tips`:""}</span></span></button>`).join("")}</div>
 <p class="dp-note fly-empty" hidden>Nothing matches. Clear the search to see everything.</p>
 <p class="dp-note">Ran into something new? Tell Claude what it was and it gets researched and added here. Never include patient details.</p>`+footer();
}
function flySrc(t){return `<article class="dp-sec"><h3>Sources</h3><ol class="refs">${t.src.map(([n,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ol></article>`}
function flyTips(t){
 const groups=[...new Set(t.tips.map(x=>x[0]))];
 return `<input class="ln-in fly-q" id="fly-tq" type="search" placeholder="Search ${t.tips.length} tips" aria-label="Search tips">
 <div class="ln-areas fly-tags"><button class="ln-chip on" data-fly-grp="">All</button>${groups.map(g=>`<button class="ln-chip" data-fly-grp="${esc(g)}">${esc(g)}</button>`).join("")}</div>
 ${groups.map(g=>`<article class="dp-sec fly-grp" data-grp="${esc(g)}"><h3>${esc(g)}</h3>${t.tips.filter(x=>x[0]===g).map(([,n,d,k,s])=>`<div class="fly-tip" data-q="${esc((g+" "+n+" "+d).toLowerCase())}"><div class="fly-th"><b>${esc(n)}</b><span class="fly-k ${k}">${FLY_K[k]||"Nurse trick"}</span></div><p>${esc(d)}</p><small>${s===null?"Floor standard":`From: <a href="${esc(t.src[s][1])}" target="_blank" rel="noopener">${esc(t.src[s][0].split(":")[0])}</a>`}</small></div>`).join("")}</article>`).join("")}
 <p class="dp-note fly-empty" hidden>No tip matches. Clear the search.</p>`;
}
function flyPage(id){
 const t=id&&flyTopic(id);if(!t)return flyList();
 const i=FLY.indexOf(t),nx=FLY[(i+1)%FLY.length];
 return `<button class="textbtn fly-back" data-go="fly">${I("back",15)} On the fly</button>
 <section class="dp-hero"><div class="dp-eyebrow">On the fly · ${esc(t.tag)}</div><h2>${esc(t.title)}</h2><p>${esc(t.sum)}</p></section>
 <article class="dp-sec fly-quick"><h3>${t.tips?"How to use this page":"The short answer"}</h3><div class="dp-body">${t.quick}</div></article>
 ${t.sec?`<nav class="dp-toc" aria-label="On this page">${t.sec.map(([h],k)=>`<a href="#fly/${t.id}" data-fly-jump="fs${k}">${esc(h)}</a>`).join("")}</nav>${t.sec.map(([h,b],k)=>`<article class="dp-sec" id="fs${k}"><h3>${esc(h)}</h3><div class="dp-body">${b}</div></article>`).join("")}`:""}
 ${t.tips?flyTips(t):""}
 ${flySrc(t)}
 <p class="dp-note">Reference only. Hillcrest's own policies, order sets and your provider's orders come first.</p>
 ${FLY.length>1?`<button class="dp-tile fly-next" data-go="fly/${nx.id}"><em>Next topic</em><b>${esc(nx.title)}</b></button>`:""}`+footer();
}
PATH_PAGES.fly=flyPage;
NAV.push(["fly","case","On the fly"]);
// Filtering happens in place (no re-render), so typing is never interrupted.
function flyFilter(){
 const q=($("#fly-q")||$("#fly-tq"))?.value.trim().toLowerCase()||"",tag=$(".fly-tags .ln-chip.on")?.dataset.flyTag??null,grp=$(".fly-tags .ln-chip.on")?.dataset.flyGrp??null;
 let shown=0;
 document.querySelectorAll(".fly-tile").forEach(el=>{const ok=(!q||el.dataset.q.includes(q))&&(!tag||el.dataset.tag===tag);el.hidden=!ok;if(ok)shown++});
 document.querySelectorAll(".fly-grp").forEach(g=>{let n=0;g.querySelectorAll(".fly-tip").forEach(el=>{const ok=!q||el.dataset.q.includes(q);el.hidden=!ok;if(ok)n++});const ok=n&&(!grp||g.dataset.grp===grp);g.hidden=!ok;if(ok)shown++});
 const e=$(".fly-empty");if(e)e.hidden=shown>0;
}
document.addEventListener("input",e=>{if(e.target.id==="fly-q"||e.target.id==="fly-tq")flyFilter()});
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-fly-tag],[data-fly-grp]"),j=e.target.closest("[data-fly-jump]");
 if(c){e.preventDefault();c.parentElement.querySelectorAll(".ln-chip").forEach(b=>b.classList.toggle("on",b===c));flyFilter()}
 if(j){e.preventDefault();document.getElementById(j.dataset.flyJump)?.scrollIntoView({behavior:"smooth",block:"start"})}
},true);
