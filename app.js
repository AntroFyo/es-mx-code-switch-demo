(function () {
  const autoSamples = window.AUTOMOTIVE_SAMPLES || [];
  const malaySamples = window.MALAY_SAMPLES || [];
  const generalSamples = window.GENERAL_SAMPLES || [];
  const generalCategories = window.GENERAL_CATEGORIES || [];

  const state = {
    generalCategory: "all",
    highlight: true,
    showZh: true,
    playbackRate: 1
  };

  const autoTableEl = document.getElementById("automotive-table");
  const malayTableEl = document.getElementById("malay-table");
  const generalTabsEl = document.getElementById("general-tabs");
  const generalTableEl = document.getElementById("general-table");
  const toggleHighlightEl = document.getElementById("toggle-highlight");
  const toggleZhEl = document.getElementById("toggle-zh");
  const speedBtns = document.querySelectorAll(".speed-btn");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSegments(sample) {
    if (Array.isArray(sample.segments) && sample.segments.length > 0) {
      return sample.segments
        .map((seg) => {
          const t = escapeHtml(seg.text);
          if (seg.lang === "es") return `<span class="lang-es">${t}</span>`;
          if (seg.lang === "ms") return `<span class="lang-es">${t}</span>`;
          if (seg.lang === "en") return `<span class="lang-en">${t}</span>`;
          return t;
        })
        .join("");
    }
    return escapeHtml(sample.text || "");
  }

  function renderReplace(sample) {
    if (!Array.isArray(sample.replace) || !sample.replace.length) return "";
    const chips = sample.replace
      .map((pair) => {
        const from = escapeHtml(pair.from);
        const to = escapeHtml(pair.to);
        return `<span class="ti-pair"><span class="ti-from">${from}</span><span class="ti-arrow">→</span><code>${to}</code></span>`;
      })
      .join("");
    return `<p class="tts-input"><span class="ti-label">replace</span>${chips}</p>`;
  }

  function renderTable(list, textLabel) {
    if (!list.length) {
      return `<div style="padding:24px;color:var(--text-muted);">该分类下暂无样例。</div>`;
    }
    const rows = list
      .map((item) => {
        const isFemale = item.gender === "female";
        const spkClass = isFemale ? "speaker-female" : "speaker-male";
        const spkLabel = item.speakerLabel || (isFemale ? "Female (es-MX)" : "Male (es-MX)");
        const tagsHtml = (item.tags || [])
          .map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <tr>
            <td class="col-meta">
              <span class="sample-scenario">${escapeHtml(item.title)}</span>
              <span class="speaker-badge ${spkClass}">${escapeHtml(spkLabel)}</span>
              <div class="sample-tags">${tagsHtml}</div>
            </td>
            <td class="col-text">
              <p class="transcript">${renderSegments(item)}</p>
              ${renderReplace(item)}
              ${item.zh ? `<p class="translation-zh"><strong>中文：</strong>${escapeHtml(item.zh)}</p>` : ""}
            </td>
            <td class="col-audio">
              <audio class="audio-player" controls preload="none" aria-label="${escapeHtml(item.title)} 试听音频" src="${escapeHtml(item.audio)}"></audio>
              ${item.duration ? `<div class="audio-dur">时长 ${escapeHtml(item.duration)}</div>` : ""}
            </td>
          </tr>
        `;
      })
      .join("");

    return `
      <table class="tts-table">
        <thead>
          <tr>
            <th class="col-meta">场景 / 音色</th>
            <th class="col-text">${textLabel || "合成文本（西英混说）"}</th>
            <th class="col-audio">合成语音</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  function stopAllAudio() {
    document.querySelectorAll("audio.audio-player").forEach((audio) => {
      if (!audio.paused) audio.pause();
    });
  }

  function bindAllAudioPlayers() {
    const players = Array.from(document.querySelectorAll("audio.audio-player"));
    players.forEach((audio) => {
      audio.playbackRate = state.playbackRate;
      audio.onplay = () => {
        audio.playbackRate = state.playbackRate;
        players.forEach((other) => {
          if (other !== audio && !other.paused) {
            other.pause();
          }
        });
      };
      audio.onerror = () => {
        const cell = audio.closest(".col-audio");
        if (cell && !cell.querySelector(".audio-error")) {
          const tip = document.createElement("div");
          tip.className = "audio-error";
          tip.textContent = "音频加载失败，请刷新后重试";
          cell.appendChild(tip);
        }
      };
    });
  }

  function applyDisplayFlags() {
    document.body.classList.toggle("highlight-enabled", state.highlight);
    document.body.classList.toggle("hide-zh", !state.showZh);
  }

  function renderGeneralTabs() {
    if (!generalTabsEl) return;
    generalTabsEl.innerHTML = generalCategories
      .map((cat) => {
        const cnt =
          cat.id === "all"
            ? generalSamples.length
            : generalSamples.filter((s) => s.category === cat.id).length;
        const active = state.generalCategory === cat.id ? "active" : "";
        return `
          <button type="button" role="tab" aria-selected="${active ? "true" : "false"}" class="filter-tab ${active}" data-cat="${escapeHtml(cat.id)}">
            ${escapeHtml(cat.label)} (${cnt})
          </button>
        `;
      })
      .join("");

    generalTabsEl.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.generalCategory = btn.dataset.cat;
        renderGeneralTabs();
        renderGeneralTable();
      });
    });
  }

  function renderGeneralTable() {
    const filtered =
      state.generalCategory === "all"
        ? generalSamples
        : generalSamples.filter((s) => s.category === state.generalCategory);
    stopAllAudio();
    generalTableEl.innerHTML = renderTable(filtered);
    bindAllAudioPlayers();
  }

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
      document.querySelectorAll("audio.audio-player").forEach((a) => {
        a.playbackRate = state.playbackRate;
      });
    });
  });

  // Highlight the nav item of the section currently in view
  (function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const targets = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!links.length || !targets.length || !("IntersectionObserver" in window)) return;

    const setActive = (id) => {
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    targets.forEach((t) => observer.observe(t));
    setActive(targets[0].id);
  })();

  // Initial render
  applyDisplayFlags();
  if (autoTableEl) {
    autoTableEl.innerHTML = renderTable(autoSamples);
  }
  if (malayTableEl) {
    malayTableEl.innerHTML = renderTable(malaySamples, "合成文本（马来语 · 英语车名）");
  }
  renderGeneralTabs();
  renderGeneralTable();

  // Tables are rendered on the client, so a deep link (#rsi etc.) may land
  // at the wrong offset before layout settles. Re-anchor once after render.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
  }
})();
