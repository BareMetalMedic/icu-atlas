/* Floor: shift essentials for a med-surg float nurse. When to escalate (rapid / Code SAT / Code Blue / phone / chat),
   IV push safety (ISMP) with label push rates, messaging the provider in Epic Secure Chat, the unit's equipment, and
   unit reference sheets. Hillcrest specifics come from the unit's posted sheets that Derek photographed; numbers that
   vary by hospital are labeled "typical" and the unit's policy always wins. Session-only state (FB). */
const FBX={call:null,msg:""};
const DMQ=q=>"https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query="+encodeURIComponent(q);
const FB_SRC={
 ismp:["ISMP Safe Practice Guidelines for Adult IV Push Medications","https://home.ecri.org/blogs/ismp-resources/safe-practice-guidelines-for-adult-iv-push-medications"],
 ismpHigh:["ISMP high-alert medications (acute care)","https://www.ismp.org/recommendations/high-alert-medications-acute-list"],
 rrt:["AHRQ PSNet: rapid response systems (typical calling criteria)","https://psnet.ahrq.gov/primer/rapid-response-systems"],
 aha:["AHA 2025 adult algorithms (cardiac arrest, bradycardia, tachycardia)","https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms"],
 stroke:["CDC: stroke signs and symptoms","https://www.cdc.gov/stroke/signs-symptoms/index.html"],
 zoll:["ZOLL R Series Operator's Guide (ALS)","https://www.manualslib.com/manual/1292710/Zoll-R-Series.html"],
 vs30:["Philips EarlyVue VS30 vital signs monitor","https://www.philips.co.uk/healthcare/product/HC863359"],
 iddsi:["IDDSI framework","https://iddsi.org/framework/"]};
const fbRefs=keys=>`<p class="fl-src">Sources: ${keys.map(k=>Array.isArray(k)?k:FB_SRC[k]).map(([t,u])=>u?`<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`:esc(t)).join(" · ")}. Your unit's policy and the provider's order always win.</p>`;
const fbCard=(h,body,cls="")=>`<div class="fl-card ${cls}"><h3>${h}</h3>${body}</div>`;
const fbList=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;

// ---------------------------------------------------------------- 1. When to call
// Answer key uses Hillcrest's escalation (operator for rapid/code, Code SAT for suspected stroke) and Hillcrest's
// Secure Chat rule (nothing urgent by chat). RRT thresholds are the common published ones, not Hillcrest's own sheet.
const FB_CALLS=[
 ["Secure Chat","chat"],["Phone the provider now","phone"],["Rapid response","rrt"],["Code SAT","sat"],["Code Blue","blue"]];
