/* Learned today (2026-12-15): optional shift journal. Write what you learned, then have an AI check it: either right
   here (your own Gemini API key, stored only on this device and never synced) or by copying a ready-made prompt into
   ChatGPT or Claude and pasting the answer back. Entries live in localStorage and, when signed in on the Floor ready
   page, sync to users/{uid}/icu/main.learned in Level Up's Firebase. */
const LN_KEY="icu-learned-v1",LN_AI="icu-learned-ai";
let LN={e:{}};try{const x=JSON.parse(localStorage.getItem(LN_KEY));if(x&&x.e)LN=x}catch{}
let LNAI={key:"",model:"gemini-2.5-flash"};try{Object.assign(LNAI,JSON.parse(localStorage.getItem(LN_AI))||{})}catch{}
const LNS={busy:"",err:"",pulled:false,open:null,area:"Med-surg"};
const LN_AREAS=["Med-surg","ICU","Hillcrest","Other"];
const lnSave=()=>{try{localStorage.setItem(LN_KEY,JSON.stringify(LN))}catch{}};
const lnDay=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const lnList=()=>Object.values(LN.e).filter(x=>!x.del).sort((a,b)=>b.c-a.c);
function lnSync(id){if(typeof RDS==="undefined"||!RDS.user||!RDS.m)return;const {doc,setDoc}=RDS.m.fsM;setDoc(doc(RDS.db,"users",RDS.user.uid,"icu","main"),{learned:{[id]:LN.e[id]}},{merge:true}).catch(()=>{})}
async function lnPull(){
 if(LNS.pulled||typeof RDS==="undefined"||!RDS.user||!RDS.m)return;LNS.pulled=true;
 try{const {doc,getDoc}=RDS.m.fsM,s=await getDoc(doc(RDS.db,"users",RDS.user.uid,"icu","main"));const r=(s.exists()&&s.data().learned)||{};let ch=false;
  for(const [k,v] of Object.entries(r))if(!LN.e[k]||(v.u||0)>(LN.e[k].u||0)){LN.e[k]=v;ch=true}
  for(const [k,v] of Object.entries(LN.e))if(!r[k]||(v.u||0)>(r[k].u||0))lnSync(k);
  if(ch){lnSave();if(path.split("/")[0]==="learned")render()}}catch{LNS.pulled=false}
}
function lnPrompt(x){return `I'm a registered nurse with many years of bedside experience, currently floating to med-surg. Here's something I learned at work today (${x.a}):\n\n"${x.t}"\n\n1) Start with exactly one line: VERDICT: Correct, VERDICT: Partly correct, or VERDICT: Incorrect.\n2) In 2–3 sentences, confirm why it's right or fix what's wrong.\n3) Add 2 short bullet points that build on it at a bedside-nurse level.\nIf it's a rule that varies by hospital, say so and tell me to check my facility's policy. Under 150 words, plain language.`}
function lnParse(txt){const m=/VERDICT:\s*(Correct|Partly correct|Incorrect)/i.exec(txt||"");const v=m?({correct:"ok","partly correct":"part",incorrect:"bad"})[m[1].toLowerCase()]:"";return{v,n:(txt||"").replace(/^.*VERDICT:[^\n]*\n?/i,"").trim()}}
async function lnCheck(id){
 const x=LN.e[id];if(!x||!LNAI.key)return;LNS.busy=id;LNS.err="";render();
 try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(LNAI.model||"gemini-2.5-flash")}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":LNAI.key},body:JSON.stringify({contents:[{parts:[{text:lnPrompt(x)}]}]})});
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||("HTTP "+r.status));
  const txt=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("").trim();if(!txt)throw new Error("Empty answer");
  const p=lnParse(txt);Object.assign(x,{v:p.v||"?",n:p.n,src:"Gemini",u:Date.now()});lnSave();lnSync(id)}
 catch(e){LNS.err=String(e.message||e)}
 LNS.busy="";render();
}
const LN_V={ok:["Correct","ok"],part:["Partly correct","part"],bad:["Incorrect","bad"],"?":["Checked","part"]};
const lnMd=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/^\s*[-*•]\s+(.*)$/gm,"<li>$1</li>").replace(/(<li>.*<\/li>\n?)+/g,m=>`<ul>${m}</ul>`).replace(/\n{2,}/g,"<br><br>");
function lnEntry(x){
 const v=x.v&&LN_V[x.v],open=LNS.open===x.id;
 return `<article class="dp-sec ln-e"><div class="ln-top"><span class="ln-d">${esc(x.d)} · ${esc(x.a)}</span>${v?`<span class="ln-v ${v[1]}">${v[0]}</span>`:`<span class="ln-v none">Not checked</span>`}</div>
 <p class="ln-t">${esc(x.t)}</p>
 ${x.n?`<div class="ln-n">${lnMd(x.n)}<small>Checked by ${esc(x.src||"AI")}. AI can be wrong; your hospital's policy wins.</small></div>`:""}
 <div class="dp-bar">${LNAI.key?`<button class="btn ${x.v?"":"mint"}" data-ln="check" data-id="${x.id}" ${LNS.busy?"disabled":""}>${LNS.busy===x.id?"Checking…":x.v?"Check again":"Check it"}</button>`:""}<button class="btn" data-ln="ext" data-id="${x.id}">${LNAI.key?"Ask ChatGPT/Claude":"Check it with AI"}</button><button class="textbtn" data-ln="del" data-id="${x.id}">Delete</button></div>
 ${open?`<div class="ln-ext"><p>The question is copied. Open one, paste it in (it may already be filled in), then paste the answer back here.</p><div class="dp-bar"><a class="btn" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(lnPrompt(x))}">Open ChatGPT</a><a class="btn" target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(lnPrompt(x))}">Open Claude</a><button class="textbtn" data-ln="copy" data-id="${x.id}">Copy again</button></div><textarea class="ln-in" id="ln-ans-${x.id}" rows="5" placeholder="Paste the AI's answer here"></textarea><div class="dp-bar"><button class="btn mint" data-ln="ans" data-id="${x.id}">Save the answer</button></div></div>`:""}
 </article>`;
}
function learnedPage(){
 lnPull();
 const list=lnList(),n=list.length,checked=list.filter(x=>x.v).length;
 return head("Optional · after shift","What I learned today","Jot down anything that stuck with you. Have AI confirm it and add a little more. Skip it any day you want.")+`
 <article class="dp-sec"><div class="ln-areas">${LN_AREAS.map(a=>`<button class="ln-chip ${LNS.area===a?"on":""}" data-ln="area" data-a="${a}">${a}</button>`).join("")}</div>
 <textarea class="ln-in" id="ln-new" rows="4" placeholder="e.g. TPN can't run through a midline at Hillcrest; it needs a PICC or central line."></textarea>
 <div class="dp-bar"><button class="btn mint" data-ln="add">${LNAI.key?"Save and check":"Save"}</button><span>${n} saved · ${checked} checked</span></div>
 ${LNS.err?`<p class="ln-err">AI check failed: ${esc(LNS.err)}</p>`:""}</article>
 ${list.map(lnEntry).join("")||`<p class="dp-note">Nothing yet. One line is plenty.</p>`}
 <details class="dp-deeper"><summary>AI check settings (optional)</summary><article class="dp-sec">
 <p>Without a key, "Check it with AI" copies a ready-made question and opens ChatGPT or Claude; you paste the answer back.</p>
 <p>For a one-tap check right here, add a <b>Google Gemini API key</b> (free tier at aistudio.google.com → Get API key). It's saved only on this device, never synced, never sent anywhere but Google.</p>
 <input class="ln-in" id="ln-key" type="password" autocomplete="off" placeholder="Gemini API key" value="${esc(LNAI.key)}"><input class="ln-in" id="ln-model" placeholder="Model" value="${esc(LNAI.model)}">
 <div class="dp-bar"><button class="btn mint" data-ln="savekey">Save</button>${LNAI.key?`<button class="textbtn" data-ln="clearkey">Remove key</button>`:""}</div></article></details>
 ${typeof RDS!=="undefined"&&RDS.user?`<p class="dp-note">Syncing with your Google account.</p>`:`<p class="dp-note">Saved on this device. Sign in on the Floor ready page to sync phone and laptop.</p>`}`;
}
function lnCopy(id){const t=lnPrompt(LN.e[id]);try{navigator.clipboard.writeText(t)}catch{}}
PATH_PAGES.learned=learnedPage;
NAV.push(["learned","mark","Learned today"],["hhs","pin","Hillcrest South"]);
PATH_PAGES.hhs=()=>flPolicy();
{const t=PATH_PAGES.today;PATH_PAGES.today=(...a)=>{const o=t(...a),c=`<button class="ln-today" data-go="learned">${I("mark",17)} <span><b>Learned something on shift?</b> Add it and have AI check it. Optional.</span></button>`,i=o.indexOf("</section>");return o.startsWith('<section class="dp-hero"')&&i>0?o.slice(0,i+10)+c+o.slice(i+10):c+o}}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-ln]");if(!b)return;e.preventDefault();e.stopPropagation();
 const k=b.dataset.ln,id=b.dataset.id,y=scrollY,re=()=>{render();scrollTo(0,y)};
 if(k==="area"){LNS.area=b.dataset.a;const v=$("#ln-new")?.value||"";re();if($("#ln-new"))$("#ln-new").value=v}
 else if(k==="add"){const t=($("#ln-new")?.value||"").trim();if(!t)return;const nid="l"+Date.now().toString(36);LN.e[nid]={id:nid,d:lnDay(),a:LNS.area,t,c:Date.now(),u:Date.now()};lnSave();lnSync(nid);if(LNAI.key)lnCheck(nid);else re()}
 else if(k==="check")lnCheck(id);
 else if(k==="ext"){LNS.open=LNS.open===id?null:id;if(LNS.open)lnCopy(id);re()}
 else if(k==="copy")lnCopy(id);
 else if(k==="ans"){const t=($("#ln-ans-"+id)?.value||"").trim();if(!t)return;const p=lnParse(t);Object.assign(LN.e[id],{v:p.v||"?",n:p.n||t,src:"pasted AI answer",u:Date.now()});LNS.open=null;lnSave();lnSync(id);re()}
 else if(k==="del"){if(!LN.e[id])return;LN.e[id]={id,del:1,c:LN.e[id].c,u:Date.now()};lnSave();lnSync(id);re()}
 else if(k==="savekey"){LNAI.key=($("#ln-key")?.value||"").trim();LNAI.model=($("#ln-model")?.value||"").trim()||"gemini-2.5-flash";try{localStorage.setItem(LN_AI,JSON.stringify(LNAI))}catch{}re()}
 else if(k==="clearkey"){LNAI.key="";try{localStorage.setItem(LN_AI,JSON.stringify(LNAI))}catch{}re()}
},true);
