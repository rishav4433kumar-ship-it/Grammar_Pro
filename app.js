```javascript
// State & Persistence
const STORAGE_KEY = "grammar_pro_master_v1";
let store = { theme: "light", xp: 0, completed: {} };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved) store = { ...store, ...saved, completed: saved.completed || {} };
} catch (e) {}

let state = {
  activeCatId: GRAMMAR_DATA[0].id,
  expandedProgCatId: null,
  currentLesson: null,
  currentKind: null,
  currentLessonTest: [],
  activeView: "home",
  quizIdx: 0,
  flashIdx: 0,
  flashFlipped: false
};

function saveStore() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {}
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("opacity-0", "pointer-events-none");
  setTimeout(() => t.classList.add("opacity-0", "pointer-events-none"), 2200);
}

function applyTheme() {
  const html = document.documentElement;
  if (store.theme === "dark") {
    html.classList.add("dark");
    document.getElementById("themeBtn").textContent = "☀️";
  } else {
    html.classList.remove("dark");
    document.getElementById("themeBtn").textContent = "🌙";
  }
  document.getElementById("xpPill").textContent = `⚡ ${store.xp} XP`;
}

function toggleTheme() {
  store.theme = store.theme === "dark" ? "light" : "dark";
  saveStore();
  applyTheme();
}

function startApp() {
  document.getElementById("splashScreen").classList.add("hidden");
  document.getElementById("appMain").classList.remove("hidden");
  renderHome();
}

function switchTab(tab) {
  state.activeView = tab;
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById(`view-${tab}`).classList.remove("hidden");

  document.querySelectorAll(".tab-btn").forEach(b => {
    const isActive = b.dataset.tab === tab;
    b.className = isActive
      ? "tab-btn py-2 px-1 rounded-xl text-xs font-extrabold transition cursor-pointer bg-sky-100 text-brand-primary dark:bg-sky-900/50 dark:text-sky-300"
      : "tab-btn py-2 px-1 rounded-xl text-xs font-extrabold transition cursor-pointer text-slate-500 dark:text-slate-400";
  });

  document.getElementById("backBtn").classList.toggle("hidden", tab !== "lesson" && tab !== "kind");

  if (tab === "home") renderHome();
  if (tab === "quiz") renderQuiz();
  if (tab === "flash") renderFlash();
  if (tab === "progress") renderProgress();
}

function goHome() {
  if (state.activeView === "kind" && state.currentLesson) {
    openLesson(state.currentLesson.catId, state.currentLesson.itemId);
    return;
  }
  if (state.activeView === "lesson" && state.currentLesson && state.currentLesson.parentItemId) {
    openLesson(state.currentLesson.catId, state.currentLesson.parentItemId);
    return;
  }
  switchTab("home");
}

function renderHome() {
  const catSel = document.getElementById("categorySelector");
  catSel.innerHTML = GRAMMAR_DATA.map(cat => {
    const active = cat.id === state.activeCatId;
    return `<button onclick="selectCategory('${cat.id}')" class="shrink-0 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer border ${
      active
        ? "bg-brand-primary text-white border-brand-primary shadow-sm"
        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
    }">${cat.title}</button>`;
  }).join("");

  const cat = GRAMMAR_DATA.find(c => c.id === state.activeCatId) || GRAMMAR_DATA[0];
  document.getElementById("categoryDefBox").innerHTML = cat.def;
  document.getElementById("categoryDefHiBox").innerHTML = cat.defHi || "";

  const listEl = document.getElementById("lessonList");
  listEl.innerHTML = cat.items.map(it => {
    const key = `${cat.id}:${it.id}`;
    const isDone = Boolean(store.completed[key]);
    return `<button onclick="openLesson('${cat.id}', '${it.id}')" class="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 text-left transition cursor-pointer">
      <div class="min-w-0">
        <div class="font-extrabold text-sm text-slate-900 dark:text-white">${it.en}</div>
        <div class="text-xs text-slate-500 dark:text-slate-400">${it.hi} • ${(it.kinds || []).length} प्रकार</div>
      </div>
      <span class="shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full ${
        isDone ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300" : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
      }">${isDone ? "✅ पूरा" : "खोलें →"}</span>
    </button>`;
  }).join("");
}