const FB_CASES=[
 {s:"POD 1 total knee. HR 136 and staying there, BP 86/52, pale and sweaty. He says he feels 'off'.",a:"rrt",why:"Two hard triggers at once (HR over 130, SBP under 90) plus a sick-looking patient. Don't chat this and don't wait on a callback: call the rapid at 7777, stay in the room, get a full set and a glucose."},
 {s:"You walk in and she's unresponsive. Not breathing, only gasping. No pulse you can find in 10 seconds.",a:"blue",why:"No pulse and no normal breathing is cardiac arrest. Call the code, start compressions, get the cart and the pads on. Gasping is not breathing."},
 {s:"0915: new left facial droop and slurred speech. Your aide saw him normal at 0840 when breakfast came.",a:"sat",why:"New focal deficit = Code SAT. Last known well is 0840, not when you found it. Check a fingerstick glucose right away (low sugar mimics stroke) and keep him NPO until a swallow screen."},
 {s:"AM labs: K 3.3 (3.6 yesterday). On IV furosemide, asymptomatic, sinus on tele, no replacement ordered.",a:"chat",why:"Non-urgent, needs an order. One clean Secure Chat: the number, the trend, why it's dropping, what's not ordered, and your ask (replacement, Mg level)."},
 {s:"SpO2 dropped to 86% on 4 L nasal cannula, RR 30, using accessory muscles. Was 94% on 2 L at noon.",a:"rrt",why:"SpO₂ under 92% on oxygen, an acute rise in O₂ need and RR over 28 are each Hillcrest rapid triggers. Sit him up, increase O2 per protocol, call the rapid. Then the provider."},
 {s:"Tele calls: new irregular rhythm, HR 118. You see AFib. BP 128/76, she feels fluttery but otherwise fine.",a:"phone",why:"New arrhythmia, stable. It needs the provider now (rate control, anticoagulation question, labs), so it's a phone call or page, not chat. Get a 12-lead. If she becomes unstable, that's a rapid."},
 {s:"The lab calls a critical: K 6.4. Patient asleep, vitals stable, tele unchanged from earlier.",a:"phone",why:"Hillcrest's critical potassium is over 6: read it back to the lab, then phone the provider within 30 minutes. Not a chat. Pull up the tele and look for peaked T waves or a widening QRS; if you see them or he's symptomatic, escalate to a rapid."},
 {s:"Your gut says he's going downhill. Grey, a little confused, vitals 'borderline' but nothing hits a number.",a:"rrt",why:"Hillcrest's rapid response policy lists 'concern or worry' as a criterion on its own, and anyone can call. Nobody gets in trouble for an early rapid; they get in trouble for the late one."},
 {s:"Case management asks if the patient can go home after lunch. You want to confirm today's plan with the hospitalist.",a:"chat",why:"Exactly what Secure Chat is for: non-urgent coordination and 'can you clarify today's plan?'"},
 {s:"New confusion after a fall in the bathroom. On apixaban. Hit his head on the sink. Vitals stable, no droop.",a:"rrt",why:"Acute change in mental status is a rapid trigger, and head trauma on an anticoagulant needs an urgent head CT. Glucose, neuro checks, keep him in bed, and make sure the team hears 'fall, head strike, on apixaban'. If he has focal stroke signs, your unit may run it as a Code SAT instead."},
 {"s": "The lab calls a critical sodium of 119 mEq/L. The patient is awake, conversing normally and hemodynamically stable. Yesterday sodium was 129.", "a": "phone", "why": "Call the provider now with the trend, neuro assessment, fluids and glucose. Confirm when to repeat sodium."},
 {"s": "An adult on a heparin infusion has a lab-reported critical anti-Xa. BP is 126/74, there is no visible bleeding and the sample came from the infusion lumen.", "a": "phone", "why": "Assess for bleeding, follow the UFH nomogram and phone the responsible team. Clarify a fresh draw without delaying the critical-result notification."},
 {"s": "Chest pressure has returned. The first hs-troponin was below the assay limit. BP is 128/78, the patient is alert and a 12-lead is being obtained.", "a": "phone", "why": "Call for urgent evaluation under the chest-pain pathway now. Give symptom onset and ECG findings as available. A first low troponin cannot clear the episode."},
 {"s": "After a GI bleed, the patient becomes pale and confused with BP 78/44 and a pulse of 124. The repeat Hgb is still pending.", "a": "rrt", "why": "Call rapid response at 7777. Stay with the patient, reassess perfusion and report bleeding, vitals and anticoagulants. The CBC can lag acute blood loss."},
 {"s": "A patient being treated for infection now has BP 82/48 and new confusion. Lactate fell from 4.1 to 2.8 mmol/L.", "a": "rrt", "why": "Escalate shock now. Give both lactates with their times, current BP, mentation, urine output and treatments received."},
 {"s": "Creatinine rose from 0.7 to 1.1 mg/dL in 24 hours and urine output has fallen. BP is stable and the patient is alert.", "a": "phone", "why": "Call with timed creatinine values, urine output, BP and potassium. A result inside a printed reference range can still meet AKI criteria."},
 {"s": "A stable adult has a known A1c of 8.1%, an active glucose plan and no new symptoms. You need to coordinate outpatient diabetes teaching before discharge tomorrow.", "a": "chat", "why": "Routine discharge coordination fits Secure Chat. Include the teaching need and expected discharge time."},
 {"s": "After an opioid dose, the patient has a pulse but is hard to arouse and breathing shallowly at 6/min. SpO₂ reads 94% on oxygen.", "a": "rrt", "why": "Call rapid response and support ventilation per the emergency protocol. Prepare ordered naloxone. Oxygen saturation does not measure CO₂ clearance."},
 {"s": "During a lab draw, the patient suddenly cannot lift the right arm and struggles to speak. Glucose is 108 mg/dL. Last known well was 12 minutes ago.", "a": "sat", "why": "Activate Code SAT immediately. Give last known well, focal findings, glucose and anticoagulant history."},
 {"s": "The lab calls a positive blood-culture Gram stain. The adult is alert with BP 124/70, and the next antibiotic dose is due in 2 hours.", "a": "phone", "why": "Phone the preliminary result now. Report draw site, sets positive, assessment and antibiotic timing. Track final identification and susceptibility."},
 {"s": "During a potassium result callback, you find the full-code patient unresponsive, gasping and without a definite pulse within 10 seconds.", "a": "blue", "why": "Push the Code Blue button or dial 7777, begin CPR and get the defibrillator. Relay the potassium result to the code team while resuscitation proceeds."},
 {"s": "A patient receiving chemotherapy has a temperature of 38.6°C and ANC 0.3 ×10³/µL. BP is 122/70 and mentation is baseline.", "a": "phone", "why": "Phone immediately and initiate the febrile-neutropenia pathway. Report the ANC, temperature, allergies and access. Escalate deterioration immediately."},
 {"s": "New slurred speech and left facial weakness persist after protocol treatment raised glucose from 48 to 96 mg/dL. The patient is awake.", "a": "sat", "why": "Activate Code SAT immediately for persistent focal deficits. Give last known well and both glucose values. Check glucose in parallel with stroke activation when stroke is suspected."},
 {"s": "A patient with COPD is newly somnolent, has a palpable pulse and barely moves air. ABG shows pH 7.23 and PaCO₂ 72 mmHg.", "a": "rrt", "why": "Call rapid response and support ventilation per protocol. Share baseline alertness, oxygen device, prior gas and recent sedatives."},
 {"s": "Phosphate replacement is complete, the ordered repeat was reviewed and the patient is stable. You need to coordinate routine nutrition teaching for tomorrow.", "a": "chat", "why": "Use Secure Chat for routine coordination. Include the teaching request and disposition plan."}];
