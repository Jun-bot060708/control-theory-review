(function () {
  "use strict";

  const DATA = window.REVIEW_DATA || {};
  const DIAGRAMS = window.REVIEW_DIAGRAMS || { render: () => "" };
  const STORAGE_KEY = "control-exam-review-2026-v1";

  const DEFAULT_STATE = {
    theme: "light",
    activeTab: "tab-plan",
    planDone: {},
    problemStatus: {}, // id -> "mastered" | "wrong"
    biliDone: {},      // p -> true
    vocabDone: {},     // id -> true
    problemFilter: "all",
    problemQuery: "",
    biliFilter: "all",
    vocabMode: "flash", // "flash" | "spell"
    vocabCat: "all",
    vocabIndex: 0
  };

  let state = loadState();
  let cardFlipped = false;
  let spellFeedback = "";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        planDone: parsed.planDone || {},
        problemStatus: parsed.problemStatus || {},
        biliDone: parsed.biliDone || {},
        vocabDone: parsed.vocabDone || {}
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  function announce(msg) {
    const live = document.getElementById("live-status");
    if (live) {
      live.textContent = "";
      requestAnimationFrame(() => {
        live.textContent = msg;
      });
    }
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Theme ----
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      const isDark = state.theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.textContent = isDark ? "浅色模式" : "深色模式";
    }
  }

  // ---- KPI Strip ----
  function updateKpis() {
    const examDate = new Date((DATA.META?.examDate || "2026-12-16") + "T00:00:00");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));
    const daysEl = document.getElementById("kpi-days");
    if (daysEl) {
      daysEl.textContent = diffDays > 0 ? `${diffDays} 天` : diffDays === 0 ? "就是今天" : "已结束";
    }

    const totalProbs = (DATA.PROBLEMS || []).length;
    const masteredProbs = Object.values(state.problemStatus).filter((v) => v === "mastered").length;
    const probEl = document.getElementById("kpi-problems");
    if (probEl) probEl.textContent = `${masteredProbs} / ${totalProbs}`;

    const mustEps = (DATA.BILIBILI?.episodes || []).filter((e) => e.tag === "must");
    const doneMust = mustEps.filter((e) => state.biliDone[e.p]).length;
    const biliEl = document.getElementById("kpi-bili");
    if (biliEl) biliEl.textContent = `${doneMust} / ${mustEps.length}`;

    const totalVocab = (DATA.VOCAB || []).length;
    const doneVocab = Object.keys(state.vocabDone).filter((k) => state.vocabDone[k]).length;
    const vocabEl = document.getElementById("kpi-vocab");
    if (vocabEl) vocabEl.textContent = `${doneVocab} / ${totalVocab}`;
  }

  // ---- Tabs (with hidden="until-found", beforematch, keyboard & scroll fade fallback) ----
  const tablist = document.getElementById("main-tablist");
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const supportsBeforeMatch = "onbeforematch" in HTMLElement.prototype;

  function selectTab(tabId, { focusTab = false, save = true } = {}) {
    const targetTab = tabs.find((t) => t.id === tabId) || tabs[0];
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.toggleAttribute("focusgroupstart", selected);
    });

    panels.forEach((panel) => {
      const isActive = panel.getAttribute("aria-labelledby") === targetTab.id;
      if (isActive) {
        panel.removeAttribute("hidden");
        panel.setAttribute("tabindex", "0");
      } else {
        panel.setAttribute("hidden", supportsBeforeMatch ? "until-found" : "");
        panel.removeAttribute("tabindex");
      }
    });

    targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (focusTab) targetTab.focus();
    if (save) {
      state.activeTab = targetTab.id;
      saveState();
    }
  }

  function setupTabs() {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectTab(tab.id));
    });

    tablist.addEventListener("keydown", (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        selectTab(tabs[nextIdx].id, { focusTab: true });
      }
    });

    document.getElementById("main-content").addEventListener("beforematch", (e) => {
      const panel = e.target.closest('[role="tabpanel"]');
      if (panel) {
        const ownerId = panel.getAttribute("aria-labelledby");
        if (ownerId) selectTab(ownerId);
      }
    });

    if (!CSS.supports("animation-timeline", "scroll()")) {
      const first = tabs[0];
      const last = tabs[tabs.length - 1];
      if (first && last) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach(({ target, intersectionRatio }) => {
              tablist.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
            });
          },
          { root: tablist, threshold: 1, rootMargin: "1px" }
        );
        io.observe(first);
        io.observe(last);
      }
    }
  }

  // ---- Render Plan Tab ----
  function renderPlan() {
    const mount = document.getElementById("plan-mount");
    const todayStr = new Date().toISOString().slice(0, 10);
    const meta = DATA.META || {};
    const slots = meta.upcomingSlots || [];

    const slotsHtml = slots
      .map(
        (s) => `
        <div class="card">
          <div class="day-head">
            <strong>${escHtml(s.label)}</strong>
            <span class="badge badge-warn">待同步新课件</span>
          </div>
          <p class="muted-text">${escHtml(s.note)}</p>
        </div>`
      )
      .join("");

    const daysHtml = (DATA.PLAN_9D || [])
      .map((d) => {
        const isToday = d.date === todayStr;
        const doneCnt = d.tasks.filter((t) => state.planDone[t.id]).length;
        const tasksHtml = d.tasks
          .map((t) => {
            const checked = Boolean(state.planDone[t.id]);
            const jumpLabel =
              t.linkTab === "problems" ? "做对应原题" : t.linkTab === "bilibili" ? "看对应视频" : t.linkTab === "vocab" ? "刷词卡" : "看考纲";
            return `
            <li class="task-item ${checked ? "done" : ""}">
              <label class="task-check-label">
                <input type="checkbox" data-plan-task="${escHtml(t.id)}" ${checked ? "checked" : ""} />
                <span class="task-text">${escHtml(t.text)}</span>
              </label>
              ${
                t.linkTab !== "plan"
                  ? `<button type="button" class="btn-outline jump-link-btn" data-jump-tab="${escHtml(t.linkTab)}" data-target-problem="${escHtml(t.targetProblem || "")}" data-target-p="${escHtml(t.targetP || "")}">${jumpLabel}</button>`
                  : ""
              }
            </li>`;
          })
          .join("");

        return `
        <article class="card day-card ${isToday ? "is-today" : ""}">
          <div class="day-head">
            <div>
              <span class="badge ${isToday ? "badge-accent" : "badge-muted"}">Day ${d.day} · ${escHtml(d.date)}${isToday ? "（今天）" : ""}</span>
              <span class="badge badge-teal">${escHtml(d.tag)}</span>
            </div>
            <span class="muted-text">${doneCnt} / ${d.tasks.length} 已完成</span>
          </div>
          <h3>${escHtml(d.title)}</h3>
          <p class="muted-text">${escHtml(d.summary)}</p>
          <ul class="task-list">${tasksHtml}</ul>
        </article>`;
      })
      .join("");

    mount.innerHTML = `
      <section class="banner-teal" aria-label="课程同步与增量预留说明">
        <h2>12/16 期末决战 · 9 天冲刺节奏</h2>
        <p class="muted-text">${escHtml(meta.syncSummary || "")}</p>
      </section>
      <div class="two-col">${slotsHtml}</div>
      ${daysHtml}
    `;
  }

  // ---- Render Syllabus Tab ----
  function renderSyllabus() {
    const mount = document.getElementById("syllabus-mount");
    const syl = DATA.SYLLABUS || {};

    const excludedHtml = (syl.excluded || [])
      .map(
        (ex) => `
        <div class="${ex.status.includes("明确不考") ? "banner-danger" : "banner-warn"}">
          <div class="day-head">
            <strong>${escHtml(ex.chapter)}</strong>
            <span class="badge ${ex.status.includes("明确不考") ? "badge-danger" : "badge-warn"}">${escHtml(ex.status)}</span>
          </div>
          <p class="muted-text">${escHtml(ex.reason)}</p>
        </div>`
      )
      .join("");

    const modulesHtml = (syl.modules || [])
      .map((m) => {
        const formulasHtml = m.formulas
          .map(
            (f) => `
            <div class="formula-box">
              <span class="formula-label">${escHtml(f.label)}</span>
              <div class="formula-math">${escHtml(f.math)}</div>
            </div>`
          )
          .join("");

        const svgHtml = m.diagramId
          ? `<figure class="diagram-figure">
              <div class="diagram-head">
                <figcaption class="muted-text">重点几何图解（点击放大）</figcaption>
                <button type="button" class="btn-outline jump-link-btn" data-zoom-svg="${escHtml(m.diagramId)}" data-zoom-title="${escHtml(m.title)}">放大查看</button>
              </div>
              ${DIAGRAMS.render(m.diagramId)}
            </figure>`
          : "";

        return `
        <article class="card">
          <div class="day-head">
            <div>
              <span class="badge badge-accent">${escHtml(m.badge)}</span>
              <span class="badge badge-teal">${escHtml(m.weight)}</span>
            </div>
          </div>
          <h3>${escHtml(m.title)}</h3>
          <p><strong>物理本质：</strong>${escHtml(m.essence)}</p>
          <div class="formula-list">${formulasHtml}</div>
          ${svgHtml}
          <p><strong>适用条件：</strong></p>
          <ul class="bullet-list">${m.conditions.map((c) => `<li>${escHtml(c)}</li>`).join("")}</ul>
          <p><strong>高频避坑红线：</strong></p>
          <ul class="bullet-list">${m.pitfalls.map((p) => `<li>${escHtml(p)}</li>`).join("")}</ul>
        </article>`;
      })
      .join("");

    const ch6 = syl.chapter6Preview || { title: "", items: [] };
    const ch6Html = `
      <details class="disclosure">
        <summary>${escHtml(ch6.title)}</summary>
        <div class="disclosure-body">
          <ul class="bullet-list">
            ${ch6.items.map((it) => `<li><strong>${escHtml(it.name)}：</strong>${escHtml(it.desc)}</li>`).join("")}
          </ul>
        </div>
      </details>`;

    mount.innerHTML = `
      <section class="banner-warn" aria-label="提纲勘误提示">
        <h2>${escHtml(syl.errataNote?.title || "")}</h2>
        <p>${escHtml(syl.errataNote?.body || "")}</p>
      </section>
      <div class="two-col">${excludedHtml}</div>
      ${modulesHtml}
      ${ch6Html}
    `;
  }

  // ---- Render Problems Tab ----
  function getFilteredProblems() {
    const q = state.problemQuery.trim().toLowerCase();
    return (DATA.PROBLEMS || []).filter((p) => {
      if (state.problemFilter === "high" && p.priority !== "重中之重") return false;
      if (state.problemFilter === "todo" && state.problemStatus[p.id] === "mastered") return false;
      if (["建模", "化简", "时域", "频域"].includes(state.problemFilter) && p.module !== state.problemFilter) return false;
      if (!q) return true;
      const hay = `${p.id} ${p.code} ${p.titleZh} ${p.promptEn} ${p.promptZh} ${p.source}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderProblems() {
    const mount = document.getElementById("problems-mount");
    const list = getFilteredProblems();

    const filterBtns = [
      ["all", "全部 (15)"],
      ["建模", "建模 (4)"],
      ["化简", "化简 (4)"],
      ["时域", "时域 (4)"],
      ["频域", "频域 (3)"],
      ["high", "重中之重"],
      ["todo", "未掌握/错题"]
    ]
      .map(
        ([key, label]) =>
          `<button type="button" class="chip-btn" data-prob-filter="${key}" aria-pressed="${String(state.problemFilter === key)}">${label}</button>`
      )
      .join("");

    const cardsHtml = list.length
      ? list
          .map((p) => {
            const st = state.problemStatus[p.id] || "";
            const svgHtml = p.diagramId
              ? `<figure class="diagram-figure">
                  <div class="diagram-head">
                    <figcaption class="muted-text">${escHtml(p.code)} 矢量图解</figcaption>
                    <button type="button" class="btn-outline jump-link-btn" data-zoom-svg="${escHtml(p.diagramId)}" data-zoom-title="${escHtml(p.code + " · " + p.titleZh)}">放大查看</button>
                  </div>
                  ${DIAGRAMS.render(p.diagramId)}
                </figure>`
              : "";

            const biliBtns = (p.relatedBilibili || [])
              .map(
                (epNum) =>
                  `<a class="btn-outline jump-link-btn" href="https://www.bilibili.com/video/BV1x6qLYHEso/?p=${epNum}" target="_blank" rel="noopener noreferrer">B站 P${epNum}</a>`
              )
              .join("");

            return `
            <article class="card problem-card" id="prob-${escHtml(p.id)}">
              <div class="problem-head">
                <div>
                  <div class="problem-meta">
                    <span class="badge badge-accent">${escHtml(p.id)} · ${escHtml(p.code)}</span>
                    <span class="badge badge-muted">${escHtml(p.module)}</span>
                    <span class="badge ${p.priority === "重中之重" ? "badge-danger" : "badge-teal"}">${escHtml(p.priority)}</span>
                    <span class="badge badge-muted">${escHtml(p.source)}</span>
                  </div>
                  <h3>${escHtml(p.titleZh)}</h3>
                </div>
                <div class="problem-actions">
                  <button type="button" class="chip-btn" data-mark-prob="${escHtml(p.id)}" data-mark-val="mastered" aria-pressed="${String(st === "mastered")}">
                    ${st === "mastered" ? "✓ 已掌握" : "标记掌握"}
                  </button>
                  <button type="button" class="chip-btn" data-mark-prob="${escHtml(p.id)}" data-mark-val="wrong" aria-pressed="${String(st === "wrong")}">
                    ${st === "wrong" ? "★ 已入错题" : "加入错题"}
                  </button>
                  ${biliBtns}
                </div>
              </div>

              <p class="prompt-en" lang="en">${escHtml(p.promptEn)}</p>
              <p class="prompt-zh">${escHtml(p.promptZh)}</p>

              ${svgHtml}

              <details class="disclosure">
                <summary>思路提示（先自己想 30 秒）</summary>
                <div class="disclosure-body"><p>${escHtml(p.hint)}</p></div>
              </details>

              <details class="disclosure prob-solution-details">
                <summary>完整分步推导与最终答案</summary>
                <div class="disclosure-body">
                  <ol class="bullet-list">
                    ${p.steps.map((s) => `<li>${escHtml(s)}</li>`).join("")}
                  </ol>
                  <div class="answer-banner">最终答案：${escHtml(p.finalAnswer)}</div>
                  <p class="muted-text"><strong>避坑点：</strong>${escHtml(p.pitfalls)}</p>
                </div>
              </details>
            </article>`;
          })
          .join("")
      : `<div class="card"><p class="muted-text">没有符合当前筛选条件的原题，请清空关键词或切换分类。</p></div>`;

    mount.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="filter-row" role="group" aria-label="按模块筛选原题">${filterBtns}</div>
          <button type="button" class="btn-outline jump-link-btn" id="toggle-all-solutions-btn" aria-expanded="false">展开全部解答</button>
        </div>
        <search class="search-box" style="margin-top:10px;">
          <label for="problem-search" class="visually-hidden">搜索题目关键词</label>
          <input type="search" id="problem-search" value="${escHtml(state.problemQuery)}" placeholder="搜索题目关键词（如 RLC、Mason、Routh、Bode、Nyquist、t²）…" />
        </search>
      </div>
      ${cardsHtml}
    `;
  }

  // ---- Render Bilibili Tab ----
  function renderBilibili() {
    const mount = document.getElementById("bilibili-mount");
    const b = DATA.BILIBILI || {};
    const eps = b.episodes || [];

    const filtered = eps.filter((ep) => {
      if (state.biliFilter === "all") return true;
      return ep.tag === state.biliFilter;
    });

    const mustCount = eps.filter((e) => e.tag === "must").length;
    const optCount = eps.filter((e) => e.tag === "optional").length;
    const skipCount = eps.filter((e) => e.tag === "skip").length;

    const filterBtns = [
      ["all", `全部 (${eps.length}P)`],
      ["must", `必看 (${mustCount}P)`],
      ["optional", `选看 (${optCount}P)`],
      ["skip", `跳过省2h+ (${skipCount}P)`]
    ]
      .map(
        ([k, lbl]) =>
          `<button type="button" class="chip-btn" data-bili-filter="${k}" aria-pressed="${String(state.biliFilter === k)}">${lbl}</button>`
      )
      .join("");

    const rowsHtml = filtered
      .map((ep) => {
        const checked = Boolean(state.biliDone[ep.p]);
        const tagMap = {
          must: ["badge-teal", "必看"],
          optional: ["badge-warn", "选看"],
          skip: ["badge-danger", "可跳过"]
        };
        const [badgeCls, badgeTxt] = tagMap[ep.tag] || ["badge-muted", ep.tag];
        const probLinks = (ep.problemRefs || [])
          .map(
            (pid) =>
              `<button type="button" class="btn-outline jump-link-btn" data-jump-tab="problems" data-target-problem="${escHtml(pid)}">${escHtml(pid)}</button>`
          )
          .join("");

        return `
        <div class="bili-item ${ep.tag === "skip" ? "is-skip" : ""}">
          <div class="bili-left">
            <input type="checkbox" id="bili-p-${ep.p}" data-bili-check="${ep.p}" ${checked ? "checked" : ""} aria-label="打卡 P${ep.p} ${escHtml(ep.title)}" />
            <div>
              <div class="problem-meta">
                <span class="badge badge-muted">P${ep.p} · ${escHtml(ep.chapter)}</span>
                <span class="badge ${badgeCls}">${badgeTxt}</span>
                <span class="badge badge-muted">${escHtml(ep.duration)}</span>
              </div>
              <label for="bili-p-${ep.p}"><strong>${escHtml(ep.title)}</strong></label>
              <p class="muted-text">${escHtml(ep.reason)}</p>
            </div>
          </div>
          <div class="bili-actions">
            ${probLinks}
            <a class="btn-primary jump-link-btn" href="https://www.bilibili.com/video/BV1x6qLYHEso/?p=${ep.p}" target="_blank" rel="noopener noreferrer">打开 B站 P${ep.p}</a>
          </div>
        </div>`;
      })
      .join("");

    mount.innerHTML = `
      <section class="banner-warn" aria-label="B站与本校考试盲区对照">
        <h2>UP 主「${escHtml(b.upName || "")}」匹配度与 3 大必补盲区</h2>
        <ul class="bullet-list">
          ${(b.blindSpots || []).map((x) => `<li>${escHtml(x)}</li>`).join("")}
        </ul>
        <div class="sync-actions" style="margin-top:8px;">
          <a class="btn-outline jump-link-btn" href="${escHtml(b.mainVideoUrl || "#")}" target="_blank" rel="noopener noreferrer">打开主课程视频</a>
          <a class="btn-outline jump-link-btn" href="${escHtml(b.seasonUrl || "#")}" target="_blank" rel="noopener noreferrer">合集·期末速成系列</a>
        </div>
      </section>
      <div class="card">
        <div class="filter-row" role="group" aria-label="按推荐程度筛选 B 站分P">${filterBtns}</div>
      </div>
      <div class="panel-inner">${rowsHtml}</div>
    `;
  }

  // ---- Render Vocab Tab ----
  function getFilteredVocab() {
    const list = DATA.VOCAB || [];
    if (state.vocabCat === "all") return list;
    return list.filter((v) => v.category === state.vocabCat);
  }

  function renderVocab() {
    const mount = document.getElementById("vocab-mount");
    const all = DATA.VOCAB || [];
    const cats = ["all", ...Array.from(new Set(all.map((v) => v.category)))];
    const list = getFilteredVocab();
    if (state.vocabIndex >= list.length) state.vocabIndex = 0;
    const cur = list[state.vocabIndex] || all[0];
    const isMastered = cur ? Boolean(state.vocabDone[cur.id]) : false;

    const catBtns = cats
      .map(
        (c) =>
          `<button type="button" class="chip-btn" data-vocab-cat="${escHtml(c)}" aria-pressed="${String(state.vocabCat === c)}">${c === "all" ? `全部 (${all.length})` : escHtml(c)}</button>`
      )
      .join("");

    const modeBtns = `
      <button type="button" class="chip-btn" data-vocab-mode="flash" aria-pressed="${String(state.vocabMode === "flash")}">中↔英翻转闪卡</button>
      <button type="button" class="chip-btn" data-vocab-mode="spell" aria-pressed="${String(state.vocabMode === "spell")}">英文拼写自测</button>
    `;

    let stageHtml = "";
    if (cur && state.vocabMode === "flash") {
      stageHtml = `
        <div class="flashcard-stage">
          <div class="problem-meta" style="justify-content:center;">
            <span class="badge badge-accent">${state.vocabIndex + 1} / ${list.length}</span>
            <span class="badge badge-muted">${escHtml(cur.category)}</span>
            ${isMastered ? `<span class="badge badge-teal">✓ 已掌握</span>` : ""}
          </div>
          <button type="button" class="flashcard-btn" id="flip-card-btn" aria-pressed="${String(cardFlipped)}">
            <span class="muted-text">${cardFlipped ? "英文标准术语（点击翻回中文）" : "中文核心词（点击查看英文）"}</span>
            <span class="flashcard-main" lang="${cardFlipped ? "en" : "zh-CN"}">${escHtml(cardFlipped ? cur.en : cur.zh)}</span>
            <span class="muted-text">${cardFlipped ? escHtml(cur.note) : "提示：ISEC 试卷常见词"}</span>
          </button>
          <div class="sync-actions" style="justify-content:center; margin-top:14px;">
            <button type="button" class="btn-outline" id="vocab-prev-btn">上一词</button>
            <button type="button" class="btn-primary" id="vocab-master-btn">${isMastered ? "取消掌握" : "标记已掌握"}</button>
            <button type="button" class="btn-outline" id="vocab-next-btn">下一词</button>
          </div>
        </div>`;
    } else if (cur) {
      stageHtml = `
        <div class="flashcard-stage">
          <div class="problem-meta" style="justify-content:center;">
            <span class="badge badge-accent">${state.vocabIndex + 1} / ${list.length}</span>
            <span class="badge badge-muted">${escHtml(cur.category)}</span>
          </div>
          <p class="flashcard-main">${escHtml(cur.zh)}</p>
          <p class="muted-text">${escHtml(cur.note)}</p>
          <form class="spell-form" id="spell-check-form">
            <label for="spell-input" class="visually-hidden">输入对应的英文术语</label>
            <input type="text" id="spell-input" lang="en" autocomplete="off" placeholder="输入对应的英文术语（不区分大小写）" />
            <button type="submit" class="btn-primary">提交检查</button>
          </form>
          ${spellFeedback ? `<p style="margin-top:10px; font-weight:700;">${escHtml(spellFeedback)}</p>` : ""}
          <div class="sync-actions" style="justify-content:center; margin-top:12px;">
            <button type="button" class="btn-outline" id="vocab-prev-btn">上一词</button>
            <button type="button" class="btn-outline" id="vocab-next-btn">下一词</button>
          </div>
        </div>`;
    }

    const tableRows = list
      .map(
        (v) => `
        <tr>
          <td>${escHtml(v.category)}</td>
          <td><strong>${escHtml(v.zh)}</strong></td>
          <td lang="en"><code>${escHtml(v.en)}</code></td>
          <td class="muted-text">${escHtml(v.note)}</td>
          <td>
            <button type="button" class="chip-btn" data-toggle-vocab="${escHtml(v.id)}" aria-pressed="${String(Boolean(state.vocabDone[v.id]))}">
              ${state.vocabDone[v.id] ? "✓ 已掌握" : "未掌握"}
            </button>
          </td>
        </tr>`
      )
      .join("");

    mount.innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="filter-row" role="group" aria-label="练习模式切换">${modeBtns}</div>
        </div>
        <div class="filter-row" role="group" aria-label="按模块筛选术语" style="margin-top:10px;">${catBtns}</div>
      </div>
      <div class="card">${stageHtml}</div>
      <div class="card vocab-table-wrap">
        <h3>期末复习提纲全部 ${all.length} 组中英词汇速查表</h3>
        <table class="vocab-table">
          <caption>ISEC 自动控制原理中英核心术语对照表</caption>
          <thead>
            <tr>
              <th scope="col">分类</th>
              <th scope="col">中文</th>
              <th scope="col">英文</th>
              <th scope="col">考点说明</th>
              <th scope="col">状态</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    `;
  }

  // ---- Render All & Event Delegation ----
  function renderAll() {
    applyTheme();
    updateKpis();
    renderPlan();
    renderSyllabus();
    renderProblems();
    renderBilibili();
    renderVocab();
  }

  function jumpToTarget(tabKey, probId) {
    const tabId = `tab-${tabKey}`;
    selectTab(tabId);
    if (tabKey === "problems" && probId) {
      if (state.problemFilter !== "all" || state.problemQuery) {
        state.problemFilter = "all";
        state.problemQuery = "";
        renderProblems();
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(`prob-${probId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target) return;

    if (target.id === "theme-toggle-btn") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
      return;
    }

    if (target.id === "open-sync-btn") {
      document.getElementById("sync-dialog").showModal();
      return;
    }

    if (target.dataset.zoomSvg) {
      const dlg = document.getElementById("svg-dialog");
      document.getElementById("svg-dialog-title").textContent = target.dataset.zoomTitle || "图形放大查看";
      document.getElementById("svg-dialog-body").innerHTML = DIAGRAMS.render(target.dataset.zoomSvg);
      dlg.showModal();
      return;
    }

    if (target.dataset.jumpTab) {
      jumpToTarget(target.dataset.jumpTab, target.dataset.targetProblem);
      return;
    }

    if (target.dataset.probFilter) {
      state.problemFilter = target.dataset.probFilter;
      saveState();
      renderProblems();
      return;
    }

    if (target.id === "toggle-all-solutions-btn") {
      const expanded = target.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".prob-solution-details").forEach((d) => {
        d.open = expanded;
      });
      target.setAttribute("aria-expanded", String(expanded));
      target.textContent = expanded ? "收起全部解答" : "展开全部解答";
      return;
    }

    if (target.dataset.markProb) {
      const pid = target.dataset.markProb;
      const val = target.dataset.markVal;
      state.problemStatus[pid] = state.problemStatus[pid] === val ? "" : val;
      saveState();
      updateKpis();
      renderProblems();
      announce(`已更新 ${pid} 状态`);
      return;
    }

    if (target.dataset.biliFilter) {
      state.biliFilter = target.dataset.biliFilter;
      saveState();
      renderBilibili();
      return;
    }

    if (target.dataset.vocabCat) {
      state.vocabCat = target.dataset.vocabCat;
      state.vocabIndex = 0;
      cardFlipped = false;
      spellFeedback = "";
      saveState();
      renderVocab();
      return;
    }

    if (target.dataset.vocabMode) {
      state.vocabMode = target.dataset.vocabMode;
      cardFlipped = false;
      spellFeedback = "";
      saveState();
      renderVocab();
      return;
    }

    if (target.id === "flip-card-btn") {
      cardFlipped = !cardFlipped;
      renderVocab();
      return;
    }

    if (target.id === "vocab-prev-btn") {
      const list = getFilteredVocab();
      state.vocabIndex = (state.vocabIndex - 1 + list.length) % list.length;
      cardFlipped = false;
      spellFeedback = "";
      renderVocab();
      return;
    }

    if (target.id === "vocab-next-btn") {
      const list = getFilteredVocab();
      state.vocabIndex = (state.vocabIndex + 1) % list.length;
      cardFlipped = false;
      spellFeedback = "";
      renderVocab();
      return;
    }

    if (target.id === "vocab-master-btn") {
      const list = getFilteredVocab();
      const cur = list[state.vocabIndex];
      if (cur) {
        state.vocabDone[cur.id] = !state.vocabDone[cur.id];
        saveState();
        updateKpis();
        renderVocab();
      }
      return;
    }

    if (target.dataset.toggleVocab) {
      const vid = target.dataset.toggleVocab;
      state.vocabDone[vid] = !state.vocabDone[vid];
      saveState();
      updateKpis();
      renderVocab();
      return;
    }

    // Sync actions
    if (target.id === "export-json-btn") {
      const jsonStr = JSON.stringify(state, null, 2);
      document.getElementById("import-json-input").value = jsonStr;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(jsonStr).then(
          () => announce("已复制进度 JSON 到剪贴板"),
          () => announce("已填充到下方文本框，请手动全选复制")
        );
      }
      return;
    }

    if (target.id === "download-json-btn") {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `control_review_progress_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      return;
    }

    if (target.id === "import-json-btn") {
      try {
        const parsed = JSON.parse(document.getElementById("import-json-input").value);
        state = { ...structuredClone(DEFAULT_STATE), ...parsed };
        saveState();
        renderAll();
        selectTab(state.activeTab);
        document.getElementById("sync-dialog").close();
        announce("进度导入成功");
      } catch {
        announce("JSON 格式有误，请检查后重试");
      }
      return;
    }

    if (target.id === "reset-progress-btn") {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      renderAll();
      selectTab(state.activeTab);
      document.getElementById("sync-dialog").close();
      announce("已重置全部学习进度");
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset?.planTask) {
      state.planDone[el.dataset.planTask] = el.checked;
      saveState();
      renderPlan();
      return;
    }
    if (el.dataset?.biliCheck) {
      state.biliDone[el.dataset.biliCheck] = el.checked;
      saveState();
      updateKpis();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "problem-search") {
      state.problemQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderProblems();
      const input = document.getElementById("problem-search");
      if (input) {
        input.focus();
        input.setSelectionRange(pos, pos);
      }
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "spell-check-form") {
      e.preventDefault();
      const list = getFilteredVocab();
      const cur = list[state.vocabIndex];
      const val = (document.getElementById("spell-input")?.value || "").trim();
      if (!cur) return;
      const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
      if (norm(val) === norm(cur.en)) {
        state.vocabDone[cur.id] = true;
        saveState();
        updateKpis();
        spellFeedback = `✓ 拼写正确：${cur.en}`;
      } else {
        spellFeedback = `✗ 你的输入「${val || "空"}」，标准拼写为：${cur.en}`;
      }
      renderVocab();
    }
  });

  // Init
  setupTabs();
  renderAll();
  selectTab(state.activeTab, { save: false });
})();
