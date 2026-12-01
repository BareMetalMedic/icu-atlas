/* Adult floor study references. Null range indicates assay-, context- or sex-specific interpretation. */
const FL_LABS = [
  {
    "id": "k",
    "name": "Potassium (K)",
    "panel": "BMP / CMP",
    "unit": "mEq/L",
    "range": [
      3.5,
      5.2
    ],
    "typicalCritical": {
      "low": 2.5,
      "high": 6.0
    },
    "low": {
      "why": "GI losses and diuretics can deplete potassium and disrupt muscle and cardiac conduction.",
      "see": [
        "Weakness, ectopy, flattened T waves or U waves."
      ],
      "do": [
        "Assess pulse and rhythm. Review magnesium, kidney function and recent losses before ordered replacement."
      ],
      "call": "Phone promptly for a critical value, weakness or new ECG changes. Activate rapid response for instability.",
      "recheck": "Confirm the post-replacement draw time before starting. Severe depletion or ECG changes need serial levels during monitored treatment."
    },
    "high": {
      "why": "Reduced renal excretion or a shift out of cells can raise potassium and slow cardiac conduction.",
      "see": [
        "Weakness, peaked T waves or QRS widening. The ECG can look normal."
      ],
      "do": [
        "Assess now and obtain an ECG per pathway. Review renal function and potassium sources. If hemolysis is suspected, arrange a fresh draw while escalating."
      ],
      "call": "Phone immediately for a critical value or suspected acute hyperkalemia. Escalate unstable rhythms with a rapid response at 7777.",
      "recheck": "After potassium-shifting treatment, a typical first repeat is about 60 minutes. Check again for rebound around 2–3 hours and follow the glucose monitoring order after insulin."
    },
    "pearls": [
      "A new wide QRS changes the urgency even before the repeat sample returns."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Clinical Chemistry, corrected table of published critical thresholds",
        "https://academic.oup.com/clinchem/article/63/9/1541/5612664"
      ],
      [
        "Hypokalemia",
        "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypokalemia"
      ],
      [
        "KDIGO conference report on acute hyperkalemia",
        "https://kdigo.org/wp-content/uploads/2018/04/KDIGO-Acute-Hyperkalemia-conf-report-FINAL.pdf"
      ]
    ]
  },
  {
    "id": "na",
    "name": "Sodium (Na)",
    "panel": "BMP / CMP",
    "unit": "mEq/L",
    "range": [
      135,
      145
    ],
    "typicalCritical": {
      "low": 120,
      "high": 160
    },
    "low": {
      "why": "Excess water relative to sodium can cause brain swelling, especially after a rapid fall.",
      "see": [
        "Headache, confusion, vomiting or seizure."
      ],
      "do": [
        "Check mentation against baseline, glucose, recent fluids and the previous sodium with its time."
      ],
      "call": "Phone for a rapid fall or new symptoms. Activate rapid response for seizure or reduced consciousness.",
      "recheck": "During emergency hypertonic saline boluses the protocol may call for sodium after 20 minutes. During continued 3% infusion, one guideline uses every 4 hours. Verify the ordered plan and care setting."
    },
    "high": {
      "why": "Water deficit relative to sodium draws water out of cells.",
      "see": [
        "Thirst, confusion or reduced alertness."
      ],
      "do": [
        "Review intake, urine losses, IV fluids and access to water. Check volume status."
      ],
      "call": "Phone for acute neurologic symptoms or a critical result. Report the last known baseline.",
      "recheck": "Ask for serial sodium during active correction and review each result against the ordered trajectory."
    },
    "pearls": [
      "Rate of change and neurologic findings matter at either end."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "10.3 Electrolyte Imbalance - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/10-3-electrolyte-imbalance"
      ],
      [
        "Clinical Chemistry, corrected table of published critical thresholds",
        "https://academic.oup.com/clinchem/article/63/9/1541/5612664"
      ],
      [
        "Clinical practice guideline on diagnosis and treatment of hyponatraemia",
        "https://academic.oup.com/ejendo/article/170/3/G1/6668028"
      ]
    ]
  },
  {
    "id": "cl",
    "name": "Chloride (Cl)",
    "panel": "BMP / CMP",
    "unit": "mEq/L",
    "range": [
      95,
      105
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Gastric losses remove acid and chloride. Bicarbonate may rise.",
      "see": [
        "Vomiting, NG suction or volume depletion."
      ],
      "do": [
        "Review gastric output, diuretics, potassium and serum CO₂."
      ],
      "call": "Report ongoing losses with hypotension, weakness or worsening alkalosis.",
      "recheck": "Trend chloride, potassium and bicarbonate on the ordered panel after the losses or fluid plan change."
    },
    "high": {
      "why": "Chloride can rise relative to bicarbonate after chloride-rich fluids or GI bicarbonate loss.",
      "see": [
        "Recent saline, diarrhea or a falling serum CO₂."
      ],
      "do": [
        "Review fluids and losses alongside sodium, bicarbonate and renal function."
      ],
      "call": "Phone for acidosis with worsening breathing, perfusion or mentation.",
      "recheck": "Follow the next ordered chemistry after changing fluids or treating the ongoing loss."
    },
    "pearls": [
      "Read chloride alongside bicarbonate. An isolated flag offers little direction."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "10.3 Electrolyte Imbalance - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/10-3-electrolyte-imbalance"
      ],
      [
        "Metabolic Alkalosis",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-alkalosis"
      ],
      [
        "Acid-Base Regulation",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      ],
      [
        "Metabolic Acidosis - Nephrology - Merck Manual Professional Edition",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-acidosis"
      ]
    ]
  },
  {
    "id": "co2",
    "name": "Total CO₂ (serum bicarbonate)",
    "panel": "BMP / CMP",
    "unit": "mmol/L",
    "range": [
      23,
      29
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Low total CO₂ can reflect bicarbonate consumption, GI loss, or compensation for respiratory alkalosis.",
      "see": [
        "Deep breathing, diarrhea, ketones or poor perfusion depending on cause."
      ],
      "do": [
        "Check glucose, anion gap and renal function. Review blood gas if obtained."
      ],
      "call": "Phone for a new unexplained fall, especially with tachypnea, hypotension or altered mentation.",
      "recheck": "Clarify when to repeat chemistry or a blood gas after treatment of the underlying cause."
    },
    "high": {
      "why": "Bicarbonate can rise with gastric acid loss or compensation for chronic CO₂ retention.",
      "see": [
        "Vomiting, NG suction, diuretics or chronic ventilatory disease."
      ],
      "do": [
        "Compare baseline, chloride, potassium, pH and PaCO₂."
      ],
      "call": "Phone for a new rise with somnolence or a respiratory change.",
      "recheck": "Trend the next ordered chemistry after losses or treatment change. Worsening ventilation needs immediate reassessment."
    },
    "pearls": [
      "BMP CO₂ mostly reflects bicarbonate. PaCO₂ on a gas measures ventilation."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Metabolic Alkalosis",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-alkalosis"
      ],
      [
        "Acid-Base Regulation",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      ],
      [
        "Fundamentals of Arterial Blood Gas Interpretation",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9416819/"
      ],
      [
        "Metabolic Acidosis - Nephrology - Merck Manual Professional Edition",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-acidosis"
      ]
    ]
  },
  {
    "id": "bun",
    "name": "Blood urea nitrogen (BUN)",
    "panel": "BMP / CMP",
    "unit": "mg/dL",
    "range": [
      6,
      24
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Urea can accumulate with reduced renal perfusion, reduced clearance or digestion of blood after a GI bleed.",
      "see": [
        "Low urine output, poor intake or melena."
      ],
      "do": [
        "Compare BUN and creatinine with baseline. Check BP, urine output, fluid balance and bleeding symptoms."
      ],
      "call": "Phone for suspected bleeding, hypotension or new oliguria. Give both renal values.",
      "recheck": "Trend with creatinine and urine output after the perfusion or bleeding intervention. Confirm the next draw."
    },
    "pearls": [
      "The BUN-to-creatinine ratio alone cannot establish the cause."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Acute Kidney Injury (AKI)",
        "https://www.merckmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki"
      ]
    ]
  },
  {
    "id": "cr",
    "name": "Creatinine (Cr)",
    "panel": "BMP / CMP",
    "unit": "mg/dL",
    "range": [
      0.6,
      1.2
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "A fall in filtration can raise creatinine above the patient’s own baseline.",
      "see": [
        "Oliguria, fluid accumulation or a rising potassium."
      ],
      "do": [
        "Compare timed values and measure urine output. Check BP, fluid balance, recent medications and potassium."
      ],
      "call": "Phone for suspected acute kidney injury. Report a rise of at least 0.3 mg/dL in 48 hours or 1.5 times baseline within 7 days, even if the value still appears in range.",
      "recheck": "Track urine output now. Confirm serial creatinine and potassium orders. Shorten the review interval with the provider if output falls or potassium rises."
    },
    "pearls": [
      "Example: 0.7 → 1.0 mg/dL in 36 hours meets the creatinine change criterion."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Acute Kidney Injury (AKI)",
        "https://www.merckmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki"
      ]
    ]
  },
  {
    "id": "glucose",
    "name": "Glucose (fasting reference)",
    "panel": "BMP / CMP",
    "unit": "mg/dL",
    "range": [
      70,
      99
    ],
    "typicalCritical": {
      "low": 45,
      "high": 500
    },
    "low": {
      "why": "Too little circulating glucose deprives the brain of fuel. Insulin given without expected intake is one floor cause.",
      "see": [
        "Sweating, tremor, confusion or reduced consciousness."
      ],
      "do": [
        "At glucose below 70, start the hypoglycemia protocol. Use oral carbohydrate only if awake and safe to swallow. Otherwise use the ordered parenteral rescue pathway."
      ],
      "call": "Activate rapid response for impaired consciousness or instability. Notify the provider about the episode and review insulin, intake and recurrence risk.",
      "recheck": "Recheck bedside glucose every 15 minutes and repeat protocol treatment until glucose is stable above 70 mg/dL. Confirm follow-on monitoring."
    },
    "high": {
      "why": "Illness or insufficient insulin can raise glucose. Osmotic diuresis causes fluid loss.",
      "see": [
        "Thirst, polyuria, vomiting, deep breathing or mental status change."
      ],
      "do": [
        "Check meal timing, last insulin and the ordered inpatient goal. Assess volume status and symptoms of a hyperglycemic crisis."
      ],
      "call": "Phone for a critical value, persistent readings above the ordered target, vomiting, ketones or altered mentation. Escalate deterioration immediately.",
      "recheck": "Routine POC checks typically occur before meals if eating or every 4–6 hours if NPO. Suspected DKA/HHS needs urgent evaluation and closer protocol monitoring."
    },
    "pearls": [
      "The fasting reference is separate from inpatient treatment targets. Treat a low at the protocol threshold, well before a lab callback limit."
    ],
    "src": [
      [
        "Table: Diagnostic Criteria for Diabetes Mellitus and Prediabetes*-Merck Manual Professional Edition",
        "https://www.merckmanuals.com/professional/multimedia/table/diagnostic-criteria-for-diabetes-mellitus-and-prediabetes"
      ],
      [
        "Diabetes Care in the Hospital, Standards of Care 2026",
        "https://doi.org/10.2337/dc26-s016"
      ],
      [
        "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report.",
        "https://pubmed.ncbi.nlm.nih.gov/39052901/"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "ca",
    "name": "Calcium (total)",
    "panel": "BMP / CMP",
    "unit": "mg/dL",
    "range": [
      8.3,
      10.2
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "A low ionized calcium increases neuromuscular excitability. Low albumin can lower total calcium while ionized calcium remains adequate.",
      "see": [
        "Perioral tingling, spasms, tetany or seizure."
      ],
      "do": [
        "Assess airway, neuromuscular signs and rhythm. Review albumin, magnesium and an ionized calcium if ordered."
      ],
      "call": "Phone for symptoms or a critical result. Activate rapid response for airway compromise or seizure.",
      "recheck": "Confirm timing of the next calcium or ionized calcium during replacement. Reassess symptoms as treatment proceeds."
    },
    "high": {
      "why": "Elevated calcium can impair neuromuscular function and the kidney’s ability to concentrate urine.",
      "see": [
        "Weakness, constipation, polyuria, confusion or dehydration."
      ],
      "do": [
        "Check mentation, volume status, renal function and calcium-containing medications."
      ],
      "call": "Phone promptly for symptomatic or critical hypercalcemia.",
      "recheck": "Trend calcium and renal function during ordered treatment. Report declining mentation or urine output immediately."
    },
    "pearls": [
      "Check whether the lab measured total or ionized calcium. Their ranges differ."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "10.3 Electrolyte Imbalance - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/10-3-electrolyte-imbalance"
      ],
      [
        "Hypocalcemia",
        "https://www.merckmanuals.com/en-ca/professional/nephrology/electrolyte-disorders/hypocalcemia"
      ],
      [
        "Hypercalcemia - Nephrology - Merck Manual Professional Edition",
        "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypercalcemia"
      ]
    ]
  },
  {
    "id": "mg",
    "name": "Magnesium (Mg)",
    "panel": "Magnesium & phosphorus",
    "unit": "mg/dL",
    "range": [
      1.8,
      2.6
    ],
    "typicalCritical": {
      "low": 1,
      "high": 4.9
    },
    "low": {
      "why": "Magnesium depletion can increase arrhythmia risk and make potassium depletion difficult to correct.",
      "see": [
        "Tremor, cramps, ectopy or concurrent low potassium."
      ],
      "do": [
        "Check rhythm, potassium, calcium, recent GI losses and diuretics."
      ],
      "call": "Phone for symptomatic depletion, critical value or new arrhythmia.",
      "recheck": "Confirm the post-replacement magnesium draw, and trend potassium and renal function."
    },
    "high": {
      "why": "When renal clearance falls, magnesium-containing drugs can accumulate and suppress neuromuscular transmission.",
      "see": [
        "Diminished reflexes, hypotension, slow breathing or somnolence."
      ],
      "do": [
        "Assess breathing and BP now. Check renal function and identify magnesium sources."
      ],
      "call": "Call rapid response for depressed breathing or instability. Phone the provider for a critical or symptomatic elevation.",
      "recheck": "Reassess breathing and BP immediately and during treatment. Confirm serial magnesium levels."
    },
    "pearls": [
      "Match the units. Some labs report magnesium in mEq/L."
    ],
    "src": [
      [
        "Hypomagnesemia",
        "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypomagnesemia"
      ],
      [
        "Hypermagnesemia",
        "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypermagnesemia"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "phos",
    "name": "Phosphorus (phosphate)",
    "panel": "Magnesium & phosphorus",
    "unit": "mg/dL",
    "range": [
      2.5,
      4.5
    ],
    "typicalCritical": {
      "low": 1,
      "high": 9
    },
    "low": {
      "why": "Phosphate depletion limits energy delivery to muscle. Refeeding can shift phosphate into cells.",
      "see": [
        "Weakness, shallow breathing or difficulty weaning oxygen support."
      ],
      "do": [
        "Assess breathing and recent nutrition changes. Review potassium, magnesium and kidney function before ordered replacement."
      ],
      "call": "Phone for severe depletion or new weakness. Escalate respiratory deterioration immediately.",
      "recheck": "Confirm the post-replacement phosphate and calcium draws. During refeeding, check the monitoring schedule."
    },
    "high": {
      "why": "Reduced renal clearance can raise phosphate. Associated low calcium can cause symptoms.",
      "see": [
        "Often asymptomatic. Look for tingling, cramping or tetany."
      ],
      "do": [
        "Check calcium, creatinine and recent phosphate administration."
      ],
      "call": "Phone for a rapid rise, critical result or neuromuscular symptoms.",
      "recheck": "Trend phosphate and calcium after treatment or dialysis per order."
    },
    "pearls": [
      "Renal function changes the replacement plan."
    ],
    "src": [
      [
        "Hypophosphatemia",
        "https://www.merckmanuals.com/en-ca/professional/nephrology/electrolyte-disorders/hypophosphatemia"
      ],
      [
        "Hyperphosphatemia",
        "https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hyperphosphatemia"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "albumin",
    "name": "Albumin",
    "panel": "CMP",
    "unit": "g/dL",
    "range": [
      3.5,
      5.5
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Reduced synthesis, inflammation or protein loss can lower albumin. Reduced oncotic pressure favors edema.",
      "see": [
        "Peripheral edema or ascites."
      ],
      "do": [
        "Assess fluid balance and skin. Review liver and renal findings, recent illness and nutrition history."
      ],
      "call": "Discuss the new trend on rounds. Phone for acute dyspnea or hemodynamic change.",
      "recheck": "Review the next ordered trend with the cause and fluid balance. Albumin changes slowly."
    },
    "high": null,
    "pearls": [
      "Low albumin can lower measured total calcium."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ],
      [
        "Hypocalcemia",
        "https://www.merckmanuals.com/en-ca/professional/nephrology/electrolyte-disorders/hypocalcemia"
      ]
    ]
  },
  {
    "id": "protein",
    "name": "Total protein",
    "panel": "CMP",
    "unit": "g/dL",
    "range": [
      6,
      8
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "The result includes albumin and globulins. A fall can reflect reduced production or protein loss.",
      "see": [
        "Edema or a low albumin may coexist."
      ],
      "do": [
        "Review albumin, fluid balance and liver or renal history."
      ],
      "call": "Report a new unexplained fall with the associated albumin and clinical findings.",
      "recheck": "Review the ordered follow-up chemistry after the cause is assessed."
    },
    "high": {
      "why": "Dehydration can concentrate circulating proteins. An increase in globulins is another possibility.",
      "see": [
        "Volume depletion or a persistent elevation without obvious fluid loss."
      ],
      "do": [
        "Check intake, output and the albumin component."
      ],
      "call": "Bring an unexplained persistent elevation to rounds. Phone for circulatory instability.",
      "recheck": "Review repeat chemistry after volume status is addressed if ordered."
    },
    "pearls": [
      "A total alone cannot identify which protein changed."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "T. Serum Total Protein Laboratory Procedure Manual",
        "https://wwwn.cdc.gov/nchs/data/nhanes/public/2017/labmethods/BIOPRO-J-MET-Total-Protein-508.pdf#page=3"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ]
    ]
  },
  {
    "id": "ast",
    "name": "AST (aspartate aminotransferase)",
    "panel": "CMP",
    "unit": "U/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": 1000
    },
    "low": null,
    "high": {
      "why": "Injury to hepatocytes releases intracellular enzymes. The height of the rise does not measure remaining liver function.",
      "see": [
        "May be asymptomatic. Look for nausea, jaundice, confusion or bleeding."
      ],
      "do": [
        "Compare prior AST/ALT, bilirubin and PT/INR. Review hypotension and medication exposure."
      ],
      "call": "Phone for a marked new rise, suspected toxic exposure, confusion or bleeding. Give the peak, trend and INR.",
      "recheck": "Confirm serial liver tests and PT/INR with the provider. Reassess mentation now if the injury is acute."
    },
    "pearls": [
      "Skeletal muscle injury can raise AST. Review CK when the history fits.",
      "Use the reporting lab’s adult reference interval."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "alt",
    "name": "ALT (alanine aminotransferase)",
    "panel": "CMP",
    "unit": "U/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": 1000
    },
    "low": null,
    "high": {
      "why": "Injury to hepatocytes releases intracellular enzymes. The height of the rise does not measure remaining liver function.",
      "see": [
        "May be asymptomatic. Look for nausea, jaundice, confusion or bleeding."
      ],
      "do": [
        "Compare prior AST/ALT, bilirubin and PT/INR. Review hypotension and medication exposure."
      ],
      "call": "Phone for a marked new rise, suspected toxic exposure, confusion or bleeding. Give the peak, trend and INR.",
      "recheck": "Confirm serial liver tests and PT/INR with the provider. Reassess mentation now if the injury is acute."
    },
    "pearls": [
      "ALT is more liver-specific than AST. Review medications and timing.",
      "Use the reporting lab’s adult reference interval."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "alp",
    "name": "Alkaline phosphatase (ALP)",
    "panel": "CMP",
    "unit": "U/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Bile duct obstruction can raise ALP disproportionately to AST/ALT. Bone is another source.",
      "see": [
        "Jaundice, itching, dark urine or right upper quadrant pain."
      ],
      "do": [
        "Check bilirubin and other liver tests. Review GGT if available to help identify a hepatobiliary source."
      ],
      "call": "Phone promptly for fever with jaundice or right upper quadrant pain.",
      "recheck": "Review the next liver panel during the workup. Reassess pain, temperature and perfusion now if infection is suspected."
    },
    "pearls": [
      "Use the lab’s adult interval. ALP alone cannot localize an obstruction."
    ],
    "src": [
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ],
      [
        "Jaundice",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice"
      ]
    ]
  },
  {
    "id": "bili",
    "name": "Total bilirubin",
    "panel": "CMP",
    "unit": "mg/dL",
    "range": [
      0.1,
      1.2
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Bilirubin accumulates with increased red-cell breakdown, impaired liver processing or impaired bile flow.",
      "see": [
        "Scleral icterus, dark urine or right upper quadrant pain."
      ],
      "do": [
        "Review direct and indirect fractions, AST/ALT, ALP, hemoglobin and symptoms."
      ],
      "call": "Phone promptly for fever and jaundice, especially with RUQ pain. Escalate hypotension or altered mentation.",
      "recheck": "Trend fractionated bilirubin and liver studies on the ordered schedule. Reassess new fever or pain now."
    },
    "pearls": [
      "The direct fraction helps distinguish a bile-flow problem from increased bilirubin production."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ],
      [
        "Jaundice",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/jaundice"
      ]
    ]
  },
  {
    "id": "wbc",
    "name": "White blood cells (WBC)",
    "panel": "CBC",
    "unit": "×10³/µL",
    "range": [
      4.5,
      11
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "A reduced neutrophil count weakens antibacterial defense. The total WBC does not give the absolute neutrophil count (ANC).",
      "see": [
        "Fever may be the only sign of infection."
      ],
      "do": [
        "Check temperature, differential, ANC and recent chemotherapy or marrow-suppressing drugs."
      ],
      "call": "Phone immediately for fever with known or suspected neutropenia. Activate rapid response if unstable.",
      "recheck": "Confirm repeat CBC with differential and culture orders. Reassess fever and perfusion while the evaluation proceeds."
    },
    "high": {
      "why": "A rise can accompany infection or another inflammatory response.",
      "see": [
        "Fever, tachypnea, hypotension or a focal symptom may point to infection."
      ],
      "do": [
        "Check the differential, trend, vitals, wounds and symptoms. Assess for acute organ dysfunction."
      ],
      "call": "Phone for new suspected infection with concerning clinical change, even with a normal WBC.",
      "recheck": "Trend CBC as ordered. Reassess vitals and perfusion now if sepsis is suspected."
    },
    "pearls": [
      "A low WBC can accompany a serious infection."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Neutropenia",
        "https://www.merckmanuals.com/professional/hematology/leukopenias/neutropenia"
      ],
      [
        "Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "hgb",
    "name": "Hemoglobin (Hgb)",
    "panel": "CBC",
    "unit": "g/dL",
    "range": null,
    "typicalCritical": {
      "low": 6.6,
      "high": 19.9
    },
    "low": {
      "why": "A falling red-cell concentration can signal blood loss, dilution or reduced production. Oxygen delivery may fall.",
      "see": [
        "Tachycardia, dyspnea, pallor, dizziness, melena or a change in surgical drain output."
      ],
      "do": [
        "Assess perfusion and possible bleeding sites. Compare timed CBCs, fluids, baseline and anticoagulants."
      ],
      "call": "Phone for a rapid fall, symptoms or suspected bleeding. Activate rapid response for shock. Acute bleeding can precede a large CBC change.",
      "recheck": "Clarify the repeat CBC time during suspected ongoing loss and after transfusion. Reassess vitals and bleeding immediately."
    },
    "high": {
      "why": "Plasma volume loss can concentrate red cells. Chronic hypoxia can increase red-cell production.",
      "see": [
        "Volume depletion or low oxygen saturation."
      ],
      "do": [
        "Check prior CBC, oxygenation and volume status."
      ],
      "call": "Report persistent elevation or a local critical flag. Phone promptly for acute hypoxemia.",
      "recheck": "Review repeat CBC after volume status is addressed or as ordered for persistent elevation."
    },
    "pearls": [
      "Typical adult examples: female 12–16 and male 13–17 g/dL. Use the interval on the report.",
      "A critical notification threshold is separate from a transfusion decision."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Evaluation of Anemia",
        "https://www.merckmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia"
      ],
      [
        "Secondary Erythrocytosis",
        "https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/secondary-erythrocytosis"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "hct",
    "name": "Hematocrit (Hct)",
    "panel": "CBC",
    "unit": "%",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "A falling red-cell concentration can signal blood loss, dilution or reduced production. Oxygen delivery may fall.",
      "see": [
        "Tachycardia, dyspnea, pallor, dizziness, melena or a change in surgical drain output."
      ],
      "do": [
        "Assess perfusion and possible bleeding sites. Compare timed CBCs, fluids, baseline and anticoagulants."
      ],
      "call": "Phone for a rapid fall, symptoms or suspected bleeding. Activate rapid response for shock. Acute bleeding can precede a large CBC change.",
      "recheck": "Clarify the repeat CBC time during suspected ongoing loss and after transfusion. Reassess vitals and bleeding immediately."
    },
    "high": {
      "why": "Plasma volume loss can concentrate red cells. Chronic hypoxia can increase red-cell production.",
      "see": [
        "Volume depletion or low oxygen saturation."
      ],
      "do": [
        "Check prior CBC, oxygenation and volume status."
      ],
      "call": "Report persistent elevation or a local critical flag. Phone promptly for acute hypoxemia.",
      "recheck": "Review repeat CBC after volume status is addressed or as ordered for persistent elevation."
    },
    "pearls": [
      "Typical adult examples: female 36–48% and male 42–52%. Hct measures the fraction of blood volume occupied by red cells.",
      "Interpret alongside Hgb and the timing of IV fluids."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Evaluation of Anemia",
        "https://www.merckmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia"
      ],
      [
        "Secondary Erythrocytosis",
        "https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/secondary-erythrocytosis"
      ]
    ]
  },
  {
    "id": "plt",
    "name": "Platelets",
    "panel": "CBC",
    "unit": "×10³/µL",
    "range": [
      150,
      400
    ],
    "typicalCritical": {
      "low": 20,
      "high": 1000
    },
    "low": {
      "why": "Fewer platelets are available to form a plug at an injured vessel.",
      "see": [
        "Petechiae, mucosal bleeding, oozing lines or bloody stool."
      ],
      "do": [
        "Assess bleeding, trend and recent heparin exposure. Check the lab comment for clumping."
      ],
      "call": "Phone for active bleeding, a critical count or a substantial new fall on heparin. Escalate major bleeding immediately.",
      "recheck": "Ask about repeat CBC or a fresh specimen if clumping is reported. Follow the trend while bleeding or drug-related causes are evaluated."
    },
    "high": {
      "why": "Acute infection or blood loss may cause reactive thrombocytosis. Persistent elevations can have other causes.",
      "see": [
        "Often an incidental finding. Look for symptoms of the underlying illness."
      ],
      "do": [
        "Review previous counts, recent bleeding and infection history."
      ],
      "call": "Report a new marked or persistent elevation and follow the local critical-result pathway.",
      "recheck": "Trend the CBC as the underlying condition resolves."
    },
    "pearls": [
      "20 ×10³/µL equals 20,000/µL. A change from baseline can matter before a critical threshold is crossed."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Table: Platelet Count and Bleeding Risk-Merck Manual Professional Edition",
        "https://www.merckmanuals.com/professional/multimedia/table/platelet-count-and-bleeding-risk"
      ],
      [
        "Reactive Thrombocytosis (Secondary Thrombocythemia)",
        "https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/reactive-thrombocytosis-secondary-thrombocythemia"
      ],
      [
        "Guidance for the practical management of the heparin anticoagulants in the treatment of venous thromboembolism",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4715846/"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "pt",
    "name": "Prothrombin time (PT)",
    "panel": "Coagulation",
    "unit": "seconds",
    "range": [
      11,
      13
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "A longer clotting time can reflect warfarin effect, factor deficiency or impaired liver synthesis.",
      "see": [
        "Bruising, oozing, melena or neurologic change."
      ],
      "do": [
        "Check indication, anticoagulants, last dose, bleeding and upcoming procedures."
      ],
      "call": "Phone for bleeding, a local critical result or an INR above the prescribed target. Escalate major bleeding immediately.",
      "recheck": "Obtain the next PT/INR time when the provider changes treatment or orders reversal. Reassess bleeding during that interval."
    },
    "pearls": [
      "Compare INR when assessing warfarin effect. PT in seconds varies with the reagent."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Overview of Coagulation Disorders",
        "https://www.merckmanuals.com/professional/hematology/coagulation-disorders/overview-of-coagulation-disorders"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ]
    ]
  },
  {
    "id": "inr",
    "name": "International normalized ratio (INR)",
    "panel": "Coagulation",
    "unit": "ratio",
    "range": [
      0.8,
      1.2
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "An INR below the prescribed warfarin target can mean inadequate anticoagulation even if the lab marks it normal.",
      "see": [
        "Often no symptoms. Review for new symptoms of thrombosis."
      ],
      "do": [
        "Verify the target for this indication, last doses and recent interruptions."
      ],
      "call": "Contact the prescribing team for an out-of-target INR. Phone promptly for suspected acute clot.",
      "recheck": "Confirm the next INR with the warfarin plan after any dose change."
    },
    "high": {
      "why": "A longer clotting time can reflect warfarin effect, factor deficiency or impaired liver synthesis.",
      "see": [
        "Bruising, oozing, melena or neurologic change."
      ],
      "do": [
        "Check indication, anticoagulants, last dose, bleeding and upcoming procedures."
      ],
      "call": "Phone for bleeding, a local critical result or an INR above the prescribed target. Escalate major bleeding immediately.",
      "recheck": "Obtain the next PT/INR time when the provider changes treatment or orders reversal. Reassess bleeding during that interval."
    },
    "pearls": [
      "0.8–1.2 is an untreated reference. A common warfarin target is 2–3, but use the patient’s indication and order."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Overview of Coagulation Disorders",
        "https://www.merckmanuals.com/professional/hematology/coagulation-disorders/overview-of-coagulation-disorders"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ]
    ]
  },
  {
    "id": "aptt",
    "name": "Activated partial thromboplastin time (aPTT)",
    "panel": "Coagulation",
    "unit": "seconds",
    "range": [
      25,
      35
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "On therapeutic UFH, a result below the ordered target may mean insufficient anticoagulant effect.",
      "see": [
        "There may be no bedside sign. Assess for symptoms of new thrombosis."
      ],
      "do": [
        "Verify assay, collection time, infusion concentration, pump rate and interruptions. Use the matching nomogram."
      ],
      "call": "Contact pharmacy or the prescribing team for a discordant result, missed infusion time or dosing uncertainty.",
      "recheck": "For therapeutic IV unfractionated heparin, a typical schedule is every 6 hours after initiation or a rate change until two consecutive therapeutic results, then daily if stable. Use the local nomogram."
    },
    "high": {
      "why": "A result above the UFH target may indicate excessive anticoagulant effect. A sample contaminated by heparin can mislead.",
      "see": [
        "Bleeding, falling Hgb, hypotension or new neurologic symptoms."
      ],
      "do": [
        "Assess for bleeding now. Verify draw site and time and follow the ordered hold or adjustment steps."
      ],
      "call": "Phone urgently for significant bleeding or a critical result. Escalate instability immediately.",
      "recheck": "For therapeutic IV unfractionated heparin, a typical schedule is every 6 hours after initiation or a rate change until two consecutive therapeutic results, then daily if stable. Use the local nomogram."
    },
    "pearls": [
      "25–35 seconds is an example untreated interval. Therapeutic aPTT is lab-specific. A prolonged baseline can have causes other than heparin.",
      "Confirm which assay the active order uses before acting."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Overview of Coagulation Disorders",
        "https://www.merckmanuals.com/professional/hematology/coagulation-disorders/overview-of-coagulation-disorders"
      ],
      [
        "Guidance for the practical management of the heparin anticoagulants in the treatment of venous thromboembolism",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4715846/"
      ]
    ]
  },
  {
    "id": "anti-xa",
    "name": "Anti-Xa (unfractionated heparin)",
    "panel": "Coagulation",
    "unit": "IU/mL",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "On therapeutic UFH, a result below the ordered target may mean insufficient anticoagulant effect.",
      "see": [
        "There may be no bedside sign. Assess for symptoms of new thrombosis."
      ],
      "do": [
        "Verify assay, collection time, infusion concentration, pump rate and interruptions. Use the matching nomogram."
      ],
      "call": "Contact pharmacy or the prescribing team for a discordant result, missed infusion time or dosing uncertainty.",
      "recheck": "For therapeutic IV unfractionated heparin, a typical schedule is every 6 hours after initiation or a rate change until two consecutive therapeutic results, then daily if stable. Use the local nomogram."
    },
    "high": {
      "why": "A result above the UFH target may indicate excessive anticoagulant effect. A sample contaminated by heparin can mislead.",
      "see": [
        "Bleeding, falling Hgb, hypotension or new neurologic symptoms."
      ],
      "do": [
        "Assess for bleeding now. Verify draw site and time and follow the ordered hold or adjustment steps."
      ],
      "call": "Phone urgently for significant bleeding or a critical result. Escalate instability immediately.",
      "recheck": "For therapeutic IV unfractionated heparin, a typical schedule is every 6 hours after initiation or a rate change until two consecutive therapeutic results, then daily if stable. Use the local nomogram."
    },
    "pearls": [
      "Typical UFH anti-Xa treatment target for VTE is 0.3–0.7 IU/mL. The indication and local assay determine the target.",
      "Confirm which assay the active order uses before acting."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "Overview of Coagulation Disorders",
        "https://www.merckmanuals.com/professional/hematology/coagulation-disorders/overview-of-coagulation-disorders"
      ],
      [
        "Guidance for the practical management of the heparin anticoagulants in the treatment of venous thromboembolism",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4715846/"
      ]
    ]
  },
  {
    "id": "hs-trop",
    "name": "High-sensitivity troponin (hs-cTn)",
    "panel": "Cardiac",
    "unit": "ng/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Myocardial injury releases troponin. A rise or fall with a value above the assay’s 99th percentile suggests acute injury. Evidence of ischemia is needed to diagnose MI.",
      "see": [
        "Chest pressure, dyspnea, diaphoresis or new ischemic ECG findings."
      ],
      "do": [
        "Assess symptoms, onset, vitals and ECG now. Compare timed values from the same assay with the lab’s upper reference limit."
      ],
      "call": "Phone immediately for suspected ACS or a new concerning trend. Activate the local STEMI or rapid pathway for qualifying findings without waiting for another troponin.",
      "recheck": "When serial testing is indicated, typical hs-cTn repeat is 1–3 hours after the first sample. Use the exact local assay pathway. Conventional assays use a different interval."
    },
    "pearls": [
      "Example: 12 → 42 ng/L in 2 hours with a hypothetical assay limit of 19 shows a rise across that limit. Assess ischemia. The example is not a universal delta.",
      "An early low value cannot settle ongoing ischemic symptoms."
    ],
    "src": [
      [
        "2022 ACC/AHA Key Data Elements and Definitions for Chest Pain and Acute Myocardial Infarction: A Report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Data Standards",
        "https://www.jacc.org/doi/full/10.1016/j.jacc.2022.05.012"
      ],
      [
        "2021 Chest Pain Guideline, executive summary",
        "https://doi.org/10.1016/j.jacc.2021.07.052"
      ]
    ]
  },
  {
    "id": "bnp",
    "name": "BNP",
    "panel": "Cardiac",
    "unit": "pg/mL",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Ventricular wall stress increases natriuretic peptide release. Renal dysfunction and atrial fibrillation can raise concentrations, while obesity can lower them.",
      "see": [
        "Dyspnea, orthopnea, crackles, edema or weight gain."
      ],
      "do": [
        "Check work of breathing, oxygen requirement, weight, fluid balance and renal function. Compare only the same peptide."
      ],
      "call": "Phone for new congestion or rising oxygen need. Activate rapid response for respiratory distress.",
      "recheck": "Reassess breathing and urine output after ordered therapy. Repeat the peptide only when the clinical question or order calls for it."
    },
    "pearls": [
      "In acute dyspnea, BNP below 100 pg/mL makes acute HF less likely. Interpret with the exam. This is a diagnostic decision threshold, not a critical callback value."
    ],
    "src": [
      [
        "Natriuretic peptides: role in the diagnosis and management of heart failure: a scientific statement from the Heart Failure Association of the European Society of Cardiology, Heart Failure Society of America and Japanese Heart Failure Society",
        "https://onlinelibrary.wiley.com/doi/full/10.1002/ejhf.2848"
      ]
    ]
  },
  {
    "id": "ntprobnp",
    "name": "NT-proBNP",
    "panel": "Cardiac",
    "unit": "pg/mL",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Ventricular wall stress increases natriuretic peptide release. Renal dysfunction and atrial fibrillation can raise concentrations, while obesity can lower them.",
      "see": [
        "Dyspnea, orthopnea, crackles, edema or weight gain."
      ],
      "do": [
        "Check work of breathing, oxygen requirement, weight, fluid balance and renal function. Compare only the same peptide."
      ],
      "call": "Phone for new congestion or rising oxygen need. Activate rapid response for respiratory distress.",
      "recheck": "Reassess breathing and urine output after ordered therapy. Repeat the peptide only when the clinical question or order calls for it."
    },
    "pearls": [
      "In acute dyspnea, NT-proBNP below 300 pg/mL makes acute HF less likely. Interpret with the exam. This is a diagnostic decision threshold, not a critical callback value."
    ],
    "src": [
      [
        "Natriuretic peptides: role in the diagnosis and management of heart failure: a scientific statement from the Heart Failure Association of the European Society of Cardiology, Heart Failure Society of America and Japanese Heart Failure Society",
        "https://onlinelibrary.wiley.com/doi/full/10.1002/ejhf.2848"
      ]
    ]
  },
  {
    "id": "lactate",
    "name": "Lactate",
    "panel": "Perfusion & infection",
    "unit": "mmol/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Lactate may rise from hypoperfusion, stress-driven production or impaired clearance. Direction matters during resuscitation.",
      "see": [
        "Hypotension, altered mentation, cool skin, tachypnea or declining urine output."
      ],
      "do": [
        "Assess perfusion now. Compare sample times, interventions and the change in lactate. Evaluate suspected infection using the local pathway."
      ],
      "call": "Phone promptly for an elevated or rising lactate with suspected sepsis or hypoperfusion. Activate rapid response for deterioration.",
      "recheck": "For an initially elevated lactate above 2 mmol/L in suspected sepsis, a typical bundle repeat is within 2–4 hours. Confirm the local order. Reassess perfusion immediately if the patient worsens."
    },
    "pearls": [
      "Example: 3.2 → 4.1 mmol/L with falling BP warrants immediate reassessment. A fall in lactate with persistent hypotension still needs escalation."
    ],
    "src": [
      [
        "Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
      ],
      [
        "Surviving Sepsis Campaign bundle update",
        "https://saude.ufpr.br/labsim/wp-content/uploads/sites/23/2019/01/Surviving-Sepsis-Campaign-Hour-1-Bundle-2018.pdf"
      ],
      [
        "Initial lactate levels versus lactate clearance for predicting mortality in sepsis: A prospective observational analytical study.",
        "https://pubmed.ncbi.nlm.nih.gov/33785937/"
      ]
    ]
  },
  {
    "id": "ph",
    "name": "Arterial pH",
    "panel": "Arterial blood gas",
    "unit": "pH",
    "range": [
      7.35,
      7.45
    ],
    "typicalCritical": {
      "low": 7.2,
      "high": 7.6
    },
    "low": {
      "why": "Acidemia can come from CO₂ retention, loss of bicarbonate or acid accumulation.",
      "see": [
        "Drowsiness with hypoventilation or deep compensatory breathing."
      ],
      "do": [
        "Read PaCO₂ and bicarbonate together. Check breathing, perfusion, glucose and lactate as indicated."
      ],
      "call": "Phone for new or worsening acidemia. Activate rapid response for reduced consciousness, shock or failing ventilation.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "high": {
      "why": "Alkalemia can reflect excess ventilation or bicarbonate retention.",
      "see": [
        "Tachypnea, paresthesias or cramping depending on cause."
      ],
      "do": [
        "Assess breathing and oxygenation. Compare PaCO₂, bicarbonate, chloride, GI losses and diuretic history."
      ],
      "call": "Phone for a critical result, new arrhythmia, neurologic symptoms or worsening respiratory status.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "pearls": [
      "Read pH → PaCO₂ → HCO₃ → oxygenation. A near-normal pH can conceal two opposing disorders."
    ],
    "src": [
      [
        "Fundamentals of Arterial Blood Gas Interpretation",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9416819/"
      ],
      [
        "Acid-Base Regulation",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      ],
      [
        "British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ]
    ]
  },
  {
    "id": "paco2",
    "name": "Arterial carbon dioxide (PaCO₂)",
    "panel": "Arterial blood gas",
    "unit": "mmHg",
    "range": [
      35,
      45
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Increased alveolar ventilation removes CO₂. This can be a primary respiratory alkalosis or compensation for metabolic acidosis.",
      "see": [
        "Rapid or deep breathing."
      ],
      "do": [
        "Check pH, bicarbonate, respiratory effort and oxygenation. Look for pain, sepsis or a metabolic trigger."
      ],
      "call": "Report new unexplained hyperventilation or worsening perfusion.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "high": {
      "why": "Inadequate alveolar ventilation retains CO₂. Rising CO₂ with falling pH suggests acute respiratory acidosis.",
      "see": [
        "Drowsiness, shallow breathing or exhaustion. SpO₂ alone cannot assess ventilation."
      ],
      "do": [
        "Assess airway, breathing and sedating drugs. Compare with the patient’s baseline gas and current oxygen device."
      ],
      "call": "Call rapid response for reduced alertness or failing ventilation. Phone promptly for acute respiratory acidosis.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "pearls": [
      "Example: pH 7.26, PaCO₂ 60, HCO₃ 26 with new somnolence warrants immediate assessment of ventilation."
    ],
    "src": [
      [
        "Breathing and balance, respiratory acid-base disorders",
        "https://doi.org/10.1002/ncp.11328"
      ],
      [
        "Acid-Base Regulation",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      ],
      [
        "British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/"
      ]
    ]
  },
  {
    "id": "hco3",
    "name": "Arterial bicarbonate (HCO₃)",
    "panel": "Arterial blood gas",
    "unit": "mEq/L",
    "range": [
      22,
      26
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Low bicarbonate can represent metabolic acidosis or compensation for respiratory alkalosis.",
      "see": [
        "Deep breathing with acid accumulation or a history of GI losses."
      ],
      "do": [
        "Compare with pH, PaCO₂, serum electrolytes and anion gap."
      ],
      "call": "Phone for acute acidemia or a new unexplained fall with signs of illness.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "high": {
      "why": "High bicarbonate can indicate metabolic alkalosis or compensation for chronic CO₂ retention.",
      "see": [
        "Vomiting, diuretic exposure or known chronic ventilatory disease."
      ],
      "do": [
        "Compare the baseline gas and assess respiratory effort before attributing the elevation to compensation."
      ],
      "call": "Phone for an acute respiratory change or symptomatic alkalemia.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "pearls": [
      "On a standard ABG, bicarbonate is calculated from measured pH and PaCO₂."
    ],
    "src": [
      [
        "Fundamentals of Arterial Blood Gas Interpretation",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9416819/"
      ],
      [
        "Acid-Base Regulation",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-regulation"
      ],
      [
        "British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/"
      ],
      [
        "Metabolic Alkalosis",
        "https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/metabolic-alkalosis"
      ]
    ]
  },
  {
    "id": "pao2",
    "name": "Arterial oxygen (PaO₂)",
    "panel": "Arterial blood gas",
    "unit": "mmHg",
    "range": [
      80,
      100
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": {
      "why": "Reduced arterial oxygen tension signals impaired oxygenation. Interpret the result against inspired oxygen.",
      "see": [
        "Dyspnea, increased work of breathing, falling saturation or altered mentation."
      ],
      "do": [
        "Check the patient, pulse-ox signal, device and oxygen flow. Titrate to the ordered saturation target under protocol."
      ],
      "call": "Activate rapid response for worsening distress or inadequate oxygenation despite support. Report device and flow with the gas.",
      "recheck": "Reassess at the bedside after changing oxygen or ventilation. In adults at risk of hypercapnic respiratory failure, a typical repeat gas is 30–60 minutes after an oxygen increase, sooner with deterioration."
    },
    "high": null,
    "pearls": [
      "80–100 mmHg is a typical room-air teaching interval at sea level. Age, altitude and supplemental oxygen matter.",
      "A rising oxygen requirement matters even if the latest PaO₂ looks acceptable."
    ],
    "src": [
      [
        "Breathing and balance, respiratory acid-base disorders",
        "https://doi.org/10.1002/ncp.11328"
      ],
      [
        "British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/"
      ]
    ]
  },
  {
    "id": "a1c",
    "name": "Hemoglobin A1c",
    "panel": "Diabetes",
    "unit": "%",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Glycation reflects average glucose exposure over roughly three months.",
      "see": [
        "An elevated A1c can coexist with hypoglycemia today."
      ],
      "do": [
        "Compare with current bedside glucose and previous A1c. Check for recent transfusion or anemia that may affect interpretation."
      ],
      "call": "Discuss chronic management and discharge needs with the provider. Escalate an acute glucose problem using the current glucose.",
      "recheck": "Check for an A1c within the preceding 3 months on admission. Daily repeats do not measure the response to inpatient insulin."
    },
    "pearls": [
      "Typical diagnostic categories: below 5.7%, 5.7–6.4% prediabetes, 6.5% or higher diabetes range. Confirm diagnosis as clinically indicated."
    ],
    "src": [
      [
        "A1C Test for Diabetes and Prediabetes | Diabetes | CDC",
        "https://www.cdc.gov/diabetes/diabetes-testing/prediabetes-a1c-test.html"
      ],
      [
        "Diabetes Care in the Hospital, Standards of Care 2026",
        "https://doi.org/10.2337/dc26-s016"
      ]
    ]
  },
  {
    "id": "ck",
    "name": "Creatine kinase (CK)",
    "panel": "Muscle injury",
    "unit": "U/L",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Damaged skeletal muscle releases CK. Rhabdomyolysis can also release potassium and cause acute kidney injury.",
      "see": [
        "Muscle pain, weakness, swelling or dark urine after injury or prolonged immobilization."
      ],
      "do": [
        "Review potassium, creatinine, urine output, fluid balance and the timing of the insult."
      ],
      "call": "Phone promptly for suspected rhabdomyolysis, oliguria, rapidly rising potassium or a tense painful limb.",
      "recheck": "Follow serial CK through its peak, often 24–72 hours after injury, until reliably falling. Potassium and urine output can require earlier action."
    },
    "pearls": [
      "Use the reporting lab’s upper reference limit. The peak CK may come after the initial assessment."
    ],
    "src": [
      [
        "Traumatic rhabdomyolysis: rare but morbid, potentially lethal, and inconsistently monitored",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC11249747/"
      ],
      [
        "Acute Kidney Injury (AKI)",
        "https://www.merckmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki"
      ]
    ]
  },
  {
    "id": "ammonia",
    "name": "Ammonia",
    "panel": "Liver & cognition",
    "unit": "µmol/L",
    "range": [
      11,
      32
    ],
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Impaired hepatic clearance can increase ammonia. The concentration alone does not establish or grade hepatic encephalopathy.",
      "see": [
        "Change from baseline mentation, asterixis or reduced alertness."
      ],
      "do": [
        "Assess airway and mentation, check glucose, review sedatives and look for infection, bleeding or another precipitant."
      ],
      "call": "Phone for acute confusion. Activate rapid response for reduced airway protection. Focal deficits trigger the stroke pathway.",
      "recheck": "Reassess mentation and the precipitating condition after therapy. Clarify the indication before repeating ammonia to assess response."
    },
    "pearls": [
      "Follow the laboratory’s specimen-handling instructions. Clinical recovery is judged at the bedside."
    ],
    "src": [
      [
        "A Diagnostic Studies and Interpretation - Medical-Surgical Nursing | OpenStax",
        "https://openstax.org/books/medical-surgical-nursing/pages/a-diagnostic-studies-and-interpretation"
      ],
      [
        "ACG Clinical Guideline: Hepatic Encephalopathy",
        "https://doi.org/10.14309/ajg.0000000000003899"
      ],
      [
        "Laboratory Tests of the Liver and Gallbladder",
        "https://www.merckmanuals.com/professional/hepatic-and-biliary-disorders/testing-for-hepatic-and-biliary-disorders/laboratory-tests-of-the-liver-and-gallbladder"
      ]
    ]
  },
  {
    "id": "pct",
    "name": "Procalcitonin (PCT)",
    "panel": "Perfusion & infection",
    "unit": "ng/mL",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "PCT can rise with systemic bacterial infection. It is only one piece of the infection assessment.",
      "see": [
        "Look for a source, fever, hypotension, tachypnea or altered mentation."
      ],
      "do": [
        "Assess for sepsis. Start the ordered evaluation and time-sensitive treatment without waiting for PCT."
      ],
      "call": "Phone for suspected sepsis or deterioration regardless of PCT. Report timing, cultures and antibiotics.",
      "recheck": "When adequate source control has been achieved and duration is unclear, the team may use serial PCT plus clinical response to help stop antibiotics. Confirm if and when a repeat is ordered."
    },
    "pearls": [
      "A low initial result cannot rule out sepsis. Avoid a universal start/stop cutoff."
    ],
    "src": [
      [
        "Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
      ],
      [
        "Surviving Sepsis Campaign international guidelines 2026",
        "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
      ]
    ]
  },
  {
    "id": "bcx",
    "name": "Blood cultures",
    "panel": "Perfusion & infection",
    "unit": "qualitative",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Growth can represent bloodstream infection or collection contamination. A preliminary Gram stain comes before final identification and susceptibility.",
      "see": [
        "Fever, rigors, hypotension or confusion. The patient can also look stable when the lab calls."
      ],
      "do": [
        "Assess now. Obtain the Gram stain wording, draw sites, sets positive, collection times, current antibiotic and most recent dose."
      ],
      "call": "Phone the responsible provider promptly for a positive blood culture. Activate rapid response for deterioration. Do not dismiss a single positive bottle at handoff.",
      "recheck": "Track preliminary identification and final susceptibility to a named clinician. Repeat sampling depends on organism and source. For adult S. aureus bacteremia, confirm the follow-up draw at 48 hours after the first positive sample, then every 24–48 hours until clearance per the team’s plan."
    },
    "pearls": [
      "When sepsis is suspected, collect ordered sets before antibiotics if this can be done without a meaningful delay.",
      "No growth to date is preliminary. Check the final report."
    ],
    "src": [
      [
        "Collect Adult Blood Culture Sets | Laboratory Quality | CDC",
        "https://www.cdc.gov/lab-quality/php/preventing-adult-blood-culture-contamination/collect.html"
      ],
      [
        "Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
      ],
      [
        "Critical limits for urgent clinician notification, Table 1",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6178782/"
      ],
      [
        "IDSA/ESCMID 2026 Consensus Statements on Staphylococcus aureus Bacteremia: Risk Stratification, Diagnostic Evaluation, and Management of Adults and Children",
        "https://www.idsociety.org/practice-guideline/staphylococcus-aureus-bacteremia/"
      ]
    ]
  },
  {
    "id": "ua",
    "name": "Urinalysis (UA)",
    "panel": "Urine",
    "unit": "qualitative",
    "range": null,
    "typicalCritical": {
      "low": null,
      "high": null
    },
    "low": null,
    "high": {
      "why": "Leukocyte esterase suggests white cells. Nitrite supports certain bacteria. Dipstick blood can reflect RBCs or free heme pigment.",
      "see": [
        "Ask about dysuria, frequency, flank pain and fever. Assess for systemic illness."
      ],
      "do": [
        "Check collection method, microscopy and symptoms. Compare dipstick blood with microscopic RBCs. Review culture if ordered."
      ],
      "call": "Phone for systemic illness, obstruction concerns or gross blood with instability. Report symptoms alongside UA findings.",
      "recheck": "Follow the ordered culture to final identification and susceptibility. Clarify recollection if a contaminated specimen would change management."
    },
    "pearls": [
      "A negative nitrite does not exclude UTI. Pyuria or bacteriuria alone does not establish symptomatic infection.",
      "Protein on dipstick can warrant quantification if persistent."
    ],
    "src": [
      [
        "Evaluation of the Patient With Renal Issues",
        "https://www.merckmanuals.com/professional/nephrology/approach-to-the-patient-with-renal-issues/evaluation-of-the-patient-with-renal-issues"
      ],
      [
        "IDSA guideline on asymptomatic bacteriuria",
        "https://www.idsociety.org/globalassets/idsa/practice-guidelines/2019-asymptomatic-bacteriuria.pdf#page=1"
      ]
    ]
  }
];