function fbEscalate(){const C=FBX.call||(FBX.call={i:0,ans:null,right:0,n:0}),c=FB_CASES[C.i%FB_CASES.length],done=C.ans!=null,lab=k=>FB_CALLS.find(x=>x[1]===k)[0];
 return flBack("floor","Floor")+flHead("ESCALATION","When to call, and who","What to look for, using Hillcrest South's own criteria. Rapid response, Code Blue, Code S.A.T. and Sepsis Alert all go to 7777.")+
 fbCard(`${I("pulse",18)} Rapid response (7777): call when you see`,fbList([
  "<b>You, the patient or the family are worried</b>, even unsure. Anyone can call.",
  "<b>SBP</b> under 90 or over 200 · <b>DBP</b> under 40 or over 90.",
  "<b>HR</b> under 40 or over 130 · <b>RR</b> under 8 or over 28 · threatened airway.",
  "<b>SpO₂</b> under 92% on oxygen, or under 90% · acute change in O₂ need.",
  "<b>Acute change in mental status or LOC</b>; new, repeated or prolonged seizures.",
  "New or worsening <b>chest pain</b> or <b>shortness of breath</b>; acute or significant <b>bleeding</b>; acute significant pain.",
  "Not responding to treatment, or to sedation or pain meds the way they should."])+`<p class="fl-note">Hillcrest Rapid Response Team Policy. Before you call: assess, read the last progress note and the prior nurse's note, have code status, last vitals, MAR, allergies and labs with prior values ready. You keep the patient. <a href="#floor/policy">All Hillcrest quick sheets →</a></p>`,"fl-hold")+
 fbCard(`${I("brain",18)} Code S.A.T. (7777): sudden onset of`,fbList([
  "<b>B</b>alance loss or dizziness · <b>E</b>yes: double or blurred vision",
  "<b>F</b>ace droop · <b>A</b>rm weakness or numbness · <b>S</b>peech slurred or hard to understand · <b>T</b>errible sudden headache",
  "<b>Last known well</b> = last time seen symptom-free. Woke up with it? Last time they were awake and normal.",
  "Your job while the team comes (15 min): tell the charge nurse, HOB up, vitals and fingerstick glucose, <b>weigh the patient</b>, NPO until swallow screen, stay with them. The ICU charge nurse brings the tele-neuro cart and gives tenecteplase."]))+
 fbCard(`${I("activity",18)} Code Blue (button or 7777)`,fbList([
  "Unresponsive, not breathing (gasping counts), no pulse, or a prolonged seizure: press the Code Blue button at the head of the bed or dial 7777. Don't leave.",
  "Note the time, flatten the bed, pull the pillow, start compressions.",
  "Cart in: board under, wall O₂ to max on the bag-mask, ZOLL pads on (they monitor too), break the lock.",
  "You give SBAR, stay, get IV access, open the chart, and talk to the family. ICU charge leads; ICU nurse gives meds; RT has the airway; SDU nurse records."]),"fl-no")+
 fbCard(`${I("pulse",18)} Sepsis Alert (7777)`,fbList([
  "Screen every shift if infection is suspected. SIRS 2+: temp over 38.3 °C, HR over 90, RR over 20, WBC over 12,000 or under 4,000 or over 10% bands.",
  "Positive: start the sepsis protocol and call a Sepsis Alert at 7777. Worsening: rapid response.",
  "3 hours: lactate, cultures before antibiotics, antibiotics; 30 mL/kg if SBP under 90 or lactate 4+."]))+
 fbCard(`${I("clipboard",18)} Phone or chat?`,fbList([
  "<b>Chat</b> (Hillcrest rule): non-urgent only. Clarifying orders, updates, coordination, discharge planning, quick questions.",
  "<b>Phone or in person</b>: anything urgent, any critical value, a new arrhythmia, anything you'd want answered in the next few minutes.",
  "Sent a chat and no answer? Chat isn't guaranteed to be read. Call."]))+
 section("Drill: what do you call?",`${C.n?`${C.right}/${C.n} right this session · `:""}Case ${C.i%FB_CASES.length+1} of ${FB_CASES.length}`)+
 `<div class="fl-card fl-q"><p><b>${esc(c.s)}</b></p><div class="fl-opts">${FB_CALLS.map(([t,k])=>`<button class="fl-opt ${done?(k===c.a?"right":k===C.ans?"wrong":""):""}" data-fb="call" data-v="${k}" ${done?"disabled":""}>${esc(t)}</button>`).join("")}</div>
  ${done?`<div class="fl-why ${C.ans===c.a?"fl-ok":"fl-no"}"><b>${C.ans===c.a?"Right.":"Better: "+esc(lab(c.a))+"."}</b> ${esc(c.why)}</div><div class="fl-row"><button class="btn mint" data-fb="callNext">Next case ${I("arrow",15)}</button></div>`:""}</div>`+
 `<p class="fl-src">Source: Hillcrest Rapid Response Team, Code Blue, Stroke Team Roles and Sepsis policies.</p>`+fbRefs(["stroke","aha"])}