function selectCategory(catId) {
  state.activeCatId = catId;
  renderHome();
}

function handleSearch(query) {
  const q = (query || "").trim().toLowerCase();
  const clearBtn = document.getElementById("clearSearchBtn");
  const resultsBox = document.getElementById("searchResultsBox");
  const resultsList = document.getElementById("searchResultsList");
  const mainContent = document.getElementById("homeMainContent");

  clearBtn.classList.toggle("hidden", !q);
  if (!q) {
    resultsBox.classList.add("hidden");
    mainContent.classList.remove("hidden");
    return;
  }

  const matches = ALL_ITEMS.filter(it =>
    it.en.toLowerCase().includes(q) ||
    it.hi.toLowerCase().includes(q) ||
    it.def.toLowerCase().includes(q) ||
    (it.kinds || []).some(k => k.name.toLowerCase().includes(q) || k.desc.toLowerCase().includes(q))
  );

  resultsBox.classList.remove("hidden");
  mainContent.classList.add("hidden");

  if (!matches.length) {
    resultsList.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-center text-sm text-slate-500">कोई परिणाम नहीं मिला।</div>`;
    return;
  }

  resultsList.innerHTML = matches.map(it => `
    <button onclick="openLesson('${it.catId}', '${it.id}')" class="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-left transition cursor-pointer">
      <div class="min-w-0">
        <div class="font-extrabold text-sm text-slate-900 dark:text-white">${it.en}</div>
        <div class="text-xs text-slate-500 dark:text-slate-400">${it.catTitle} • ${it.hi}</div>
      </div>
      <span class="text-xs font-extrabold text-brand-primary dark:text-sky-300">खोलें →</span>
    </button>
  `).join("");
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  handleSearch("");
}

