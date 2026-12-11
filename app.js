(function () {
  const config = window.DEMO_CONFIG || { stats: [], categories: [] };
  const samples = window.DEMO_SAMPLES || [];

  const state = {
    category: "all",
    highlight: true,
    showZh: true,
    playbackRate: 1
  };

  const heroStatsEl = document.getElementById("hero-stats");
  const filterTabsEl = document.getElementById("filter-tabs");
  const samplesListEl = document.getElementById("samples-list");
  const toggleHighlightEl = document.getElementById("toggle-highlight");
  const toggleZhEl = document.getElementById("toggle-zh");
  const langLegendEl = document.getElementById("lang-legend");
  const speedBtns = document.querySelectorAll(".speed-btn");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStats() {
    if (!heroStatsEl) return;
    heroStatsEl.innerHTML = config.stats
      .map(
        (s) => `
        <div class="stat-item">
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderFilterTabs() {
    if (!filterTabsEl) return;
    filterTabsEl.innerHTML = config.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? samples.length
            : samples.filter((s) => s.category === cat.id).length;
        const activeClass = state.category === cat.id ? "active" : "";
        return `
          <button
            type="button"
            class="filter-tab ${activeClass}"
            data-category="${escapeHtml(cat.id)}"
            role="tab"
            aria-selected="${state.category === cat.id}"
          >
            ${escapeHtml(cat.label)} (${count})
          </button>
        `;
      })
      .join("");

    filterTabsEl.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        renderFilterTabs();
        renderSamples();
      });
    });
  }

  function renderTranscript(turn) {
    if (Array.isArray(turn.segments) && turn.segments.length > 0) {
      return turn.segments
        .map((seg) => {
          const text = escapeHtml(seg.text);
          if (seg.lang === "es") return `<span class="lang-es">${text}</span>`;
          if (seg.lang === "en") return `<span class="lang-en">${text}</span>`;
          return text;
        })
        .join("");
    }
    return escapeHtml(turn.text || "");
  }

  function renderTurn(turn) {
    const isModel = turn.role === "model";
    const turnClass = isModel ? "turn-model" : "turn-user";
    const roleClass = isModel ? "role-model" : "role-user";
    const roleLabel = turn.label || (isModel ? "Model" : "User");

    return `
      <div class="turn ${turnClass}">
        <div class="turn-top">
          <span class="role-badge ${roleClass}">${escapeHtml(roleLabel)}</span>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${turn.qa ? `<span class="qa-badge" title="${escapeHtml(turn.qaTitle || "")}">${escapeHtml(turn.qa)}</span>` : ""}
            ${turn.meta ? `<span class="turn-meta">${escapeHtml(turn.meta)}</span>` : ""}
          </div>
        </div>
        <div class="audio-wrapper" data-audio-src="${escapeHtml(turn.audio || "")}">
          ${
            turn.audio
              ? `<audio class="audio-player" controls preload="metadata" src="${escapeHtml(turn.audio)}"></audio>`
              : `<div class="audio-missing">尚未配置音频路径</div>`
          }
        </div>
        <p class="transcript">${renderTranscript(turn)}</p>
        ${turn.zh ? `<p class="translation-zh"><strong>中译：</strong>${escapeHtml(turn.zh)}</p>` : ""}
        ${turn.note ? `<p class="turn-note">💡 ${escapeHtml(turn.note)}</p>` : ""}
      </div>
    `;
  }

  function bindAudioPlayers() {
    const players = Array.from(samplesListEl.querySelectorAll("audio.audio-player"));

    players.forEach((audio) => {
      audio.playbackRate = state.playbackRate;

      audio.addEventListener("play", () => {
        audio.playbackRate = state.playbackRate;
        players.forEach((other) => {
          if (other !== audio && !other.paused) {
            other.pause();
          }
        });
      });

      audio.addEventListener("error", () => {
        const wrapper = audio.closest(".audio-wrapper");
        if (!wrapper) return;
        const src = wrapper.dataset.audioSrc || "";
        wrapper.innerHTML = `
          <div class="audio-missing">
            <span>⏳ 待上传真实音频：</span>
            <code>${escapeHtml(src)}</code>
          </div>
        `;
      });
    });
  }

  function applyDisplayFlags() {
    samplesListEl.classList.toggle("highlight-enabled", state.highlight);
    samplesListEl.classList.toggle("hide-zh", !state.showZh);
    if (langLegendEl) {
      langLegendEl.style.display = state.highlight ? "flex" : "none";
    }
  }

  function renderSamples() {
    const filtered =
      state.category === "all"
        ? samples
        : samples.filter((s) => s.category === state.category);

    if (filtered.length === 0) {
      samplesListEl.innerHTML = `<p style="color: var(--text-muted);">该分类下暂无样例。</p>`;
      return;
    }

    samplesListEl.innerHTML = filtered
      .map(
        (sample) => `
        <article class="sample-card">
          <div class="sample-header">
            <div>
              <div class="sample-title-row">
                <span class="sample-id">${escapeHtml(sample.id)}</span>
                <h3 class="sample-title">${escapeHtml(sample.title)}</h3>
              </div>
              <div class="sample-tags">
                ${(sample.tags || [])
                  .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                  .join("")}
              </div>
            </div>
          </div>
          ${
            sample.insight
              ? `<p class="sample-insight"><strong>面试讲解要点：</strong>${escapeHtml(sample.insight)}</p>`
              : ""
          }
          <div class="turns-container">
            ${(sample.turns || []).map(renderTurn).join("")}
          </div>
        </article>
      `
      )
      .join("");

    applyDisplayFlags();
    bindAudioPlayers();
  }

  // Event listeners
  if (toggleHighlightEl) {
    toggleHighlightEl.addEventListener("change", (e) => {
      state.highlight = e.target.checked;
      applyDisplayFlags();
    });
  }

  if (toggleZhEl) {
    toggleZhEl.addEventListener("change", (e) => {
      state.showZh = e.target.checked;
      applyDisplayFlags();
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.playbackRate = Number(btn.dataset.speed) || 1;
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
      samplesListEl.querySelectorAll("audio.audio-player").forEach((audio) => {
        audio.playbackRate = state.playbackRate;
      });
    });
  });

  // Initial render
  renderStats();
  renderFilterTabs();
  renderSamples();
})();
