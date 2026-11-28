const ADMIN_USER = "norsafarov";
const ADMIN_PASS = "behruz777";

const TITLES = {
  home: "Bosh sahifa", dashboard: "Dashboard", topics: "Testlar", theory: "Nazariya",
  essay: "Esse + tahlil", texts: "Matn + savol", "text-read": "Matn o‘qish", mock: "Mock-imtihon", quiz: "Test", result: "Natija",
  results: "Natijalar", guide: "Qo‘llanma", "admin-login": "Admin", admin: "Admin panel"
};

let topic = null, qs = [], idx = 0, answers = [], t0 = 0, timer = null, last = null, mock = false;

document.addEventListener("DOMContentLoaded", () => {
  try {
    let total = 0;
    Object.keys(QUESTIONS || {}).forEach(k => { total += (QUESTIONS[k] || []).length; });
    const el = document.getElementById("qTotal");
    if (el) el.textContent = total + "+";
  } catch (e) {}

  bindNav();
  renderTopics();
  renderQuick();
  renderHist();
  initTheory();
  initEssay();
  renderTextsList('badiiy');
  updateDash();
  checkHash();
  window.addEventListener("hashchange", checkHash);
  document.getElementById("menuBtn")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
});

function bindNav() {
  document.querySelectorAll(".nav-item").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const p = a.dataset.page;
      if (p) nav(p);
      document.getElementById("sidebar").classList.remove("open");
    });
  });
}

function checkHash() {
  if (location.hash === "#admin") {
    if (sessionStorage.getItem("adm") === "1") { nav("admin"); updateAdmin(); }
    else nav("admin-login");
  }
}

function nav(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("show"));
  document.getElementById("p-" + id)?.classList.add("show");
  document.querySelectorAll(".nav-item").forEach(a => a.classList.toggle("active", a.dataset.page === id));
  document.getElementById("pageTitle").textContent = TITLES[id] || "ONA TILI AI";
  if (id === "results") renderHist();
  if (id === "dashboard") updateDash();
  if (id === "admin") updateAdmin();
  if (id === "theory") initTheory();
  if (id === "essay") initEssay();
  if (id !== "admin" && id !== "admin-login" && location.hash === "#admin") {
    history.replaceState(null, "", location.pathname + location.search);
  }
  window.scrollTo(0, 0);
}

function renderTopics() {
  const g = document.getElementById("topicsGrid");
  if (!g) return;
  const prog = getProg();
  g.innerHTML = TOPICS.map(t => {
    const list = QUESTIONS[t.id] || [];
    const p = prog[t.id];
    const pct = p ? Math.round(p.correct / p.total * 100) : 0;
    return `<div class="topic" onclick="startQuiz('${t.id}')">
      <div class="topic-ic">${t.icon}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <div class="topic-foot">
        <span class="tag tag-b">${list.length} savol</span>
        ${p ? `<span class="tag tag-g">${pct}%</span>` : `<span>Ishlanmagan</span>`}
      </div>
      ${p ? `<div class="prog"><i style="width:${pct}%"></i></div>` : ""}
    </div>`;
  }).join("");
}