// ---------------------------------------------------------------- 2. IV push
// Rates are what each FDA label (or manufacturer label) says. Morphine: current US labels say "slowly"; the 4-5 min figure is from a Pfizer label.
const FB_PUSH=[
 ["Furosemide","Slowly over 1–2 min. High doses: no faster than 4 mg/min.","Too fast → ototoxicity (tinnitus, hearing loss). Watch BP, output, K and Mg.","furosemide injection"],
 ["Ondansetron","For adult postoperative nausea/vomiting prevention: 4 mg IV over at least 30 seconds, preferably 2–5 minutes. Check the indication and product label.","QT prolongation; check the QTc on tele patients and the K/Mg.","ondansetron injection","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=30107d6f-5128-484f-b713-65244a98dc67"],
 ["Pantoprazole","Reconstituted 40 mg in 10 mL NS, over at least 2 min (or a 15-min infusion).","Own line or flush before and after; it's incompatible with a lot.","pantoprazole sodium for injection"],
 ["Famotidine","Over at least 2 min. 10 mg/mL vials are diluted to 5–10 mL first; some 4 mg/mL products go undiluted. Read the vial you pulled.","Dose-adjust in renal impairment; confusion in the elderly.","famotidine injection","https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9710995d-b518-40ce-bc2b-8b5dcf002c31"],
 ["Metoclopramide","10 mg slowly over 1–2 min.","Too fast → a burst of anxiety and restlessness, then drowsiness. Watch for EPS.","metoclopramide injection"],
 ["Ketorolac","IV over no less than 15 seconds.","Check renal function, bleeding risk and age. Combined IV, IM and oral treatment must not exceed 5 days in adults.","ketorolac tromethamine injection","https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=43d07956-90ba-4e96-b265-aec03eced19b&type=pdf#page=26"],
 ["Hydromorphone","Slowly over at least 2–3 min.","High-alert. Sedation scale and RR before and after; naloxone available. Several times more potent than morphine, mg for mg: check the drug, not just the number.","hydromorphone hydrochloride injection"],
 ["Morphine","Slowly (Pfizer label: 4–5 min).","Peak CNS effect can take ~30 min IV, so pushing fast or stacking doses overdoses people. Sedation and RR.","morphine sulfate injection"],
 ["Naloxone","Post-op opioid sedation: 0.1–0.2 mg every 2–3 min to effect. Arrest or overdose: larger doses per protocol.","Titrate to breathing, not to wide awake: a full reversal brings back the pain and can cause withdrawal. It wears off before many opioids do; keep watching.","naloxone hydrochloride injection"],
 ["Lorazepam","No faster than 2 mg/min; dilute with an equal volume right before giving.","Respiratory depression, worse with opioids. Watch the IV site (irritant).","lorazepam injection"],
 ["Diphenhydramine","Slowly; drug references cap it at 25 mg/min.","Sedation, delirium in older adults, urinary retention.","diphenhydramine hydrochloride injection"],
 ["Labetalol","20 mg over 2 min; repeat doses per order.","BP and HR before each dose; hold for brady or heart block. Keep them lying down a while after.","labetalol hydrochloride injection"],
 ["Metoprolol","5 mg IV; label (early MI) gives 3 boluses about 2 min apart.","HR and BP before every dose; hold and call per parameters.","metoprolol tartrate injection"],
 ["Diltiazem","0.25 mg/kg actual body weight over 2 min.","Hypotension; avoid in decompensated HF, WPW, or with an IV beta blocker on board.","diltiazem hydrochloride injection"],
 ["Digoxin","Over 5 min or longer.","Apical pulse a full minute first; check K and renal function. Toxicity: nausea, vision changes, new arrhythmias.","digoxin injection"],
 ["Adenosine","Rapid push over 1–2 s, then an immediate rapid NS flush; closest port to the heart.","Expect a few seconds of pause or asystole and chest pressure. Patient on the monitor, ZOLL in the room.","adenosine injection"]];
function fbPush(){return flBack("floor","Floor")+flHead("IV PUSH","Pushing meds safely","The national standard is the ISMP Safe Practice Guidelines for Adult IV Push Medications (2015), plus each drug's FDA label for the rate. CDC, Mayo and the AMA don't publish an IV push standard; ISMP is what hospitals build policy on.")+
 fbCard(`${I("check",18)} Every push, every time`,fbList([
  "Ready-to-use syringe from pharmacy or the manufacturer whenever there is one.",
  "<b>Don't</b> draw a med out of a prefilled cartridge (Carpuject-type) into another syringe to push it.",
  "Dilute only when the label, published evidence or your policy says to. Diluting a ready-to-use med is a top source of errors.",
  "Prepare it right before you give it. Label any syringe that leaves your hand, even for a second.",
  "Check the line: flush with NS, look for blood return if the policy says so, no pain or swelling at the site.",
  "Push at the rate on the label or MAR, timed with a watch, not by feel. Then flush at the <b>same rate</b> so you don't bolus what's left in the tubing.",
  "Before: the vital signs the drug needs (HR/BP for cardiac meds, sedation and RR for opioids). After: recheck at peak effect."]),"fl-act")+
 fbCard(`${I("x",18)} Never IV push`,fbList([
  "<b>Potassium chloride.</b> Concentrated KCl IV push can stop the heart. It's infused, diluted, on a pump, at the ordered rate.",
  "<b>Promethazine</b> IV: boxed warning for severe tissue injury and gangrene; the label's preferred route is deep IM. Many hospitals restrict or ban it IV. Follow Hillcrest's policy.",
  "Anything the label says is IM only, or an infusion-only drug."]),"fl-no")+
 fbCard(`${I("target",18)} High-alert: independent double check when your policy requires`,fbList([
  "Insulin (IV), heparin boluses and drips, opioids and PCA, concentrated electrolytes, IV antiarrhythmics.",
  "The double check is a second nurse doing the math and the pump independently, not reading your screen back to you."]))+
 section("Common floor pushes","Rate from the label · what to watch")+
 `<div class="fl-card"><table class="fl-tbl"><thead><tr><th>Drug</th><th>How fast</th><th>Watch</th></tr></thead><tbody>${FB_PUSH.map(([d,r,w,q,url])=>`<tr><td><b><a href="${esc(url||DMQ(q))}" target="_blank" rel="noopener noreferrer">${esc(d)}</a></b></td><td>${esc(r)}</td><td>${esc(w)}</td></tr>`).join("")}</tbody></table>
 <p class="fl-note">Doses vary; these are rates and safety points. If the MAR shows a different rate, ask pharmacy which one is right before you push. Tap a drug for its FDA label.</p></div>`+
 fbRefs(["ismp","ismpHigh",["Pfizer morphine label (4–5 min)","https://labeling.pfizer.com/ShowLabeling.aspx?id=12859"]])}

