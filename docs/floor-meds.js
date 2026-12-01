/* Floor: cardiac-floor medication cards. Adult dosing as written in the FDA label or AHA 2025 algorithms; hold and call
   parameters are the common defaults: the provider's order and unit policy always win. Each card ends in one retrieval
   question. Sources are linked on every card. */
const DM=q=>"https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query="+encodeURIComponent(q);
const AHA_ALG="https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms",ISMP="https://www.ismp.org/recommendations/high-alert-medications-acute-list";
const FM_MEDS=[
 {id:"ntg",name:"Nitroglycerin",cls:"Nitrate (venodilator > arterial dilator)",tags:["chest pain","HF"],
  how:"Releases nitric oxide in vascular smooth muscle → cGMP → relaxation. Mostly venous: preload falls, the heart fills less, wall tension and oxygen demand drop. Also dilates coronary arteries and relieves spasm.",
  dose:["SL tablet or spray: 0.4 mg every 5 min, up to 3 doses for angina; check BP before each.","Ointment 2%: dosed in inches on the dose-measuring paper (each inch ≈ 15 mg). Spread thin on a hairless area, cover; do not rub in.","IV infusion: titrated by order (mcg/min) for ACS or acute HF; glass bottle or non-PVC tubing per product."],
  hold:"Hold and call for SBP < 90 (or per order), HR < 50 or > 100 with symptoms, suspected RV infarct (inferior STEMI), or any PDE-5 inhibitor use: sildenafil or vardenafil in the last 24 h, tadalafil in the last 48 h.",
  monitor:["BP before and 5 min after each dose","Pain score with each dose","Headache (expected, treat with acetaminophen)"],
  watch:["Hypotension, reflex tachycardia","Headache, flushing","Tolerance with continuous use: paste and patches need a nitrate-free interval (often 10–12 h, typically overnight)"],
  antidote:"None. Stop it, lay the patient flat, legs up, fluids per order.",
  pearls:["Paste: wear gloves, remove the old dose and wipe the skin before the new one, rotate sites, date and time the paper.","Remove paste or patch before defibrillation or cardioversion pads go on near it.","Chest pain not relieved after the first SL dose on the floor: call the provider and get a 12-lead; it may be ACS."],
  q:"Your patient on nitro paste says he took tadalafil yesterday evening. Next dose is due. What do you do?",opts:["Give it; tadalafil only matters within 24 h","Hold and call the provider: tadalafil within 48 h","Give half an inch instead"],a:1,why:"Tadalafil lasts long: nitrates are contraindicated within 48 h (24 h for sildenafil/vardenafil). The combination can cause profound hypotension.",
  src:[["FDA label: Nitroglycerin ointment",DM("nitroglycerin ointment")],["FDA label: Nitroglycerin sublingual",DM("nitroglycerin sublingual")]]},
 {id:"metop",name:"Metoprolol (tartrate, succinate)",cls:"Cardioselective beta-1 blocker",tags:["AFib","HF","ACS","HTN"],
  how:"Blocks beta-1 receptors in the SA node, AV node and myocardium: slower rate, slower AV conduction, less contractility, lower oxygen demand. Fewer catecholamine-driven arrhythmias.",
  dose:["Tartrate PO: twice daily (immediate release). Succinate PO: once daily (extended release, HF). Not interchangeable mg for mg in timing.","IV (tartrate): 5 mg slow IV push over 1–2 min, repeat every 5 min to 3 doses (label, early MI); rate control per order."],
  hold:"Hold and call for HR < 60 or SBP < 100 (or the parameters on the order), new heart block, wheezing, or signs of acute decompensated HF.",
  monitor:["Apical HR and BP right before every dose; recheck after IV","PR interval on tele","Glucose in diabetics (masks tachycardia of hypoglycemia)"],
  watch:["Bradycardia, AV block, hypotension","Bronchospasm in asthma or COPD","Fatigue, dizziness","Do not stop abruptly: rebound tachycardia and angina"],
  antidote:"Severe overdose: atropine for bradycardia, glucagon IV, vasopressors and pacing per provider.",
  pearls:["A missed home beta blocker is a classic cause of post-op AFib with RVR or rebound tachycardia.","Succinate (Toprol-XL) tablets can be split on the score but not crushed or chewed."],
  q:"Pre-dose check before metoprolol tartrate 25 mg PO: HR 54, BP 112/70, asymptomatic. Order has no parameters. Best action?",opts:["Give it; he's asymptomatic","Hold, document, and notify the provider","Give it and recheck in an hour"],a:1,why:"Without parameters, use the default: hold for HR < 60 and notify. The provider may still want it given, but that's their call to make knowingly.",
  src:[["FDA label: Metoprolol tartrate",DM("metoprolol tartrate")],["FDA label: Metoprolol succinate",DM("metoprolol succinate")]]},
 {id:"dilt",name:"Diltiazem IV",cls:"Non-dihydropyridine calcium channel blocker",tags:["AFib","flutter"],
  how:"Blocks L-type calcium channels in the AV node and myocardium: slows AV conduction (rate control in AFib/flutter) and lowers contractility. Also dilates arteries, so BP falls.",
  dose:["Bolus: 0.25 mg/kg actual body weight over 2 min (typical 20 mg). If not enough after 15 min: 0.35 mg/kg over 2 min (typical 25 mg).","Infusion: 10 mg/h (some patients respond to 5 mg/h), titrate in 5 mg/h steps up to 15 mg/h. Infusions over 24 h are not recommended by the label."],
  hold:"Do not give and call for SBP < 90 (or per order), signs of shock, sick sinus or 2nd/3rd-degree block without a pacemaker, AFib with WPW (pre-excitation), wide-complex tachycardia, IV beta blocker within a few hours, or decompensated HF with reduced EF.",
  monitor:["BP and HR before, then about every 5 min for 15 min after a bolus, then per order","Continuous tele","Signs of HF: crackles, SpO2"],
  watch:["Hypotension (most common)","Bradycardia, AV block","Worsening heart failure"],
  antidote:"Calcium (gluconate or chloride) IV, fluids, vasopressors per provider.",
  pearls:["Check the BP yourself right before you push; a 2-hour-old BP doesn't count.","Rate control isn't rhythm control: the patient is still in AFib, so anticoagulation is still a question for the provider."],
  q:"AFib RVR, 82 kg, BP 118/74. Order: diltiazem 0.25 mg/kg IV. What do you draw up and how do you give it?",opts:["20.5 mg IV push over 2 min","20.5 mg rapid push with a flush","25 mg over 15 min"],a:0,why:"0.25 × 82 = 20.5 mg, given over 2 minutes per label. Recheck BP and HR in 5 minutes; a second bolus (0.35 mg/kg) comes no sooner than 15 minutes.",
  src:[["FDA label: Diltiazem injection",DM("diltiazem hydrochloride injection")],["AHA 2025 Adult Tachyarrhythmia algorithm",AHA_ALG]]},
 {id:"amio",name:"Amiodarone",cls:"Class III antiarrhythmic (also blocks Na, Ca and beta)",tags:["VT","AFib"],
  how:"Blocks potassium channels: prolongs repolarization and the refractory period, so re-entry circuits can't keep cycling. Also slows the SA and AV nodes.",
  dose:["Stable VT (AHA): 150 mg IV over 10 min, repeat as needed if VT recurs, then 1 mg/min for 6 h.","Label infusion: 150 mg over 10 min, then 1 mg/min × 6 h, then 0.5 mg/min × 18 h.","Pulseless VF/VT: 300 mg IV push, then 150 mg (cardiac arrest algorithm)."],
  hold:"Call for HR < 60, new AV block, SBP < 90, QTc rising past the provider's limit (often > 500 ms).",
  monitor:["Tele: HR, PR, QTc","BP (IV hypotension)","IV site: phlebitis (concentrations > 2 mg/mL need a central line for infusions > 1 h)","Long-term: thyroid, liver, lungs, eyes"],
  watch:["Hypotension and bradycardia (IV)","QT prolongation, torsades","Phlebitis","Interactions: raises warfarin INR and digoxin levels"],
  antidote:"None specific. Supportive care; magnesium for torsades.",
  pearls:["Use the in-line filter and tubing your product and pharmacy specify.","Expect the provider to cut warfarin and digoxin doses when amio starts."],
  q:"Amiodarone 1 mg/min is running peripherally. The IV site is red, warm and tender along the vein. Next step?",opts:["Slow the rate to 0.5 mg/min","Stop the infusion at that site, assess, restart elsewhere and notify","Apply a warm pack and continue"],a:1,why:"Amiodarone is a vesicant-like irritant. Stop at the site, follow your extravasation/phlebitis policy, re-site (larger vein or central line) and tell the provider.",
  src:[["FDA label: Amiodarone injection",DM("amiodarone hydrochloride injection")],["AHA 2025 Adult Tachyarrhythmia algorithm",AHA_ALG]]},
 {id:"dig",name:"Digoxin",cls:"Cardiac glycoside",tags:["AFib","HF"],
  how:"Blocks the Na⁺/K⁺-ATPase pump: more calcium in heart muscle cells (stronger squeeze) and more vagal tone at the AV node (slower ventricular rate in AFib).",
  dose:["Maintenance commonly 0.125–0.25 mg PO daily, adjusted for kidney function, age and level.","Loading doses are ordered and split; IV given slowly over ≥ 5 min."],
  hold:"Take an apical pulse for a full minute; hold and call for HR < 60 (or per order), new rhythm change, or toxicity signs.",
  monitor:["Apical HR 1 full minute","K (low K raises toxicity risk), Mg, creatinine","Digoxin level drawn ≥ 6 h after the dose (trough)"],
  watch:["Toxicity: nausea, vomiting, anorexia, confusion, blurred or yellow-green vision","Any new arrhythmia: PVCs, bigeminy, junctional rhythm, AV block, atrial tachycardia with block"],
  antidote:"Digoxin immune fab (DigiFab) for life-threatening toxicity.",
  pearls:["Furosemide → low K → digoxin toxicity: the classic floor chain.","Amiodarone raises digoxin levels."],
  q:"Patient on digoxin and furosemide: nausea, new bigeminy, K 3.1. Most likely problem?",opts:["Viral gastroenteritis","Digoxin toxicity made worse by hypokalemia","Furosemide allergy"],a:1,why:"Hypokalemia lets more digoxin bind the pump. Hold digoxin, call the provider, expect a level and K replacement.",
  src:[["FDA label: Digoxin",DM("digoxin")]]},
 {id:"aden",name:"Adenosine",cls:"Endogenous nucleoside (AV nodal blocker)",tags:["SVT"],
  how:"Activates A1 receptors in the AV node: a few seconds of AV block that breaks re-entry circuits that use the node (most SVT). Half-life under 10 seconds.",
  dose:["6 mg rapid IV push, immediately followed by a 20 mL saline flush (closest port to the patient, ideally antecubital). If no conversion: 12 mg the same way (AHA 2025)."],
  hold:"Not for irregular or polymorphic wide rhythms, or AFib with WPW. Caution: asthma (bronchospasm), heart transplant (much stronger effect; lower dose per provider).",
  monitor:["Run a continuous strip during the push","Brief asystole or pause is expected","BP after conversion"],
  watch:["Flushing, chest pressure, a sense of doom (seconds)","Bronchospasm","Brief asystole"],
  antidote:"Wears off in seconds. Theophylline and caffeine blunt it; dipyridamole and carbamazepine strengthen it.",
  pearls:["Two-syringe technique or a stopcock: push and flush together, fast.","Tell the patient what they'll feel before you push."],
  q:"You're about to give adenosine 6 mg for SVT. Which setup is right?",opts:["Slow push over 2 min in a hand IV","Rapid push with an immediate 20 mL flush, closest port, strip running","Mix in 50 mL and infuse over 10 min"],a:1,why:"Half-life is seconds: it has to arrive at the heart as a bolus. Run a strip to capture what the rhythm was.",
  src:[["AHA 2025 Adult Tachyarrhythmia algorithm",AHA_ALG],["FDA label: Adenosine injection",DM("adenosine injection")]]},
 {id:"atro",name:"Atropine",cls:"Anticholinergic (muscarinic blocker)",tags:["bradycardia"],
  how:"Blocks vagal (acetylcholine) input to the SA and AV nodes, so the rate rises. Works on vagal or nodal bradycardia; often fails when the block is below the AV node (Mobitz II, complete block with wide escape).",
  dose:["Symptomatic bradycardia: 1 mg IV bolus, repeat every 3–5 min, max total 3 mg (AHA 2025)."],
  hold:"Doesn't help heart transplants (no vagal nerve supply). Don't delay pacing for it in high-grade block.",
  monitor:["HR response","Perfusion signs","Pads on in case pacing is next"],
  watch:["Tachycardia, increased oxygen demand in ischemia","Dry mouth, urinary retention, confusion in elderly"],
  antidote:"Physostigmine for severe anticholinergic toxicity (rare).",
  pearls:["If atropine fails: transcutaneous pacing and/or dopamine 5–20 mcg/kg/min or epinephrine 2–10 mcg/min infusion."],
  q:"Complete heart block, wide escape at 32, BP 78/40, confused. Best first-line expectation?",opts:["Atropine will fix it","Atropine may be tried but pacing is the plan; pads on now","Give metoprolol"],a:1,why:"Block below the node with a wide escape rarely responds to atropine. Pads on, pacing ready, rapid response, per the bradycardia algorithm.",
  src:[["AHA 2025 Adult Bradycardia algorithm",AHA_ALG]]},
 {id:"hep",name:"Heparin IV infusion",cls:"Anticoagulant (indirect thrombin inhibitor) · ISMP high-alert",tags:["ACS","VTE","AFib"],
  how:"Boosts antithrombin, which shuts down thrombin and factor Xa: stops new clot from forming and existing clot from growing. Your body's own fibrinolysis breaks the clot down.",
  dose:["Weight-based nomogram per your hospital. Common examples: VTE 80 units/kg bolus then 18 units/kg/h (Raschke); ACS 60 units/kg bolus (max 4,000) then 12 units/kg/h (max 1,000/h).","Adjust by aPTT or anti-Xa per protocol, usually 6 h after start and after every change."],
  hold:"Stop and call for any bleeding, platelet drop of ≥ 50% or < 100,000 (think HIT), or a critical aPTT/anti-Xa per protocol.",
  monitor:["aPTT or anti-Xa on schedule; every rate change double-checked","Platelets (baseline, then every 2–3 days)","Bleeding: gums, urine, stool, IV sites, neuro checks"],
  watch:["Bleeding","HIT: platelets falling 5–10 days in, new clots","Pump programming errors (high-alert: independent double check)"],
  antidote:"Protamine sulfate (about 1 mg per 100 units of heparin given in the last few hours; dosed by provider/pharmacy).",
  pearls:["Draw the aPTT from the arm without the heparin line.","Use the patient's dosing weight from the order, not today's bed scale, unless the protocol says otherwise."],
  q:"Day 7 of heparin: platelets went from 240,000 to 96,000, new swollen painful calf. What's your concern and action?",opts:["Normal lab variation; continue","HIT with new thrombosis: stop heparin (including flushes), notify, expect a non-heparin anticoagulant","Give platelets"],a:1,why:"Fall of > 50% 5–10 days in plus a new clot is HIT until proven otherwise. All heparin stops; the provider starts argatroban or similar.",
  src:[["FDA label: Heparin sodium injection",DM("heparin sodium injection")],["ISMP high-alert medications",ISMP]]},
 {id:"enox",name:"Enoxaparin",cls:"Low-molecular-weight heparin",tags:["VTE","ortho","ACS"],
  how:"Boosts antithrombin mainly against factor Xa: predictable effect, so no routine aPTT.",
  dose:["Prophylaxis: 40 mg SC daily (30 mg daily if CrCl < 30; hip/knee replacement regimens per order, e.g. 30 mg every 12 h).","Treatment: 1 mg/kg SC every 12 h (1 mg/kg daily if CrCl < 30)."],
  hold:"Hold and call for active bleeding, platelets < 100,000 or falling, CrCl < 30 without a renal dose, epidural catheter timing (needs a set window before and after per anesthesia).",
  monitor:["Platelets, creatinine","Anti-Xa in obesity, renal failure, pregnancy per provider","Bleeding, injection site hematoma"],
  watch:["Bleeding","Spinal/epidural hematoma with neuraxial anesthesia (boxed warning)","HIT (less than heparin)"],
  antidote:"Protamine partially reverses it.",
  pearls:["Prefilled syringe: don't expel the air bubble. Inject into the abdomen 2 inches from the navel, alternate sides, don't rub.","Ortho floor: first dose timing after surgery and after epidural removal comes from the order; check it."],
  q:"Post-op TKA patient had an epidural removed 2 hours ago; enoxaparin is due now. What do you check first?",opts:["Nothing; give on time","The timing window in the order/protocol after catheter removal","The aPTT"],a:1,why:"Boxed warning: spinal/epidural hematoma. There is a minimum time after catheter removal before LMWH; follow the order and anesthesia protocol.",
  src:[["FDA label: Enoxaparin",DM("enoxaparin sodium")]]},
 {id:"warf",name:"Warfarin",cls:"Vitamin K antagonist",tags:["AFib","VTE","valves"],
  how:"Blocks the recycling of vitamin K, so the liver makes non-working clotting factors II, VII, IX and X. Takes days to reach full effect (factor II lasts longest).",
  dose:["Dosed daily by INR; most indications target INR 2.0–3.0 (some mechanical valves higher)."],
  hold:"Hold and call for INR above the ordered range, any bleeding, a fall with head strike, or a procedure coming.",
  monitor:["INR (often daily in hospital)","Bleeding, falls","Diet and interacting meds"],
  watch:["Bleeding","Big interactions: amiodarone, many antibiotics (raise INR); rifampin (lowers)","Big swings in vitamin K intake"],
  antidote:"Vitamin K (PO or slow IV); 4-factor PCC for urgent reversal with serious bleeding.",
  pearls:["Bridging with heparin or enoxaparin is common at the start: both may be ordered on purpose.","Teach consistency, not avoidance, of green leafy vegetables."],
  q:"INR 5.8, no bleeding, warfarin due at 1700. Best action?",opts:["Give it; no bleeding","Hold and call the provider","Give vitamin K from the floor stock"],a:1,why:"Above range: hold and call. The provider decides on holding doses, oral vitamin K, and recheck timing.",
  src:[["FDA label: Warfarin",DM("warfarin sodium")]]},
 {id:"apix",name:"Apixaban",cls:"Direct factor Xa inhibitor (DOAC)",tags:["AFib","VTE"],
  how:"Directly blocks factor Xa, the step that turns prothrombin into thrombin. Works in hours, no routine monitoring.",
  dose:["Nonvalvular AFib: 5 mg twice daily; 2.5 mg twice daily if 2 of 3: age ≥ 80, weight ≤ 60 kg, creatinine ≥ 1.5.","VTE treatment and post-op hip/knee prophylaxis regimens per order."],
  hold:"Hold and call for bleeding, a procedure, or an epidural/spinal catheter (boxed warning).",
  monitor:["Bleeding","Kidney and liver function","Missed doses (short half-life: protection fades fast)"],
  watch:["Bleeding","Stopping early raises stroke risk (boxed warning)"],
  antidote:"Andexanet alfa; 4-factor PCC is also used per hospital protocol.",
  pearls:["Twice daily matters: a missed dose leaves the patient unprotected within about a day."],
  q:"An 82-year-old, 58 kg, creatinine 1.0, with AFib is ordered apixaban 5 mg twice daily. Question it?",opts:["No","Yes: age ≥ 80 and weight ≤ 60 kg meet the dose-reduction criteria (2.5 mg twice daily)","Yes: apixaban is contraindicated over 80"],a:1,why:"Two of three criteria (age ≥ 80, weight ≤ 60 kg, creatinine ≥ 1.5) → 2.5 mg twice daily per label. Clarify with the provider or pharmacy.",
  src:[["FDA label: Apixaban (Eliquis)",DM("apixaban")]]},
 {id:"furo",name:"Furosemide",cls:"Loop diuretic",tags:["HF","edema"],
  how:"Blocks the Na-K-2Cl pump in the thick ascending loop of Henle: large sodium and water loss, and potassium and magnesium go with it.",
  dose:["IV: give slowly over 1–2 min; larger doses no faster than 4 mg/min (ototoxicity).","PO: onset about 1 h; IV: about 5 min."],
  hold:"Call for SBP < 90, K < 3.5 (or per order), rising creatinine, or no urine output response.",
  monitor:["Strict I&O, daily weight (same scale, same time)","K, Mg, Na, creatinine","BP, orthostatics, lung sounds"],
  watch:["Hypokalemia, hypomagnesemia → arrhythmias (and digoxin toxicity)","Hypotension, dehydration, AKI","Ototoxicity with fast IV push or high doses"],
  antidote:"None. Replace fluid and electrolytes.",
  pearls:["Give in the morning or early afternoon when possible so the patient isn't up all night.","1 kg of weight gain in a day ≈ 1 L of retained fluid."],
  q:"Furosemide 80 mg IV ordered. How fast can you push it?",opts:["Rapid push","No faster than 4 mg/min: over at least 20 min","Over 2 min"],a:1,why:"High doses pushed fast cause ototoxicity; 80 mg at 4 mg/min takes at least 20 minutes.",
  src:[["FDA label: Furosemide injection",DM("furosemide injection")]]},
 {id:"kcl",name:"Potassium chloride",cls:"Electrolyte replacement · ISMP high-alert (IV concentrates)",tags:["electrolytes"],
  how:"Restores the K⁺ that sets the resting membrane potential. Low K makes cells easier to fire early (PVCs, AFib, torsades) and worsens digoxin toxicity.",
  dose:["PO: preferred when the gut works; give with food and a full glass of water, don't crush ER tablets.","IV: always diluted, always on a pump, never IV push. Common policy: ≤ 10 mEq/h peripheral; faster only via central line with continuous ECG per policy."],
  hold:"Hold and call for K > 5.0, low urine output or rising creatinine, or peaked T waves.",
  monitor:["K level after replacement per protocol","Tele (rate-dependent)","IV site: burning; slow the rate per policy"],
  watch:["Hyperkalemia: peaked T, widening QRS, brady, arrest","Phlebitis and pain with IV","GI upset with PO"],
  antidote:"For hyperkalemia: calcium IV (protects the heart), insulin with dextrose, albuterol, binders, dialysis per provider.",
  pearls:["Magnesium first or together: low Mg makes K hard to correct.","Many cardiac units keep K ≥ 4.0 and Mg ≥ 2.0 by protocol."],
  q:"K 3.2. Order: KCl 40 mEq IV. Peripheral IV only. How is it given?",opts:["IV push over 5 min","Diluted, on a pump, ≤ 10 mEq/h peripherally (so at least 4 h total)","40 mEq in 100 mL over 1 hour peripherally"],a:1,why:"Never push potassium. Peripheral rates are commonly capped at 10 mEq/h; check your policy and expect it split into bags.",
  src:[["FDA label: Potassium chloride injection",DM("potassium chloride injection")],["ISMP high-alert medications",ISMP]]},
 {id:"mag",name:"Magnesium sulfate IV",cls:"Electrolyte replacement · ISMP high-alert",tags:["electrolytes","torsades"],
  how:"Magnesium stabilizes the cell membrane and is needed for the Na/K pump; low Mg drives arrhythmias and stubborn hypokalemia. Magnesium may help suppress recurrent torsades associated with a prolonged QT.",
  dose:["Replacement: per protocol, commonly 1–2 g IV over 1–2 h.","Sustained polymorphic VT requires immediate unsynchronized shock. For recurrent episodes associated with prolonged QT, prepare magnesium per the resuscitation order."],
  hold:"Call for Mg > 2.5–3 (or per order), loss of deep tendon reflexes, RR < 12, or rising creatinine (kidneys clear it).",
  monitor:["Mg level","Reflexes, RR, BP with large doses","Flushing and warmth during infusion (rate-related)"],
  watch:["Hypotension, flushing if given fast","Toxicity: loss of reflexes, respiratory depression, heart block"],
  antidote:"Calcium gluconate IV.",
  pearls:["Low Mg + low K on a cardiac patient: replace both before the next rate-control dose if the provider agrees."],
  q:"An adult with a pulse develops sustained polymorphic VT. What treatment takes priority?",opts:["Wait for the next magnesium level","Immediate unsynchronized shock","Give magnesium and wait for conversion"],a:1,why:"Sustained polymorphic VT needs immediate defibrillation. Magnesium can be considered for recurrent torsades with prolonged QT.",
  src:[["AHA 2025 Adult Advanced Life Support, polymorphic VT","https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"],["FDA label: Magnesium sulfate injection",DM("magnesium sulfate injection")],["ISMP high-alert medications",ISMP]]},
{
  "id": "glargine",
  "name": "Insulin glargine (Lantus U-100)",
  "cls": "Long-acting basal insulin",
  "tags": [
    "diabetes",
    "basal"
  ],
  "how": "Provides background insulin between meals and overnight. Insulin reduces hepatic glucose release and increases glucose uptake.",
  "dose": [
    "Lantus U-100: give the individualized SC dose once daily at a consistent time. Verify the exact product and concentration. Do not dilute or mix."
  ],
  "hold": "During hypoglycemia, treat immediately and clarify the due dose. In type 1 diabetes, NPO status still requires a basal insulin plan. Contact the prescriber promptly if the order is missing or unclear.",
  "monitor": [
    "Check current glucose, recent lows, renal function and intake changes."
  ],
  "watch": [
    "Hypoglycemia",
    "Hypokalemia"
  ],
  "antidote": "Use the ordered hypoglycemia rescue pathway. Choose carbohydrate, IV glucose or glucagon according to swallow safety, access and clinical status.",
  "pearls": [
    "Separate the basal order from nutritional and correction insulin."
  ],
  "q": "An adult with type 1 diabetes is NPO for surgery. The basal order disappeared during transfer. What do you do?",
  "opts": [
    "Wait for the next meal",
    "Call promptly to establish basal coverage",
    "Use meal insulin alone"
  ],
  "a": 1,
  "why": "Without basal insulin, type 1 diabetes can progress to ketosis even during fasting.",
  "src": [
    [
      "FDA label: Lantus U-100",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=632d9f68-f184-43d5-b184-a3af23f12ad9"
    ],
    [
      "ADA Standards of Care 2026: Hospital care",
      "https://doi.org/10.2337/dc26-s016"
    ]
  ]
},
{
  "id": "lispro",
  "name": "Insulin lispro (meal and correction)",
  "cls": "Rapid-acting insulin",
  "tags": [
    "diabetes",
    "prandial",
    "correction"
  ],
  "how": "Rapid insulin action promotes cellular glucose uptake. A nutritional dose covers food. A correction dose treats glucose above the ordered goal.",
  "dose": [
    "For meal coverage, give the ordered SC dose within 15 minutes before eating or immediately after the meal. Use the patient-specific correction scale and schedule."
  ],
  "hold": "If the meal is delayed, intake is uncertain or the patient is NPO, clarify nutritional coverage. Check the separate correction order. Treat active hypoglycemia before giving insulin.",
  "monitor": [
    "Match the glucose, dose, meal timing and last insulin administration."
  ],
  "watch": [
    "Hypoglycemia",
    "Hypokalemia"
  ],
  "antidote": "Use the ordered hypoglycemia rescue pathway. Choose carbohydrate, IV glucose or glucagon according to swallow safety, access and clinical status.",
  "pearls": [
    "After treating hypoglycemia, recheck glucose every 15 minutes until stable above 70 mg/dL."
  ],
  "q": "The tray was canceled. Which two parts of the lispro order need separate review?",
  "opts": [
    "Basal and IV infusion",
    "Nutritional and correction doses",
    "Yesterday’s dose and pen color"
  ],
  "a": 1,
  "why": "The meal dose covers carbohydrate intake. Correction depends on the current glucose and active order.",
  "src": [
    [
      "DailyMed - INSULIN LISPRO injection, solution",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2be14cbb-197a-4da8-82c8-2443594e7f6f"
    ],
    [
      "ADA Standards of Care 2026: Hospital care",
      "https://doi.org/10.2337/dc26-s016"
    ]
  ]
},
{
  "id": "glucagon",
  "name": "Glucagon emergency kit (injection)",
  "cls": "Hypoglycemia rescue",
  "tags": [
    "diabetes",
    "rescue"
  ],
  "how": "Stimulates hepatic glycogen breakdown to raise glucose. Response depends on available liver glycogen.",
  "dose": [
    "For this reconstituted kit, the adult rescue dose is 1 mg IM or SC. If there is no response after 15 minutes, the label allows a second 1 mg dose from a new kit while emergency assistance is underway."
  ],
  "hold": "Use the ordered rescue route for severe hypoglycemia. Protect the airway and activate emergency assistance for reduced consciousness. Verify the formulation.",
  "monitor": [
    "Recheck glucose at 15 minutes. Continue protocol monitoring and assess consciousness and swallow safety."
  ],
  "watch": [
    "Vomiting and aspiration risk",
    "Recurrent hypoglycemia"
  ],
  "antidote": "No specific reversal. Support the airway and monitor glucose.",
  "pearls": [
    "Once awake and able to swallow, give oral carbohydrate per the recovery protocol."
  ],
  "q": "The patient is starting to awaken after glucagon. What must you verify before oral carbohydrate?",
  "opts": [
    "A normal A1c",
    "Safe swallowing and adequate alertness",
    "A full hour since injection"
  ],
  "a": 1,
  "why": "Oral carbohydrate helps prevent recurrence when the patient can swallow safely.",
  "src": [
    [
      "DailyMed - GLUCAGON kit",
      "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8cc40354-b5ac-45b6-a211-93b44444f2a3"
    ],
    [
      "ADA Standards of Care 2026: Hospital care",
      "https://doi.org/10.2337/dc26-s016"
    ]
  ]
},
{
  "id": "hydromorphone",
  "name": "Hydromorphone IV",
  "cls": "Opioid analgesic",
  "tags": [
    "pain",
    "opioid",
    "IV push"
  ],
  "how": "Activates opioid receptors, reducing pain perception and suppressing ventilatory drive.",
  "dose": [
    "Adult initial label range: 0.2–1 mg IV every 2–3 hours as needed. Give the prescribed dose over at least 2–3 minutes. Lower starting doses may be required with renal or hepatic impairment."
  ],
  "hold": "If breathing is depressed or the patient is difficult to arouse, withhold further opioid, assess airway and ventilation and activate the emergency pathway.",
  "monitor": [
    "Assess sedation, RR, respiratory effort, BP and analgesic response before and after dosing. Review other sedatives."
  ],
  "watch": [
    "Respiratory depression",
    "Hypotension",
    "Sedation, nausea and constipation"
  ],
  "antidote": "Naloxone plus ventilatory support for clinically significant opioid respiratory depression.",
  "pearls": [
    "Verify the concentration and total milligrams. Check recent opioid exposure before repeating a dose."
  ],
  "q": "After IV hydromorphone the patient is hard to arouse and breathing shallowly. What takes priority?",
  "opts": [
    "A repeat pain score",
    "The next PRN interval",
    "Assess and support ventilation and call for help"
  ],
  "a": 2,
  "why": "Opioid-related hypoventilation can progress to arrest.",
  "src": [
    [
      "FDA label: Hydromorphone hydrochloride injection",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f9ca2ef5-46d8-475a-a26e-f7c8becd6db7"
    ],
    [
      "DailyMed - NALOXONE HYDROCHLORIDE injection, solution",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7faaedb3-227b-408d-b772-6b326638b00e"
    ]
  ]
},
{
  "id": "naloxone",
  "name": "Naloxone IV (postoperative reversal)",
  "cls": "Opioid antagonist",
  "tags": [
    "opioid",
    "rescue"
  ],
  "how": "Displaces opioids at their receptors and can restore ventilatory drive. The opioid may outlast the antagonist.",
  "dose": [
    "For adult postoperative opioid respiratory depression, the label describes 0.1–0.2 mg IV increments every 2–3 minutes, titrated to adequate ventilation. Use the separate emergency overdose pathway when indicated."
  ],
  "hold": "Support ventilation and activate emergency help for inadequate breathing. For cardiac arrest initiate the arrest protocol immediately.",
  "monitor": [
    "Reassess breathing, consciousness, pulse and recurrence after an initial response."
  ],
  "watch": [
    "Abrupt withdrawal",
    "Loss of analgesia",
    "Vomiting"
  ],
  "antidote": "None specific. Provide supportive care and reassess ventilation.",
  "pearls": [
    "Repeat dosing may be needed if respiratory depression returns."
  ],
  "q": "Breathing improves after naloxone. What remains urgent?",
  "opts": [
    "Continued monitoring for recurrent respiratory depression",
    "Immediate discharge from monitoring",
    "Giving an additional opioid automatically"
  ],
  "a": 0,
  "why": "Reversal can wear off while opioid remains active.",
  "src": [
    [
      "DailyMed - NALOXONE HYDROCHLORIDE injection, solution",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7faaedb3-227b-408d-b772-6b326638b00e"
    ]
  ]
},
{
  "id": "ondansetron",
  "name": "Ondansetron IV (postoperative)",
  "cls": "5-HT₃ receptor antagonist",
  "tags": [
    "antiemetic",
    "IV push"
  ],
  "how": "Blocks serotonin signaling in pathways that trigger nausea and vomiting.",
  "dose": [
    "This adult postoperative prevention label uses 4 mg IV over at least 30 seconds, preferably 2–5 minutes. Verify product, indication and prior doses."
  ],
  "hold": "Concurrent apomorphine is contraindicated. Avoid in congenital long-QT syndrome. Clarify significant QT risk or uncorrected electrolyte abnormalities before administration.",
  "monitor": [
    "Review QT-prolonging drugs, potassium and magnesium. Monitor ECG when risk factors indicate."
  ],
  "watch": [
    "QT prolongation or torsades",
    "Hypersensitivity"
  ],
  "antidote": "None specific. Provide supportive care.",
  "pearls": [
    "Chemotherapy regimens have separate dose and administration instructions."
  ],
  "q": "Which history needs clarification before IV ondansetron?",
  "opts": [
    "A healed incision",
    "Congenital long-QT syndrome",
    "Prior uncomplicated ambulation"
  ],
  "a": 1,
  "why": "Ondansetron can prolong QT and the label advises avoiding use in congenital long-QT syndrome.",
  "src": [
    [
      "DailyMed - ONDANSETRON HYDROCHLORIDE solution",
      "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=30107d6f-5128-484f-b713-65244a98dc67"
    ]
  ]
}
];
const fmById=id=>FM_MEDS.find(m=>m.id===id);