function renderQuick() {
  const el = document.getElementById("quickRow");
  if (!el) return;
  el.innerHTML = TOPICS.map(t =>
    `<div class="quick" onclick="startQuiz('${t.id}')"><div class="qi">${t.icon}</div><strong>${t.title.split(" ")[0]}</strong></div>`
  ).join("");
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

function startQuiz(id) {
  mock = false;
  topic = TOPICS.find(t => t.id === id);
  qs = [...(QUESTIONS[id] || [])];
  if (!qs.length) return alert("Savollar yo‘q");
  shuffle(qs);
  idx = 0;
  answers = Array(qs.length).fill(null);
  t0 = Date.now();
  startTimer();
  nav("quiz");
  drawQ();
}

function startMock() {
  mock = true;
  topic = { id: "mock", title: "Mock-imtihon", icon: "◎" };
  const pool = [];
  Object.keys(QUESTIONS).forEach(k => {
    if (k === "umumiy") return;
    QUESTIONS[k].forEach(q => pool.push({ ...q }));
  });
  shuffle(pool);
  qs = pool.slice(0, 40);
  idx = 0;
  answers = Array(qs.length).fill(null);
  t0 = Date.now();
  startTimer();
  nav("quiz");
  drawQ();
}

function drawQ() {
  const q = qs[idx];
  document.getElementById("qTopic").textContent = topic.title;
  document.getElementById("qCur").textContent = idx + 1;
  document.getElementById("qTot").textContent = qs.length;
  document.getElementById("qLabel").textContent = "Savol " + (idx + 1);
  document.getElementById("qText").textContent = q.q;
  document.getElementById("track").style.width = ((idx + 1) / qs.length * 100) + "%";
  const letters = ["A", "B", "C", "D"];
  document.getElementById("opts").innerHTML = q.options.map((o, i) =>
    `<div class="opt${answers[idx] === i ? " on" : ""}" onclick="pick(${i})">
      <div class="opt-l">${letters[i]}</div><div>${o}</div>
    </div>`
  ).join("");
  document.getElementById("btnPrev").disabled = idx === 0;
  const lastQ = idx === qs.length - 1;
  document.getElementById("btnNext").hidden = lastQ;
  document.getElementById("btnFinish").hidden = !lastQ;
}

function pick(i) { answers[idx] = i; drawQ(); }
function nextQ() { if (idx < qs.length - 1) { idx++; drawQ(); } }
function prevQ() { if (idx > 0) { idx--; drawQ(); } }

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    const e = Math.floor((Date.now() - t0) / 1000);
    document.getElementById("timer").textContent =
      String(Math.floor(e / 60)).padStart(2, "0") + ":" + String(e % 60).padStart(2, "0");
  }, 1000);
}

function exitQuiz() {
  if (confirm("Chiqasizmi? Natija saqlanmaydi.")) {
    clearInterval(timer);
    nav(mock ? "mock" : "topics");
  }
}

function finishQ() {
  clearInterval(timer);
  let ok = 0;
  qs.forEach((q, i) => { if (answers[i] === q.answer) ok++; });
  const total = qs.length;
  const pct = Math.round(ok / total * 100);
  last = {
    topicId: topic.id, topicTitle: topic.title,
    correct: ok, wrong: total - ok, total, percent: pct,
    date: new Date().toISOString(), isMock: mock
  };
  save(last);
  document.getElementById("rEmoji").textContent = pct >= 70 ? "🎉" : pct >= 50 ? "👍" : "📚";
  document.getElementById("rTitle").textContent = pct >= 70 ? "Tabriklaymiz!" : pct >= 50 ? "Yaxshi!" : "Yana urinib ko‘ring";
  document.getElementById("rPct").textContent = pct + "%";
  document.getElementById("rOk").textContent = ok;
  document.getElementById("rBad").textContent = total - ok;
  document.getElementById("rAll").textContent = total;
  nav("result");
  renderTopics();
  updateDash();
}

function retryQ() { mock ? startMock() : topic && startQuiz(topic.id); }

function getResults() {
  try { return JSON.parse(localStorage.getItem("otaResults") || "[]"); } catch { return []; }
}
function save(r) {
  const all = getResults();
  all.unshift(r);
  localStorage.setItem("otaResults", JSON.stringify(all.slice(0, 150)));
}
function getProg() {
  const p = {};
  getResults().forEach(r => {
    if (!p[r.topicId] || r.percent > p[r.topicId].percent) p[r.topicId] = r;
  });
  return p;
}

function renderHist() {
  const el = document.getElementById("hist");
  if (!el) return;
  const all = getResults();
  if (!all.length) { el.innerHTML = `<p class="empty">Hali natija yo‘q</p>`; return; }
  el.innerHTML = all.map(r => {
    const d = new Date(r.date);
    const ds = d.toLocaleDateString("uz-UZ") + " " + d.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });
    return `<div class="hist-item"><div><h4>${r.topicTitle}</h4><div class="m">${ds} · ${r.correct}/${r.total}</div></div><div class="s">${r.percent}%</div></div>`;
  }).join("");
}