// ---------------------------------------------------------------- 3. Messaging the provider
const FB_EX=[
 {bad:"Hi Dr. Smith, sorry to bother you, I'm the nurse for Mr. Jones in 412, I just wanted to let you know that his potassium came back and it's a little low today, it's 3.3, let me know what you want to do. Thanks!",
  good:"Rm 412 Jones: K 3.3 (3.6 yesterday). On furosemide 40 IV BID. Asymptomatic, SR on tele. No replacement ordered, no Mg today. Want K replacement and a Mg level?",
  why:"Problem and number first, the trend, the cause, what's missing, then a yes/no ask. No apology, no 'let me know'."},
 {bad:"Pt in 418 BP is high.",
  good:"Rm 418 Lee: BP 178/94, rechecked 176/92 manual. No headache, chest pain or neuro change. Home amlodipine not ordered here; no PRN. Resume home amlodipine or add a PRN?",
  why:"Two readings, the symptoms you checked (so they know it's urgency, not emergency), the likely cause, a concrete ask."},
 {bad:"Can you come see the patient in 409? Family has a lot of questions about everything.",
  good:"Rm 409 Patel: daughter (HCPOA) asking about the discharge plan and the new apixaban. Can you stop by after rounds, or give me a time I can tell her?",
  why:"Who, what about, and a specific ask with a time. They can answer it in one line."}];
function fbGrade(t){const s=t.trim(),w=s?s.split(/\s+/).length:0,first=s.split(/\n|\. /)[0]||"",r=[];
 const urgent=/(unresponsive|no pulse|chest pain|droop|slurred|stroke|sats? ?(in )?the 8|spo2 ?8\d|o2 ?8\d|seiz|bleeding a lot|hypotens|sbp ?[5-8]\d\b|unstable)/i.test(s);
 if(!s)return [];
 if(urgent)r.push(["bad","This sounds urgent. Hillcrest's rule: nothing urgent by Secure Chat. Phone the provider, or call a rapid/Code SAT at 7777."]);
 r.push(/\b(rm|room|bed)\b|\b\d{3}[a-z]?\b/i.test(first)?["good","Opens with the room/patient."]:["bad","Start with the room and patient so they open the right chart."]);
 r.push(/\d/.test(s)?["good","Has the numbers."]:["bad","Give the actual value (and the last one, for a trend)."]);
 r.push(/\b(gave|given|held|holding|checked|rechecked|repeat(ed)?|placed|sent|drew|started|stopped|on tele|asymptomatic|no (pain|sob|symptoms|change))\b/i.test(s)?["good","Says what you checked or did."]:["bad","Add what you already checked or did (symptoms, recheck, what's ordered or not)."]);
 r.push(/\?|\b(ok to|okay to|can we|could you|want|would you|please (order|add|consider))\b/i.test(s)?["good","Ends in a clear ask."]:["bad","End with a specific question they can answer yes/no or with an order."]);
 r.push(w>70?["bad",`${w} words. Cut to the facts that change their decision (aim under ~50).`]:w<12?["bad","Too thin to act on without a callback."]:["good",`${w} words. Tight.`]);
 if(/\b(sorry|just wanted|let me know|thanks so much|bother)\b/i.test(s))r.push(["bad","Drop the apology and 'let me know'. It reads as unsure and makes them ask what you want."]);
 return r}
