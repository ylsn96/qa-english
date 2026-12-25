(function () {
  const DATA = window.CLINICAL_QA_DATA;
  const READING = window.CLINICAL_READING_DATA;
  const STORAGE_KEY = "clinical_qa_english_hub_v2";
  const todayStr = new Date().toISOString().slice(0, 10);

  // Build unified lookup dictionary (Reading dictionary + all 160 Vocab terms)
  const DICT = Object.assign({}, READING.dictionary);
  DATA.vocab.forEach((v) => {
    const clean = v.term.toLowerCase().trim();
    if (!DICT[clean]) {
      DICT[clean] = { sub: v.sub, zh: v.zh, ex: v.ex, vocabId: v.id };
    } else {
      DICT[clean].vocabId = v.id;
      if (!DICT[clean].ex) DICT[clean].ex = v.ex;
    }
    // Also index single-word tokens inside short terms if not already defined
    const single = clean.replace(/[^a-z0-9-]/g, "");
    if (single && !clean.includes(" ") && !DICT[single]) {
      DICT[single] = { sub: v.sub, zh: v.zh, ex: v.ex, vocabId: v.id };
    }
  });

  const defaultState = {
    mode: "standard",
    showAllMenu: false,
    microIndex: 0,
    showZh: true,
    flashcardMode: false,
    flashcardIndex: 0,
    flashcardFlipped: false,
    activeReadingId: READING.passages[0].id,
    dailyLog: {},
    customTasks: [], // [{ id, label }]
    milestones: {},
    vocabMastered: {},
    vocabStarred: {},
    customWords: [], // words starred from Reading Room that weren't in the 160 list
    docsRead: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("clinical_qa_english_hub_v1");
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Storage unavailable:", e);
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持语音朗读");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`已复制${label || "内容"}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(`已复制${label || "内容"}`);
  }

  // ===== SMART WORD LOOKUP & CLICK-TO-DEFINE ENGINE =====
  function lookupWord(rawWord) {
    const w = rawWord.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9+]+$/gi, "");
    if (!w) return null;
    if (DICT[w]) return { key: w, ...DICT[w] };

    // Basic English inflection stemmer for offline lookup
    const candidates = [];
    if (w.endsWith("ies") && w.length > 4) candidates.push(w.slice(0, -3) + "y");
    if (w.endsWith("ied") && w.length > 4) candidates.push(w.slice(0, -3) + "y");
    if (w.endsWith("es") && w.length > 3) candidates.push(w.slice(0, -2));
    if (w.endsWith("s") && w.length > 3) candidates.push(w.slice(0, -1));
    if (w.endsWith("ing") && w.length > 5) {
      candidates.push(w.slice(0, -3));
      candidates.push(w.slice(0, -3) + "e");
    }
    if (w.endsWith("ed") && w.length > 4) {
      candidates.push(w.slice(0, -2));
      candidates.push(w.slice(0, -1));
    }
    if (w.endsWith("ly") && w.length > 4) candidates.push(w.slice(0, -2));

    for (const c of candidates) {
      if (DICT[c]) return { key: c, ...DICT[c] };
    }
    return null;
  }

  function renderClickableText(text) {
    // Split keeping words (including hyphens and + like ALCOA+, ICH-GCP) separate from punctuation/spaces
    const tokens = text.split(/([A-Za-z][A-Za-z0-9\-+']*[A-Za-z0-9+]|[A-Za-z])/g);
    return tokens
      .map((tok) => {
        if (/^[A-Za-z]/.test(tok) && tok.length >= 2) {
          const hit = lookupWord(tok);
          const cls = hit ? "tappable-word known" : "tappable-word";
          const safeTok = tok.replace(/"/g, "&quot;");
          return `<span class="${cls}" data-word="${safeTok}">${tok}</span>`;
        }
        return tok;
      })
      .join("");
  }

  // Floating Popover state
  let currentPopWord = null;
  const popover = document.getElementById("wordPopover");

  function openWordPopover(rawWord, el) {
    document.querySelectorAll(".tappable-word.active-word").forEach((n) => n.classList.remove("active-word"));
    if (el) el.classList.add("active-word");

    const hit = lookupWord(rawWord);
    const displayWord = rawWord.replace(/^[^a-z0-9]+|[^a-z0-9+]+$/gi, "");
    currentPopWord = { raw: displayWord, hit };

    document.getElementById("popWord").textContent = displayWord;
    document.getElementById("popSub").textContent = hit ? hit.sub : "通用词";
    document.getElementById("popZh").textContent = hit
      ? hit.zh
      : "（该词为基础通用词，未收录在 GCP 专项释义库中，点击下方可朗读发音或加入生词本）";
    document.getElementById("popEx").textContent = hit && hit.ex ? `例句：${hit.ex}` : "";

    const starId = hit && hit.vocabId ? hit.vocabId : `cw_${displayWord.toLowerCase()}`;
    const isStarred = !!state.vocabStarred[starId];
    document.getElementById("popStarBtn").textContent = isStarred ? "★ 已在生词本" : "☆ 加入生词本";

    popover.classList.remove("hidden");
  }

  document.getElementById("popCloseBtn").addEventListener("click", () => {
    popover.classList.add("hidden");
    document.querySelectorAll(".tappable-word.active-word").forEach((n) => n.classList.remove("active-word"));
  });

  document.getElementById("popSpeakBtn").addEventListener("click", () => {
    if (currentPopWord) speakText(currentPopWord.raw);
  });

  document.getElementById("popStarBtn").addEventListener("click", () => {
    if (!currentPopWord) return;
    const { raw, hit } = currentPopWord;
    const starId = hit && hit.vocabId ? hit.vocabId : `cw_${raw.toLowerCase()}`;
    state.vocabStarred[starId] = !state.vocabStarred[starId];

    // If it's a reading-room word not in the 160 core vocab, add to customWords so it appears in Starred Vocab!
    if (!hit || !hit.vocabId) {
      const exists = state.customWords.some((c) => c.id === starId);
      if (!exists && state.vocabStarred[starId]) {
        state.customWords.push({
          id: starId,
          term: raw,
          sub: hit ? hit.sub : "精读生词",
          zh: hit ? hit.zh : "阅读中收藏的生词",
          cat: "精读收藏生词",
          ex: hit && hit.ex ? hit.ex : "Collected from In-App Reading Room."
        });
      }
    }
    saveState();
    document.getElementById("popStarBtn").textContent = state.vocabStarred[starId] ? "★ 已在生词本" : "☆ 加入生词本";
    showToast(state.vocabStarred[starId] ? `已加入生词本：${raw}` : `已移出生词本：${raw}`);
    renderVocab();
  });

  // Global delegated click listener for all tappable words (Reading Room + Micro-texts)
  document.addEventListener("click", (e) => {
    const wordEl = e.target.closest(".tappable-word");
    if (wordEl) {
      e.stopPropagation();
      openWordPopover(wordEl.dataset.word, wordEl);
      return;
    }
    if (!e.target.closest("#wordPopover") && !popover.classList.contains("hidden")) {
      popover.classList.add("hidden");
      document.querySelectorAll(".tappable-word.active-word").forEach((n) => n.classList.remove("active-word"));
    }
  });

  // ===== TABS & QUICK JUMP =====
  function switchTab(tabName) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  function handleQuickJump(target) {
    if (target === "today_micro") {
      document.getElementById("microTextCard").scrollIntoView({ behavior: "smooth" });
    } else if (target === "vocab_star") {
      switchTab("vocab");
      document.getElementById("vocabCategory").value = "STARRED";
      renderVocab();
    } else {
      switchTab(target);
    }
  }

  // ===== TAB 1: TODAY & EXPANDED DAILY MENU =====
  function getTodayRecord() {
    if (!state.dailyLog[todayStr]) {
      state.dailyLog[todayStr] = { mode: state.mode, tasks: {} };
    }
    return state.dailyLog[todayStr];
  }

  function updateStreakBadge() {
    let completedDays = 0;
    Object.values(state.dailyLog).forEach((rec) => {
      const doneCount = Object.values(rec.tasks || {}).filter(Boolean).length;
      if (rec.mode === "overtime" && doneCount >= 1) completedDays++;
      else if (rec.mode !== "overtime" && doneCount >= 2) completedDays++;
    });
    document.getElementById("streakBadge").textContent = `累计打卡 ${completedDays} 天`;
  }

  function renderToday() {
    document.getElementById("todayDateLabel").textContent = todayStr;
    const rec = getTodayRecord();
    const isOvertime = state.mode === "overtime";

    document.getElementById("btnModeStandard").classList.toggle("active", !isOvertime);
    document.getElementById("btnModeOvertime").classList.toggle("active", isOvertime);

    const tipEl = document.getElementById("modeTip");
    tipEl.className = isOvertime ? "mode-tip overtime" : "mode-tip";
    tipEl.textContent = isOvertime
      ? "辛苦啦！加班日不用硬撑，从下方 10 项菜单中任选 1 项花 5 分钟完成，即算今日 100% 打卡成功！"
      : "标准轻量化模式（20–30 分钟纯碎片）：从下方自由选修菜单中任选 2–4 项完成即达标，也可添加自定义小目标！";

    const allTasks = [
      ...DATA.dailyMenu,
      ...state.customTasks.map((ct) => ({
        id: ct.id,
        cat: "自定义",
        duration: "自定",
        label: ct.label,
        desc: "你添加的今日专属小目标",
        jump: null,
        isCustom: true
      }))
    ];

    const visibleTasks = state.showAllMenu ? allTasks : allTasks.slice(0, 5);
    document.getElementById("btnShowAllMenu").textContent = state.showAllMenu
      ? "收起部分菜单"
      : `展开全部 ${allTasks.length} 项`;

    const listEl = document.getElementById("dailyChecklist");
    listEl.innerHTML = "";

    let doneCount = 0;
    allTasks.forEach((t) => {
      if (rec.tasks[t.id]) doneCount++;
    });

    visibleTasks.forEach((t) => {
      const checked = !!rec.tasks[t.id];
      const li = document.createElement("li");
      li.className = `check-item ${checked ? "done" : ""}`;
      li.innerHTML = `
        <div class="check-item-left">
          <input type="checkbox" ${checked ? "checked" : ""} />
          <div>
            <div class="check-text" style="font-weight:600;font-size:0.9rem;">
              ${t.label} <span class="badge" style="font-size:0.7rem;margin-left:4px;">${t.duration}</span>
            </div>
            <div class="check-meta">${t.desc}</div>
          </div>
        </div>
        <div class="btn-row">
          ${t.jump ? `<button class="btn btn-sm btn-jump" data-jump="${t.jump}">去练 →</button>` : ""}
          ${t.isCustom ? `<button class="btn btn-sm btn-del-custom" data-id="${t.id}" title="删除">✕</button>` : ""}
        </div>
      `;

      li.querySelector(".check-item-left").addEventListener("click", (e) => {
        if (e.target.tagName !== "INPUT") {
          const cb = li.querySelector("input");
          cb.checked = !cb.checked;
        }
        rec.mode = state.mode;
        rec.tasks[t.id] = li.querySelector("input").checked;
        saveState();
        renderToday();
      });

      const jumpBtn = li.querySelector(".btn-jump");
      if (jumpBtn) {
        jumpBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          handleQuickJump(jumpBtn.dataset.jump);
        });
      }

      const delBtn = li.querySelector(".btn-del-custom");
      if (delBtn) {
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.customTasks = state.customTasks.filter((c) => c.id !== t.id);
          saveState();
          renderToday();
        });
      }

      listEl.appendChild(li);
    });

    const isSuccess = isOvertime ? doneCount >= 1 : doneCount >= 2;
    const statusBadge = document.getElementById("todayStatusBadge");
    statusBadge.textContent = isSuccess ? `今日已达标 ✓ (${doneCount}项)` : `已完成 ${doneCount} 项`;
    statusBadge.className = isSuccess ? "badge" : "badge badge-warn";

    updateStreakBadge();
  }

  document.getElementById("btnModeStandard").addEventListener("click", () => {
    state.mode = "standard";
    getTodayRecord().mode = "standard";
    saveState();
    renderToday();
  });

  document.getElementById("btnModeOvertime").addEventListener("click", () => {
    state.mode = "overtime";
    getTodayRecord().mode = "overtime";
    saveState();
    renderToday();
  });

  document.getElementById("btnShowAllMenu").addEventListener("click", () => {
    state.showAllMenu = !state.showAllMenu;
    saveState();
    renderToday();
  });

  document.getElementById("btnAddCustomTask").addEventListener("click", () => {
    const input = document.getElementById("customTaskInput");
    const val = input.value.trim();
    if (!val) return;
    state.customTasks.push({ id: `ct_${Date.now()}`, label: val });
    state.showAllMenu = true;
    input.value = "";
    saveState();
    renderToday();
    showToast("已添加自定义今日任务");
  });

  // ===== MICRO-TEXTS (PREV / NEXT / JUMP + CLICKABLE WORDS) =====
  function renderMicroText() {
    const total = DATA.microTexts.length;
    const idx = ((state.microIndex % total) + total) % total;
    state.microIndex = idx;
    const item = DATA.microTexts[idx];

    document.getElementById("microTag").textContent = `${item.tag} · ${item.readTime} (${idx + 1}/${total})`;
    document.getElementById("microTitle").textContent = item.title;
    document.getElementById("microScenario").textContent = `场景：${item.scenario}`;

    // Populate quick jump selector
    const sel = document.getElementById("microJumpSelect");
    if (sel.options.length !== total) {
      sel.innerHTML = DATA.microTexts
        .map((m, i) => `<option value="${i}">${i + 1}. [${m.tag}] ${m.title}</option>`)
        .join("");
    }
    sel.value = String(idx);

    const sContainer = document.getElementById("microSentences");
    sContainer.innerHTML = "";
    item.sentences.forEach((s) => {
      const box = document.createElement("div");
      box.className = "sentence-box";
      box.innerHTML = `
        <div class="sentence-en">
          <span>${renderClickableText(s.en)}</span>
          <button class="btn btn-sm speak-btn" title="朗读">🔊</button>
        </div>
        <div class="sentence-zh ${state.showZh ? "" : "hidden"}">${s.zh}</div>
      `;
      box.querySelector(".speak-btn").addEventListener("click", () => speakText(s.en));
      sContainer.appendChild(box);
    });

    const pContainer = document.getElementById("microPhrases");
    pContainer.innerHTML = item.phrases.map((p) => `<span class="chip">${p}</span>`).join("");
  }

  document.getElementById("btnPrevMicro").addEventListener("click", () => {
    state.microIndex = (state.microIndex - 1 + DATA.microTexts.length) % DATA.microTexts.length;
    saveState();
    renderMicroText();
  });

  document.getElementById("btnNextMicro").addEventListener("click", () => {
    state.microIndex = (state.microIndex + 1) % DATA.microTexts.length;
    saveState();
    renderMicroText();
  });

  document.getElementById("microJumpSelect").addEventListener("change", (e) => {
    state.microIndex = Number(e.target.value);
    saveState();
    renderMicroText();
  });

  document.getElementById("btnToggleZh").addEventListener("click", () => {
    state.showZh = !state.showZh;
    saveState();
    renderMicroText();
  });

  // ===== TAB 2: VOCAB (160 WORDS + FLASHCARD & GRID MODES) =====
  function getAllVocab() {
    return [...DATA.vocab, ...(state.customWords || [])];
  }

  function getFilteredVocab() {
    const q = document.getElementById("vocabSearch").value.trim().toLowerCase();
    const cat = document.getElementById("vocabCategory").value;
    return getAllVocab().filter((v) => {
      if (cat === "STARRED" && !state.vocabStarred[v.id]) return false;
      if (cat === "UNMASTERED" && state.vocabMastered[v.id]) return false;
      if (!["ALL", "STARRED", "UNMASTERED"].includes(cat) && v.cat !== cat) return false;
      if (q) {
        return (
          v.term.toLowerCase().includes(q) ||
          v.sub.toLowerCase().includes(q) ||
          v.zh.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }

  function renderVocab() {
    const all = getAllVocab();
    const filtered = getFilteredVocab();
    const masteredCount = all.filter((v) => state.vocabMastered[v.id]).length;
    const starredCount = all.filter((v) => state.vocabStarred[v.id]).length;

    document.getElementById("vocabStats").textContent =
      `当前筛选 ${filtered.length} 词 ｜ 总进度：已掌握 ${masteredCount}/${all.length} 词 · 星标生词 ${starredCount} 词`;

    document.getElementById("btnToggleFlashcard").textContent = state.flashcardMode
      ? "切换：列表浏览模式"
      : "切换：翻卡背词模式";

    const fcWrap = document.getElementById("flashcardView");
    const grid = document.getElementById("vocabGrid");

    if (state.flashcardMode) {
      fcWrap.classList.remove("hidden");
      grid.classList.add("hidden");
      renderFlashcard(filtered);
      return;
    }

    fcWrap.classList.add("hidden");
    grid.classList.remove("hidden");
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">当前筛选下暂无词汇。</p>`;
      return;
    }

    filtered.forEach((v) => {
      const isMastered = !!state.vocabMastered[v.id];
      const isStarred = !!state.vocabStarred[v.id];
      const card = document.createElement("div");
      card.className = `vocab-card ${isMastered ? "mastered" : ""}`;
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div class="vocab-term">${v.term}</div>
            <span class="badge" style="font-size:0.68rem;">${v.cat}</span>
          </div>
          <div class="vocab-sub">${v.sub}</div>
          <div class="vocab-zh">${v.zh}</div>
          <div class="vocab-ex">"${v.ex}"</div>
        </div>
        <div class="btn-row">
          <button class="btn btn-sm btn-speak">🔊 朗读</button>
          <button class="btn btn-sm btn-star">${isStarred ? "★ 已星标" : "☆ 标生词"}</button>
          <button class="btn btn-sm btn-master ${isMastered ? "btn-primary" : ""}">${isMastered ? "✓ 已掌握" : "标记掌握"}</button>
        </div>
      `;
      card.querySelector(".btn-speak").addEventListener("click", () => speakText(`${v.term}. ${v.ex}`));
      card.querySelector(".btn-star").addEventListener("click", () => {
        state.vocabStarred[v.id] = !state.vocabStarred[v.id];
        saveState();
        renderVocab();
      });
      card.querySelector(".btn-master").addEventListener("click", () => {
        state.vocabMastered[v.id] = !state.vocabMastered[v.id];
        saveState();
        renderVocab();
      });
      grid.appendChild(card);
    });
  }

  function renderFlashcard(list) {
    const fcWrap = document.getElementById("flashcardView");
    if (!list.length) {
      fcWrap.innerHTML = `<p style="color:var(--text-muted);">当前筛选下没有可背诵的词卡。</p>`;
      return;
    }
    const idx = ((state.flashcardIndex % list.length) + list.length) % list.length;
    state.flashcardIndex = idx;
    const v = list[idx];
    const isMastered = !!state.vocabMastered[v.id];
    const isStarred = !!state.vocabStarred[v.id];

    fcWrap.innerHTML = `
      <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">
        第 ${idx + 1} / ${list.length} 张 · <span class="badge">${v.cat}</span>
      </div>
      <div class="flashcard-box" id="fcBox">
        <div class="flashcard-term">${v.term}</div>
        <div class="vocab-sub" style="font-size:0.9rem;">${v.sub}</div>
        ${
          state.flashcardFlipped
            ? `<div class="flashcard-answer">
                 <div class="vocab-zh" style="font-size:1.1rem;">${v.zh}</div>
                 <div class="vocab-ex" style="margin-top:8px;margin-bottom:0;">"${v.ex}"</div>
               </div>`
            : `<div class="flashcard-hint">👆 点击卡片翻转查看中文释义与例句</div>`
        }
      </div>
      <div class="btn-row" style="justify-content:center;margin-top:14px;">
        <button class="btn btn-sm" id="fcPrev">← 上一词</button>
        <button class="btn btn-sm" id="fcSpeak">🔊 朗读</button>
        <button class="btn btn-sm" id="fcStar">${isStarred ? "★ 已星标" : "☆ 标生词"}</button>
        <button class="btn btn-sm ${isMastered ? "btn-primary" : ""}" id="fcMaster">${isMastered ? "✓ 已掌握" : "标记掌握"}</button>
        <button class="btn btn-sm btn-primary" id="fcNext">下一词 →</button>
      </div>
    `;

    document.getElementById("fcBox").addEventListener("click", () => {
      state.flashcardFlipped = !state.flashcardFlipped;
      renderFlashcard(list);
    });
    document.getElementById("fcPrev").addEventListener("click", () => {
      state.flashcardIndex = (idx - 1 + list.length) % list.length;
      state.flashcardFlipped = false;
      renderFlashcard(list);
    });
    document.getElementById("fcNext").addEventListener("click", () => {
      state.flashcardIndex = (idx + 1) % list.length;
      state.flashcardFlipped = false;
      renderFlashcard(list);
    });
    document.getElementById("fcSpeak").addEventListener("click", () => speakText(`${v.term}. ${v.ex}`));
    document.getElementById("fcStar").addEventListener("click", () => {
      state.vocabStarred[v.id] = !state.vocabStarred[v.id];
      saveState();
      renderVocab();
    });
    document.getElementById("fcMaster").addEventListener("click", () => {
      state.vocabMastered[v.id] = !state.vocabMastered[v.id];
      saveState();
      renderVocab();
    });
  }

  document.getElementById("btnToggleFlashcard").addEventListener("click", () => {
    state.flashcardMode = !state.flashcardMode;
    state.flashcardFlipped = false;
    saveState();
    renderVocab();
  });

  document.getElementById("vocabSearch").addEventListener("input", () => {
    state.flashcardIndex = 0;
    renderVocab();
  });
  document.getElementById("vocabCategory").addEventListener("change", () => {
    state.flashcardIndex = 0;
    renderVocab();
  });

  document.getElementById("btnExportAnki").addEventListener("click", () => {
    const header = "Term,Phonetic_or_Abbr,Chinese_Meaning,Category,Example_Sentence\n";
    const rows = getAllVocab()
      .map((v) =>
        [v.term, v.sub, v.zh, v.cat, v.ex]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob(["\uFEFF" + header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "clinical_qa_anki_160.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出 160 词 Anki CSV");
  });

  // ===== TAB 3: IN-APP READING ROOM =====
  function renderReadingRoom() {
    const readCount = READING.passages.filter((p) => state.docsRead[p.id]).length;
    document.getElementById("readingProgressBadge").textContent = `已精读 ${readCount}/${READING.passages.length}`;

    const tabsEl = document.getElementById("readingTabs");
    tabsEl.innerHTML = "";
    READING.passages.forEach((p, i) => {
      const isActive = p.id === state.activeReadingId;
      const isDone = !!state.docsRead[p.id];
      const btn = document.createElement("button");
      btn.className = `reading-pill ${isActive ? "active" : ""}`;
      btn.textContent = `${isDone ? "✓ " : ""}${i + 1}. ${p.type}`;
      btn.addEventListener("click", () => {
        state.activeReadingId = p.id;
        saveState();
        renderReadingRoom();
      });
      tabsEl.appendChild(btn);
    });

    const doc = READING.passages.find((p) => p.id === state.activeReadingId) || READING.passages[0];
    const isDone = !!state.docsRead[doc.id];
    const card = document.getElementById("readingArticleCard");

    card.innerHTML = `
      <div class="card-header">
        <div>
          <span class="badge">${doc.type} · ${doc.readTime}</span>
          <h3 class="card-title" style="margin-top:6px;">${doc.title}</h3>
        </div>
        <div class="btn-row">
          <button class="btn btn-sm" id="btnSpeakDoc">🔊 朗读首段</button>
          <button class="btn btn-sm ${isDone ? "btn-primary" : ""}" id="btnMarkDocRead">
            ${isDone ? "✓ 已完成精读" : "标记为已精读"}
          </button>
        </div>
      </div>
      <div class="mode-tip" style="margin-bottom:16px;">
        <strong>导读：</strong>${doc.summary}
      </div>
      <div class="reading-body">
        ${doc.paragraphs.map((para) => `<p class="reading-para">${renderClickableText(para)}</p>`).join("")}
      </div>
      <div style="margin-top:18px;padding-top:14px;border-top:1px dashed var(--border);">
        <div style="font-size:0.88rem;font-weight:700;margin-bottom:8px;">📌 本篇最值得背的 3 个职场句型：</div>
        <div class="phrase-chips">
          ${doc.takeaways.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
      </div>
    `;

    document.getElementById("btnSpeakDoc").addEventListener("click", () => speakText(doc.paragraphs[0]));
    document.getElementById("btnMarkDocRead").addEventListener("click", () => {
      state.docsRead[doc.id] = !state.docsRead[doc.id];
      saveState();
      renderReadingRoom();
      showToast(state.docsRead[doc.id] ? "太棒了！已记录精读完成" : "已取消精读标记");
    });
  }

  // ===== TAB 4: TEMPLATES =====
  function renderTemplates() {
    const cat = document.getElementById("templateCategory").value;
    const list = DATA.templates.filter((t) => cat === "ALL" || t.cat === cat);
    const container = document.getElementById("templatesContainer");
    container.innerHTML = "";

    list.forEach((t) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge">${t.cat}</span>
            <h3 class="card-title" style="margin-top:6px;">${t.title}</h3>
          </div>
          <button class="btn btn-primary btn-sm btn-copy">一键复制全文</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);">💡 实用提示：${t.tip}</p>
        <div class="subject-line">Subject: ${t.subject}</div>
        <pre class="code-block">${t.body}</pre>
      `;
      card.querySelector(".btn-copy").addEventListener("click", () => {
        copyToClipboard(`Subject: ${t.subject}\n\n${t.body}`, "邮件模板");
      });
      container.appendChild(card);
    });
  }

  document.getElementById("templateCategory").addEventListener("change", renderTemplates);

  // ===== TAB 5: PRACTICE & PODCASTS =====
  function renderPractice() {
    const pContainer = document.getElementById("promptsContainer");
    pContainer.innerHTML = "";
    DATA.aiPrompts.forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge">${p.tag}</span>
            <h3 class="card-title" style="margin-top:6px;">${p.title}</h3>
          </div>
          <button class="btn btn-primary btn-sm btn-copy-prompt">一键复制 Prompt</button>
        </div>
        <p style="font-size:0.85rem;color:var(--text-muted);">${p.desc}</p>
        <pre class="code-block">${p.prompt}</pre>
      `;
      card.querySelector(".btn-copy-prompt").addEventListener("click", () => {
        copyToClipboard(p.prompt, "AI 陪练 Prompt");
      });
      pContainer.appendChild(card);
    });

    const podContainer = document.getElementById("podcastsContainer");
    podContainer.innerHTML = DATA.podcasts
      .map(
        (p) => `
      <div class="sentence-box" style="margin-bottom:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>${p.title}</strong>
          <span class="badge">${p.level}</span>
        </div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:4px 0;">${p.desc}</p>
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">前往收听/浏览 ↗</a>
      </div>
    `
      )
      .join("");
  }

  // ===== TAB 6: ROADMAP =====
  function renderRoadmap() {
    const container = document.getElementById("roadmapContainer");
    container.innerHTML = "";
    DATA.phases.forEach((phase) => {
      const total = phase.milestones.length;
      const done = phase.milestones.filter((m) => state.milestones[m.id]).length;
      const pct = Math.round((done / total) * 100);

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <div>
            <span class="badge">${phase.badge}</span>
            <h3 class="card-title" style="margin-top:6px;">${phase.title}</h3>
          </div>
          <span class="badge">${done}/${total} (${pct}%)</span>
        </div>
        <p style="font-size:0.82rem;color:var(--text-muted);">${phase.durationHint}</p>
        <p style="font-size:0.9rem;margin-top:6px;">${phase.goal}</p>
        <div class="phrase-chips" style="margin-bottom:8px;">
          ${phase.focusTags.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <ul class="check-list"></ul>
      `;

      const ul = card.querySelector("ul");
      phase.milestones.forEach((m) => {
        const checked = !!state.milestones[m.id];
        const li = document.createElement("li");
        li.className = `check-item ${checked ? "done" : ""}`;
        li.innerHTML = `
          <div class="check-item-left">
            <input type="checkbox" ${checked ? "checked" : ""} />
            <div class="check-text" style="font-size:0.88rem;">${m.text}</div>
          </div>
        `;
        li.addEventListener("click", (e) => {
          if (e.target.tagName !== "INPUT") {
            const cb = li.querySelector("input");
            cb.checked = !cb.checked;
          }
          state.milestones[m.id] = li.querySelector("input").checked;
          saveState();
          renderRoadmap();
        });
        ul.appendChild(li);
      });

      container.appendChild(card);
    });
  }

  // Initial render
  renderToday();
  renderMicroText();
  renderVocab();
  renderReadingRoom();
  renderTemplates();
  renderPractice();
  renderRoadmap();
})();
