/* Floor lab reference. All practice values and searches stay on the current page. */
const FL_LAB_POLICY = "Use the interval and critical flag on the actual lab report. Hillcrest policy and the active order take priority. Phone all results flagged critical by the reporting lab, including when the patient feels well. For instability, activate the unit emergency pathway without waiting for a repeat draw.";
const FL_LAB_ALIASES = {
  glucose: "BG blood sugar hypoglycemia hyperglycemia", cr: "SCr kidney creatinine",
  "hs-trop": "troponin cardiac chest pain ACS", bcx: "blood culture Gram stain",
  plt: "platelet PLT CBC", co2: "CO2 HCO3 bicarbonate", hco3: "HCO3 bicarb",
  paco2: "PaCO2 ventilation", pao2: "PaO2 oxygenation", hgb: "Hb hemoglobin",
  phos: "Phos PO4", "anti-xa": "UFH heparin anticoagulation", aptt: "PTT heparin"
};

function flLabsPage(id) {
  const lab = FL_LABS.find(entry => entry.id === id);
  if (lab) return flLabDetail(lab);
  const groups = [...new Set(FL_LABS.map(entry => entry.panel))];
  return flBack("floor", "Floor") + flHead("SHIFT ESSENTIALS", "Labs reader",
    "Find an adult lab, interpret the trend and confirm who needs the result and when to recheck.") +
    '<div class="fl-card"><label for="floor-lab-search"><b>Find a lab or panel</b></label> ' +
    '<input id="floor-lab-search" type="search" placeholder="e.g. K, troponin, CBC, ABG" autocomplete="off"></div>' +
    '<p class="fl-note">' + esc(FL_LAB_POLICY) + '</p>' +
    '<p id="floor-lab-empty" hidden>No matching lab. Try the test name or panel.</p>' +
    groups.map(panel => {
      const rows = FL_LABS.filter(entry => entry.panel === panel).map(entry => {
        const terms = [entry.id, entry.name, panel, FL_LAB_ALIASES[entry.id],
          panel === "Arterial blood gas" ? "ABG" : ""].filter(Boolean).join(" ");
        return `<button class="listitem" data-lab-terms="${esc(terms.toLowerCase())}" data-go="floor/labs/${entry.id}"><span class="itemtext"><b>${esc(entry.name)}</b></span>${I("chev",13)}</button>`;
      });
      return `<section data-lab-group><h2>${esc(panel)}</h2><div class="list">${rows.join("")}</div></section>`;
    }).join("");
}

function flLabDirection(title, guidance) {
  if (!guidance) return "";
  const steps = [
    ["Meaning", guidance.why], ["Look for", guidance.see.join(" ")],
    ["First action", guidance.do.join(" ")], ["Who to call", guidance.call],
    ["When to recheck", guidance.recheck]
  ];
  return `<section class="fl-card"><h2>${esc(title)}</h2><dl>${steps.map(([label, value]) =>
    `<dt><b>${label}</b></dt><dd>${esc(value)}</dd>`).join("")}</dl></section>`;
}

function flLabDetail(lab) {
  const qualitative = lab.unit === "qualitative";
  const range = lab.range ? lab.range.join("–") + " " + lab.unit :
    qualitative ? "Read the specimen findings and collection context." : "Use the reporting lab’s interval and the interpretation below.";
  const limits = Object.entries(lab.typicalCritical).filter(([,value]) => value !== null)
    .map(([direction,value]) => `${direction} ${value} ${lab.unit}`).join(" · ");
  const practice = lab.range ? `<form data-lab-practice="${lab.id}"><label><b>Try a study value (${esc(lab.unit)})</b> <input name="value" required type="number" min="0" step="any" inputmode="decimal"></label> <button class="btn">Compare</button> <output aria-live="polite"></output></form>` : "";
  return flBack("floor/labs", "Labs reader") + flHead(lab.panel, lab.name,
    qualitative ? "Qualitative result" : "Reported units · " + lab.unit) +
    fbCard("Read the result", `<p><b>${qualitative ? "Interpretation" : "Typical reference"}.</b> ${esc(range)}</p>
      ${limits ? `<p><b>Typical critical limits · published example.</b> ${esc(limits)}. Use the local lab’s notification limits.</p>` : ""}
      ${fbList(lab.pearls.map(esc))}<p class="fl-note">${esc(FL_LAB_POLICY)}</p>${practice}`) +
    flLabDirection(lab.id === "inr" || lab.id === "aptt" || lab.id === "anti-xa" ? "Below the prescribed treatment target" : "Low or falling", lab.low) +
    flLabDirection(qualitative ? "Positive or abnormal findings" : "High or rising", lab.high) + fbRefs(lab.src);
}

document.addEventListener("input", event => {
  if (event.target.id !== "floor-lab-search") return;
  const query = event.target.value.trim().toLowerCase();
  let total = 0;
  for (const group of document.querySelectorAll("[data-lab-group]")) {
    let matches = 0;
    for (const row of group.querySelectorAll("[data-lab-terms]")) {
      const show = row.dataset.labTerms.includes(query);
      row.hidden = !show;
      row.style.display = show ? "" : "none";
      if (show) matches++;
    }
    group.hidden = !matches;
    total += matches;
  }
  document.getElementById("floor-lab-empty").hidden = total !== 0;
});

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-lab-practice]");
  if (!form) return;
  event.preventDefault();
  const lab = FL_LABS.find(entry => entry.id === form.dataset.labPractice);
  const value = form.elements.value.valueAsNumber;
  if (!Number.isFinite(value)) return;
  const [low, high] = lab.range;
  let result = "Within";
  if (value < low) result = "Below";
  if (value > high) result = "Above";
  const limits = lab.typicalCritical;
  let followUp = "Interpret the trend, symptoms and treatment target.";
  if ((limits.low !== null && value <= limits.low) || (limits.high !== null && value >= limits.high)) {
    followUp = "At or beyond a published critical-limit example. Assess now and follow the reporting lab’s notification policy.";
  }
  if (lab.id === "glucose" && value < 70) {
    followUp = "Below the inpatient hypoglycemia threshold. Use the low-glucose steps and check again in 15 minutes after treatment.";
  }
  form.querySelector("output").textContent = `${value} ${lab.unit} · ${result.toLowerCase()} the example reference interval. ${followUp}`;
});
