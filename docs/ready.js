/* Floor ready (moved here from Level Up's Brain tab, 2026-12-10): the med-surg float checklist. Watch, do it,
   check it off. Saved on this device. Signed in with Google (the same account as Level Up), every check syncs to
   users/{uid}/icu/main in Level Up's Firebase project, and Level Up pays the XP (each item once, the first day
   it was checked anywhere). Needs baremetalmedic.github.io in Firebase Authentication → Authorized domains. */
const RD_KEY="icu-ready-v1",RD_DAY=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
let RD={floor:{}};try{const x=JSON.parse(localStorage.getItem(RD_KEY));if(x&&x.floor&&typeof x.floor==="object")RD=x}catch{}
const rdSave=()=>{try{localStorage.setItem(RD_KEY,JSON.stringify(RD))}catch{}};
const rdOn=id=>!!RD.floor[id]?.d;
// Level Up's public web config (the same values its hosting serves at /__/firebase/init.json).
const RD_FB={apiKey:"AIzaSyBtWBJZL165yltq8_eh9iWOfe35jYOtzAk",authDomain:"level-up-91a2d.firebaseapp.com",projectId:"level-up-91a2d",storageBucket:"level-up-91a2d.firebasestorage.app",messagingSenderId:"481816127566",appId:"1:481816127566:web:33bdc9566ea166d665fb1f"};
const RD_SDK="https://www.gstatic.com/firebasejs/10.12.2/";
const RDS={state:"loading",user:null,m:null,auth:null,db:null,err:"",unsub:null};
function rdRerender(){if(typeof path!=="undefined"&&path.split("/")[0]==="ready")render()}
function rdFail(e){RDS.err=(e&&(e.code||e.message))||String(e);if(/unauthorized-domain/.test(RDS.err))RDS.err="This site isn't on Level Up's Firebase allowed list yet. In the Firebase console: Authentication → Settings → Authorized domains → add baremetalmedic.github.io.";RDS.state=RDS.user?"error":"signedout";rdRerender()}
async function rdInit(){
 try{
  const [appM,authM,fsM]=await Promise.all([import(RD_SDK+"firebase-app.js"),import(RD_SDK+"firebase-auth.js"),import(RD_SDK+"firebase-firestore.js")]);
  const app=appM.getApps().find(a=>a.name==="lvlup")||appM.initializeApp(RD_FB,"lvlup");
  RDS.m={authM,fsM};RDS.auth=authM.getAuth(app);RDS.db=fsM.getFirestore(app);
  authM.onAuthStateChanged(RDS.auth,u=>{
   if(RDS.unsub){try{RDS.unsub()}catch{}RDS.unsub=null}
   RDS.user=u;RDS.err="";
   if(!u){RDS.state="signedout";rdRerender();return}
   RDS.state="syncing";rdRerender();
   const ref=fsM.doc(RDS.db,"users",u.uid,"icu","main");
   RDS.unsub=fsM.onSnapshot(ref,s=>{
    const remote=(s.exists()&&s.data().floor)||{},up={};
    for(const [k,v] of Object.entries(remote))RD.floor[k]=v;            // the cloud wins for anything it has
    for(const [k,v] of Object.entries(RD.floor))if(!(k in remote)&&v)up[k]=v; // this device's checks it hasn't seen
    rdSave();
    if(Object.keys(up).length)fsM.setDoc(ref,{floor:up},{merge:true}).catch(rdFail);
    RDS.state=s.metadata.fromCache?"syncing":"synced";rdRerender();
   },rdFail);
  });
 }catch(e){RDS.state="offline";RDS.err="Couldn't load sign-in. Checks are saved on this device and sync next time.";rdRerender()}
}
async function rdSignIn(){
 if(!RDS.m)return;const {GoogleAuthProvider,signInWithPopup}=RDS.m.authM;
 try{await signInWithPopup(RDS.auth,new GoogleAuthProvider())}catch(e){rdFail(e)}
}
function rdToggle(id){
 const on=!rdOn(id);RD.floor[id]=on?{d:RD_DAY(),t:Date.now()}:null;rdSave();
 if(RDS.user&&RDS.m){const {doc,setDoc}=RDS.m.fsM;setDoc(doc(RDS.db,"users",RDS.user.uid,"icu","main"),{floor:{[id]:RD.floor[id]}},{merge:true}).catch(rdFail)}
 announce(on?"Checked off. Level Up pays it once.":"Unchecked.");render();
}
function readyPage(){
 const n=READY_ITEMS.filter(i=>rdOn(i.id)).length,first=READY.find(g=>g.items.some(i=>!rdOn(i.id)))?.id;
 const st={loading:"Connecting…",signedout:"Not signed in: saved on this device only",syncing:"Syncing with Level Up…",synced:"Synced with Level Up",offline:"Offline: saved on this device",error:"Sync problem"}[RDS.state]||"";
 const sync=`<div class="panel rd-sync"><div class="between"><b>${RDS.user?esc(RDS.user.email||"Signed in"):"Level Up sync"}</b><span class="pill ${RDS.state==="synced"?"t3":""}">${esc(st)}</span></div>${RDS.user?"":`<p>Sign in with the same Google account as Level Up. Your checks then show in Level Up's Brain tab and pay XP there.</p><button class="btn" data-rd-signin="1">Sign in with Google</button>`}${RDS.err?`<p class="quiet">${esc(RDS.err)}</p>`:""}</div>`;
 const link=v=>`<a class="ref" href="${esc(v.u)}" target="_blank" rel="noopener noreferrer">${I("play",13)} ${esc(v.n)}${v.direct?"":" <small>(YouTube search)</small>"}</a>`;
 const item=i=>`<div class="rd-i ${rdOn(i.id)?"on":""}"><button class="rd-box" data-rd="${i.id}" aria-pressed="${rdOn(i.id)}" aria-label="${rdOn(i.id)?"Uncheck":"Check off"}: ${esc(i.t)}">${rdOn(i.id)?I("check",16):""}</button><div class="rd-t"><b>${esc(i.t)}</b> <span class="quiet">+${i.x} XP${rdOn(i.id)?` · ${esc(RD.floor[i.id].d)}`:""}</span><p>${esc(i.why)}</p>${i.v?`<div class="refs">${i.v.map(link).join("")}</div>`:""}</div></div>`;
 const grp=g=>{const d=g.items.filter(i=>rdOn(i.id)).length;return `<details class="panel rd-g" ${g.id===first?"open":""}><summary><b>${esc(g.name)}</b><span class="pill">${d}/${g.items.length}</span></summary>${g.items.map(item).join("")}</details>`};
 return head("BEDSIDE CHECKLIST","Floor ready","The med-surg float checklist: watch it, do it, check it off. Moved here from Level Up; your old checks came with it.")+
  `<div class="panel"><div class="between"><b>${n} of ${READY_ITEMS.length} done</b><span class="pill">${READY_ITEMS.reduce((a,i)=>a+i.x,0)} XP total</span></div><div class="meter" style="margin:12px 0"><i style="width:${100*n/READY_ITEMS.length}%"></i></div><p class="quiet">Videos were picked for how nurses rate the teaching. A plain link opens the video or page; "YouTube search" opens a search for that exact title and channel.</p></div>`+sync+READY.map(grp).join("");
}
PATH_PAGES.ready=()=>readyPage();
NAV.push(["ready","check","Floor ready"]);
document.addEventListener("click",e=>{const b=e.target.closest("[data-rd],[data-rd-signin]");if(!b)return;e.preventDefault();e.stopPropagation();if(b.dataset.rdSignin)rdSignIn();else rdToggle(b.dataset.rd)},true);
rdInit();