function updateDash() {
  const all = getResults();
  const stats = document.getElementById("dashStats");
  if (!stats) return;
  const avg = all.length ? Math.round(all.reduce((s, r) => s + r.percent, 0) / all.length) : 0;
  const best = all.length ? Math.max(...all.map(r => r.percent)) : 0;
  const mocks = all.filter(r => r.isMock || r.topicId === "mock").length;
  stats.innerHTML = `
    <div class="stat"><span>Jami test</span><b>${all.length}</b></div>
    <div class="stat"><span>O‘rtacha</span><b>${avg}%</b></div>
    <div class="stat"><span>Eng yaxshi</span><b>${best}%</b></div>
    <div class="stat"><span>Mock</span><b>${mocks}</b></div>`;

  const prog = getProg();
  const pe = document.getElementById("dashProgress");
  if (pe) {
    pe.innerHTML = TOPICS.map(t => {
      const p = prog[t.id];
      const pct = p ? Math.round(p.correct / p.total * 100) : 0;
      return `<div class="prog-line"><span class="n">${t.icon} ${t.title.split(" ")[0]}</span><div class="bar"><i style="width:${pct}%"></i></div><span class="p">${pct}%</span></div>`;
    }).join("");
  }
  const re = document.getElementById("dashRecent");
  if (re) {
    if (!all.length) re.innerHTML = `<p class="dim">Hali natija yo‘q</p>`;
    else re.innerHTML = all.slice(0, 6).map(r => {
      const d = new Date(r.date).toLocaleDateString("uz-UZ");
      return `<div class="hist-item" style="border:none;background:transparent;padding:10px 0;border-bottom:1px solid var(--line)"><div><h4 style="font-size:.92rem">${r.topicTitle}</h4><div class="m">${d}</div></div><div class="s">${r.percent}%</div></div>`;
    }).join("");
  }
}

function initTheory() {
  const side = document.getElementById("theorySide");
  if (!side) return;
  side.innerHTML = TOPICS.map(t =>
    `<button type="button" data-id="${t.id}" onclick="showTheory('${t.id}')">${t.icon} ${t.title}</button>`
  ).join("");
}

function showTheory(id) {
  const t = THEORY[id];
  const body = document.getElementById("theoryBody");
  if (!t || !body) return;
  body.innerHTML = t.html + `<div style="margin-top:20px"><button class="btn btn-primary" onclick="startQuiz('${id}')">Shu mavzu testi</button></div>`;
  document.querySelectorAll(".theory-side button").forEach(b => b.classList.toggle("on", b.dataset.id === id));
}

function makeCert() {
  if (!last) return;
  const bg = document.createElement("div");
  bg.className = "modal-bg";
  bg.innerHTML = `<div class="modal">
    <h3>Sertifikat uchun ism</h3>
    <p>To‘liq ismingizni yozing</p>
    <input class="field" id="certName" placeholder="Aliyev Behruz" maxlength="60">
    <button class="btn btn-primary btn-block" id="certGo">Yaratish</button>
    <button class="btn btn-ghost btn-block" style="margin-top:8px" onclick="this.closest('.modal-bg').remove()">Bekor</button>
  </div>`;
  document.body.appendChild(bg);
  document.getElementById("certGo").onclick = () => {
    const name = document.getElementById("certName").value.trim() || "O‘quvchi";
    bg.remove();
    pdf(name, last);
  };
}

