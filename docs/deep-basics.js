/* Deep dives, rebuilt 2026-12-11: start at the bedside and climb. Each module gets one "watch first" video, then
   steps written person to person, each with an analogy, a one-line "remember it" and two quick checks. The
   specialist sections from deep-content.js move to an optional "Go deeper" level at the end. */
const DEEP_BASICS={
trop:{
 watch:{t:"Cardiovascular System: Diagnostic Tests – Labs (Level Up RN, ~11 min)",q:"Level Up RN cardiovascular system diagnostic tests labs",note:"Nursing-level overview of the cardiac labs. Watch the troponin part first, then read Step 1."},
 steps:[
 {id:"tb1",h:"Step 1 · What troponin is, in one minute",b:`
<p>Your heart is built from muscle cells, and each one is packed with tiny machinery that makes it squeeze. <b>Troponin is one of the parts of that machinery.</b> It belongs <i>inside</i> heart cells, not floating in the blood. A healthy person has only a trace in the blood.</p>
<p>When heart cells get injured or die, their walls break and troponin leaks out into the bloodstream. The lab measures how much got out.</p>
<p class="dp-ana"><b>Picture it:</b> heart cells are water balloons filled with troponin. A pinhole lets a little out; a burst lets a lot out. The more balloons that pop, the higher the troponin.</p>`,
 rem:"Troponin in the blood means heart muscle cells were damaged. It tells you THAT the heart got hurt, not WHY.",
 chk:[{q:"Where does troponin normally live?",c:["In the blood","Inside heart muscle cells","In the liver","In the coronary arteries"],a:1,x:"It's part of the contraction machinery inside the cells. It only reaches the blood when cells are damaged."},
 {q:"A high troponin tells you:",c:["The patient is having a clot in a coronary artery","Heart muscle was injured, but not the cause","The kidneys are failing","Nothing without a CK-MB"],a:1,x:"Troponin proves injury. The cause (clot, low oxygen, sepsis, PE…) is a separate question."}]},
 {id:"tb2",h:"Step 2 · How a heartbeat works, and troponin's job",b:`
<p>Inside each heart cell, two kinds of protein strands lie side by side: thick ones (<b>myosin</b>) and thin ones (<b>actin</b>). Myosin has little heads that grab actin and pull. All those tiny pulls together shorten the cell. That's the squeeze.</p>
<p class="dp-ana"><b>Picture it:</b> a rowing team (myosin) pulling on a rope (actin).</p>
<p>At rest, something has to stop the rowers from grabbing the rope, or the heart would stay clenched. That's troponin's job. A cover called <b>tropomyosin</b> lies over the grab spots on the rope, and <b>troponin holds the cover in place</b>. Troponin is the lock.</p>
<p><b>Calcium is the key:</b></p>
<ol><li>The electrical signal (the QRS you see on the monitor) lets calcium flood into the cell.</li>
<li>Calcium latches onto troponin. Troponin changes shape and pulls the cover off.</li>
<li>The rowers grab and pull: <b>systole</b>.</li>
<li>The cell pumps the calcium back into storage, the cover slides back, and the heart relaxes and fills: <b>diastole</b>.</li></ol>
<p>Both pulling and pumping calcium away cost energy (<b>ATP</b>). Relaxing isn't free, which is why a starving heart gets stiff before it gets weak.</p>
<p>Troponin has three parts: <b>C</b> grabs Calcium, <b>I</b> is the Inhibitor (it holds the brake), <b>T</b> Ties it to tropomyosin. The heart's versions of <b>I and T</b> are shaped differently from the ones in your leg muscles, so the lab can tell heart troponin from skeletal muscle. The heart's C is the same as some skeletal muscle, so it's never measured.</p>`,
 rem:"Calcium is the key, troponin is the lock, myosin is the rowers, and ATP fuels both the pull and the letting go.",
 chk:[{q:"What makes troponin release the brake so the heart can squeeze?",c:["Potassium","Sodium","Calcium","Oxygen"],a:2,x:"Calcium binds troponin C, troponin changes shape, and the cover moves off actin."},
 {q:"Why do labs measure troponin I or T, but never C?",c:["C is too small to measure","The heart versions of I and T are unique to heart; C isn't","C only appears after 2 weeks","C is in the liver"],a:1,x:"Cardiac I and T have heart-only shapes the test can target. Cardiac C matches some skeletal muscle."}]},
 {id:"tb3",h:"Step 3 · Why heart cells die and spill troponin",b:`
<p>Heart muscle burns oxygen nonstop to make ATP. Block a coronary artery and the cells downstream lose their oxygen, so they can't make ATP.</p>
<p>Without ATP, the pumps that keep sodium and calcium where they belong stop working. Calcium piles up inside the cell, the cell swells, enzymes start chewing it up from the inside, and the cell wall breaks. Troponin spills out.</p>
<p class="dp-ana"><b>Picture it:</b> a factory whose power got cut. The sump pumps quit, it floods, and eventually the walls give way and everything inside washes into the street.</p>
<p>It isn't instant. In a total blockage, cells start dying at roughly <b>20–40 minutes</b>, and the death spreads from the <b>inner layer (endocardium) outward</b> over hours. That's why every minute you open the artery sooner saves muscle: "time is muscle."</p>
<p>Anything that starves or injures heart cells can do it, not only a clot: heart rate of 160, BP in the 70s, hemoglobin of 6, SpO₂ in the 80s, sepsis, a big PE straining the right ventricle, or inflammation of the heart (myocarditis).</p>`,
 rem:"No oxygen → no ATP → pumps fail → the cell bursts → troponin spills.",
 chk:[{q:"When oxygen is cut off, what does the heart cell run out of first that matters most?",c:["Troponin","ATP (energy)","Sodium","Calcium"],a:1,x:"No oxygen means no ATP; every failure after that follows from the energy crash."},
 {q:"Which layer of the heart wall dies first in a blockage?",c:["The outer layer (epicardium)","The inner layer (endocardium)","The pericardium","All layers at the same time"],a:1,x:"The inner layer is squeezed hardest and is last in line for blood, so it dies first. The damage moves outward over hours."}]},
 {id:"tb4",h:"Step 4 · Reading the number: timing and the trend",b:`
<p><b>Timeline:</b> with today's high-sensitivity tests, troponin starts rising within about <b>1–3 hours</b>, usually peaks around <b>12–48 hours</b>, and can stay up for <b>7–10 days (troponin I)</b> or <b>up to about 2 weeks (troponin T)</b>.</p>
<p>Why so long? A little troponin floats loose in the cell and leaks out early. Most of it is built into the machinery and only comes out slowly as the dead cell gets broken down.</p>
<p>That timeline means two things:</p>
<ul><li>A normal troponin 45 minutes after the pain started <b>doesn't rule anything out</b>. That's why repeats are drawn.</li>
<li>A high troponin today could be left over from a heart attack last week.</li></ul>
<p><b>Units:</b> high-sensitivity tests usually report in <b>ng/L</b> (whole numbers like 12 or 45). Older tests used <b>ng/mL</b> (like 0.04). 1 ng/mL = 1,000 ng/L. "45" on a new test is not a scary number by itself.</p>
<p><b>Normal:</b> the cut-off is the "<b>99th percentile</b>": the level 99 out of 100 healthy people fall below. Above it counts as heart injury. The exact number depends on the lab's machine (and sometimes on sex), so go by your lab's reference range.</p>
<p><b>The trend beats any single number.</b> Providers want to know if it's rising or falling (the "delta"). A dialysis patient who sits at 30 for months is very different from someone who goes 8 → 52 in two hours.</p>`,
 rem:"An early normal isn't safe, so repeat it. The trend beats one number. Know your lab's units and cut-off.",
 chk:[{q:"Chest pain started 45 minutes ago and the first troponin is normal. MI ruled out?",c:["Yes","No: it may not have risen yet; repeat per protocol","Only if CK-MB is normal","Yes, if the patient is under 50"],a:1,x:"Troponin takes time to leak out. Repeats are built into every chest-pain protocol."},
 {q:"Which is more worrying?",c:["A dialysis patient steady at 30 for months","A patient who goes from 8 to 52 in two hours","They're the same","Neither: both are under 100"],a:1,x:"A fast rise means active, ongoing injury. A stable value in kidney disease is usually chronic."}]},
 {id:"tb5",h:"Step 5 · Heart attack, or something else?",b:`
<p>A high troponin means the heart was <b>injured</b>. It only counts as a <b>heart attack (MI)</b> when there's also evidence the injury came from lack of blood flow: symptoms, ECG changes, a new wall-motion problem on echo, or a clot seen in the cath lab.</p>
<ul>
<li><b>Type 1 MI</b> is the classic one. Plaque in a coronary artery cracks, a clot forms, and flow stops. Treatment: antiplatelets, anticoagulation, the cath lab.</li>
<li><b>Type 2 MI</b> is supply vs. demand. The arteries may be fine, but the heart can't get what it needs: AFib at 160, hemoglobin 6, BP in the 70s, SpO₂ in the 80s. <b>Treat the cause</b> (rate control, blood, pressure, oxygen). Piling on blood thinners can be the wrong move, for example in a GI bleed.</li>
<li><b>Injury without an MI:</b> sepsis, PE, heart failure, kidney failure, myocarditis, stress cardiomyopathy (Takotsubo), cardioversion, chest trauma, some chemo drugs.</li>
</ul>
<p class="dp-ana"><b>Picture it:</b> type 1 is a pipe that got blocked. Type 2 is a pipe that's fine, but the pump upstream is running dry or the house is demanding more water than the pipe can carry.</p>
<p><b>STEMI is diagnosed on the ECG, not with troponin.</b> Never wait for a lab result to call a STEMI.</p>`,
 rem:"Type 1 is a clot. Type 2 is supply vs. demand. ECG first, always.",
 chk:[{q:"GI bleed, hemoglobin 6.5, HR 130, troponin rising, ECG with ST depression that improves after transfusion. Most likely:",c:["Type 1 MI","Type 2 MI","Not cardiac at all","A lab error"],a:1,x:"Not enough oxygen-carrying blood plus a fast rate starved the heart. Fix the cause: blood, rate. Blood thinners would worsen the bleed."},
 {q:"The ECG shows ST elevation and the troponin isn't back yet. You:",c:["Wait for the troponin","Activate the STEMI/cath-lab process per protocol now","Repeat the ECG in an hour","Draw a CK-MB"],a:1,x:"STEMI is an ECG diagnosis. Troponin never delays reperfusion."}]},
 {id:"tb6",h:"Step 6 · What you do at the bedside",b:`
<ul>
<li><b>Chest pain → 12-lead within 10 minutes.</b> Compare with the old one, and repeat whenever the pain changes.</li>
<li><b>Draw troponin on time</b> and chart the exact draw time. Repeats go to the same lab, because different machines give different numbers.</li>
<li><b>Report the trend and the story together:</b> "Troponin 52, up from 8 two hours ago, still having pressure, new ST depression in V4–V6."</li>
<li><b>Hunt the type 2 drivers:</b> rhythm and rate, hemoglobin, BP, SpO₂, signs of sepsis, kidney function.</li>
<li><b>Typical ACS care per the provider:</b> aspirin, an anticoagulant, nitroglycerin if BP allows (hold it for hypotension, a right-ventricle infarct, or a recent Viagra-type drug), a statin, continuous monitoring.</li>
<li><b>Ask about high-dose biotin</b> (hair, skin and nail supplements). It can falsely <i>lower</i> some troponin tests.</li>
</ul>`,
 rem:"ECG first, draw on time, report the trend plus the story, find the driver.",
 chk:[{q:"Why must repeat troponins go to the same lab?",c:["Insurance rules","Different machines use different tests and numbers aren't interchangeable","Troponin spoils in transport","They don't need to"],a:1,x:"Troponin I tests especially differ between manufacturers. Comparing across machines gives a fake delta."},
 {q:"Before nitroglycerin, which finding makes you hold it and call?",c:["Heart rate 88","Recent sildenafil (Viagra) or a BP of 82/50","Troponin rising","Chest pain 6/10"],a:1,x:"Nitrates plus PDE-5 inhibitors or existing hypotension can drop BP dangerously. Right-ventricle infarcts are preload-dependent too."}]}
 ]},
tpn:{
 watch:{t:"Parenteral Nutrition: Nursing School Nutrition Essentials (Level Up RN, ~5 min)",q:"Level Up RN Parenteral Nutrition Nursing School Nutrition Essentials",note:"Short and practical. Watch it, then read Step 1."},
 steps:[
 {id:"pb1",h:"Step 1 · What TPN is and who needs it",b:`
<p>Normally food goes mouth → stomach → intestines. The gut breaks it down into small pieces and absorbs them into the blood. <b>TPN skips the gut completely.</b> Everything the body needs, already broken down, goes straight into a vein.</p>
<p>"<b>Total</b>" means it's all of their nutrition. "<b>Parenteral</b>" means not through the gut.</p>
<p><b>Who gets it:</b> people whose gut can't be used or can't absorb enough. Examples: bowel obstruction, short bowel after surgery, an ileus that won't quit, a high-output fistula, some cases of severe pancreatitis or bowel ischemia.</p>
<p><b>The rule: if the gut works, use it.</b> A tube feed keeps the gut lining alive and causes far fewer infections. TPN is the backup, not the upgrade.</p>
<p><b>Timing (ASPEN):</b> a well-nourished ICU patient can usually wait about 7 days before starting TPN. A malnourished patient starts sooner.</p>`,
 rem:"TPN is IV food for when the gut can't do the job. If the gut works, use the gut.",
 chk:[{q:"A patient can tolerate tube feeds. TPN or tube feeds?",c:["TPN, because it's more complete","Tube feeds: if the gut works, use it","Both at full dose","Neither"],a:1,x:"Enteral feeding protects the gut lining and causes fewer line infections."},
 {q:"\"Parenteral\" means:",c:["Given by a parent","Not through the GI tract","Through a feeding tube","By mouth"],a:1,x:"Par (beside) + enteral (intestine): around the gut, through a vein."}]},
 {id:"pb2",h:"Step 2 · What's in the bag, and why it needs a central line",b:`
<p>Think of the bag as a full meal, already digested:</p>
<ul>
<li><b>Dextrose (sugar):</b> the main energy. 3.4 kcal per gram.</li>
<li><b>Amino acids (protein building blocks):</b> for healing, immune cells and keeping muscle. 4 kcal per gram.</li>
<li><b>Lipids (the milky white fat emulsion):</b> dense calories plus essential fats the body can't make. 20% lipid = 2 kcal per mL.</li>
<li><b>Electrolytes:</b> sodium, potassium, magnesium, calcium, phosphate.</li>
<li><b>Vitamins and trace elements:</b> zinc, copper, selenium and others.</li>
</ul>
<p><b>2-in-1</b> bags are clear, with the lipid run separately. <b>3-in-1</b> bags have everything mixed and look white.</p>
<p><b>Why a central line:</b> the bag is extremely concentrated (high osmolarity).</p>
<p class="dp-ana"><b>Picture it:</b> an arm vein is a garden hose with a trickle running through it. Pour syrup in and it irritates and inflames the vessel (phlebitis, clots). A central line ends in the superior vena cava near the heart, where liters of blood rush past every minute and dilute it instantly.</p>
<p>Peripheral PN (PPN) exists, but it has to be dilute (under about 900 mOsm/L) and is short-term only.</p>
<p><b>Hidden calories:</b> propofol is a fat emulsion too, at 1.1 kcal per mL. Dietitians count it.</p>`,
 rem:"The bag is sugar, protein, fat, salts and vitamins. It's concentrated, so it goes central, where fast blood flow dilutes it.",
 chk:[{q:"Why does full-strength TPN need a central line?",c:["So it runs faster","It's highly concentrated, and only high blood flow dilutes it safely","Central lines don't get infected","The bag is too heavy"],a:1,x:"High osmolarity damages small veins. SVC flow dilutes it immediately."},
 {q:"Your patient is on propofol at 20 mL/h. Why does the dietitian care?",c:["Propofol blocks TPN","Propofol is a fat emulsion (1.1 kcal/mL), so it adds calories and fat","Propofol lowers blood sugar","They don't"],a:1,x:"That's about 530 kcal a day of fat, and it can push triglycerides up."}]},
 {id:"pb3",h:"Step 3 · How the body uses it: insulin is the doorman",b:`
<p>Sugar can only get into most cells when <b>insulin opens the door</b>. When TPN dextrose runs in, the pancreas releases insulin, the doors on muscle and fat cells open, sugar goes in, and the cells burn it for ATP.</p>
<p><b>Insulin drags more than sugar inside.</b> It also pulls <b>potassium, phosphate and magnesium</b> into the cells, which need them to process sugar and make ATP. And it makes the kidneys hold on to sodium and water. Keep that in mind, because it's the whole story of refeeding syndrome in Step 4.</p>
<p><b>Thiamine (vitamin B1) is the spark plug</b> for burning sugar. Without it:</p>
<ul><li>Sugar backs up into lactate, causing lactic acidosis.</li>
<li>The brain suffers: Wernicke's, with confusion, an unsteady walk and abnormal eye movements.</li>
<li>The heart can fail.</li></ul>
<p>That's why malnourished patients get thiamine before or with the sugar.</p>
<p><b>Too much sugar:</b> above about 4–5 mg/kg/min the body can't burn it all. The extra turns into fat (fatty liver), makes extra CO₂ (harder to wean off the vent), and runs blood sugar up.</p>
<p><b>Fat</b> gets broken down in the blood vessels and burned for energy. Go 1–3 weeks with no fat at all and you get essential fatty acid deficiency: scaly rash, hair loss, poor healing.</p>
<p><b>Protein</b> supplies building blocks for repair. A sick body breaks down its own muscle anyway; feeding slows that down.</p>`,
 rem:"Insulin opens the door for sugar and drags potassium, phosphate and magnesium in with it. Thiamine is the spark plug.",
 chk:[{q:"Besides sugar, insulin moves which electrolytes into cells?",c:["Sodium and chloride","Potassium, phosphate and magnesium","Calcium only","None"],a:1,x:"That shift is why those three can crash when feeding starts."},
 {q:"Why give thiamine before or with dextrose in a malnourished patient?",c:["It prevents line infection","It's needed to burn sugar; without it, lactic acidosis and Wernicke's","It lowers potassium","It thins the TPN"],a:1,x:"Thiamine is a required helper for turning sugar into usable energy."}]},
 {id:"pb4",h:"Step 4 · Refeeding syndrome: the one that kills",b:`
<p><b>Picture a starving person.</b> Their insulin has been low for weeks. The body has been burning fat and muscle, and the cells' stores of phosphate, potassium and magnesium are drained. The blood levels can still look normal, because the body keeps the blood topped off from its shrinking reserves.</p>
<p><b>Now start a lot of sugar.</b> Insulin surges, the doors fly open, and phosphate, potassium and magnesium rush into the cells all at once. Blood levels crash, usually within the first 2–4 days. Thiamine gets used up.</p>
<p class="dp-ana"><b>Picture it:</b> a bank account that's nearly empty while the displayed balance still looks fine. The moment a big bill hits, it's overdrawn.</p>
<p><b>What the crash does:</b></p>
<ul>
<li><b>Low phosphate:</b> not enough to make ATP, so breathing muscles weaken (failure to wean, respiratory failure), the heart weakens, and you can see confusion, seizures or rhabdo.</li>
<li><b>Low potassium and low magnesium:</b> arrhythmias.</li>
<li><b>Sodium and water retention plus a weak heart:</b> fluid overload and pulmonary edema.</li>
<li><b>No thiamine:</b> Wernicke's and lactic acidosis.</li>
</ul>
<p><b>Who's at risk:</b> very low BMI, big recent weight loss, little or no food for more than 5–10 days, alcohol use disorder, anorexia, and low K/Phos/Mg before starting.</p>
<p><b>Prevention (ASPEN 2020):</b></p>
<ul><li><b>Start low:</b> 100–150 g dextrose or 10–20 kcal/kg on day 1.</li>
<li><b>Go slow:</b> advance over days.</li>
<li><b>Thiamine</b> 100 mg before feeding, then daily for 5–7 days.</li>
<li><b>Labs:</b> check K, Mg and Phos every 12 hours for the first 3 days, and replace them.</li></ul>`,
 rem:"Starved body + sugar → insulin → K, Phos and Mg vanish into the cells. Start low, go slow, give thiamine, check labs q12h.",
 chk:[{q:"Which electrolyte drop is the hallmark of refeeding syndrome?",c:["Sodium","Phosphate","Calcium","Chloride"],a:1,x:"Phosphate is needed to make ATP; its crash drives the respiratory and cardiac failure."},
 {q:"A malnourished patient with alcohol use disorder starts TPN. Day 2 phosphate is 1.2 and they're getting short of breath. Why?",c:["Line infection","Refeeding: low phosphate leaves the breathing muscles without ATP","Too much lipid","Normal adjustment"],a:1,x:"Report it, replace per order, and expect the team to slow the advance."}]},
 {id:"pb5",h:"Step 5 · Watching for trouble",b:`
<ul>
<li><b>Infection:</b> TPN is a sugary nutrient bath going into a central line. Fever or chills, especially right after the line is flushed, means cultures. Yeast (Candida) is a classic culprit.</li>
<li><b>High sugar:</b> check glucose every 4–6 hours at first. The usual ICU goal is 140–180. Insulin may be added to the bag.</li>
<li><b>Low sugar</b> if TPN stops suddenly, especially with insulin in the bag. Hang D10 at the same rate per protocol and check glucose.</li>
<li><b>Fluid overload:</b> daily weights, intake and output, lung sounds, edema.</li>
<li><b>Electrolytes:</b> BMP, Mg and Phos daily at first.</li>
<li><b>Triglycerides:</b> baseline, then weekly. Propofol adds fat.</li>
<li><b>Liver:</b> long-term TPN can cause fatty liver and bile backup, so LFTs weekly.</li>
<li><b>Albumin and prealbumin</b> fall with any inflammation, so they're a poor report card for nutrition in sick patients.</li>
</ul>`,
 rem:"Watch for infection, sugar both ways, fluid, lytes, fats and liver.",
 chk:[{q:"The TPN bag runs out early and pharmacy is 2 hours away. Insulin was in the bag. You:",c:["Leave it off","Hang D10 at the same rate per protocol and check glucose","Speed up the next bag to catch up","Give juice"],a:1,x:"Prevents hypoglycemia. Never 'catch up' by running TPN faster."},
 {q:"Fever and chills started right after you flushed the TPN lumen. Think:",c:["A reaction to saline","A line bloodstream infection: cultures and call","Refeeding","Normal"],a:1,x:"Flushing can shower bacteria from a colonized line into the blood."}]},
 {id:"pb6",h:"Step 6 · Bedside rules",b:`
<ul>
<li><b>Verify the bag</b> against the order, with a second nurse if policy says so.</li>
<li><b>Look at it.</b> A 3-in-1 should be evenly white. An oily layer or yellow streaks that won't mix back in means a "cracked" emulsion: don't hang it, call pharmacy. A 2-in-1 should be clear with no particles.</li>
<li><b>Dedicated lumen:</b> nothing else goes in it.</li>
<li><b>Filter:</b> 1.2 micron for anything containing fat; 0.2 micron for a 2-in-1 without fat.</li>
<li><b>Pump only.</b> Never speed it up to catch up.</li>
<li><b>Change the bag and tubing every 24 hours.</b> Lipid hung by itself: 12 hours max.</li>
<li><b>Line care:</b> hand hygiene, scrub the hub every time, CHG dressing.</li>
</ul>`,
 rem:"Right bag, right look, its own lumen, right filter, a pump, no catching up, change every 24 h.",
 chk:[{q:"Which filter for a 3-in-1 (lipid-containing) TPN?",c:["0.2 micron","1.2 micron","No filter","5 micron"],a:1,x:"Fat droplets would clog a 0.2 micron filter."},
 {q:"The 3-in-1 bag has a yellow oily layer that won't mix back in when you gently invert it. You:",c:["Shake hard and hang","Don't hang it; return it to pharmacy","Hang it through a 0.2 micron filter","Dilute it with saline"],a:1,x:"A cracked emulsion can send fat droplets into the lungs."}]}
 ]}
};
for(const m of DEEP){const b=DEEP_BASICS[m.id];if(b){m.watch=b.watch;m.steps=b.steps}}
