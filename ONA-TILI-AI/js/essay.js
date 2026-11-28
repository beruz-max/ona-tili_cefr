const ESSAY_TOPICS = [
  "Kitob o‘qishning inson kamolotiga ta’siri",
  "Ona tili — millatning ruhi",
  "Zamonaviy texnologiyalar va yoshlar",
  "Do‘stlik qadriyati",
  "Mehnatsevarlik — muvaffaqiyat kaliti",
  "Tabiatni asrash — har bir inson burchi",
  "Ta’limning jamiyatdagi o‘rni",
  "Vatanparvarlik nima?",
  "Yaxshi odatlar shakllanishi",
  "Adabiyotning tarbiyaviy ahamiyati"
];

const CONNECTORS = [
  "shuning uchun","binobarin","demak","ammo","lekin","biroq","chunki","sababli",
  "natijada","avvalo","ikkinchidan","xulosa","umuman","ayniqsa","masalan","ya’ni",
  "qolaversa","shuningdek","birinchidan","oxirida","shu bois","shu sababli","demakki"
];

function initEssay() {
  const box = document.getElementById("essayTopics");
  if (!box) return;
  box.innerHTML = ESSAY_TOPICS.map(t =>
    `<button type="button" class="chip-btn" onclick="pickTopic(${JSON.stringify(t)})">${t}</button>`
  ).join("");
  document.getElementById("essayText")?.addEventListener("input", counts);
}

function pickTopic(t) {
  document.getElementById("essayTitle").value = t;
  document.getElementById("essayText").focus();
}

function counts() {
  const text = document.getElementById("essayText").value.trim();
  const w = text ? text.split(/\s+/).filter(Boolean).length : 0;
  document.getElementById("wCount").textContent = w + " so‘z";
  document.getElementById("cCount").textContent = text.length + " belgi";
}

function clearEssay() {
  document.getElementById("essayTitle").value = "";
  document.getElementById("essayText").value = "";
  counts();
  document.getElementById("essayPlaceholder").hidden = false;
  document.getElementById("essayOut").hidden = true;
  document.getElementById("essayOut").innerHTML = "";
}

function downloadEssay() {
  const title = document.getElementById("essayTitle").value.trim() || "Esse";
  const text = document.getElementById("essayText").value;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([title + "\n\n" + text], { type: "text/plain;charset=utf-8" }));
  a.download = title.replace(/\s+/g, "_") + ".txt";
  a.click();
}