function pdf(name, r) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  doc.setFillColor(7, 11, 20);
  doc.rect(0, 0, 297, 210, "F");
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(1.5);
  doc.rect(12, 12, 273, 186);
  doc.setDrawColor(34, 211, 238);
  doc.setLineWidth(0.4);
  doc.rect(16, 16, 265, 178);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(96, 165, 250);
  doc.text("ONA TILI AI", 148.5, 48, { align: "center" });
  doc.setFontSize(12);
  doc.setTextColor(148, 163, 184);
  doc.text("MILLIY SERTIFIKAT TAYYORLOV PLATFORMASI", 148.5, 58, { align: "center" });
  doc.setFontSize(14);
  doc.setTextColor(34, 211, 238);
  doc.text("SERTIFIKAT", 148.5, 72, { align: "center" });

  doc.setFontSize(22);
  doc.setTextColor(241, 245, 249);
  doc.text(name, 148.5, 95, { align: "center" });
  doc.setDrawColor(59, 130, 246);
  doc.line(70, 100, 227, 100);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  doc.text(`"${r.topicTitle}" bo‘yicha test muvaffaqiyatli yakunlandi.`, 148.5, 118, { align: "center", maxWidth: 220 });
  doc.setFontSize(16);
  doc.setTextColor(96, 165, 250);
  doc.text(`${r.percent}%   (${r.correct}/${r.total})`, 148.5, 135, { align: "center" });
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text(new Date(r.date).toLocaleDateString("uz-UZ", { year: "numeric", month: "long", day: "numeric" }), 148.5, 150, { align: "center" });
  doc.text("O‘quv sertifikati. Rasmiy milliy sertifikat o‘rnini bosmaydi.", 148.5, 175, { align: "center" });
  doc.save(`ONA_TILI_AI_${name.replace(/\s+/g, "_")}.pdf`);
}

function adminLogin(e) {
  e.preventDefault();
  const u = document.getElementById("aLogin").value.trim();
  const p = document.getElementById("aPass").value;
  const err = document.getElementById("aErr");
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem("adm", "1");
    err.hidden = true;
    nav("admin");
    updateAdmin();
  } else {
    err.textContent = "Login yoki parol noto‘g‘ri";
    err.hidden = false;
  }
  return false;
}

function adminOut() {
  sessionStorage.removeItem("adm");
  nav("admin-login");
  location.hash = "";
}

function wipeResults() {
  if (confirm("Barcha natijalarni o‘chirish?")) {
    localStorage.removeItem("otaResults");
    updateAdmin();
    renderHist();
    renderTopics();
    updateDash();
  }
}

function exportJSON() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(getResults(), null, 2)], { type: "application/json" }));
  a.download = "ona_tili_results.json";
  a.click();
}


/* ========== MATN O‘QISH ========== */
let textTab = "badiiy";
let currentText = null;
let textAnswers = [];

function switchTextTab(tab) {
  textTab = tab;
  document.querySelectorAll(".text-tabs .tab-btn").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  renderTextsList(tab);
}

function renderTextsList(tab) {
  const list = document.getElementById("textsList");
  if (!list || typeof TEXTS === "undefined") return;
  const items = TEXTS[tab] || [];
  list.innerHTML = items.map(t => `
    <div class="text-card" onclick="openText('${tab}','${t.id}')">
      <div class="text-card-top">
        <span class="tag ${tab === 'badiiy' ? 'tag-b' : 'tag-g'}">${tab === 'badiiy' ? 'Badiiy' : 'Ilmiy'}</span>
        <span class="tag" style="background:rgba(255,255,255,.06);color:var(--muted)">${t.level}</span>
      </div>
      <h3>${t.title}</h3>
      <p class="dim">${t.author} · ${t.questions.length} savol · ~${Math.round(t.text.split(/\s+/).length)} so‘z</p>
      <button class="btn btn-ghost" style="margin-top:10px" onclick="event.stopPropagation();openText('${tab}','${t.id}')">O‘qish</button>
    </div>
  `).join("");
}