function fbChat(){const g=fbGrade(FBX.msg);
 return flBack("floor","Floor")+flHead("COMMUNICATION","Messaging the provider","How to sound like the nurse they trust: short, complete, and ending in a clear ask. Built on Hillcrest's posted Epic Secure Chat rules.")+
 fbCard(`${I("check",18)} The shape`,`<ol style="margin:0;padding-left:20px;line-height:1.7"><li><b>Room + name: the problem and the number</b>, in the first line.</li><li><b>Trend and context</b> that changes the decision (yesterday's value, the drug causing it, symptoms or none).</li><li><b>What you did / what's ordered or missing.</b></li><li><b>The ask</b>, as a question they can answer with yes, no or an order.</li></ol><p class="fl-note">Attach the chart. Look at orders, notes, allergies and recent labs before you send, so you don't ask what's already there. Then set a time to recheck and close the loop. That follow-through is what gets you labeled a good nurse.</p>`,"fl-act")+
 fbCard(`${I("clipboard",18)} Hillcrest's rules (posted sheet)`,fbList([
  "<b>Use chat for</b>: non-urgent care (clarifying orders, updates, discharge planning), quick questions and follow-ups, coordinating with case management, therapy, pharmacy, and operational stuff (transport, consults, beds).",
  "<b>Don't use it for</b>: emergencies or urgent issues (phone or emergency procedures), complex clinical decision-making, non-work chat, discipline or gossip, PHI to anyone not caring for the patient.",
  "Messages are auditable and discoverable. Right patient, right recipient, minimum necessary.",
  "Chat doesn't replace charting. If care changes because of a chat, document it.",
  "Not guaranteed to be read right away. If it becomes urgent, call or go in person."]))+
 fbCard(`${I("users",18)} Wound care team`,`<p>Message the whole team at <b>HHS IP WOUND</b> in Epic Chat. Their note: they prefer it because everyone sees it. A second wound consult order doesn't notify them (Epic only alerts on the first), so always follow a consult with a message or call.</p>`)+
 section("Bad → better","Same facts, half the words, and a question they can answer")+
 FB_EX.map(e=>`<div class="fl-card"><p class="fl-fb bad"><b>Before:</b> ${esc(e.bad)}</p><p class="fl-fb good"><b>Better:</b> ${esc(e.good)}</p><p class="fl-note">${esc(e.why)}</p></div>`).join("")+
 section("Practice","Write one from a real situation (no real names). It checks the shape, not the medicine.")+
 `<div class="fl-card fl-q"><textarea id="fb-msg" rows="4" style="width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px" placeholder="Rm 412 …">${esc(FBX.msg)}</textarea>
  <div class="fl-row"><button class="btn mint" data-fb="grade">Check it</button><button class="soft" data-fb="clear">Clear</button></div>
  ${g.length?`<div id="fb-grade">${g.map(([k,t])=>`<p class="fl-fb ${k}">${k==="good"?"✓":"✗"} ${esc(t)}</p>`).join("")}</div>`:""}</div>`+
 fbRefs([["Hillcrest Hospital South Epic Secure Chat sheet (posted on the unit)",""],["Texas Children's: Secure Chat best practices","https://texaschildrensnews.org/epic-secure-chat-enhances-care/"]])}