function openLesson(catId, itemId) {
  const cat = GRAMMAR_DATA.find(c => c.id === catId);
  if (!cat) return;

  let item = cat.items.find(i => i.id === itemId);
  let parentItemId = null;
  if (!item) {
    for (const top of cat.items) {
      const foundSub = (top.subItems || []).find(s => s.id === itemId);
      if (foundSub) {
        item = foundSub;
        parentItemId = top.id;
        break;
      }
    }
  }
  if (!item) return;

  state.currentLesson = { catId, itemId, item, parentItemId };
  state.activeView = "lesson";

  document.getElementById("lessonCatBadge").textContent = parentItemId ? `${cat.title} • Future Tense` : cat.title;
  document.getElementById("lessonTitle").textContent = item.en;
  document.getElementById("lessonHi").textContent = item.hi;
  document.getElementById("lessonDef").textContent = item.def;
  document.getElementById("lessonDefHi").innerHTML = item.defHi || "";

  const kinds = item.kinds || [];
  document.getElementById("lessonKindsCount").textContent = `${kinds.length} प्रकार (Kinds)`;

  document.getElementById("lessonKindsList").innerHTML = kinds.map((k, idx) => {
    const handler = k.targetSubItemId
      ? `openLesson('${catId}', '${k.targetSubItemId}')`
      : `openKind(${idx})`;
    return `
      <button type="button" onclick="${handler}" class="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-left transition cursor-pointer shadow-sm">
        <div class="min-w-0">
          <div class="font-extrabold text-sm text-brand-primary dark:text-sky-300">${k.name}</div>
          ${k.descHi ? `<div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">${k.descHi}</div>` : ""}
        </div>
        <span class="text-xs font-extrabold text-brand-primary dark:text-sky-300 shrink-0">खोलें →</span>
      </button>
    `;
  }).join("");

  const richExamples = enrichExamples(item.examples, item.en, item.hi, kinds);
  document.getElementById("lessonExCount").textContent = `${richExamples.length} उदाहरण`;
  document.getElementById("lessonExamplesList").innerHTML = richExamples.map((ex, i) => `
    <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
      <div><span class="font-black text-brand-primary dark:text-sky-300 mr-1.5">${i + 1}.</span>${ex}</div>
      <button type="button" onclick="speakText('${ex.split("(")[0].replace(/'/g, "")}', 'en-US')" class="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0 cursor-pointer" title="सुनें">🔊</button>
    </div>
  `).join("");

  const isDone = Boolean(store.completed[`${catId}:${itemId}`]);
  const doneBtn = document.getElementById("markDoneBtn");
  doneBtn.textContent = isDone ? `✅ ${item.en} (${item.hi}) पूरा हो गया` : `पाठ पूरा करें (+20 XP)`;
  document.getElementById("lessonTestStatus").textContent = isDone
    ? `✅ स्थिति: ${item.en} (${item.hi}) पूरा हो गया है!`
    : `स्थिति: नीचे 3 नए प्रश्न हल करें या पाठ पूरा करें।`;

  generateLessonTest(true);

  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById("view-lesson").classList.remove("hidden");
  document.getElementById("backBtn").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function generateLessonTest(shuffleNew = true) {
  if (!state.currentLesson) return;
  const item = state.currentLesson.item;
  const kinds = item.kinds || [];
  const otherItems = ALL_ITEMS.filter(x => x.id !== item.id);
  const pickWrong = (count) => [...otherItems].sort(() => Math.random() - 0.5).slice(0, count);

  const pool = [];
  const w1 = pickWrong(2).map(x => x.hi);
  pool.push({
    q: `"${item.en}" का सही हिंदी अर्थ क्या है?`,
    opts: [...new Set([item.hi, ...w1])].sort(() => Math.random() - 0.5),
    ans: item.hi
  });
  if (kinds.length > 0) {
    const k = kinds[Math.floor(Math.random() * kinds.length)];
    const fakeKinds = ["Adverbial Clause", "Silent Prefix", "Double Suffix", "Passive Tag"];
    pool.push({
      q: `"${item.en}" के अंतर्गत इनमें से कौन-सा प्रकार आता है?`,
      opts: [k.name, ...fakeKinds.slice(0, 2)].sort(() => Math.random() - 0.5),
      ans: k.name
    });
  }
  const w3 = pickWrong(2).map(x => x.en);
  pool.push({
    q: `यह परिभाषा किससे संबंधित है: "${item.def.slice(0, 75)}..."?`,
    opts: [...new Set([item.en, ...w3])].sort(() => Math.random() - 0.5),
    ans: item.en
  });
  const structs = item.structures || ["Subject + Verb + Object"];
  pool.push({
    q: `"${item.en}" का मुख्य स्ट्रक्चर/नियम क्या है?`,
    opts: [structs[0], "Only Punctuation Mark", "No Verb Needed"].sort(() => Math.random() - 0.5),
    ans: structs[0]
  });

  const selected = shuffleNew ? pool.sort(() => Math.random() - 0.5).slice(0, 3) : state.currentLessonTest;
  state.currentLessonTest = selected;
  document.getElementById("lessonTestResult").classList.add("hidden");

  document.getElementById("lessonTestQuestions").innerHTML = selected.map((tq, qIdx) => `
    <div class="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <div class="text-xs font-extrabold mb-2">${qIdx + 1}. ${tq.q}</div>
      <div class="space-y-1.5">
        ${tq.opts.map(op => `
          <label class="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">
            <input type="radio" name="ltest_${qIdx}" value="${op.replace(/"/g, "&quot;")}" class="accent-brand-primary" />
            <span>${op}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function submitLessonTest() {
  if (!state.currentLesson || !state.currentLessonTest.length) return;
  const item = state.currentLesson.item;
  let score = 0;
  state.currentLessonTest.forEach((tq, qIdx) => {
    const chosen = document.querySelector(`input[name="ltest_${qIdx}"]:checked`);
    if (chosen && chosen.value === tq.ans) score += 1;
  });

  const resEl = document.getElementById("lessonTestResult");
  resEl.classList.remove("hidden");
  if (score >= 2) {
    const key = `${state.currentLesson.catId}:${state.currentLesson.itemId}`;
    if (!store.completed[key]) {
      store.completed[key] = true;
      store.xp += 25;
      saveStore();
      applyTheme();
    }
    resEl.className = "mt-3 p-3 rounded-xl text-xs font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300";
    resEl.textContent = `🎉 स्कोर ${score}/${state.currentLessonTest.length}! ${item.en} (${item.hi}) पूरा हो गया (+25 XP)।`;
    document.getElementById("lessonTestStatus").textContent = `✅ स्थिति: ${item.en} (${item.hi}) पूरा हो गया!`;
    document.getElementById("markDoneBtn").textContent = `✅ ${item.en} (${item.hi}) पूरा हो गया`;
  } else {
    resEl.className = "mt-3 p-3 rounded-xl text-xs font-extrabold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300";
    resEl.textContent = `स्कोर ${score}/${state.currentLessonTest.length}। कम से कम 2 सही उत्तर दें, या 'नए प्रश्न ↻' दबाकर दोबारा प्रयास करें।`;
  }
}

function openKind(kindIdx) {
  if (!state.currentLesson) return;
  const item = state.currentLesson.item;
  const k = (item.kinds || [])[kindIdx];
  if (!k) return;

  state.currentKind = k;
  state.activeView = "kind";

  document.getElementById("kindParentBadge").textContent = `${item.en} (${item.hi})`;
  document.getElementById("kindTitle").textContent = k.name;
  document.getElementById("kindDef").textContent = k.desc;
  document.getElementById("kindDefHi").textContent = k.descHi || "";

  const parts = k.parts || [
    { title: "पहचान (Identification)", text: `${k.name} का प्रयोग वाक्य में अर्थ को स्पष्ट करने के लिए किया जाता है।` },
    { title: "उपयोग का तरीका (Usage)", text: `इसे सही Subject और Verb के साथ प्रयोग करें।` }
  ];
  document.getElementById("kindPartsList").innerHTML = parts.map(p => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <div class="font-extrabold text-xs text-brand-primary dark:text-sky-300">${p.title}</div>
      <div class="text-xs text-slate-600 dark:text-slate-300 mt-0.5">${p.text}</div>
    </div>
  `).join("");

  const structs = k.structures || item.structures || [];
  document.getElementById("kindStructWrap").classList.toggle("hidden", structs.length === 0);
  document.getElementById("kindStructList").innerHTML = structs.map(s => `
    <div class="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-900 dark:text-amber-200">${s}</div>
  `).join("");

  const exs = k.examples || item.examples || [];
  document.getElementById("kindExWrap").classList.toggle("hidden", exs.length === 0);
  document.getElementById("kindExList").innerHTML = exs.map(e => `
    <div class="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
      <span>${e}</span>
      <button onclick="speakText('${e.split("(")[0].replace(/'/g, "")}')" class="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0 cursor-pointer" title="सुनें">🔊</button>
    </div>
  `).join("");

  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  const kindView = document.getElementById("view-kind");
  kindView.classList.remove("hidden");
  kindView.classList.add("block");
  document.getElementById("backBtn").classList.remove("hidden");
  generateKindTest();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function generateKindTest() {
  if (!state.currentKind || !state.currentLesson) return;
  const k = state.currentKind;
  const parent = state.currentLesson.item;
  const opts = [parent.en, "Adverb", "Interjection"].filter((v, i, a) => a.indexOf(v) === i);
  const box = document.getElementById("kindTestBox");
  box.innerHTML = `
    <div class="text-xs font-extrabold mb-1.5">"${k.name}" किस टॉपिक का प्रकार है?</div>
    <div class="space-y-1.5">
      ${opts.map(op => `
        <button type="button" onclick="checkKindTest(this, '${op}', '${parent.en}')" class="w-full text-left p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">${op}</button>
      `).join("")}
    </div>
    <div id="kindTestMsg" class="text-xs font-extrabold mt-2"></div>
  `;
}

function checkKindTest(btn, chosen, correct) {
  const msg = document.getElementById("kindTestMsg");
  if (chosen === correct) {
    store.xp += 5;
    saveStore();
    applyTheme();
    msg.className = "text-xs font-extrabold mt-2 text-emerald-600 dark:text-emerald-400";
    msg.textContent = `✅ सही! ${state.currentKind.name} का प्रकार पूरा हो गया (+5 XP)।`;
  } else {
    msg.className = "text-xs font-extrabold mt-2 text-red-600 dark:text-red-400";
    msg.textContent = `❌ गलत! सही उत्तर: ${correct}`;
  }
}

function speakText(text, lang = "hi-IN") {
  const cleanText = String(text || "").trim();
  if (!cleanText) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    }
  } catch (_) {}

  if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
    const runSpeak = () => {
      try {
        window.speechSynthesis.cancel();
        if (typeof window.speechSynthesis.resume === "function") {
          window.speechSynthesis.resume();
        }
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = lang;
        utter.rate = 0.95;
        const voices = window.speechSynthesis.getVoices() || [];
        const targetPrefix = lang.toLowerCase().split("-")[0];
        const matchedVoice =
          voices.find(v => (v.lang || "").toLowerCase() === lang.toLowerCase()) ||
          voices.find(v => (v.lang || "").toLowerCase().startsWith(targetPrefix));
        if (matchedVoice) utter.voice = matchedVoice;
        utter.onerror = () => {
          showToast("इस ऐप व्यू में आवाज़ बंद है — Chrome में खोलकर सुनें!");
        };
        window.speechSynthesis.speak(utter);
        showToast("🔊 उच्चारण चल रहा है...");
      } catch (_) {
        showToast("इस ऐप व्यू में आवाज़ बंद है — Chrome में खोलकर सुनें!");
      }
    };

    const existingVoices = window.speechSynthesis.getVoices() || [];
    if (existingVoices.length > 0) {
      runSpeak();
    } else {
      const onVoices = () => {
        window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
        runSpeak();
      };
      window.speechSynthesis.addEventListener("voiceschanged", onVoices);
      setTimeout(runSpeak, 180);
    }
    return;
  }
  showToast("इस ऐप व्यू में आवाज़ बंद है — Chrome में खोलकर सुनें!");
}

function speakCurrentKind() {
  if (!state.currentKind) return;
  speakText(`${state.currentKind.name}. ${state.currentKind.desc}`, "en-US");
}

function speakCurrentLesson() {
  if (!state.currentLesson) return;
  const item = state.currentLesson.item;
  speakText(`${item.en}. ${item.def}`, "en-US");
}

function markLessonDone() {
  if (!state.currentLesson) return;
  const key = `${state.currentLesson.catId}:${state.currentLesson.itemId}`;
  if (!store.completed[key]) {
    store.completed[key] = true;
    store.xp += 20;
    saveStore();
    applyTheme();
    showToast("🎉 शाबाश! +20 XP मिले");
  }
  document.getElementById("markDoneBtn").textContent = "✅ पूरा हो चुका है";
}

function renderQuiz() {
  const q = ALL_ITEMS[state.quizIdx % ALL_ITEMS.length];
  document.getElementById("quizCounter").textContent = `प्रश्न ${(state.quizIdx % ALL_ITEMS.length) + 1} / ${ALL_ITEMS.length}`;
  document.getElementById("quizQuestion").textContent = `"${q.en}" का सही हिंदी अर्थ क्या है?`;
  document.getElementById("quizFeedback").classList.add("hidden");

  const wrongPool = ALL_ITEMS.filter(it => it.hi !== q.hi).map(it => it.hi);
  const uniqueWrong = [...new Set(wrongPool)].slice(0, 2);
  const opts = [q.hi, ...uniqueWrong].sort(() => Math.random() - 0.5);

  document.getElementById("quizOptions").innerHTML = opts.map(o => `
    <button onclick="checkQuizAnswer(this, '${o}', '${q.hi}')" class="w-full text-left p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold text-sm hover:border-brand-primary transition cursor-pointer">${o}</button>
  `).join("");
}

function checkQuizAnswer(btn, chosen, correct) {
  const fb = document.getElementById("quizFeedback");
  fb.classList.remove("hidden");
  if (chosen === correct) {
    btn.classList.add("bg-emerald-100", "border-emerald-500", "text-emerald-900");
    fb.className = "mt-3 text-sm font-bold text-emerald-600 dark:text-emerald-400";
    fb.textContent = "✅ बिल्कुल सही! (+5 XP)";
    store.xp += 5;
    saveStore();
    applyTheme();
  } else {
    btn.classList.add("bg-red-100", "border-red-500", "text-red-900");
    fb.className = "mt-3 text-sm font-bold text-red-600 dark:text-red-400";
    fb.textContent = `❌ गलत! सही उत्तर: ${correct}`;
  }
  document.querySelectorAll("#quizOptions button").forEach(b => b.disabled = true);
}

function nextQuiz() {
  state.quizIdx += 1;
  renderQuiz();
}

function renderFlash() {
  const c = ALL_ITEMS[state.flashIdx % ALL_ITEMS.length];
  state.flashFlipped = false;
  document.getElementById("flashCounter").textContent = `${(state.flashIdx % ALL_ITEMS.length) + 1} / ${ALL_ITEMS.length}`;
  document.getElementById("flashFront").textContent = c.en;
  document.getElementById("flashBack").textContent = `${c.hi} — ${c.def}`;
  document.getElementById("flashBack").classList.add("hidden");
  document.getElementById("flashHint").classList.remove("hidden");
}

function flipFlash() {
  state.flashFlipped = !state.flashFlipped;
  document.getElementById("flashBack").classList.toggle("hidden", !state.flashFlipped);
  document.getElementById("flashHint").classList.toggle("hidden", state.flashFlipped);
}

function nextFlash() {
  state.flashIdx += 1;
  renderFlash();
}

function renderProgress() {
  const totalAll = ALL_ITEMS.length;
  const doneAll = ALL_ITEMS.filter(it => Boolean(store.completed[`${it.catId}:${it.id}`])).length;
  const overallPct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

  document.getElementById("overallPctText").textContent = `${overallPct}%`;
  document.getElementById("overallCountText").textContent = `${doneAll} / ${totalAll} पाठ पूरे`;
  document.getElementById("overallBar").style.width = `${overallPct}%`;

  const acc = document.getElementById("progressAccordion");
  acc.innerHTML = GRAMMAR_DATA.map(cat => {
    const catItems = cat.items.flatMap(it => [it, ...(it.subItems || [])]);
    const catTotal = catItems.length;
    const catDone = catItems.filter(it => Boolean(store.completed[`${cat.id}:${it.id}`])).length;
    const catPct = catTotal ? Math.round((catDone / catTotal) * 100) : 0;
    const remainingPct = 100 - catPct;
    const isExpanded = state.expandedProgCatId === cat.id;

    const partsHtml = catItems.map(it => {
      const isDone = Boolean(store.completed[`${cat.id}:${it.id}`]);
      const partPct = isDone ? 100 : 0;
      const partRem = 100 - partPct;
      return `
        <div class="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div class="flex items-center justify-between text-xs font-bold mb-1">
            <span>${it.en} <span class="text-slate-400">(${it.hi})</span></span>
            <span class="${isDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}">
              ${partPct}% पूरा • ${partRem}% बाकी
            </span>
          </div>
          <div class="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width:${partPct}%; background:${cat.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 overflow-hidden">
        <button onclick="toggleProgCat('${cat.id}')" class="w-full p-3.5 text-left cursor-pointer">
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-black text-sm">${cat.title} <span class="text-xs font-normal text-slate-500">(${cat.titleHi})</span></span>
            <span class="text-xs font-extrabold text-brand-primary dark:text-sky-300">${catPct}% ${isExpanded ? "▲" : "▼"}</span>
          </div>
          <div class="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mb-1">
            <div class="h-full rounded-full transition-all duration-500" style="width:${catPct}%; background:${cat.color};"></div>
          </div>
          <div class="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span>${catDone}/${catTotal} पार्ट पूरे</span>
            <span>${remainingPct}% बाकी है</span>
          </div>
        </button>
        <div class="${isExpanded ? 'block' : 'hidden'} p-3 pt-0 space-y-2 border-t border-slate-200/70 dark:border-slate-700/70">
          <div class="text-[11px] font-extrabold text-slate-500 pt-2">सभी भाग (Parts) की स्थिति:</div>
          ${partsHtml}
        </div>
      </div>
    `;
  }).join("");
}

function toggleProgCat(catId) {
  state.expandedProgCatId = state.expandedProgCatId === catId ? null : catId;
  renderProgress();
}

function resetProgress() {
  store = { theme: store.theme, xp: 0, completed: {} };
  saveStore();
  applyTheme();
  renderProgress();
  showToast("सभी प्रगति रीसेट हो गई।");
}

applyTheme();
```
