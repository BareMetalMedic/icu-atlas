/* On the fly (2026-12-30): odds and ends Derek runs into at work. Reference pages, not lessons: nothing to finish,
   nothing scored. Add a topic by pushing one more object onto FLY. Never put patient details here (public repo). */
const FLY=[
{
 id:"lactate",added:"2026-12-30",tag:"Labs",icon:"drop",
 title:"High lactic acid: what it means and how it's fixed",
 sum:"Lactate is the alarm, not the fire. It's fixed by fixing whatever is starving the tissues of oxygen, or whatever is stopping the liver from clearing it.",
 quick:`<p><b>Normal is under 2 mmol/L.</b> 2 to 4 is elevated. 4 or higher is a red flag in sepsis: it triggers a fast 30 mL/kg fluid bolus even if the blood pressure looks fine.</p>
<p><b>There's no drug that "cures" lactate.</b> You fix the cause: get oxygen to the tissues (fluids, pressors, blood, oxygen, stop the bleeding, treat the infection), or stop the drug or problem that's making it. A lactate that comes down on the repeat draw means the treatment is working.</p>`,
 sec:[
 ["The idea in one picture",`<div class="dp-ana">Think of a car engine. With plenty of air, fuel burns clean. Starve it of air and it still runs, but it chokes out black smoke. Cells are the same: with enough oxygen they burn glucose cleanly; without it they switch to a backup that keeps them alive a little longer but dumps <b>lactate</b> into the blood. The lactate level is the black smoke. You don't fix smoke with a fan; you fix the air supply.</div>
<p>The liver normally cleans lactate up all day long. So the level climbs when the body makes too much, when the liver can't clear it, or both.</p>`],
 ["Type A: the tissues aren't getting enough oxygen (the dangerous kind)",`<ul>
<li><b>Sepsis and septic shock.</b> The most common reason you'll see it on the floor.</li>
<li><b>Other shock:</b> bleeding or dehydration (hypovolemic), a failing heart (cardiogenic).</li>
<li><b>Not enough oxygen in the blood:</b> severe hypoxia, severe anemia, carbon monoxide.</li>
<li><b>One body part starving:</b> dead or ischemic bowel (pain out of proportion to the exam), a clotted leg.</li>
<li><b>Muscles working overtime:</b> a seizure, hard shivering, a patient fighting restraints. These usually clear within an hour or two once the muscles stop.</li>
</ul>`],
 ["Type B: oxygen is fine, something else is raising it",`<ul>
<li><b>Medications:</b> metformin (worse with kidney failure or contrast), epinephrine drips, frequent albuterol nebs, linezolid, long high-dose propofol, some HIV drugs.</li>
<li><b>Liver can't clear it:</b> cirrhosis, liver failure, a shocked liver.</li>
<li><b>Thiamine (B1) deficiency:</b> heavy drinkers and malnourished patients. Thiamine is the fix.</li>
<li><b>Alcohol, toxic alcohols, cyanide, cancer</b> (some leukemias and lymphomas), DKA.</li>
<li><b>D-lactate</b> (rare): short-bowel patients get confused and slurred after a big carb load. The regular lab test doesn't pick it up.</li>
</ul>
<p class="dp-note">Why the type matters: a Type B lactate from an albuterol neb doesn't need 30 mL/kg of fluid. A Type A lactate from sepsis does, now.</p>`],
 ["What gets done (what you'll see ordered)",`<ul>
<li><b>Sepsis bundle:</b> draw the lactate, get blood cultures before antibiotics, start broad-spectrum antibiotics, give 30 mL/kg crystalloid for low BP or a lactate of 4 or more, start pressors if the MAP stays under 65 after fluids.</li>
<li><b>Repeat it</b> when the first one is over 2. The sepsis order set sets the timing. It's the scorecard for whether the plan is working.</li>
<li><b>Treat the cause:</b> source control (drain the abscess, pull the infected line), stop metformin or the epinephrine drip, transfuse, give oxygen, give thiamine.</li>
<li><b>Bicarb?</b> Only in severe acidosis, and only by the provider's call. It treats the number, not the cause.</li>
</ul>`],
 ["Your part as the nurse",`<ul>
<li><b>Draw it right.</b> A long tourniquet time or a patient pumping their fist can falsely raise it. Follow your lab's handling rules (many want it on ice and run fast). Arterial or venous both work.</li>
<li><b>Look at the patient, not just the number:</b> mental status, skin (mottled knees, cool hands, capillary refill over 3 seconds), urine output, MAP, respiratory rate. A fast respiratory rate is often the body blowing off acid.</li>
<li><b>Know the trend.</b> Falling = good. Flat or rising after fluids = call. A high lactate that's slow to come down carries a higher risk of death.</li>
<li><b>Check the MAR</b> before you call. Albuterol every 2 hours, an epinephrine drip or metformin is worth mentioning in your SBAR.</li>
</ul>`],
 ["When to call the provider",`<ul>
<li>A new lactate of 2 or more with any sign of infection (fever, chills, new confusion, low BP, fast heart rate or breathing).</li>
<li>Any lactate of 4 or more.</li>
<li>A repeat that's higher than the first, or not coming down after fluids.</li>
<li>Lactate plus pain out of proportion to the exam (think bowel), or a cold, pale, pulseless limb.</li>
</ul>
<div class="dp-rem"><b>Remember:</b> lactate is smoke. Find the fire: is it oxygen delivery (Type A), or a drug, liver or vitamin problem (Type B)?</div>`]
 ],
 src:[["Merck Manual Professional: Lactic acidosis","https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/lactic-acidosis"],["StatPearls: Lactic acidosis","https://www.ncbi.nlm.nih.gov/books/NBK470202/"],["Cleveland Clinic Journal of Medicine: Lactate review","https://www.ccjm.org/content/ccjom/82/9/615.full.pdf"],["Surviving Sepsis Campaign hour-1 bundle","https://pmc.ncbi.nlm.nih.gov/articles/PMC6376788/table/Tab4"],["Mayo Clin Proc review: causes of elevated lactate","https://pmc.ncbi.nlm.nih.gov/articles/PMC3975915"]]
},
{
 id:"heparin-drip",added:"2026-12-30",tag:"Drips",icon:"pulse",
 title:"Heparin drip: the three big reasons, and the rest",
 sum:"Clots in the veins (DVT/PE), a heart attack in progress (ACS), and A-fib stroke prevention. Heparin is chosen because it works in minutes and wears off in an hour or two.",
 quick:`<p><b>The big three:</b></p><ol><li><b>Venous clots: DVT or PE.</b> Stops the clot from growing while the body breaks it down.</li><li><b>Acute coronary syndrome:</b> unstable angina or NSTEMI. Keeps the clot in the coronary artery from getting bigger, often until cath.</li><li><b>Atrial fibrillation:</b> prevents a stroke from a clot in the left atrium, especially around cardioversion or when pills aren't an option yet.</li></ol>
<p><b>Also seen:</b> bridging a mechanical heart valve (or a high-risk clot history) while warfarin or pills are on hold for surgery; an acute arterial clot in a leg; keeping ECMO, dialysis or bypass circuits from clotting; sometimes DIC.</p>`,
 sec:[
 ["Why a drip instead of pills or Lovenox",`<ul>
<li><b>Fast on, fast off.</b> It works within minutes, and once you stop it, it's mostly gone in 1 to 2 hours. That's perfect when a procedure (cath, surgery, line) might be coming.</li>
<li><b>Reversible.</b> Protamine neutralizes it.</li>
<li><b>Safe in kidney failure.</b> Enoxaparin builds up when the kidneys are poor; unfractionated heparin doesn't depend on them the same way.</li>
<li><b>Adjustable hour to hour</b> using a lab value.</li>
</ul>
<div class="dp-ana">Analogy: pills are a slow cruise control you can't brake out of quickly. The heparin drip is the gas pedal: press it, ease off, or take your foot off completely, and the car responds right away.</div>`],
 ["How it works (one level down)",`<p>Heparin doesn't dissolve clots. It supercharges antithrombin, the body's own clot brake, which then shuts down thrombin and factor Xa. That stops new clot from forming, and the body's own system slowly breaks down the clot that's already there.</p>`],
 ["The dosing you'll see (from the nomogram)",`<ul>
<li><b>DVT/PE nomogram:</b> about an 80 units/kg bolus, then 18 units/kg/hr.</li>
<li><b>ACS nomogram:</b> about a 60 units/kg bolus (max 4,000) and 12 units/kg/hr (max 1,000). Lower, because these patients often get other blood thinners and a cath.</li>
<li><b>A-fib and stroke-risk nomograms</b> often skip or shrink the bolus. It's the provider's order plus Hillcrest's nomogram.</li>
<li>It's adjusted by <b>aPTT or anti-Xa</b>, usually 6 hours after the start or any change, then daily once two levels are in range. Goal ranges are lab-specific, so always use the nomogram on the order.</li>
</ul>
<p class="dp-note">These numbers are for understanding the order, not for dosing. Heparin is a high-alert drug: follow the order, the nomogram and the independent double-check policy.</p>`],
 ["Your safety checklist",`<ul>
<li><b>Never draw the aPTT or anti-Xa from the arm the heparin is running in.</b> You'll get a sky-high false result. Use the other arm, or follow policy for drawing from a line.</li>
<li><b>Weight matters.</b> Use the actual, current weight in the order. A wrong weight means a wrong dose all shift.</li>
<li><b>Bolus from the bag?</b> Follow your pump library and policy. Many hospitals want a separate bolus programmed with a second-nurse check.</li>
<li><b>Platelets:</b> watch the CBC. A drop of 50% or more, usually 5 to 10 days in, raises concern for <b>HIT</b> (heparin-induced thrombocytopenia), which paradoxically causes clots. Report it.</li>
<li><b>Bleeding check every assessment:</b> gums, IV sites, urine, stool (black or bloody), new headache or confusion (bleeding in the head), back or flank pain (retroperitoneal bleed after a groin cath).</li>
<li><b>Timing around procedures:</b> know when the drip has to be off before a line, a procedure or surgery, and when it can restart. Ask; don't guess.</li>
</ul>`],
 ["If it goes wrong",`<ul>
<li>Stop the drip, assess, and call the provider for any significant bleeding or an aPTT/anti-Xa way above range.</li>
<li><b>Protamine</b> is the reversal: about 1 mg per 100 units of heparin given in the last couple of hours (max around 50 mg), given slowly. Too fast drops the BP and can cause a reaction. The provider orders it; you know it's coming.</li>
</ul>
<div class="dp-rem"><b>Remember:</b> DVT/PE, ACS, A-fib. Fast on, fast off, reversible. Draw labs from the other arm.</div>`]
 ],
 src:[["StatPearls: Heparin","https://www.statpearls.com/point-of-care/22769"],["Nomogram doses: VTE vs ACS vs AF bridging","https://pmc.ncbi.nlm.nih.gov/articles/PMC3654192/table/Tab2"],["DVT/PE and UA/NSTEMI nomogram targets","https://pmc.ncbi.nlm.nih.gov/articles/PMC6714688/table/table1-1076029617741363"],["Healio: Unfractionated heparin","https://cm.healio.com/cardiology/learn-the-heart/cardiology-review/topic-reviews/heparin-unfractionated"],["AMBOSS: Parenteral anticoagulation","https://www.amboss.com/us/knowledge/parenteral-anticoagulation"]]
},
{
 id:"nurse-secrets",added:"2026-12-30",tag:"Tricks",icon:"mark",kind:"tips",
 title:"Nurse secrets: tricks experienced nurses actually use",
 sum:"Not textbook. Pulled from Reddit r/nursing, allnurses.com threads and nurse sites, filtered for an adult floor, post-op and rehab nurse who floats.",
 quick:`<p>Tap a group or search. Each tip has a tag:</p><ul><li><span class="fly-k trick">Nurse trick</span> experienced nurses swear by it; low risk</li><li><span class="fly-k ask">Check policy</span> works, but needs an order or your hospital's OK first</li></ul><p>Tips marked <b>Floor standard</b> are well-known safe practice that experienced nurses repeat constantly; they don't come from one forum post.</p><p class="dp-note">Left out on purpose: home health, peds, L&amp;D, things you already know (the alcohol swab for nausea, protein after treating a low sugar), and anything that's just folklore.</p>`,
 tips:[
 // IV starts
 ["IV starts","Warm the arm first","Soak the hand and forearm in warm water for 3 to 5 minutes, or wrap a warm towel. Full immersion beats a warm pack. Check the temperature on your own skin first.","trick",0],
 ["IV starts","Let gravity help","Hang the arm below heart level for a minute or two before the tourniquet. Blood pools and veins come up.","trick",0],
 ["IV starts","BP cuff as the tourniquet","For fragile, blow-easy veins (elderly, steroid skin), inflate a manual cuff to just above the diastolic pressure. It's gentler and more even than a band.","trick",0],
 ["IV starts","Feel, don't just look","Pick the vein that feels springy and bouncy, not the blue one you can see. Visible veins on older adults are often shallow, scarred or rolling.","trick",0],
 ["IV starts","Anchor hard, go low","Stretch the skin taut about 2 inches below the site with your thumb so the vein can't roll. For elderly veins use a shallow 5 to 10 degree angle, and sometimes no tourniquet at all.","trick",0],
 ["IV starts","Drop and advance after the flash","When you see flash, flatten the angle and advance 1 to 2 mm before threading the catheter, so the catheter tip, not just the needle, is in the vein. Let go of the tourniquet on fragile veins as soon as you get flash.","trick",0],
 ["IV starts","Float it in","Got flash but it won't thread? Pull the needle back, attach a saline flush, and push slowly while advancing. The fluid opens the vein ahead of the catheter.","trick",0],
 ["IV starts","Swollen arm","Wrap an edematous arm with an ACE bandage for 10 to 15 minutes to push the fluid out, then unwrap and stick.","trick",0],
 ["IV starts","Ask the patient","Dialysis patients and frequent flyers usually know exactly which vein works. Ask. (And never the fistula arm.)","trick",0],
 ["IV starts","Say it like you mean it","\"I'm here to start your IV,\" not \"I'm going to try.\" Anxious patients clamp down. Prep everything (tape torn, flush drawn, dressing open) before you walk in.","trick",0],
 // Labs and draws
 ["Labs and draws","Never draw above a running IV","Fluid dilutes the sample. A potassium or glucose drawn upstream of D5 or KCl is junk. Use the other arm, or stop the infusion per policy before drawing.","trick",null],
 ["Labs and draws","Surprise high potassium? Think hemolysis","A hard draw, a small needle, a long tourniquet or fist pumping can burst red cells and fake a high K. If the patient looks fine and the ECG is unchanged, ask about a redraw before anyone treats it.","trick",null],
 ["Labs and draws","Heparin labs from the other arm","Never draw an aPTT or anti-Xa from the arm the heparin is running in. The result will be falsely high and the drip gets turned down for no reason.","trick",null],
 ["Labs and draws","Trend, don't snapshot","Look at the last 3 days of labs and vitals, not just this morning. A creatinine going 0.9, 1.2, 1.6 is a story even if 1.6 isn't flagged red.","trick",4],
 // Assessment
 ["Assessment","Count respirations sneakily","Keep your fingers on the pulse after you're done and count breaths. People change their breathing when they know you're watching. Respiratory rate is often the first vital sign to go bad, so count it for real.","trick",1],
 ["Assessment","Manual BP in A-fib","Automatic cuffs often misread an irregular rhythm. If the number doesn't fit the patient, take a manual.","trick",0],
 ["Assessment","Pulse ox won't read","Warm the hand, try another finger, or move a probe to the earlobe or forehead (check what probes you stock). For a confused patient who keeps pulling it off, put it on a toe and cover it with a sock.","trick",0],
 ["Assessment","Nail-bed pressure instead of a sternal rub","Press a pen into the nail bed to check the response to pain. It leaves less bruising, looks less alarming to family, and keeps you out of swinging range.","trick",2],
 ["Assessment","Listen after you give volume","Check lung sounds after Lasix, blood, and every fluid bolus. You catch fluid overload before the sat drops.","trick",3],
 ["Assessment","Don't feed the droop","Facial droop, slurred speech or a wet, gurgly voice: hold food and pills by mouth until a swallow screen or speech therapy clears them.","trick",3],
 ["Assessment","Assess it yourself","Don't trust the last nurse's charting or report blindly. Lay eyes and hands on your patients early, sickest first.","trick",4],
 ["Assessment","Trust the gut","When a patient (or the sitter, or family) says \"something's wrong\" or \"I feel like I'm going to die,\" believe it and get a full set of vitals now. Experienced nurses call this the most reliable alarm on the floor.","trick",4],
 // Confused and fall-risk patients
 ["Confusion and falls","New confusion: check the cheap stuff first","Before you call it sundowning: glucose, oxygen sat, bladder scan (retention makes people wild), pain, constipation, and the MAR (opioids, benzos, Benadryl, anticholinergics). Then call with those answers.","trick",null],
 ["Confusion and falls","Restless before restraints","Check pain, full bladder, thirst, hunger, nicotine withdrawal and blood sugar before restraints or sedation. Unmet needs drive most climbing out of bed.","trick",0],
 ["Confusion and falls","Give busy hands a job","Picking at lines? Hand them washcloths to fold or a textured activity apron. It redirects the hands away from the IV.","trick",0],
 ["Confusion and falls","The fall-prevention baseline","Bed low and locked, non-skid socks on, bed alarm on if needed, call light and urinal in reach, and toileting rounds before they try it alone. Do a quick sweep of the room every time you leave.","trick",0],
 ["Confusion and falls","Calm voice, lower height","With an escalating patient: sit or crouch to eye level near the door, speak slower and quieter, clear the audience out of the room, and offer choices (\"pill or liquid?\") instead of orders.","trick",0],
 // Meds and tubes
 ["Meds and tubes","BP meds in their own cup","Keep blood pressure meds in a separate cup. If the pressure is low, you hold those without dumping the whole med pass.","trick",0],
 ["Meds and tubes","Scan before you give","Scan the med first, every time. One nurse found a dose had been decreased only after giving it.","trick",7],
 ["Meds and tubes","Tube meds: one at a time","Liquids first, then crushed tablets, one at a time, flushing between, with warm water for crushed meds to prevent clogs. Hold tube feeds around phenytoin and levothyroxine per protocol. Push by gravity when you can; fast pushes cause cramping and nausea.","ask",0],
 ["Meds and tubes","Pre-medicate for therapy","On rehab, time the PRN pain med 30 to 60 minutes before PT/OT (oral) so it's peaking during therapy, not after. Patients do more, and progress faster.","trick",null],
 ["Meds and tubes","Know the last Tylenol","Before you report a fever or a 'normal' temp, check when acetaminophen was last given. It masks fevers in infection workups.","trick",null],
 ["Meds and tubes","Trace every line","Follow each line from the bag to the patient before connecting or pushing. One fentanyl drip was found Y-sited into a line that was turned off, so nothing was reaching the patient. Label both ends.","trick",3],
 ["Meds and tubes","Working IV before blood","Make sure there's a good, appropriate IV before blood comes up from the bank. The clock starts when it leaves.","trick",5],
 // Foley and GU
 ["Foley and GU","Missed the urethra? Leave it","If the catheter goes into the vagina, leave it there as a landmark and place a new sterile catheter just above it. Then remove the wrong one. Never reuse the contaminated catheter.","trick",1],
 ["Foley and GU","Find the meatus","Have the patient cough, or put your non-dominant thumb just below the clitoris and push up. Turn larger patients on their side for a better view.","trick",0],
 ["Foley and GU","Male resistance at the prostate","Lube the urethra (inject it in, don't just coat the tip), have him bear down or take a deep breath, and hold gentle steady pressure for about 10 seconds. Never force it. If it still won't pass, stop and ask about a coudé.","ask",5],
 ["Foley and GU","Bladder scan first","Scan before any straight cath, and for any restless or confused patient. Also scan after a Foley comes out or after spinal anesthesia; post-op retention is common.","trick",null],
 ["Foley and GU","Lube without the mess","Pull the plunger off the prefilled lube syringe and dip the catheter tip right into the barrel.","trick",1],
 // Skin, wounds, cleanup
 ["Skin and cleanup","Tegaderm off without tearing skin","Stretch the dressing parallel to the skin rather than peeling it up. Slide an alcohol pad or adhesive remover under tape edges on fragile skin.","trick",0],
 ["Skin and cleanup","Staples: every other one","Remove every other staple, place steri-strips, then take out the rest. If the incision starts to gape, you still have half holding it.","trick",0],
 ["Skin and cleanup","Stuck-on dressings","Soak dried dressings with normal saline for a minute before you pull.","trick",0],
 ["Skin and cleanup","Dried stool and blood","Shaving cream on dried stool for 2 to 3 minutes, or water-based lube on dried blood, then wipe. Far less scrubbing on fragile skin.","trick",1],
 ["Skin and cleanup","Highest pad on top","Layer chux so the top one overlaps the one below like roof shingles, and fluid can't run under onto the sheets. Several pads under a patient with frequent stools saves full bed changes.","trick",2],
 ["Skin and cleanup","Compression stockings","Slip a plastic bag over the foot first and the stocking slides right on. Pull the bag out through the toe hole.","trick",2],
 ["Skin and cleanup","Odor in the room","Coffee grounds in a cup, or a drop of peppermint oil on the outside of a surgical mask (never on a fit-tested respirator).","trick",1],
 ["Skin and cleanup","Double glove for big messes","Two pairs for a large incontinence cleanup: peel the outer pair when the dirty part's done, finish with the clean pair, then hand hygiene.","trick",1],
 // Calling and workflow
 ["Calling and workflow","Have the answers before you page","Vitals, the trend, recent meds, relevant labs, allergies and code status in front of you, plus what you want (an order, an eyes-on visit). Providers answer the prepared nurse faster.","trick",0],
 ["Calling and workflow","Read the PRNs at the start of nights","Check which PRN orders exist when you start the shift: sleep, bowel, nausea, pain, BP. No 3 AM page for something that was already ordered or easy to get before midnight.","trick",0],
 ["Calling and workflow","Know who to call for what","Kidney numbers to nephrology, new troponin to cardiology, ABGs and vent issues to pulmonology, unless your hospitalist owns it all. Learn your unit's chain on day one.","trick",6],
 ["Calling and workflow","Brain sheet by time","Fold a sheet into one box per patient with a column of times. Missed assessments jump out before they become late charting.","trick",1],
 ["Calling and workflow","Cluster the night","Group vitals, meds and repositioning into one visit when it's safe, and tell patients when you'll be back. Scan the band and access the IV gently so you rarely have to fully wake them.","trick",5],
 ["Calling and workflow","Chart who, by name","Always document who you notified, when, and what they said. Quote the patient directly when it matters.","trick",0],
 // Emergency-ready
 ["Ready for the bad day","Room set up before you need it","Ambu bag, suction with a Yankauer, and oxygen ready in any room that might go bad. Check it at the start of the shift, not when they stop breathing.","trick",3],
 ["Ready for the bad day","Two good IVs on the sick ones","Make sure a sick or monitored patient has working access, ideally two, early in the shift. The patient who crashes is the one whose only IV just infiltrated.","trick",4],
 ["Ready for the bad day","A code line","On patients with drips, keep one line free and labeled for emergency pushes. Don't push code meds through a line carrying a pressor.","trick",4],
 ["Ready for the bad day","Jaw thrust while bagging","When bagging a patient or clearing an obstruction, do the jaw thrust. Most people forget it and get a poor seal.","trick",7],
 ["Ready for the bad day","Think PE","A-fib without anticoagulation, immobility, cancer or post-op, plus new agitation, a fast breathing rate or hypoxia: say the words \"could this be a PE?\" when you call.","trick",3],
 ["Ready for the bad day","Check pulses after cath","After a cath or a sheath or femoral line comes out, check pulses and look under the sheet often. A hematoma can hide right under the linens.","trick",3]
 ],
 src:[["The Nursing Directory: 200+ nursing hacks (allnurses + Reddit compilation)","https://thenursingdirectory.com/nursing-hacks"],["NursesLabs: Nursing hacks","https://nurseslabs.com/nursing-hacks/"],["allnurses: Things you only learn on the floor","https://allnurses.com/things-learn-floor-t329927/"],["allnurses: Clinical tidbits I wish someone told me","https://allnurses.com/clinical-tidbits-i-wish-someone-t449063/?page=4"],["allnurses: New to ICU, what have you learned","https://allnurses.com/new-icu-what-learn-far-t335559/?page=4"],["allnurses: What's your best nurse hack","https://allnurses.com/whats-best-nurse-hack-t664313/?page=4"],["allnurses: Tips for a new nurse going into ICU","https://allnurses.com/tips-new-nurse-going-icu-t443044/?page=2"],["allnurses: Clinical tidbits, page 5","https://allnurses.com/clinical-tidbits-i-wish-someone-t449063/?page=5"]]
}
];
