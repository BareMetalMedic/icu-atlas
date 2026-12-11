/* Deep dives: specialist-level modules, molecule to bedside. Sources are named in each section; numbers that depend on
   an assay or a protocol say so. Your hospital's lab and pharmacy protocols always win. */
const DEEP=[
{id:"trop",title:"Troponin",sub:"From the thin filament to the 0/1-hour algorithm",icon:"pulse",
sections:[
{id:"t1",h:"1 · The molecule: three subunits, one switch",b:`
<p><b>Troponin</b> is a three-protein complex bolted to the <b>thin filament</b> every ~38.5 nm, one per seven actin monomers, riding on the <b>tropomyosin</b> coiled-coil. It is the calcium switch that turns contraction on and off.</p>
<ul>
<li><b>TnC</b> (calcium-binding; gene <i>TNNC1</i> in heart). An EF-hand protein with an N-lobe and C-lobe. In cardiac TnC, <b>site I is defunct</b> (amino-acid substitutions kill Ca²⁺ binding), so <b>site II is the only regulatory site</b>. Sites III/IV in the C-lobe bind Ca²⁺ or Mg²⁺ with high affinity and are structural: they anchor TnC to TnI and stay occupied at rest.</li>
<li><b>TnI</b> (inhibitory; <i>TNNI3</i>). Its <b>inhibitory peptide</b> and C-terminal mobile domain hold actin–tropomyosin in the "off" position at low Ca²⁺. Its <b>switch peptide</b> binds the TnC N-lobe hydrophobic pocket when Ca²⁺ is on site II.</li>
<li><b>TnT</b> (tropomyosin-binding; <i>TNNT2</i>). The long, elongated anchor that ties the complex to tropomyosin and transmits the switch along it.</li>
</ul>
<p><b>Why cTnI and cTnT are cardiac-specific and TnC is not:</b> cardiac TnC is the same protein as slow-twitch skeletal TnC, so it can't tell you the heart was hurt. Cardiac TnI carries a unique <b>~31-amino-acid N-terminal extension</b> (with the PKA sites Ser23/24) not found in the skeletal isoforms, and cTnT has its own cardiac sequence. Assays use monoclonal antibodies aimed at those cardiac-only epitopes.</p>
<p><b>Genetics:</b> mutations in <i>TNNT2</i>, <i>TNNI3</i> and <i>TNNC1</i> cause hypertrophic (and some dilated/restrictive) cardiomyopathy, usually by changing myofilament Ca²⁺ sensitivity.</p>`},
{id:"t2",h:"2 · Excitation–contraction coupling, atom by atom",b:`
<ol>
<li>The action potential plateau opens <b>L-type Ca²⁺ channels</b> (Cav1.2) in the T-tubule. A small Ca²⁺ influx triggers <b>calcium-induced calcium release</b> through <b>RyR2</b> on the sarcoplasmic reticulum. Cytosolic free Ca²⁺ rises from ~100 nM to ~1 µM.</li>
<li>Ca²⁺ binds <b>TnC site II</b>, coordinated by the oxygen atoms of the EF-hand loop's acidic side chains (aspartate/glutamate carboxylates) and backbone carbonyls, roughly 7 oxygens around one ion. Binding opens the N-lobe and exposes a <b>hydrophobic patch</b>.</li>
<li>The <b>TnI switch peptide</b> moves into that patch, pulling the <b>inhibitory peptide</b> and mobile domain off actin.</li>
<li>Tropomyosin rolls across actin through three states (McKillop–Geeves model): <b>blocked → closed</b> (Ca²⁺-driven) <b>→ open</b> (strong myosin binding). Myosin-binding sites are exposed.</li>
<li>Cross-bridge cycle: myosin·ADP·Pi binds actin, <b>Pi release</b> drives the power stroke, ADP leaves, <b>ATP</b> binds and detaches myosin, ATP hydrolysis re-cocks the head. Each cycle costs one ATP.</li>
<li><b>Relaxation is active and also costs ATP:</b> <b>SERCA2a</b> pumps Ca²⁺ back into the SR (braked by unphosphorylated <b>phospholamban</b>), and the <b>Na⁺/Ca²⁺ exchanger</b> (3 Na⁺ in : 1 Ca²⁺ out) removes the rest. Ca²⁺ leaves TnC site II; TnI re-inhibits.</li>
</ol>
<p><b>β-adrenergic tuning:</b> PKA phosphorylates phospholamban (faster SERCA uptake) and <b>cTnI at Ser23/24</b>, which lowers myofilament Ca²⁺ sensitivity and speeds Ca²⁺ off TnC: faster relaxation (<b>lusitropy</b>), which keeps diastole long enough at high heart rates. <b>Levosimendan</b> works the other way: it binds TnC and stabilizes the Ca²⁺-bound state (a Ca²⁺ sensitizer) without raising intracellular Ca²⁺.</p>
<p><b>Why ischemia releases troponin:</b> no O₂ → no oxidative phosphorylation → ATP falls → Na⁺/K⁺-ATPase fails → Na⁺ and Ca²⁺ overload, cell swelling, calpain/protease activation and membrane rupture. Reperfusion adds reactive oxygen species and mitochondrial permeability-transition pore opening. Necrosis is <b>not instant</b>: in animal models it begins at ~20–40 min of occlusion and progresses as a wavefront from endocardium to epicardium over hours, which is why "time is muscle."</p>`},
{id:"t3",h:"3 · Release kinetics: two pools, one long tail",b:`
<ul>
<li><b>Cytosolic (free) pool:</b> a small fraction of total troponin (a few percent for cTnT, less for cTnI) sits free in the cytoplasm. It leaks first, with membrane damage, which is what high-sensitivity assays catch early.</li>
<li><b>Structural (myofibril-bound) pool:</b> the bulk. It is released as myofibrils are degraded by proteases over days, which explains the <b>long tail</b>: cTnI typically stays up ~7–10 days, cTnT up to ~10–14 days after a large MI.</li>
<li><b>Timing with hs assays:</b> detectable rise within ~1–3 h of symptom onset in many MIs; peak usually 12–48 h (earlier and higher with successful reperfusion: the "washout" peak).</li>
<li><b>What circulates:</b> not only intact complex. cTnI circulates largely as binary I–C and ternary T–I–C complexes and fragments; cTnT is progressively fragmented. Different antibodies see different forms, one reason assays aren't interchangeable.</li>
<li><b>Clearance:</b> fragments are cleared partly by the kidney and by the reticuloendothelial system. In CKD, baseline levels (especially cTnT) are chronically higher, so you lean on the <b>delta</b> (change), not a single value.</li>
</ul>
<p><b>Infarct size:</b> peak or 72–96 h troponin correlates with infarct size on cardiac MRI. Bigger number, more dead muscle, worse prognosis, but a number is never a diagnosis by itself.</p>`},
{id:"t4",h:"4 · Assays: what \"high-sensitivity\" really means",b:`
<ul>
<li><b>Units:</b> hs assays report in <b>ng/L</b> (whole numbers). Old contemporary assays used ng/mL (1 ng/mL = 1,000 ng/L).</li>
<li><b>Definition (IFCC):</b> an assay is high-sensitivity if it measures a value above its limit of detection in <b>≥50% of healthy people</b> and has <b>CV ≤10% at the 99th-percentile upper reference limit (URL)</b>.</li>
<li><b>99th-percentile URL</b> is the threshold for "myocardial injury." It is <b>assay-specific and often sex-specific</b>. Examples: Roche Elecsys hs-cTnT ~14 ng/L (single cut-off commonly used); Abbott Architect hs-cTnI ~26 ng/L overall, ~16 women and ~34 men. Check your lab's numbers; never carry a cut-off from one assay to another.</li>
<li><b>One maker, many makers:</b> cTnT comes from one manufacturer (Roche); cTnI has many assays with different antibodies and calibration. A cTnI of 40 on one platform is not a 40 on another.</li>
<li><b>Interferences:</b>
 <ul><li><b>Heterophile antibodies / human anti-animal antibodies</b> and <b>macrotroponin</b> (troponin bound to autoantibodies, cleared slowly): falsely high, flat, unexplained cTnI. Clues: no delta, no story; lab can repeat on another platform or after PEG precipitation.</li>
 <li><b>Biotin</b> (high-dose supplements) can falsely <b>lower</b> results on streptavidin–biotin immunoassays, including some hs-cTnT methods: a missed MI risk. Ask about hair/nail supplements.</li>
 <li><b>Skeletal muscle disease:</b> chronic myopathies and rhabdomyolysis can raise <b>cTnT</b> (re-expression/cross-reactivity) with a normal cTnI. If they disagree, think muscle.</li>
 <li><b>Hemolysis</b> can bias some assays; redraw a hemolyzed sample.</li></ul></li>
<li><b>Analytical noise:</b> near the cut-off, small changes (1–3 ng/L) can be noise. The algorithms set delta thresholds above that noise.</li>
</ul>`},
{id:"t5",h:"5 · Fourth Universal Definition of MI (2018)",b:`
<p><b>Myocardial injury</b> = any cTn value above the 99th-percentile URL. <b>Acute</b> if there is a <b>rise and/or fall</b> of cTn values; <b>chronic</b> if stably elevated.</p>
<p><b>Acute MI</b> = acute myocardial injury <b>plus clinical evidence of ischemia</b>, at least one of: ischemic symptoms; new ischemic ECG changes; new pathological Q waves; imaging evidence of new loss of viable myocardium or new regional wall-motion abnormality in an ischemic pattern; coronary thrombus on angiography or autopsy (type 1).</p>
<ul>
<li><b>Type 1:</b> atherothrombotic: plaque rupture or erosion with thrombus. The classic ACS. Treat with antithrombotics and revascularization.</li>
<li><b>Type 2:</b> supply–demand mismatch without acute atherothrombosis: tachyarrhythmia, severe anemia, hypotension/shock, hypoxemia, severe hypertension, coronary spasm, embolism, dissection. Treat the cause; aggressive anticoagulation can hurt (e.g., GI bleed with anemia).</li>
<li><b>Type 3:</b> cardiac death with symptoms/ECG suggesting ischemia before troponin could be drawn.</li>
<li><b>Type 4a:</b> PCI-related within 48 h: cTn >5× URL with normal baseline (or >20% rise if elevated and stable/falling) <b>plus</b> new ischemic evidence. <b>4b</b> stent thrombosis. <b>4c</b> restenosis.</li>
<li><b>Type 5:</b> CABG-related within 48 h: cTn >10× URL plus new Q waves, angiographic graft/native occlusion, or new imaging loss of viable myocardium.</li>
</ul>
<p><b>Non-ischemic injury</b> (elevated cTn without ischemia): myocarditis, Takotsubo, sepsis, PE with RV strain, heart failure, CKD, cardiac contusion, cardioversion/ablation, cardiotoxic chemo (anthracyclines, trastuzumab, immune checkpoint inhibitor myocarditis), stroke/subarachnoid hemorrhage, extreme endurance exercise, critical illness. Not MI, but it still predicts death and deserves an explanation.</p>
<p><b>MINOCA</b>: MI with non-obstructive coronaries (&lt;50% stenosis): plaque disruption, spasm, coronary embolism, spontaneous coronary artery dissection (SCAD); exclude myocarditis and Takotsubo (cardiac MRI is key).</p>`},
{id:"t6",h:"6 · Rapid algorithms: 0/1 h and 0/2 h",b:`
<p>High-sensitivity assays let the ED rule out MI fast by combining a <b>very low baseline</b> with a <b>tiny delta</b>. ESC guidelines (2020 NSTE-ACS, 2023 ACS) recommend the <b>0h/1h</b> (preferred) or <b>0h/2h</b> algorithm with <b>assay-specific</b> cut-offs. Example for Roche Elecsys hs-cTnT (ng/L), 0h/1h:</p>
<ul>
<li><b>Rule-out:</b> 0 h &lt;5 (if chest pain started &gt;3 h ago), or 0 h &lt;12 <b>and</b> 1 h delta &lt;3.</li>
<li><b>Rule-in:</b> 0 h ≥52, or 1 h delta ≥5.</li>
<li><b>Observe:</b> everyone else: a 3 h value, echo, clinical judgment.</li>
</ul>
<p>Abbott Architect hs-cTnI uses different numbers (rule-out 0 h &lt;4, or &lt;5 with 1 h delta &lt;2; rule-in ≥64 or delta ≥6). <b>Your hospital's protocol and assay decide; memorize the logic, not someone else's numbers.</b></p>
<p>Rule-out NPV for MI is &gt;99% in validation cohorts. The algorithm never overrides an ECG: <b>STEMI is diagnosed on the ECG</b> and goes to the cath lab without waiting for troponin. The US 2021 AHA/ACC chest-pain guideline also endorses hs-cTn pathways with risk scores (HEART, EDACS) to sort the "observe" zone.</p>
<p><b>Timing errors that fool you:</b> a very early presenter (&lt;3 h) can have a normal first value; the clock is the <b>draw time</b>, not the result time; the 1 h sample must be 1 h (±10 min) after the first, on the same assay.</p>`},
{id:"t7",h:"7 · Troponin in the ICU and after surgery",b:`
<ul>
<li><b>Sepsis/shock:</b> elevated in a large share of septic patients; mechanisms include demand ischemia, cytokine and endotoxin toxicity, microvascular dysfunction, catecholamine excess. Independently associated with mortality. Usually type 2 MI or non-ischemic injury; look for ECG changes and new wall-motion problems before calling it type 1.</li>
<li><b>Pulmonary embolism:</b> RV pressure overload → RV ischemia → troponin. A positive troponin plus RV dysfunction moves PE to intermediate-high risk (ESC 2019), which changes monitoring and rescue-therapy planning.</li>
<li><b>MINS (myocardial injury after noncardiac surgery):</b> post-op troponin elevation, mostly silent (no chest pain, often no ECG change). In the VISION cohort, peak post-op hs-cTnT was strongly associated with 30-day mortality, with risk rising with the level. Many centers now screen high-risk patients on post-op days 1–3.</li>
<li><b>Heart failure:</b> chronically elevated in many patients; a rising trend signals ongoing injury and worse outcomes.</li>
<li><b>Renal failure:</b> chronic elevation is common; use serial values and the delta. A dialysis patient with chest pain and a rising troponin is having an MI until proven otherwise.</li>
<li><b>Neuro:</b> SAH and stroke cause catecholamine-mediated injury (neurogenic stunned myocardium).</li>
</ul>`},
{id:"t8",h:"8 · Bedside: what the nurse owns",b:`
<ul>
<li><b>ECG within 10 minutes</b> of chest pain arrival; repeat with new or changing pain, and compare to the old one. Troponin never delays a STEMI activation.</li>
<li><b>Draw on time and document the exact draw time.</b> The algorithm is built on minutes. Use the same lab (assay) for serial values.</li>
<li><b>Report the delta and the trend</b>, not just "troponin is 40." "40, up from 12 an hour ago, with new ST depression in V4–V6" is an emergency.</li>
<li><b>Context checklist:</b> pain onset time, rhythm (AFib RVR? VT?), hemoglobin, BP, SpO₂, renal function, recent cardioversion/procedure, biotin use.</li>
<li><b>Type 1 bundle:</b> aspirin (unless contraindicated), anticoagulation per protocol, P2Y12 per cardiology, nitro for ongoing pain if no hypotension/RV infarct/PDE-5 inhibitor, high-intensity statin, beta-blocker if no heart failure or shock. Morphine only if refractory pain (it delays oral P2Y12 absorption).</li>
<li><b>Type 2:</b> fix the driver: rate control, transfusion threshold per protocol, oxygenation, BP. Escalate if the delta keeps climbing.</li>
<li><b>CK-MB and myoglobin are obsolete</b> for diagnosis with hs-troponin available. CK-MB is sometimes used for reinfarction or peri-procedural questions per local practice.</li>
</ul>`}
],
vids:[
{t:"Cardiac excitation–contraction coupling (Ninja Nerd)",q:"Ninja Nerd cardiac muscle excitation contraction coupling"},
{t:"Troponin and tropomyosin: the calcium switch",q:"troponin tropomyosin calcium switch muscle contraction animation"},
{t:"Cross-bridge cycle animation",q:"cross bridge cycle myosin actin animation"},
{t:"High-sensitivity troponin explained",q:"high sensitivity troponin explained 99th percentile"},
{t:"Fourth Universal Definition of MI, type 1 vs type 2",q:"type 1 vs type 2 myocardial infarction fourth universal definition"},
{t:"ESC 0/1-hour algorithm",q:"ESC 0 1 hour algorithm high sensitivity troponin"},
{t:"ICU Advantage: ACS",q:"ICU Advantage acute coronary syndrome"},
{t:"MINS: troponin after surgery",q:"myocardial injury after noncardiac surgery MINS troponin"}
],
quiz:[
{q:"Which troponin subunit is NOT used as a cardiac biomarker, and why?",c:["TnC: the cardiac form is identical to slow-skeletal TnC","TnT: it is only in skeletal muscle","TnI: it never leaves the cell","TnC: it has no calcium-binding sites"],a:0,x:"Cardiac TnC (TNNC1) is shared with slow-twitch skeletal muscle, so it isn't heart-specific. cTnI and cTnT have cardiac-only sequences."},
{q:"In cardiac TnC, which calcium-binding site regulates contraction?",c:["Site II","Site I","Site III","Site IV"],a:0,x:"Site I is defunct in cardiac TnC; site II in the N-lobe is the single regulatory site. Sites III/IV are structural, high-affinity Ca²⁺/Mg²⁺ sites."},
{q:"What feature makes cardiac TnI distinguishable from skeletal TnI?",c:["A ~31-amino-acid N-terminal extension containing PKA sites Ser23/24","A heme group","An extra EF-hand","A glycosylation site in the C-terminus"],a:0,x:"The cardiac-only N-terminal extension carries the Ser23/24 PKA sites and gives antibodies a cardiac-specific epitope."},
{q:"PKA phosphorylation of cTnI at Ser23/24 causes:",c:["Lower myofilament Ca²⁺ sensitivity and faster relaxation","Higher Ca²⁺ sensitivity and slower relaxation","Troponin release into the blood","Permanent inhibition of contraction"],a:0,x:"It speeds Ca²⁺ dissociation from TnC: lusitropy, protecting diastolic filling at high heart rates during β-stimulation."},
{q:"The trigger for sarcoplasmic reticulum Ca²⁺ release in cardiomyocytes is:",c:["Ca²⁺ entering through L-type channels activating RyR2","Direct voltage coupling of DHPR to RyR1 as in skeletal muscle","IP3 from the endothelium","Sodium binding to TnC"],a:0,x:"Calcium-induced calcium release. Skeletal muscle uses mechanical DHPR–RyR1 coupling; heart needs trigger Ca²⁺."},
{q:"Which step of the cross-bridge cycle directly requires ATP binding?",c:["Detachment of myosin from actin","The power stroke","Ca²⁺ binding to TnC","Tropomyosin moving to the blocked state"],a:0,x:"ATP binding releases myosin from actin; hydrolysis re-cocks it; Pi release drives the power stroke. No ATP = rigor."},
{q:"Why does relaxation require energy?",c:["SERCA2a pumps Ca²⁺ back into the SR using ATP","Tropomyosin must be phosphorylated","Troponin is degraded and resynthesized each beat","It doesn't; relaxation is passive"],a:0,x:"SERCA consumes ATP; the Na⁺/Ca²⁺ exchanger depends on the Na⁺ gradient maintained by Na⁺/K⁺-ATPase. Ischemia impairs relaxation early (diastolic dysfunction)."},
{q:"Levosimendan improves contractility mainly by:",c:["Binding TnC and stabilizing its Ca²⁺-bound state","Raising intracellular cAMP like dobutamine","Blocking Na⁺/K⁺-ATPase like digoxin","Opening L-type Ca²⁺ channels"],a:0,x:"A calcium sensitizer: more force at the same Ca²⁺, without the Ca²⁺ overload of inotropes (it also opens K-ATP channels → vasodilation)."},
{q:"Why does troponin stay elevated for a week or more after a large MI?",c:["The structural, myofibril-bound pool is released slowly as myofibrils degrade","The kidneys stop clearing it","The liver makes more troponin","Troponin has a half-life of 10 days"],a:0,x:"The early rise is the small cytosolic pool; the long tail is the structural pool released over days."},
{q:"An assay is 'high-sensitivity' if it:",c:["Detects troponin in ≥50% of healthy people and has CV ≤10% at the 99th-percentile URL","Reads in ng/mL","Detects any MI within 10 minutes","Is made by Roche"],a:0,x:"IFCC criteria: detectability in most healthy people and precision at the decision limit."},
{q:"Myocardial injury is defined as:",c:["Any cTn above the 99th-percentile URL","Any cTn above 0","A cTn rise with ST elevation","A CK-MB above normal"],a:0,x:"Fourth UDMI. It becomes 'acute' with a rise and/or fall, and 'MI' only with clinical evidence of ischemia."},
{q:"A septic patient in AFib at 150 with Hgb 6.8 has troponin 18 → 64 ng/L and diffuse ST depression that resolves with rate control. Most likely:",c:["Type 2 MI","Type 1 MI","Type 3 MI","Type 4a MI"],a:0,x:"Supply–demand mismatch (tachycardia, anemia, sepsis) with ischemic evidence: type 2. Treat the cause."},
{q:"Type 1 MI is caused by:",c:["Atherothrombosis: plaque rupture or erosion with thrombus","Anemia and tachycardia","PCI","CABG"],a:0,x:"Classic ACS physiology; treated with antithrombotics and often revascularization."},
{q:"Threshold for type 4a (PCI-related) MI with a normal baseline:",c:["cTn >5× the 99th-percentile URL within 48 h plus new ischemic evidence","Any rise after PCI","cTn >10× URL","cTn >3× URL with chest pain only"],a:0,x:"4a requires >5× URL plus ECG, angiographic or imaging evidence. CABG (type 5) uses >10×."},
{q:"cTnT is elevated but cTnI is normal in a patient with chronic myopathy and no chest pain. Think:",c:["Skeletal muscle source of cTnT","Missed MI","Heterophile antibodies against cTnI","Hemolysis"],a:0,x:"Diseased skeletal muscle can re-express or cross-react with cTnT. Discordance points to muscle."},
{q:"A patient takes 10 mg/day biotin for hair. On a streptavidin–biotin troponin assay, the risk is:",c:["Falsely low troponin","Falsely high troponin","No effect","Hemolysis"],a:0,x:"Excess biotin blocks the capture step in some immunoassays and lowers the result: a missed-MI risk."},
{q:"A cTnI is persistently ~90 ng/L for months with no delta, no symptoms, normal echo. Leading suspicion:",c:["Macrotroponin or heterophile antibody interference","Ongoing silent MI every day","Renal failure always","Laboratory confused cTnT and cTnI"],a:0,x:"Flat, unexplained cTnI suggests an immunoglobulin-bound complex (slow clearance) or antibody interference. Lab can test on another platform or with PEG precipitation."},
{q:"Why can't you compare cTnI results from two different hospitals' analyzers?",c:["Different antibodies and calibration: assays aren't standardized","cTnI decays in transport","They use different units always","cTnI is different in each person"],a:0,x:"Many cTnI assays exist without a reference standard. Serial values must be on the same assay."},
{q:"In the ESC 0/1-h algorithm, what makes the very-low single-value rule-out safe?",c:["Chest pain started more than ~3 hours before the draw","The patient is under 65","The ECG shows ST elevation","Two values were drawn 6 hours apart"],a:0,x:"A very early presenter may not have released troponin yet, so the single-value rule-out applies only to pain >3 h before the first draw."},
{q:"A STEMI on ECG with a normal first troponin:",c:["Activate the cath lab now","Wait for the 1-hour troponin","Repeat ECG in 3 hours","Rule out MI"],a:0,x:"STEMI is an ECG diagnosis. Troponin never delays reperfusion."},
{q:"For Roche hs-cTnT 0/1-h (ESC), a rule-in is:",c:["0 h ≥52 ng/L or 1-h delta ≥5","0 h ≥14 ng/L alone","1-h delta ≥1","0 h <5 ng/L"],a:0,x:"Rule-in: very high baseline or a meaningful early rise. (Assay-specific numbers: follow your hospital's protocol.)"},
{q:"Why use the delta instead of a single value in CKD?",c:["Baseline troponin is often chronically elevated, so the change separates acute from chronic injury","Troponin is unmeasurable in CKD","Dialysis removes all troponin","CKD patients can't have MI"],a:0,x:"Chronic elevation is common; acute injury shows a rise and/or fall."},
{q:"In intermediate-risk PE, a positive troponin plus RV dysfunction means:",c:["Intermediate-high risk: closer monitoring and rescue reperfusion readiness","Immediate type 1 MI treatment","Low risk for outpatient care","Stop anticoagulation"],a:0,x:"ESC 2019 PE stratification: RV dysfunction + troponin = intermediate-high risk."},
{q:"MINS is notable because:",c:["Most cases are silent, yet post-op troponin level predicts 30-day mortality","It always causes chest pain","It only occurs after cardiac surgery","It needs ST elevation for diagnosis"],a:0,x:"VISION cohort: post-op hs-cTnT elevation, usually asymptomatic, strongly associated with 30-day death."},
{q:"Ischemic necrosis in the myocardium progresses:",c:["As a wavefront from endocardium to epicardium over hours","Instantly through the full wall","From epicardium inward","Only in the septum"],a:0,x:"The subendocardium is most vulnerable (highest wall stress, last to perfuse). Reperfusion within the first hours salvages the outer wall."},
{q:"Which cell event most directly causes troponin to leave the myocyte in ischemia?",c:["ATP depletion → ion pump failure → Ca²⁺ overload → protease activation and membrane rupture","Increased SERCA activity","Phosphorylation of TnI","Tropomyosin degradation by insulin"],a:0,x:"Energy failure cascades into Na⁺/Ca²⁺ overload, calpain activation and loss of membrane integrity."},
{q:"Morphine in NSTE-ACS should be limited because:",c:["It delays absorption and effect of oral P2Y12 inhibitors","It raises troponin","It causes coronary spasm","It is an antiplatelet"],a:0,x:"Opioids slow gastric emptying, delaying clopidogrel/ticagrelor/prasugrel platelet inhibition. Use for refractory pain only."},
{q:"Nitroglycerin is avoided in an inferior MI when:",c:["RV infarction or hypotension is present, or a PDE-5 inhibitor was taken recently","Troponin is above 100","The patient has chest pain","The patient is on aspirin"],a:0,x:"RV infarcts are preload-dependent; nitrates can crash BP. PDE-5 inhibitors plus nitrates cause profound hypotension."},
{q:"Peak troponin after a large reperfused MI is generally:",c:["Earlier and higher than in a non-reperfused MI (washout)","Later and lower","The same timing","Absent"],a:0,x:"Restored flow washes out released protein, producing an earlier, sharper peak."},
{q:"MINOCA workup should include cardiac MRI mainly to:",c:["Distinguish myocarditis, Takotsubo and true infarction","Measure troponin","Find stenoses >70%","Check valve calcium only"],a:0,x:"MRI tissue characterization (late gadolinium pattern, edema) separates ischemic from non-ischemic causes."}
]},
{id:"tpn",title:"TPN (Parenteral Nutrition)",sub:"From PDH and phosphate to the bag on your IV pole",icon:"flask",
sections:[
{id:"p1",h:"1 · When PN, when not: indications and timing",b:`
<p><b>Parenteral nutrition (PN)</b> delivers macronutrients and micronutrients intravenously when the gut can't be used enough. <b>If the gut works, use it</b>: enteral nutrition (EN) keeps villi, gut-associated lymphoid tissue and the gut barrier alive and has fewer line infections.</p>
<ul>
<li><b>Indications:</b> nonfunctional or inaccessible GI tract: short bowel syndrome, mechanical obstruction, prolonged severe ileus, high-output enterocutaneous fistula (&gt;500 mL/day) where EN fails, mesenteric ischemia, severe malabsorption, some severe pancreatitis cases where EN isn't tolerated, chylous leaks in some cases.</li>
<li><b>ICU timing (ASPEN/SCCM 2016):</b> low nutrition risk (e.g., NUTRIC ≤5 or NRS-2002 ≤3) who can't eat or get EN: hold PN for the first <b>7 days</b>. High risk or severely malnourished: start PN <b>as soon as possible</b> if EN isn't feasible. Supplemental PN can be considered after 7–10 days if EN can't reach &gt;60% of goal.</li>
<li><b>ESPEN 2019/2023:</b> if oral/EN is contraindicated, start PN within 3–7 days; in severe malnutrition, early progressive PN.</li>
<li><b>The trials behind it:</b> <b>EPaNIC</b> (2011): starting supplemental PN on day 8 instead of day 3 → fewer ICU infections and faster recovery. <b>CALORIES</b> (2014) and <b>NUTRIREA-2</b> (2018): early PN vs early EN made no mortality difference (NUTRIREA-2 found more GI complications, including bowel ischemia, with full early EN in shock). <b>EFFORT Protein</b> (2023): higher protein (≥2.2 g/kg) didn't help and may harm patients with AKI.</li>
</ul>`},
{id:"p2",h:"2 · What's in the bag: the chemistry",b:`
<ul>
<li><b>Dextrose</b> (D-glucose monohydrate): <b>3.4 kcal/g</b> (the water of hydration lowers it from 4). Main carbohydrate.</li>
<li><b>Amino acids</b>: <b>4 kcal/g</b>. Crystalline L-amino acids, essential and non-essential. Nitrogen: <b>1 g N per 6.25 g protein</b>. Specialty formulas exist (e.g., pediatric with cysteine/taurine); glutamine supplementation in critically ill patients was harmful in REDOXS (2013).</li>
<li><b>Lipid injectable emulsion (ILE)</b>: triglyceride oil droplets stabilized by egg phospholipid, with glycerol for tonicity. <b>20% ILE = 2 kcal/mL</b> (10% = 1.1, 30% = 3). Fat is ~9 kcal/g, but the phospholipid and glycerol add calories, which is why you count by mL.
 <ul><li><b>Soybean oil</b> (Intralipid): omega-6 rich (linoleic), high phytosterols, linked to PN-associated liver disease.</li>
 <li><b>SMOFlipid</b>: soybean + MCT + olive + fish oil. <b>Clinolipid</b>: olive/soy 80/20. <b>Omegaven</b>: pure fish oil (omega-3 EPA/DHA, little phytosterol), used to treat PN-associated cholestasis in children.</li></ul></li>
<li><b>Electrolytes</b>: Na, K, Mg, Ca, phosphate, acetate/chloride. <b>Calcium–phosphate precipitation</b> is the deadly chemistry: calcium phosphate crystals can form in the bag and embolize to the lungs. Pharmacy checks solubility curves (pH, amino acid concentration, temperature and order of mixing all matter); more acetate vs chloride is used to correct acid–base.</li>
<li><b>Vitamins</b> (multivitamin infusion, includes vitamin K in adult products) and <b>trace elements</b>: zinc, copper, selenium, manganese, chromium. Zinc needs go up with diarrhea/fistula losses; copper and manganese are reduced in cholestasis (biliary excretion).</li>
<li><b>Formats:</b> <b>2-in-1</b> (dextrose + amino acids, lipid separate) vs <b>3-in-1 / total nutrient admixture (TNA)</b> (all in one bag, opaque white). Premixed commercial multichamber bags vs pharmacy-compounded custom bags.</li>
</ul>`},
{id:"p3",h:"3 · Cellular metabolism: where each calorie goes",b:`
<p><b>Glucose:</b> insulin binds its receptor (tyrosine kinase) → IRS/PI3K/Akt → <b>GLUT4</b> to the membrane in muscle and fat. Glycolysis makes pyruvate; <b>pyruvate dehydrogenase (PDH)</b> converts it to acetyl-CoA for the TCA cycle and the electron transport chain (~30–32 ATP per glucose). <b>PDH needs thiamine pyrophosphate (TPP)</b> as cofactor (so do α-ketoglutarate dehydrogenase and transketolase). No thiamine → pyruvate backs up into <b>lactate</b> → lactic acidosis, Wernicke encephalopathy, wet beriberi heart failure. That's why malnourished patients get thiamine before or with dextrose.</p>
<p><b>Excess glucose:</b> beyond the oxidation ceiling (~4–5 mg/kg/min in adults; aim ≤4 in the critically ill) glucose is turned into fat (<b>de novo lipogenesis</b>, respiratory quotient &gt;1) → hepatic steatosis and extra CO₂ (harder ventilator weaning). Overfeeding also drives hyperglycemia and infections.</p>
<p><b>Respiratory quotient (RQ = VCO₂/VO₂):</b> carbohydrate 1.0, protein ~0.8, fat 0.7, lipogenesis &gt;1. An RQ above 1 on indirect calorimetry means overfeeding.</p>
<p><b>Lipids:</b> ILE particles behave like chylomicrons: <b>lipoprotein lipase</b> on capillary endothelium hydrolyzes triglycerides into free fatty acids and glycerol. Long-chain FAs need <b>carnitine</b> (CPT-1/CPT-2 shuttle) to enter mitochondria for β-oxidation; <b>MCTs</b> enter without carnitine. Linoleic (omega-6) and α-linolenic (omega-3) are <b>essential</b>: fat-free PN produces <b>essential fatty acid deficiency</b> within ~1–3 weeks: scaly dermatitis, alopecia, poor wound healing, thrombocytopenia; biochemically a <b>triene:tetraene (Mead acid : arachidonic acid) ratio &gt;0.2</b>. Prevented by a modest amount of linoleic acid each week.</p>
<p><b>Protein:</b> critical illness drives proteolysis (cortisol, catecholamines, cytokines: IL-6, TNF-α) to supply amino acids for acute-phase proteins, immunity and gluconeogenesis; feeding blunts but doesn't stop it. <b>Nitrogen balance</b> = protein intake (g)/6.25 − (24-h urine urea nitrogen + 4). Positive = anabolism.</p>
<p><b>Insulin's other jobs:</b> drives <b>K⁺</b> into cells (Na⁺/K⁺-ATPase), and with glucose entry pulls <b>phosphate</b> (glucose-6-phosphate, ATP, 2,3-DPG) and <b>Mg²⁺</b> (ATP cofactor) inside, and it's antinatriuretic (Na⁺ and water retention). Those four facts are refeeding syndrome.</p>`},
{id:"p4",h:"4 · Refeeding syndrome: the atomic story",b:`
<p><b>Starvation:</b> insulin is low, the body burns fat and protein, and total-body <b>phosphate, potassium, magnesium and thiamine</b> are depleted, but serum levels can look normal because they shift out of cells and the kidneys conserve.</p>
<p><b>Refeeding:</b> carbohydrate → insulin surge → glucose, <b>phosphate, K⁺ and Mg²⁺ rush into cells</b>, thiamine is consumed by PDH, and the kidneys retain sodium and water.</p>
<ul>
<li><b>Hypophosphatemia</b> (the hallmark): too little phosphate to make <b>ATP</b> and <b>2,3-DPG</b>. Result: respiratory muscle weakness and failure to wean, rhabdomyolysis, hemolysis, leukocyte dysfunction, a left-shifted oxyhemoglobin curve (tissue hypoxia), myocardial depression and heart failure, seizures, delirium.</li>
<li><b>Hypokalemia and hypomagnesemia:</b> arrhythmias (prolonged QT, torsades), weakness, ileus; low Mg makes K impossible to correct.</li>
<li><b>Thiamine deficiency:</b> Wernicke (confusion, ataxia, ophthalmoplegia), lactic acidosis, high-output failure.</li>
<li><b>Fluid overload:</b> Na/water retention plus a weak, atrophied heart → pulmonary edema.</li>
</ul>
<p><b>Who's at risk (ASPEN 2020 consensus / NICE):</b> BMI &lt;16–18.5, unintentional weight loss &gt;10–15% in 3–6 months, little or no intake for &gt;5–10 days, low K/P/Mg before feeding, alcohol use disorder, anorexia nervosa, chemotherapy, bariatric surgery, chronic malabsorption, older adults living alone.</p>
<p><b>Prevention (ASPEN 2020):</b> start at <b>100–150 g dextrose or 10–20 kcal/kg</b> in the first 24 h; advance by about a third of goal every 1–2 days; <b>thiamine 100 mg before feeding and daily for 5–7 days</b> (longer in high risk); check K, Mg, phosphate <b>every 12 h for the first 3 days</b>, replete aggressively, and slow or hold the advance if they fall. NICE goes lower (10 kcal/kg, 5 in extreme cases).</p>`},
{id:"p5",h:"5 · Building the prescription",b:`
<p><b>Energy:</b> indirect calorimetry is the gold standard. Without it: <b>25–30 kcal/kg/day</b> as a target (ASPEN), but in the first week of critical illness feed <b>less</b> (ESPEN: hypocaloric, ≤70% of measured needs early; ASPEN 2022: 12–25 kcal/kg/day in the first 7–10 days). Obese patients: hypocaloric, high-protein regimens.</p>
<p><b>Protein:</b> <b>1.2–2.0 g/kg/day</b> (ASPEN); ESPEN progresses to 1.3 g/kg/day. More in burns, CRRT (amino acid losses ~10–15 g/day) and open abdomen.</p>
<p><b>Worked example</b> (70 kg, goal 25 kcal/kg, protein 1.5 g/kg):</p>
<ul>
<li>Total 1,750 kcal. Protein 105 g × 4 = 420 kcal.</li>
<li>Lipid: 250 mL of 20% ILE = 500 kcal (~29% of calories).</li>
<li>Dextrose: 1,750 − 420 − 500 = 830 kcal ÷ 3.4 = <b>244 g</b>.</li>
<li><b>Glucose infusion rate</b> = 244,000 mg ÷ 70 kg ÷ 1,440 min ≈ <b>2.4 mg/kg/min</b> (under the ~4–5 ceiling).</li>
<li>Lipid dose 50 g ÷ 70 = 0.7 g/kg/day: within the usual ≤1 g/kg/day (keep soybean ILE limited early in ICU per ASPEN).</li>
</ul>
<p><b>Don't forget hidden calories:</b> <b>propofol is a 10% lipid emulsion = 1.1 kcal/mL</b> (20 mL/h ≈ 530 kcal/day), dextrose in IV fluids and meds, and citrate/dextrose in CRRT fluids.</p>
<p><b>Osmolarity and access:</b> rough estimate: amino acids ~10 mOsm/g, dextrose ~5 mOsm/g, electrolytes ~2 mOsm/mEq. <b>Peripheral PN (PPN)</b> is limited to ~<b>900 mOsm/L</b> (phlebitis), which means dilute, high-volume, short-term only. Anything stronger needs a <b>central line with the tip at the cavoatrial junction</b> (PICC, tunneled or implanted for home PN).</p>`},
{id:"p6",h:"6 · Complications, by organ",b:`
<ul>
<li><b>Catheter-related bloodstream infection:</b> PN is a rich medium; Candida and coagulase-negative staph are classic. Prevention is the CLABSI bundle (below). Fever plus PN means cultures from the line and peripherally.</li>
<li><b>Hyperglycemia:</b> target <b>140–180 mg/dL</b> in ICU (NICE-SUGAR 2009: tight 81–108 raised mortality, mostly from hypoglycemia). Insulin can go in the bag (regular insulin) once needs are stable, or as a separate drip.</li>
<li><b>Hypoglycemia</b> if PN stops abruptly while insulin is in the bag or running. If a bag is interrupted unexpectedly, many protocols hang <b>D10W at the PN rate</b> and check glucose.</li>
<li><b>Hypertriglyceridemia:</b> check baseline and weekly; reduce or hold lipid when TG is high (commonly &gt;400 mg/dL); pancreatitis risk climbs with very high levels. Remember propofol.</li>
<li><b>Liver (IFALD/PNALD):</b> steatosis from excess dextrose (adults), <b>cholestasis</b> (especially children and long-term PN) from soybean phytosterols antagonizing the <b>FXR</b> bile acid receptor, lack of enteral stimulation (no CCK → gallbladder stasis, sludge, stones), overfeeding and sepsis. Fixes: avoid overfeeding, cycle PN, switch to fish-oil-containing ILE, give any enteral feeding possible.</li>
<li><b>Refeeding syndrome</b>, <b>volume overload</b>, electrolyte disorders.</li>
<li><b>Metabolic bone disease</b> in long-term PN (calcium loss, aluminum contamination historically, vitamin D issues).</li>
<li><b>Mechanical:</b> pneumothorax at insertion, thrombosis, occlusion (lipid or calcium-phosphate precipitate), air embolism.</li>
<li><b>Gut atrophy and bacterial translocation</b> concerns: one reason to give trickle EN whenever possible.</li>
</ul>`},
{id:"p7",h:"7 · Bedside: what the nurse owns",b:`
<ul>
<li><b>Verify</b> the bag against the order (patient, formula, rate, additives, expiration), with a second nurse if your policy requires. Inspect: a 3-in-1 should be uniformly white; <b>oil droplets or a yellow-brown layer that doesn't mix back ("cracked" emulsion)</b> or particles in a 2-in-1 → don't hang it; call pharmacy.</li>
<li><b>Dedicated lumen</b> for PN. No other meds piggybacked, no blood draws through it unless policy allows.</li>
<li><b>Filters:</b> <b>1.2 µm</b> for lipid-containing (3-in-1) PN and lipids, <b>0.2 µm</b> for 2-in-1 dextrose/amino acid PN.</li>
<li><b>Hang time and tubing (INS 2021):</b> PN bags and tubing changed every <b>24 h</b>; lipid emulsion hung alone ≤12 h, with tubing changed with each new container.</li>
<li><b>Pump always</b>, never gravity. Don't "catch up" a behind-schedule bag by speeding it up.</li>
<li><b>Glucose checks</b> every 4–6 h at start (or per protocol), daily weights, strict I&amp;O.</li>
<li><b>Labs:</b> BMP, Mg, phosphate daily until stable (q12h for 3 days if refeeding risk), TG baseline and weekly, LFTs weekly. <b>Prealbumin and albumin are not nutrition markers in acute illness</b>: they're negative acute-phase proteins that fall with inflammation (CRP).</li>
<li><b>Line care bundle:</b> hand hygiene, chlorhexidine skin prep and CHG dressing, scrub the hub every access, change dressing per policy, daily necessity review.</li>
<li><b>Transition:</b> as EN or oral intake reaches ~60% of goal, PN is weaned per the team; stopping is generally safe in adults on stable PN, but watch glucose closely if insulin was in the bag.</li>
</ul>`}
],
vids:[
{t:"Parenteral nutrition basics (TPN)",q:"total parenteral nutrition TPN explained nursing"},
{t:"Refeeding syndrome pathophysiology",q:"refeeding syndrome pathophysiology hypophosphatemia"},
{t:"Pyruvate dehydrogenase and thiamine",q:"pyruvate dehydrogenase complex thiamine cofactors Ninja Nerd"},
{t:"Insulin signaling and GLUT4",q:"insulin signaling pathway GLUT4 translocation"},
{t:"Fatty acid oxidation and carnitine shuttle",q:"carnitine shuttle beta oxidation Ninja Nerd"},
{t:"ICU nutrition: EN vs PN and the trials",q:"ICU nutrition enteral vs parenteral EPaNIC CALORIES NUTRIREA"},
{t:"TPN calculations step by step",q:"TPN calculation dextrose amino acids lipids kcal example"},
{t:"Calcium phosphate precipitation in PN",q:"calcium phosphate precipitation parenteral nutrition"}
],
quiz:[
{q:"Kcal per gram of dextrose in PN, and why it isn't 4:",c:["3.4: it's dextrose monohydrate, and the water adds weight but no energy","4: same as all carbohydrate","9: it's stored as fat","2: half is excreted"],a:0,x:"D-glucose monohydrate yields 3.4 kcal/g."},
{q:"20% lipid injectable emulsion provides:",c:["2 kcal/mL","9 kcal/mL","1.1 kcal/mL","0.9 kcal/mL"],a:0,x:"Includes the oil, egg phospholipid and glycerol. 10% = 1.1 kcal/mL; 30% = 3 kcal/mL."},
{q:"Propofol at 20 mL/h provides about how many kcal/day?",c:["~530","~50","~1,500","None: it's a sedative"],a:0,x:"Propofol is a 10% lipid emulsion at 1.1 kcal/mL: 20 × 24 × 1.1 ≈ 528 kcal."},
{q:"The enzyme that needs thiamine pyrophosphate to move glucose carbon into the TCA cycle:",c:["Pyruvate dehydrogenase","Hexokinase","Lactate dehydrogenase","Lipoprotein lipase"],a:0,x:"PDH (also α-KG dehydrogenase and transketolase) needs TPP. Without it, pyruvate becomes lactate."},
{q:"Why does hypophosphatemia in refeeding cause respiratory failure?",c:["Too little phosphate for ATP in the diaphragm and other muscles","Phosphate is needed to make surfactant only","It causes bronchospasm","It blocks the respiratory center with acid"],a:0,x:"ATP depletion weakens respiratory muscles; low 2,3-DPG also left-shifts the O₂ curve."},
{q:"Low 2,3-DPG from hypophosphatemia shifts the oxyhemoglobin curve:",c:["Left: hemoglobin holds O₂ tighter, less delivered to tissue","Right: more O₂ released","No shift","Up and down only with temperature"],a:0,x:"2,3-DPG stabilizes the T (deoxy) state; less of it → higher affinity → tissue hypoxia."},
{q:"Insulin moves which electrolytes into cells during refeeding?",c:["Phosphate, potassium and magnesium","Sodium and chloride","Calcium only","Bicarbonate only"],a:0,x:"Insulin activates Na⁺/K⁺-ATPase and glucose phosphorylation pulls phosphate (and Mg as ATP cofactor) inside. It also retains Na⁺ and water."},
{q:"ASPEN 2020 refeeding prevention for a high-risk patient:",c:["Start 100–150 g dextrose or 10–20 kcal/kg, thiamine 100 mg before feeding, check K/Mg/P q12h for 3 days","Start full goal on day 1","Give no thiamine until labs drop","Check labs weekly"],a:0,x:"Start low, advance ~33% of goal every 1–2 days, replete and monitor closely."},
{q:"Essential fatty acid deficiency is diagnosed biochemically by:",c:["Triene:tetraene ratio >0.2","Triglycerides >400 mg/dL","Low albumin","High prealbumin"],a:0,x:"Without linoleic acid, the body makes Mead acid (a triene) instead of arachidonic acid (a tetraene)."},
{q:"Which lipid source is most linked to PN-associated cholestasis?",c:["Soybean oil (phytosterols antagonize the FXR bile-acid receptor)","Fish oil","Olive oil","MCT oil"],a:0,x:"Phytosterols impair bile acid signaling and flow. Fish oil ILE is used to treat cholestasis in children."},
{q:"Why do MCTs enter mitochondria more easily than long-chain fatty acids?",c:["They don't need the carnitine shuttle","They're made of glucose","They skip β-oxidation","They're water-soluble proteins"],a:0,x:"Medium-chain FAs cross the mitochondrial membranes without CPT-1/carnitine."},
{q:"A respiratory quotient of 1.2 on indirect calorimetry suggests:",c:["Overfeeding with lipogenesis","Starvation burning fat","Pure protein use","Measurement of fat oxidation"],a:0,x:"RQ >1 means carbohydrate is being converted to fat, adding CO₂ load."},
{q:"Maximum glucose oxidation rate generally used as an adult ceiling:",c:["About 4–5 mg/kg/min (≤4 in critical illness)","About 20 mg/kg/min","1 mg/kg/min","No ceiling exists"],a:0,x:"Beyond it, glucose drives lipogenesis, steatosis, hyperglycemia and CO₂."},
{q:"70 kg patient gets 244 g dextrose/day. Glucose infusion rate?",c:["≈2.4 mg/kg/min","≈24 mg/kg/min","≈0.24 mg/kg/min","≈5 mg/kg/min"],a:0,x:"244,000 mg ÷ 70 kg ÷ 1,440 min = 2.42."},
{q:"Peripheral PN is generally limited to an osmolarity of about:",c:["900 mOsm/L","300 mOsm/L","2,000 mOsm/L","No limit with a large vein"],a:0,x:"Above ~900 mOsm/L phlebitis risk climbs; stronger solutions need central access."},
{q:"Correct central line tip position for PN:",c:["Cavoatrial junction / lower SVC","Subclavian vein","Right ventricle","Internal jugular bulb"],a:0,x:"High flow dilutes the hypertonic solution and lowers thrombosis risk."},
{q:"Filter for a 3-in-1 (lipid-containing) PN:",c:["1.2 µm","0.2 µm","No filter","5 µm only for blood"],a:0,x:"Lipid droplets would clog a 0.2 µm filter. 2-in-1 uses 0.2 µm."},
{q:"A 3-in-1 bag shows a yellow oily layer that doesn't mix back when inverted. You:",c:["Don't hang it; return to pharmacy (cracked emulsion)","Shake well and hang","Hang it through a 0.2 µm filter","Add saline to dilute"],a:0,x:"A cracked emulsion can embolize fat droplets. Creaming that remixes is acceptable; free oil is not."},
{q:"The deadly precipitate pharmacists guard against in PN:",c:["Calcium phosphate","Sodium chloride","Potassium acetate","Dextrose crystals"],a:0,x:"Calcium phosphate crystals have caused fatal pulmonary emboli; solubility depends on pH, amino acids, temperature and mixing order."},
{q:"The PN bag runs out and the new one isn't ready; insulin was in the old bag. Many protocols:",c:["Hang D10W at the PN rate and check glucose","Run nothing for 4 hours","Give an insulin bolus","Speed up the next bag to catch up"],a:0,x:"Prevents hypoglycemia from ongoing insulin action. Never catch up by speeding PN."},
{q:"ICU glucose target on PN:",c:["140–180 mg/dL","80–110 mg/dL","200–250 mg/dL","Under 70 mg/dL"],a:0,x:"NICE-SUGAR showed tight control (81–108) increased mortality."},
{q:"Why are albumin and prealbumin poor nutrition markers in the ICU?",c:["They're negative acute-phase proteins that fall with inflammation","They rise with starvation","They measure fat stores","They're only made in muscle"],a:0,x:"IL-6-driven hepatic reprioritization lowers them regardless of feeding; check CRP before reading them."},
{q:"Per ASPEN/SCCM 2016, a well-nourished, low-risk ICU patient who can't get EN should:",c:["Have PN withheld for the first 7 days","Start full PN on day 1","Never receive PN","Get PN only after 30 days"],a:0,x:"Low-risk patients don't benefit from early PN (consistent with EPaNIC)."},
{q:"EPaNIC showed that delaying supplemental PN to day 8:",c:["Reduced ICU infections and sped recovery","Increased mortality","Had no effect on anything","Caused refeeding in everyone"],a:0,x:"Late PN beat early PN for infections and ICU length of stay."},
{q:"EFFORT Protein (2023) found that higher protein doses (≥2.2 g/kg):",c:["Didn't improve outcomes and may harm patients with AKI","Halved mortality","Prevented all muscle loss","Were required in everyone"],a:0,x:"Usual protein (~1.2) did as well; signals of harm in AKI and high-SOFA subgroups."},
{q:"Glutamine supplementation in critically ill patients with organ failure (REDOXS) was:",c:["Associated with higher mortality","Strongly beneficial","Required for all PN","Neutral and recommended"],a:0,x:"High-dose glutamine increased mortality in REDOXS; routine IV glutamine isn't recommended in ICU."},
{q:"Nitrogen balance: protein intake 100 g, UUN 14 g/day. Balance?",c:["−2 g (100/6.25 = 16; 16 − (14 + 4))","+2 g","−14 g","+16 g"],a:0,x:"16 g N in, 18 g N out (UUN + 4 for insensible losses) = −2 g: still catabolic."},
{q:"Trace elements usually reduced in cholestasis:",c:["Copper and manganese","Zinc and selenium","Chromium and iron","Sodium and potassium"],a:0,x:"Both are excreted in bile and can accumulate (manganese → basal ganglia toxicity)."},
{q:"Why might a patient with a high-output fistula need more zinc?",c:["GI fluids carry large zinc losses","Fistulas make zinc","Zinc causes the fistula","They don't"],a:0,x:"Zinc is lost in small-bowel fluid and diarrhea; deficiency impairs wound healing and immunity."},
{q:"Excess dextrose in adult PN classically causes which liver lesion?",c:["Steatosis (fatty liver)","Cirrhosis in one week","Hepatitis B","Portal vein thrombosis"],a:0,x:"De novo lipogenesis deposits fat in hepatocytes; avoid overfeeding."},
{q:"PN administration set and bag change interval (INS):",c:["Every 24 hours","Every 96 hours","Weekly","Only when empty"],a:0,x:"Lipid emulsion hung alone: ≤12 h with new tubing each container."}
]}
];