// ---------------------------------------------------------------- 4. Your unit's equipment
function fbGear(){return flBack("floor","Floor")+flHead("EQUIPMENT","What's on your floor","The machines you'll touch at Hillcrest South, with the steps that matter. Ask the charge nurse for a 2-minute walkthrough of the cart once; it sticks.")+
 fbCard(`${I("pulse",18)} ZOLL R Series (crash cart defibrillator)`,`<dl class="fl-crit">
  <dt>Dial</dt><dd>Gray <b>MONITOR</b>, red <b>DEFIB</b>, green <b>PACER</b>. Pads on first, then the dial.</dd>
  <dt>Defib</dt><dd><b>1</b> Energy select → <b>2</b> Charge → clear everyone → <b>3</b> Shock. Energy: whatever your protocol says (AHA: the manufacturer's recommended biphasic dose; if unknown, the maximum).</dd>
  <dt>AED mode</dt><dd>In DEFIB, the yellow <b>ANALYZE</b> button runs the rhythm analysis and tells you if a shock is advised.</dd>
  <dt>Cardioversion</dt><dd>DEFIB → press the <b>Sync On/Off</b> softkey → confirm the screen says <b>SYNC</b> and a marker sits on every R wave → select energy → Charge → press and <b>hold</b> Shock until it fires. No SYNC on the screen = don't cardiovert. ANALYZE is locked out while in Sync.</dd>
  <dt>Pacing</dt><dd>PACER → set <b>RATE</b> (ppm) → turn <b>OUTPUT</b> (mA) up until every spike is followed by a wide QRS <i>and</i> you feel a pulse (femoral is easiest). Hold the <b>4:1</b> button to see the underlying rhythm (it paces at a quarter of the rate while held). The patient needs pain control and sedation.</dd>
  <dt>Other keys</dt><dd><b>Alarm Suspend</b> silences for a short period (90 s on the configuration in ZOLL's quick guide). <b>Recorder</b> prints a strip.</dd>
  <dt>Lights</dt><dd>The green battery and plug icons and the checkmark window tell you it passed its self-test and is charged. Not green? Tell the charge nurse.</dd></dl>`,"fl-hold")+
 fbCard(`${I("pulse",18)} ZOLL E Series`,`<p>Older ZOLL platform with the same idea: a mode dial and the numbered 1-2-3 path to a shock, with sync and pacing on the same principles. The layout differs a little from the R Series, so look at the actual cart on your unit once with the charge nurse rather than trusting this.</p>`)+
 fbCard(`${I("activity",18)} Philips PageWriter TC70 (12-lead)`,`<dl class="fl-crit">
  <dt>Patient ID</dt><dd>Use the <b>medical record number</b>, not the 1000# (your unit's sticker).</dd>
  <dt>Leads</dt><dd>Limb leads on the limbs. V1 4th intercostal space right of the sternum, V2 4th left of the sternum, V4 5th space midclavicular, V3 halfway between V2 and V4, V5 same level as V4 at the anterior axillary line, V6 same level at the midaxillary line.</dd>
  <dt>Get it</dt><dd>Patient flat and still, arms relaxed → <b>ECG</b> button → check the tracing is clean before you leave.</dd>
  <dt>Transmit</dt><dd>Every EKG gets <b>transmitted</b> when you're done (red sign on the machine). Untransmitted means nobody reads it.</dd>
  <dt>Critical</dt><dd>If the printout says <b>complete heart block, heart rate &gt;120, acute MI or acute ischemia</b>, contact the <b>charge nurse and house supervisor</b>, especially if the patient has chest pain. Then the provider.</dd></dl>`)+
 fbCard(`${I("activity",18)} 12-lead chest electrodes`,`<svg viewBox="0 0 320 250" role="img" aria-label="Chest electrode placement V1 to V6" style="width:100%;max-width:380px;display:block;margin:auto"><g font-family="system-ui,sans-serif" font-size="10" fill="#192c3e"><path d="M70 18 Q160 0 250 18 L290 232 H30 Z" fill="#f5f7f8" stroke="#9aa9b3"/><line x1="160" y1="28" x2="160" y2="132" stroke="#c9d6da" stroke-width="10" stroke-linecap="round"/><text x="140" y="16" fill="#5c6d79">sternum</text><line x1="208" y1="50" x2="208" y2="218" stroke="#83e1cd" stroke-dasharray="4 3"/><line x1="244" y1="60" x2="244" y2="218" stroke="#83e1cd" stroke-dasharray="4 3"/><line x1="268" y1="70" x2="268" y2="218" stroke="#83e1cd" stroke-dasharray="4 3"/><text x="178" y="230" fill="#087568">MCL</text><text x="226" y="244" fill="#087568">ant. axillary</text><text x="258" y="230" fill="#087568">mid-ax</text>${[["V1",146,112],["V2",174,112],["V3",191,126],["V4",208,140],["V5",244,140],["V6",268,140]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#087568"/><text x="${x-6.5}" y="${y+3.5}" fill="#fff" font-size="8" font-weight="700">${t}</text>`).join("")}<text x="36" y="110" fill="#5c6d79">patient's right</text><text x="112" y="104" fill="#5c6d79" font-size="9">4th ICS</text><text x="216" y="158" fill="#5c6d79" font-size="9">5th ICS level</text></g></svg><p class="fl-note">Facing the patient: V1 and V2 sit either side of the sternum at the 4th intercostal space; V4 at the 5th space midclavicular; V3 halfway between V2 and V4; V5 and V6 level with V4 at the anterior and mid-axillary lines. Find the 4th space from the angle of Louis (2nd rib) and count down.</p>`)+
 fbCard(`${I("device",18)} Philips EarlyVue VS30 (vital signs)`,`<p>Spot-check vitals machine (NIBP, SpO2, temp, RR you enter or measure) that sends to Epic and calculates an <b>Early Warning Score</b> automatically. A rising score is the machine telling you what the rapid response criteria tell you: go look, recheck, and escalate per the score's policy. Confirm the patient on the screen before you send, or the vitals land in someone else's chart.</p>`)+
 fbCard(`${I("wave",18)} Philips IntelliVue MX40 (wearable tele)`,`<p>The patient-worn telemetry box that sends ECG (and SpO₂ if connected) to Hillcrest's central monitoring room. Leads-off and battery messages are equipment problems (INOPs), not rhythms: while they're up nobody is watching that patient.</p><p><b>IntelliVue alarm colors:</b> red = high priority (life-threatening), yellow = medium, light blue/cyan = INOP (technical problem).</p><p><b>Standby is a trap.</b> Philips issued a field safety notice: an MX40 in Standby is not monitoring, and with an infinite Standby it won't come back until someone ends Standby (or a low-battery INOP fires). Hillcrest also needs an order to take tele off, even for a shower.</p><p><b>Hillcrest rules:</b> two identifiers and a bedside call to the monitor room when you place the box; answer their calls within 5 minutes; document box number, PR, QRS, QT and rhythm every 12 hours. <button class="textbtn" data-go="floor/policy">Telemetry quick sheet</button> · <button class="textbtn" data-go="floor/tele">Rhythm trainer</button></p>`)+
 fbCard(`${I("drop",18)} BioButton (wearable)`,`<p>Trends <b>resting respiratory rate, resting heart rate and skin temperature</b> continuously. It is not tele: no rhythm, no BP, no SpO2. A notification means go assess, not that the button diagnosed something.</p>`)+
 fbRefs(["zoll",["ZOLL R Series quick reference (pacing, sync)","https://legacy.zoll.com/-/media/public-site/products/r-series-defibrillators/9650-1001-01-sf_g.ashx"],"vs30",["Philips: IntelliVue MX40 field safety notice on Standby mode (2023)","https://laegemiddelstyrelsen.dk/da/udstyr/sikkerhedsmeddelelser/2023/06/~/media/32A97363A99040A086E33158755DC765.ashx"],["Philips IntelliVue MX400–800 quick guide (alarm levels)","https://www.philips.cl/c-dam/b2bhc/master/Specialties/covid/MX400-800_Quick%20Start_453564859801.pdf"],["Medtronic: BioButton","https://www.medtronic.com/en-us/healthcare-professionals/products/patient-monitoring/remote-patient-monitoring/intelligent-patient-monitors/biobutton-multi-parameter-wearable.html"],"aha"])}