function analyzeEssay() {
  const title = document.getElementById("essayTitle").value.trim();
  const text = document.getElementById("essayText").value.trim();
  if (text.length < 80) {
    alert("Esse juda qisqa. Kamida 100 so‘z yozing.");
    return;
  }

  const words = text.split(/\s+/).filter(Boolean);
  const n = words.length;
  const lower = text.toLowerCase();
  const sents = text.split(/[.!?]+/).filter(s => s.trim().length > 5);
  const paras = text.split(/\n\s*\n/).filter(p => p.trim().length > 20);

  let vol = 40, volC = "Hajm kam. 180–350 so‘z tavsiya etiladi.";
  if (n >= 120 && n < 180) { vol = 70; volC = "O‘rtacha hajm."; }
  else if (n >= 180 && n <= 400) { vol = 100; volC = "Hajm yaxshi."; }
  else if (n > 400) { vol = 80; volC = "Hajm katta — qisqartirish mumkin."; }

  let str = 45;
  const parts = [];
  if (paras.length >= 3 || sents.length >= 5) { str += 20; parts.push("Bir necha mantiqiy qism bor"); }
  if (/bugungi|hozirgi|ma’lumki|jamiyat|har bir/.test(lower)) { str += 15; parts.push("Kirish iboralari seziladi"); }
  if (/xulosa|demak|binobarin|shunday qilib|yakunida|umuman/.test(lower)) { str += 15; parts.push("Xulosa belgilari bor"); }
  str = Math.min(100, str);
  if (!parts.length) parts.push("Kirish–asos–xulosani aniqroq qiling");

  let conn = 0;
  CONNECTORS.forEach(c => {
    const m = lower.match(new RegExp(c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"));
    if (m) conn += m.length;
  });
  const logic = Math.min(100, 28 + conn * 14);
  const logicC = conn ? `Bog‘lovchilar: ~${conn} ta.` : "Bog‘lovchilar kam. «Shuning uchun», «ammo», «binobarin» qo‘shing.";

  const freq = {};
  words.forEach(w => {
    const k = w.toLowerCase().replace(/[.,!?;:«»"'()]/g, "");
    if (k.length < 4) return;
    freq[k] = (freq[k] || 0) + 1;
  });
  const reps = Object.entries(freq).filter(([, v]) => v >= 4).sort((a, b) => b[1] - a[1]);
  let vocab = 88, vocabC = "Til boyligi qoniqarli.";
  if (reps.length > 3) {
    vocab = 52;
    vocabC = "Ko‘p takror: " + reps.slice(0, 3).map(([w, c]) => `"${w}"(${c})`).join(", ");
  } else if (reps.length) {
    vocab = 70;
    vocabC = "Ba’zi so‘zlar takrorlangan — sinonim ishlating.";
  }

  const avg = sents.length ? Math.round(n / sents.length) : 0;
  const total = Math.round(vol * 0.25 + str * 0.3 + logic * 0.25 + vocab * 0.2);
  let grade = "C";
  if (total >= 85) grade = "A+";
  else if (total >= 75) grade = "A";
  else if (total >= 65) grade = "B+";
  else if (total >= 55) grade = "B";
  else if (total >= 45) grade = "C+";

  const tips = [];
  if (vol < 80) tips.push("Hajmni 180–300 so‘zga yaqinlashtiring.");
  if (str < 80) tips.push("Aniq kirish, 2–3 asosiy paragraf va xulosa yozing.");
  if (logic < 70) tips.push("Mantiqiy bog‘lovchilarni ko‘proq ishlating.");
  if (vocab < 75) tips.push("Takrorlarni sinonimlar bilan almashtiring.");
  if (!tips.length) tips.push("Yaxshi esse. Imlo va punktuatsiyani ham tekshiring.");

  document.getElementById("essayPlaceholder").hidden = true;
  const out = document.getElementById("essayOut");
  out.hidden = false;
  out.innerHTML = `
    <div class="score-box">
      <div class="big">${total}</div>
      <div>Ball · <strong>${grade}</strong></div>
      <div style="font-size:.82rem;color:var(--muted);margin-top:4px">${n} so‘z · ${sents.length} gap</div>
    </div>
    ${row("Hajm", vol, volC, "#3b82f6")}
    ${row("Tuzilma", str, parts.join(". "), "#34d399")}
    ${row("Mantiq", logic, logicC, "#a78bfa")}
    ${row("Til boyligi", vocab, vocabC, "#fbbf24")}
    <div class="a-item">
      <div class="lab"><span>Gaplar</span></div>
      <div class="val">O‘rtacha ~${avg} so‘z/gap</div>
    </div>
    <div class="a-item">
      <div class="lab"><span>Tavsiyalar</span></div>
      <div class="val"><ul style="margin:6px 0 0 16px">${tips.map(t => `<li>${t}</li>`).join("")}</ul></div>
    </div>
    ${title ? `<p style="margin-top:12px;font-size:.85rem;color:var(--muted)">Mavzu: <strong>${title}</strong></p>` : ""}
  `;
}

function row(label, score, comment, color) {
  return `<div class="a-item">
    <div class="lab"><span>${label}</span><span>${score}/100</span></div>
    <div class="val">${comment}</div>
    <div class="mini"><i style="width:${score}%;background:${color}"></i></div>
  </div>`;
}