function openText(tab, id) {
  const items = TEXTS[tab] || [];
  currentText = items.find(x => x.id === id);
  if (!currentText) return;
  textAnswers = Array(currentText.questions.length).fill(null);
  document.getElementById("trTitle").textContent = currentText.title;
  document.getElementById("trMeta").textContent = (tab === "badiiy" ? "Badiiy" : "Ilmiy") + " · " + currentText.level;
  const paras = currentText.text.trim().split(/\n\n+/).map(p => `<p>${p.trim()}</p>`).join("");
  document.getElementById("trBody").innerHTML = `<div class="prose-text">${paras}</div>`;
  const letters = ["A","B","C","D"];
  document.getElementById("trQs").innerHTML = currentText.questions.map((q, i) => `
    <div class="tq" data-i="${i}">
      <div class="q-label">Savol ${i + 1}</div>
      <div class="q-text" style="font-size:1.05rem;margin-bottom:10px">${q.q}</div>
      <div class="opts">
        ${q.options.map((o, j) => `
          <div class="opt" onclick="pickText(${i},${j})">
            <div class="opt-l">${letters[j]}</div><div>${o}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
  document.getElementById("trResult").hidden = true;
  nav("text-read");
}

function pickText(qi, oi) {
  textAnswers[qi] = oi;
  const block = document.querySelector(`.tq[data-i="${qi}"]`);
  if (!block) return;
  block.querySelectorAll(".opt").forEach((el, j) => el.classList.toggle("on", j === oi));
}

function finishTextQuiz() {
  if (!currentText) return;
  let ok = 0;
  currentText.questions.forEach((q, i) => { if (textAnswers[i] === q.answer) ok++; });
  const total = currentText.questions.length;
  const pct = Math.round(ok / total * 100);
  const r = {
    topicId: "text-" + currentText.id,
    topicTitle: "Matn: " + currentText.title,
    correct: ok, wrong: total - ok, total, percent: pct,
    date: new Date().toISOString(), isMock: false, isText: true
  };
  save(r);
  const el = document.getElementById("trResult");
  el.hidden = false;
  el.innerHTML = `<div class="score-box"><div class="big">${pct}%</div><div>${ok} / ${total} to‘g‘ri</div></div>`;
  updateDash();
  renderHist();
}

/* ========== ADMIN KENGAYTIRILGAN ========== */
function adminTab(name) {
  document.querySelectorAll(".admin-tabs .tab-btn").forEach(b => b.classList.toggle("on", b.dataset.atab === name));
  document.querySelectorAll(".admin-pane").forEach(p => p.classList.toggle("show", p.id === "ap-" + name));
  if (name === "overview" || name === "results" || name === "content" || name === "texts") updateAdmin();
}

function updateAdmin() {
  const all = getResults();
  const s = document.getElementById("adminStats");
  if (s) {
    const avg = all.length ? Math.round(all.reduce((a, r) => a + r.percent, 0) / all.length) : 0;
    let qCount = 0;
    try { Object.keys(QUESTIONS || {}).forEach(k => qCount += (QUESTIONS[k] || []).length); } catch(e) {}
    const textN = (typeof TEXTS !== "undefined") ? (TEXTS.badiiy.length + TEXTS.ilmiy.length) : 0;
    s.innerHTML = `
      <div class="stat"><span>Jami natija</span><b>${all.length}</b></div>
      <div class="stat"><span>O‘rtacha %</span><b>${avg}</b></div>
      <div class="stat"><span>Test savollari</span><b>${qCount}</b></div>
      <div class="stat"><span>Matnlar</span><b>${textN}</b></div>`;
  }

  // by topic
  const by = {};
  all.forEach(r => {
    if (!by[r.topicTitle]) by[r.topicTitle] = { sum: 0, n: 0 };
    by[r.topicTitle].sum += r.percent;
    by[r.topicTitle].n++;
  });
  const bt = document.getElementById("adminByTopic");
  if (bt) {
    const rows = Object.entries(by).sort((a,b) => b[1].n - a[1].n).slice(0, 12);
    bt.innerHTML = rows.length ? rows.map(([name, v]) => {
      const pct = Math.round(v.sum / v.n);
      return `<div class="prog-line"><span class="n">${name}</span><div class="bar"><i style="width:${pct}%"></i></div><span class="p">${pct}% · ${v.n}</span></div>`;
    }).join("") : `<p class="dim">Hali ma’lumot yo‘q</p>`;
  }

  const act = document.getElementById("adminActivity");
  if (act) {
    act.innerHTML = all.length ? all.slice(0, 8).map(r => {
      const d = new Date(r.date).toLocaleString("uz-UZ");
      return `<div class="hist-item" style="border:none;background:transparent;padding:8px 0;border-bottom:1px solid var(--line)"><div><h4 style="font-size:.9rem">${r.topicTitle}</h4><div class="m">${d}</div></div><div class="s">${r.percent}%</div></div>`;
    }).join("") : `<p class="dim">Faollik yo‘q</p>`;
  }

  const t = document.getElementById("adminTable");
  if (t) {
    if (!all.length) t.innerHTML = `<p class="dim">Natija yo‘q</p>`;
    else t.innerHTML = `<table><thead><tr><th>Sana</th><th>Mavzu</th><th>To‘g‘ri</th><th>Jami</th><th>%</th></tr></thead><tbody>
    ${all.slice(0, 100).map(r => `<tr>
      <td>${new Date(r.date).toLocaleString("uz-UZ")}</td>
      <td>${r.topicTitle}</td><td>${r.correct}</td><td>${r.total}</td><td>${r.percent}%</td>
    </tr>`).join("")}
    </tbody></table>`;
  }

  const c = document.getElementById("adminContent");
  if (c && typeof QUESTIONS !== "undefined") {
    c.innerHTML = `<table><thead><tr><th>Mavzu</th><th>Savollar</th></tr></thead><tbody>
    ${TOPICS.map(tp => `<tr><td>${tp.icon} ${tp.title}</td><td>${(QUESTIONS[tp.id] || []).length}</td></tr>`).join("")}
    </tbody></table>`;
  }

  const tx = document.getElementById("adminTexts");
  if (tx && typeof TEXTS !== "undefined") {
    const rows = [];
    TEXTS.badiiy.forEach(x => rows.push({ type: "Badiiy", title: x.title, w: x.text.split(/\s+/).length, q: x.questions.length }));
    TEXTS.ilmiy.forEach(x => rows.push({ type: "Ilmiy", title: x.title, w: x.text.split(/\s+/).length, q: x.questions.length }));
    tx.innerHTML = `<table><thead><tr><th>Tur</th><th>Sarlavha</th><th>So‘z</th><th>Savol</th></tr></thead><tbody>
    ${rows.map(r => `<tr><td>${r.type}</td><td>${r.title}</td><td>${r.w}</td><td>${r.q}</td></tr>`).join("")}
    </tbody></table>`;
  }
}

function exportCSV() {
  const all = getResults();
  let csv = "Sana,Mavzu,Togri,Jami,Foiz\n";
  all.forEach(r => {
    csv += `"${r.date}","${r.topicTitle}",${r.correct},${r.total},${r.percent}\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = "ona_tili_results.csv";
  a.click();
}

function seedDemo() {
  const demos = [
    { topicId: "imlo", topicTitle: "Imlo qoidalari", correct: 28, wrong: 12, total: 40, percent: 70 },
    { topicId: "leksika", topicTitle: "Leksikologiya", correct: 32, wrong: 8, total: 40, percent: 80 },
    { topicId: "mock", topicTitle: "Mock-imtihon", correct: 30, wrong: 10, total: 40, percent: 75, isMock: true },
    { topicId: "text-b1", topicTitle: "Matn: Bahor tongi", correct: 6, wrong: 1, total: 7, percent: 86, isText: true }
  ];
  demos.forEach(d => {
    d.date = new Date(Date.now() - Math.random() * 7 * 86400000).toISOString();
    save(d);
  });
  updateAdmin();
  updateDash();
  renderHist();
  alert("Demo natijalar qo‘shildi");
}