// ---------------------------------------------------------------- 5. Unit reference sheets
const FB_SWABS=[["Flu/COVID rapid combo","Both nasal walls","Foam-tipped applicator","Droplet + enhanced droplet"],["Flu A/B","Both nasal walls","Foam-tipped applicator","Droplet"],["COVID PCR","Upper respiratory (nasopharyngeal)","Flocked flexible mini-tip NP swab","Enhanced droplet"],["Respiratory virus panel","Upper respiratory (nasopharyngeal)","Flocked flexible mini-tip NP swab","Contact + droplet"],["RSV","Upper respiratory (nasopharyngeal)","Flocked flexible mini-tip NP swab","Contact + droplet"],["Strep throat","Back of throat on the tonsils, avoid the tongue","Culture swab","Droplet"]];
const FB_IDDSI=[["0","Thin","Drink"],["1","Slightly thick","Drink"],["2","Mildly thick","Drink"],["3","Moderately thick / Liquidised","Drink or food"],["4","Extremely thick / Pureed","Drink or food"],["5","Minced & moist","Food"],["6","Soft & bite-sized","Food"],["7","Regular (or Easy to chew)","Food"]];
function fbRef(){return flBack("floor","Floor")+flHead("UNIT REFERENCE","Posted on the unit","The sheets on Hillcrest's walls, in your pocket.")+
 fbCard(`${I("flask",18)} Respiratory swabs: which swab, which isolation`,`<table class="fl-tbl"><thead><tr><th>Test</th><th>Collect from</th><th>Swab</th><th>Isolation</th></tr></thead><tbody>${FB_SWABS.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<td><b>${esc(c)}</b></td>`).join("")}</tr>`).join("")}</tbody></table><p class="fl-note">From the unit's sheet dated February 2025. The NP swabs look alike; the label on the package is what tells you which test.</p>`)+
 fbCard(`${I("drop",18)} IDDSI diet levels (dysphagia)`,`<table class="fl-tbl"><thead><tr><th>Level</th><th>Name</th><th>For</th></tr></thead><tbody>${FB_IDDSI.map(([n,t,f])=>`<tr><td><b>${n}</b></td><td>${esc(t)}</td><td>${esc(f)}</td></tr>`).join("")}</tbody></table><p class="fl-note">Drinks run 0–4, foods 3–7; levels 3 and 4 overlap. Match the tray and the thickener to the order every time, and nothing by mouth until a swallow screen after a suspected stroke.</p>`)+
 fbRefs(["iddsi"])}

const FB_PAGES={esc:fbEscalate,push:fbPush,chat:fbChat,gear:fbGear,ref:fbRef};
const FB_TOOLS=[["Hillcrest policies","RRT, codes, stroke/TNK, sepsis, criticals, tele, blood, falls, restraints","clipboard","floor/policy"],["First hour","Sort a 5-patient assignment","users","floor/shift"],["Drip math","Infusion rates, worked answers","target","floor/drip"],["IV pump","Primary, piggyback, concurrent, alarms","drop","floor/pump"],["Labs reader","Adult labs with Hillcrest critical values, calls and rechecks","flask","floor/labs"],["When to call","Rapid, Code SAT, Code Blue, phone vs chat, 25-case drill","pulse","floor/esc"],["Messaging the provider","Hillcrest chat rules, the 4-part message, practice grader","clipboard","floor/chat"],["IV push safety","ISMP rules, label push rates for 16 floor meds","drop","floor/push"],["Your unit's equipment","ZOLL R/E Series, PageWriter TC70, VS30, MX40, BioButton","device","floor/gear"],["Unit reference","Swabs and isolation, IDDSI diet levels","flask","floor/ref"]];
const fbToolsHTML=()=>`<div class="fl-tools">${FB_TOOLS.map(t=>tool(...t)).join("")}</div>`;

document.addEventListener("click",e=>{const b=e.target.closest("[data-fb]");if(!b||b.disabled)return;const k=b.dataset.fb,rer=()=>{const y=scrollY;render();scrollTo(0,y)};
 if(k==="call"){const C=FBX.call,c=FB_CASES[C.i%FB_CASES.length];C.ans=b.dataset.v;C.n++;if(C.ans===c.a)C.right++;rer();return}
 if(k==="callNext"){FBX.call.i++;FBX.call.ans=null;rer();return}
 if(k==="grade"){FBX.msg=document.getElementById("fb-msg")?.value||"";rer();document.getElementById("fb-grade")?.scrollIntoView({block:"nearest"});return}
 if(k==="clear"){FBX.msg="";rer();return}});
