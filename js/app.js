(function () {
  "use strict";

  const ICONS = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    notebook:
      '<path d="M6.5 4.5h11A2.5 2.5 0 0 1 20 7v12.5H8.5A2.5 2.5 0 0 1 6 17V6a1.5 1.5 0 0 1 1.5-1.5Z"/><path d="M6 16.5h14M9.5 8.5h6M9.5 12h4.5"/>',
    star: '<path d="m12 3 2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6-4.36-4.25 6.03-.88L12 3Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 8.94 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.08A1.7 1.7 0 0 0 4.6 8.94a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06A1.7 1.7 0 0 0 8.97 4.6 1.7 1.7 0 0 0 10 3.04V3h4v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06L19.8 7l-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 20.96 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    moon: '<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.25 8.25 0 1 0 11.2 11.2Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    sparkles:
      '<path d="m12 3 1.35 4.15L17.5 8.5l-4.15 1.35L12 14l-1.35-4.15L6.5 8.5l4.15-1.35L12 3Z"/><path d="m18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2ZM5.5 14l.65 1.85L8 16.5l-1.85.65L5.5 19l-.65-1.85L3 16.5l1.85-.65L5.5 14Z"/>',
    paperclip:
      '<path d="m19.5 11.5-7.4 7.4a5 5 0 0 1-7.1-7.1l8.1-8.1a3.4 3.4 0 0 1 4.8 4.8l-8.1 8.1a1.8 1.8 0 1 1-2.5-2.5l7.3-7.3"/>',
    link: '<path d="M10 13.8a3.5 3.5 0 0 0 5 .1l2.4-2.4a3.5 3.5 0 0 0-5-5l-1.3 1.3"/><path d="M14 10.2a3.5 3.5 0 0 0-5-.1l-2.4 2.4a3.5 3.5 0 0 0 5 5l1.3-1.3"/>',
    download: '<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M4 20h16"/>',
    upload: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M4 20h16"/>',
    "arrow-right": '<path d="M5 12h14M14 7l5 5-5 5"/>',
    brain:
      '<path d="M9.5 5.2A3.2 3.2 0 0 0 4 7.1a3.2 3.2 0 0 0 .5 5.8A3.3 3.3 0 0 0 7 18.5a3.2 3.2 0 0 0 5.5 1.4V5.9a3.2 3.2 0 0 0-3-0.7ZM14.5 5.2A3.2 3.2 0 0 1 20 7.1a3.2 3.2 0 0 1-.5 5.8 3.3 3.3 0 0 1-2.5 5.6 3.2 3.2 0 0 1-5.5 1.4V5.9a3.2 3.2 0 0 1 3-0.7Z"/><path d="M7 10h2M15 10h2M8 15h2M14 15h2"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    "chevron-down": '<path d="m7 9.5 5 5 5-5"/>',
    "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
    file: '<path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4"/>',
    image: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m5.5 17 4.5-4 3 2.5 2.5-2 3 3.5"/>',
    pdf: '<path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4M8.5 15.5h2a1.5 1.5 0 0 0 0-3h-2v4M13 15.5v-3h1.3a1.5 1.5 0 0 1 0 3H13Z"/>',
    doc: '<path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4M9 12h6M9 15h6M9 18h4"/>',
    trash: '<path d="M4 7h16M9 4h6l1 3H8l1-3ZM7 7l.7 13h8.6L17 7M10 11v5M14 11v5"/>',
    edit: '<path d="m14.5 5.5 4 4M4.5 19.5l1-5 10-10 4 4-10 10-5 1Z"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    save: '<path d="M5 4h12l2 2v14H5V4Z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/>',
    key: '<circle cx="8.5" cy="15.5" r="3.5"/><path d="m11 13 8-8M15 5l4 4M17 7l2-2"/>',
    plug: '<path d="m8 7 8 10M6.5 8.5l-2 2a3.5 3.5 0 0 0 0 5l4 4a3.5 3.5 0 0 0 5 0l2-2M9.5 3.5l-2 2M20.5 14.5l-2 2M14 4l6 6"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M18 12a6 6 0 0 0-10.4-4.1L4 11M6 12a6 6 0 0 0 10.4 4.1L20 13"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    library: '<path d="M4 5h5v15H4V5ZM9 5h5v15H9V5ZM14 5h3l2 15h-3L14 5Z"/>',
    languages:
      '<path d="M4 5h10M9 3v2c0 4.5-2.2 8-5.5 10M5.5 9c1.1 2.4 3.2 4.3 5.8 5.5M14 20l3.5-9 3.5 9M15.4 17h4.2"/>',
    alert: '<path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v4M12 16.5h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  };

  const SUBJECT_PALETTES = [
    { ink: "var(--coral)", soft: "var(--coral-soft)" },
    { ink: "#4b8162", soft: "var(--mint)" },
    { ink: "var(--blue)", soft: "var(--blue-soft)" },
    { ink: "var(--violet)", soft: "var(--violet-soft)" },
    { ink: "#987229", soft: "var(--gold-soft)" },
    { ink: "#5f766a", soft: "var(--surface-muted)" },
  ];

  const FILE_KINDS = {
    image: {
      label: "图片",
      icon: "image",
      color: "var(--coral)",
      background: "var(--coral-soft)",
    },
    pdf: {
      label: "PDF",
      icon: "pdf",
      color: "#bf5b50",
      background: "var(--coral-soft)",
    },
    doc: {
      label: "Word",
      icon: "doc",
      color: "var(--blue)",
      background: "var(--blue-soft)",
    },
    text: {
      label: "文本",
      icon: "file",
      color: "#4b8162",
      background: "var(--mint)",
    },
    other: {
      label: "资料",
      icon: "file",
      color: "var(--violet)",
      background: "var(--violet-soft)",
    },
  };

  const DEFAULT_SETTINGS = {
    provider: "openai",
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4.1-mini",
    apiKey: "",
    temperature: 0.5,
  };

  const state = {
    notes: [],
    attachments: [],
    settings: { ...DEFAULT_SETTINGS },
    filter: "all",
    subject: "",
    search: "",
    sort: "updated",
    view: localStorage.getItem("zhibu-view") || "grid",
    theme: localStorage.getItem("zhibu-theme") || "light",
    pendingFiles: [],
    aiPreview: null,
    returnNoteId: null,
    saveTimers: new Map(),
  };
  let activePreviewUrl = null;

  const dom = {
    notesGrid: document.getElementById("notes-grid"),
    emptyState: document.getElementById("empty-state"),
    categoryList: document.getElementById("category-list"),
    activeFilters: document.getElementById("active-filters"),
    pageTitle: document.getElementById("page-title"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    modalRoot: document.getElementById("modal-root"),
    toastRegion: document.getElementById("toast-region"),
    sidebar: document.getElementById("sidebar"),
    mobileScrim: document.getElementById("mobile-scrim"),
  };

  function icon(name, className = "") {
    const content = ICONS[name] || ICONS.file;
    return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((node) => {
      node.innerHTML = icon(node.dataset.icon);
    });
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function uid(prefix = "id") {
    if (window.crypto?.randomUUID) {
      return `${prefix}-${crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function nowISO() {
    return new Date().toISOString();
  }

  function relativeDate(value) {
    if (!value) return "";
    const date = new Date(value);
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 1) return "刚刚";
    if (minutes < 60) return `${minutes} 分钟前`;
    if (hours < 24) return `${hours} 小时前`;
    if (days < 7) return `${days} 天前`;
    return new Intl.DateTimeFormat("zh-CN", {
      month: "short",
      day: "numeric",
    }).format(date);
  }

  function fullDate(value) {
    if (!value) return "";
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
  }

  function truncate(value, length = 120) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    return text.length > length ? `${text.slice(0, length)}…` : text;
  }

  function subjectPalette(subject) {
    let hash = 0;
    for (const char of String(subject || "")) {
      hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    }
    return SUBJECT_PALETTES[hash % SUBJECT_PALETTES.length];
  }

  function subjectStyle(subject) {
    const palette = subjectPalette(subject);
    return `--accent-ink:${palette.ink};--accent-soft:${palette.soft}`;
  }

  function getFileKind(name = "", type = "") {
    const extension = name.split(".").pop()?.toLowerCase() || "";
    if (type.startsWith("image/")) return "image";
    if (extension === "pdf" || type === "application/pdf") return "pdf";
    if (["doc", "docx", "rtf"].includes(extension)) return "doc";
    if (
      ["txt", "md", "markdown", "csv", "json", "html", "htm"].includes(extension) ||
      type.startsWith("text/")
    ) {
      return "text";
    }
    return "other";
  }

  function fileMeta(name, type) {
    return FILE_KINDS[getFileKind(name, type)] || FILE_KINDS.other;
  }

  function safeUrl(value) {
    const trimmed = String(value || "").trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
      if (!["http:", "https:"].includes(parsed.protocol)) return "";
      return parsed.href;
    } catch {
      return "";
    }
  }

  function parseTags(value) {
    return [
      ...new Set(
        String(value || "")
          .split(/[,，、#\s]+/)
          .map((tag) => tag.trim())
          .filter(Boolean),
      ),
    ].slice(0, 8);
  }

  function noteSearchText(note) {
    return [
      note.title,
      note.body,
      note.subject,
      ...(note.tags || []),
      ...(note.resources || []).flatMap((resource) => [resource.title, resource.description, resource.url]),
      ...(note.supplements || []).map((supplement) => supplement.content),
    ]
      .join(" ")
      .toLowerCase();
  }

  function summaryText(note) {
    const text = String(note.body || "")
      .replace(/[#>*_`\-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (text) return truncate(text, 170);
    const attachment = state.attachments.find((item) => item.noteId === note.id && item.extractedText);
    if (attachment?.extractedText) return truncate(attachment.extractedText, 170);
    return "从一份资料开始，补充自己的理解，再让 AI 帮你延伸知识。";
  }

  function getNoteById(id) {
    return state.notes.find((note) => note.id === id);
  }

  function getAttachments(noteId) {
    return state.attachments.filter((attachment) => attachment.noteId === noteId);
  }

  function getDisplayMode(note) {
    return ["zh", "bilingual", "en"].includes(note.displayMode) ? note.displayMode : "zh";
  }

  function hasTranslation(note) {
    const translation = note.translation;
    return Boolean(
      translation &&
        (translation.title ||
          translation.body ||
          (Array.isArray(translation.paragraphs) && translation.paragraphs.length)),
    );
  }

  function renderNoteBodyContent(note) {
    const mode = getDisplayMode(note);
    if (mode === "zh" || !hasTranslation(note)) {
      return escapeHTML(note.body || "");
    }

    const translation = note.translation;
    const paragraphs =
      Array.isArray(translation.paragraphs) && translation.paragraphs.length
        ? translation.paragraphs
        : [
            {
              source: note.body || "",
              target: translation.body || "",
            },
          ];

    if (mode === "bilingual") {
      return paragraphs
        .map(
          (paragraph) => `
            <div class="translation-pair">
              <p class="translation-source">${escapeHTML(paragraph.source || "")}</p>
              <p class="translation-target">${escapeHTML(paragraph.target || "")}</p>
            </div>
          `,
        )
        .join("");
    }

    return paragraphs
      .map((paragraph) => `<p class="translation-only">${escapeHTML(paragraph.target || "")}</p>`)
      .join("");
  }

  function renderTranslationStudy(note) {
    const mode = getDisplayMode(note);
    const translation = note.translation;
    if (mode === "zh" || !hasTranslation(note)) return "";

    const terms = Array.isArray(translation.keyTerms) ? translation.keyTerms : [];
    return `
      <section class="translation-study" aria-labelledby="translation-study-title">
        <header>
          <span class="translation-study-icon">${icon("sparkles")}</span>
          <div>
            <h3 id="translation-study-title">Translation Study</h3>
            <p>${mode === "bilingual" ? "对照英文译文，关注关键词与表达方式。" : "通过关键词和复述提示巩固英文理解。"}</p>
          </div>
        </header>
        ${
          terms.length
            ? `<div class="key-term-grid">
                ${terms
                  .slice(0, 6)
                  .map(
                    (term) => `
                      <article class="key-term">
                        <strong>${escapeHTML(term.en || "")}</strong>
                        <span>${escapeHTML(term.zh || "")}</span>
                        <p>${escapeHTML(term.explanation || "")}</p>
                      </article>
                    `,
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${
          translation.studyTip
            ? `<div class="study-tip"><strong>Study tip</strong><p>${escapeHTML(translation.studyTip)}</p></div>`
            : ""
        }
      </section>
    `;
  }

  function persistNote(note, { rerender = true, toast = "" } = {}) {
    note.updatedAt = nowISO();
    return NotesDB.putNote(note)
      .then(() => {
        const index = state.notes.findIndex((item) => item.id === note.id);
        if (index >= 0) state.notes[index] = note;
        if (rerender) renderDashboard();
        if (toast) showToast(toast);
      })
      .catch((error) => {
        console.error(error);
        showToast("保存失败，可能是浏览器存储空间不足。", "error");
        throw error;
      });
  }

  function scheduleNoteSave(note) {
    clearTimeout(state.saveTimers.get(note.id));
    const timer = setTimeout(() => {
      persistNote(note).catch(() => {});
      state.saveTimers.delete(note.id);
    }, 450);
    state.saveTimers.set(note.id, timer);
  }

  function createSeedNotes() {
    const now = Date.now();
    const hoursAgo = (hours) => new Date(now - hours * 3600000).toISOString();

    return [
      {
        id: uid("seed"),
        title: "Transformer：注意力机制的直观理解",
        subject: "AI 基础",
        tags: ["Transformer", "注意力机制", "大模型"],
        body:
          "一句话理解：注意力机制让每个词都能根据上下文，动态决定“应该关注谁”。\n\n核心过程\n1. Query：我现在想找什么信息？\n2. Key：其他词分别能提供什么线索？\n3. Value：真正被取用的信息内容。\n\nQ 与 K 做相似度计算，得到注意力权重，再用权重对 V 加权求和。多头注意力相当于让模型同时从多个角度观察同一段文本。\n\n我的理解：这不是简单的关键词匹配，而是一种“按当前任务重新组织上下文”的方式。位置编码则补上了词序信息。",
        displayMode: "zh",
        translation: {
          title: "Transformer: An Intuitive View of Attention",
          paragraphs: [
            {
              source: "一句话理解：注意力机制让每个词都能根据上下文，动态决定“应该关注谁”。",
              target:
                "In one sentence: attention lets every token use its context to decide dynamically which other tokens it should focus on.",
            },
            {
              source:
                "核心过程\n1. Query：我现在想找什么信息？\n2. Key：其他词分别能提供什么线索？\n3. Value：真正被取用的信息内容。",
              target:
                "Core process\n1. Query: What information am I looking for?\n2. Key: What clues can the other tokens provide?\n3. Value: The information that is actually retrieved and used.",
            },
            {
              source:
                "Q 与 K 做相似度计算，得到注意力权重，再用权重对 V 加权求和。多头注意力相当于让模型同时从多个角度观察同一段文本。",
              target:
                "Queries and keys are compared to produce attention weights. Those weights are then used to take a weighted sum of the values. Multi-head attention lets the model examine the same text from several perspectives at once.",
            },
            {
              source:
                "我的理解：这不是简单的关键词匹配，而是一种“按当前任务重新组织上下文”的方式。位置编码则补上了词序信息。",
              target:
                "My take: this is not simple keyword matching, but a way of reorganizing context around the current task. Positional encoding adds the missing information about word order.",
            },
          ],
          keyTerms: [
            {
              en: "attention weight",
              zh: "注意力权重",
              explanation: "A score showing how much one token should focus on another.",
            },
            {
              en: "weighted sum",
              zh: "加权求和",
              explanation: "Combining values according to their importance scores.",
            },
            {
              en: "positional encoding",
              zh: "位置编码",
              explanation: "Information that helps a model understand sequence order.",
            },
          ],
          studyTip:
            "Try explaining the roles of Query, Key, and Value without looking at the note. Then compare your explanation with the bilingual version.",
          createdAt: hoursAgo(16),
        },
        favorite: true,
        supplements: [
          {
            id: uid("sup"),
            type: "manual",
            content: "类比：像在一场多人讨论里，根据当前问题决定听谁的发言，而不是平均听取每个人的意见。",
            createdAt: hoursAgo(20),
          },
          {
            id: uid("sup"),
            type: "ai",
            content:
              "可以继续思考的三个问题：\n1. 为什么需要除以 √dₖ？\n2. 自注意力和交叉注意力分别解决什么问题？\n3. 注意力权重很高，是否一定意味着解释性很强？\n\n建议实验：用同一句话改变词序，观察注意力分布与模型输出的变化。",
            createdAt: hoursAgo(18),
          },
        ],
        resources: [
          {
            id: uid("res"),
            title: "Attention Is All You Need",
            url: "https://arxiv.org/abs/1706.03762",
            description: "Transformer 原始论文",
          },
          {
            id: uid("res"),
            title: "The Illustrated Transformer",
            url: "https://jalammar.github.io/illustrated-transformer/",
            description: "可视化入门教程",
          },
        ],
        createdAt: hoursAgo(52),
        updatedAt: hoursAgo(2),
        isSeed: true,
      },
      {
        id: uid("seed"),
        title: "RAG 应用设计检查清单",
        subject: "AI 应用",
        tags: ["RAG", "知识库", "产品设计"],
        body:
          "RAG = Retrieval-Augmented Generation，先检索相关资料，再让模型基于资料回答。\n\n设计时先问清楚：\n• 用户真正的问题是什么？\n• 哪类知识必须实时、准确、可追溯？\n• 文档切分后是否仍能保留完整语义？\n• 召回失败时，系统如何优雅地承认不知道？\n\n评估不能只看“回答像不像”，还要看检索命中率、引用准确率、答案忠实度和端到端延迟。\n\n一个可靠原则：先解决可检索、可验证，再追求更华丽的生成效果。",
        favorite: true,
        supplements: [
          {
            id: uid("sup"),
            type: "manual",
            content: "项目里可以做一个“依据面板”：每条结论旁边都有来源片段和页码，方便学习者回看原文。",
            createdAt: hoursAgo(31),
          },
        ],
        resources: [
          {
            id: uid("res"),
            title: "Hugging Face Agents Course",
            url: "https://huggingface.co/learn/agents-course/unit0/introduction",
            description: "智能体与工具调用课程",
          },
        ],
        createdAt: hoursAgo(96),
        updatedAt: hoursAgo(27),
        isSeed: true,
      },
      {
        id: uid("seed"),
        title: "课程项目：做一个会解释的 AI 学习助手",
        subject: "项目实战",
        tags: ["课程项目", "学习助手", "MVP"],
        body:
          "目标：不是直接给答案，而是帮助学习者把问题拆开、找到证据、形成自己的解释。\n\nMVP 功能\n1. 导入讲义与课堂资料，自动生成结构化摘要。\n2. 根据当前笔记提出追问，而不是直接替学生写完。\n3. 为每个回答附上资料出处。\n4. 用间隔复习提醒强化记忆。\n\n本周任务：定义 3 个典型学习场景，收集 5 份真实资料，完成第一版交互草图。",
        favorite: false,
        supplements: [],
        resources: [
          {
            id: uid("res"),
            title: "Prompt Engineering Guide",
            url: "https://www.promptingguide.ai/zh",
            description: "提示词设计参考资料",
          },
        ],
        createdAt: hoursAgo(70),
        updatedAt: hoursAgo(45),
        isSeed: true,
      },
      {
        id: uid("seed"),
        title: "多模态模型与学习资料整理",
        subject: "AI 基础",
        tags: ["多模态", "学习方法"],
        body:
          "多模态模型能够同时处理文字、图像、音频等不同形式的信息。对学习来说，它最有价值的不是“什么都能识别”，而是让不同媒介之间建立联系。\n\n整理资料时可以遵循：\n• 先保留原始来源，避免二次加工后丢失上下文。\n• 用自己的话写下摘要，标记仍不理解的位置。\n• 把图片中的关键信息转写成文字，方便检索。\n• 每份资料至少补充一个“我知道了什么”和一个“我还想知道什么”。",
        favorite: false,
        supplements: [],
        resources: [
          {
            id: uid("res"),
            title: "Hugging Face Learn",
            url: "https://huggingface.co/learn",
            description: "从基础到应用的开放课程",
          },
        ],
        createdAt: hoursAgo(140),
        updatedAt: hoursAgo(84),
        isSeed: true,
      },
    ];
  }

  function getFilteredNotes() {
    let notes = [...state.notes];

    if (state.filter === "favorite") {
      notes = notes.filter((note) => note.favorite);
    } else if (state.filter === "recent") {
      notes = notes.filter((note) => Date.now() - new Date(note.updatedAt).getTime() < 7 * 86400000);
    }

    if (state.subject) {
      notes = notes.filter((note) => note.subject === state.subject);
    }

    if (state.search.trim()) {
      const query = state.search.trim().toLowerCase();
      notes = notes.filter((note) => noteSearchText(note).includes(query));
    }

    if (state.sort === "created") {
      notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (state.sort === "title") {
      notes.sort((a, b) => String(a.title).localeCompare(String(b.title), "zh-CN"));
    } else {
      notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }

    return notes;
  }

  function renderDashboard() {
    const subjects = [...new Set(state.notes.map((note) => note.subject).filter(Boolean))].sort((a, b) =>
      String(a).localeCompare(String(b), "zh-CN"),
    );

    document.getElementById("all-count").textContent = state.notes.length;
    document.getElementById("favorite-count").textContent = state.notes.filter((note) => note.favorite).length;
    document.getElementById("stat-notes").textContent = state.notes.length;
    document.getElementById("stat-files").textContent = state.attachments.length;
    document.getElementById("stat-links").textContent = state.notes.reduce(
      (total, note) => total + (note.resources?.length || 0),
      0,
    );
    document.getElementById("stat-ai").textContent = state.notes.reduce(
      (total, note) => total + (note.supplements || []).filter((item) => item.type === "ai").length,
      0,
    );

    dom.categoryList.innerHTML = subjects
      .map((subject) => {
        const count = state.notes.filter((note) => note.subject === subject).length;
        const palette = subjectPalette(subject);
        return `
          <button class="nav-item category-item ${state.filter === "subject" && state.subject === subject ? "is-active" : ""}"
            type="button" data-subject="${escapeHTML(subject)}">
            <span class="category-dot" style="--dot:${palette.ink}"></span>
            <span>${escapeHTML(subject)}</span>
            <span class="nav-count">${count}</span>
          </button>
        `;
      })
      .join("");

    document.querySelectorAll(".nav-item[data-filter]").forEach((button) => {
      const active =
        button.dataset.filter === state.filter && (state.filter !== "subject" || !state.subject);
      button.classList.toggle("is-active", active);
    });

    const filtered = getFilteredNotes();
    dom.notesGrid.classList.toggle("view-list", state.view === "list");
    dom.emptyState.hidden = filtered.length > 0;
    dom.notesGrid.hidden = filtered.length === 0;
    dom.notesGrid.innerHTML = filtered.map(renderNoteCard).join("");

    if (state.filter === "favorite") {
      dom.pageTitle.textContent = "重点收藏";
    } else if (state.filter === "recent") {
      dom.pageTitle.textContent = "最近更新";
    } else if (state.subject) {
      dom.pageTitle.textContent = state.subject;
    } else if (state.search) {
      dom.pageTitle.textContent = "搜索结果";
    } else {
      dom.pageTitle.textContent = "我的 AI 学习笔记";
    }

    renderActiveFilters();
    hydrateIcons(document);
  }

  function renderNoteCard(note) {
    const attachments = getAttachments(note.id);
    const aiCount = (note.supplements || []).filter((item) => item.type === "ai").length;
    return `
      <article class="note-card" tabindex="0" role="button" aria-label="打开笔记：${escapeHTML(note.title)}"
        style="${subjectStyle(note.subject)}" data-note-id="${escapeHTML(note.id)}">
        <div class="note-topline">
          <span class="subject-pill">${escapeHTML(note.subject || "未分类")}</span>
          <button class="favorite-button ${note.favorite ? "is-favorite" : ""}" type="button"
            data-favorite-id="${escapeHTML(note.id)}" aria-label="${note.favorite ? "取消收藏" : "收藏笔记"}">
            ${icon("star")}
          </button>
        </div>
        <h3>${escapeHTML(note.title || "未命名笔记")}</h3>
        <p class="note-excerpt">${escapeHTML(summaryText(note))}</p>
        <div class="tag-row">
          ${(note.tags || [])
            .slice(0, 3)
            .map((tag) => `<span class="tag"># ${escapeHTML(tag)}</span>`)
            .join("")}
        </div>
        <footer class="note-footer">
          <div class="note-meta">
            <span>${icon("clock")}${relativeDate(note.updatedAt)}</span>
            <span>${icon("paperclip")}${attachments.length}</span>
            <span>${icon("link")}${note.resources?.length || 0}</span>
            ${
              aiCount
                ? `<span title="${aiCount} 条 AI 补充">${icon("sparkles")}${aiCount}</span>`
                : ""
            }
          </div>
          <span class="note-open">查看 ${icon("arrow-right")}</span>
        </footer>
      </article>
    `;
  }

  function renderActiveFilters() {
    const pills = [];
    if (state.subject) {
      pills.push(
        `<span class="filter-pill">学科：${escapeHTML(state.subject)} <button type="button" data-clear-subject aria-label="清除学科筛选">${icon("x")}</button></span>`,
      );
    }
    if (state.search) {
      pills.push(
        `<span class="filter-pill">搜索：${escapeHTML(truncate(state.search, 24))} <button type="button" data-clear-search aria-label="清除搜索">${icon("x")}</button></span>`,
      );
    }
    dom.activeFilters.hidden = pills.length === 0;
    dom.activeFilters.innerHTML = pills.join("");
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "is-error" : ""}`;
    toast.innerHTML = `${icon(type === "error" ? "alert" : "check")}<span>${escapeHTML(message)}</span>`;
    dom.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      setTimeout(() => toast.remove(), 200);
    }, 3400);
  }

  function openSidebar() {
    dom.sidebar.classList.add("is-open");
    dom.mobileScrim.hidden = false;
  }

  function closeSidebar() {
    dom.sidebar.classList.remove("is-open");
    dom.mobileScrim.hidden = true;
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("zhibu-theme", theme);
    const button = document.getElementById("theme-toggle");
    button.innerHTML = icon(theme === "dark" ? "sun" : "moon");
    button.setAttribute("aria-label", theme === "dark" ? "切换浅色模式" : "切换深色模式");
  }

  function setupStaticEvents() {
    ["sidebar-create", "top-create", "welcome-create", "empty-create"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => openCreateModal());
    });

    document.querySelectorAll(".nav-item[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        state.subject = "";
        closeSidebar();
        renderDashboard();
      });
    });

    dom.categoryList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-subject]");
      if (!button) return;
      state.filter = "subject";
      state.subject = button.dataset.subject;
      closeSidebar();
      renderDashboard();
    });

    dom.searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      renderDashboard();
    });

    dom.sortSelect.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderDashboard();
    });

    dom.notesGrid.addEventListener("click", (event) => {
      const favoriteButton = event.target.closest("[data-favorite-id]");
      if (favoriteButton) {
        event.stopPropagation();
        const note = getNoteById(favoriteButton.dataset.favoriteId);
        if (!note) return;
        note.favorite = !note.favorite;
        persistNote(note, { toast: note.favorite ? "已加入重点收藏" : "已取消收藏" });
        return;
      }

      const card = event.target.closest("[data-note-id]");
      if (card) {
        openDetailModal(card.dataset.noteId);
      }
    });

    dom.notesGrid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.target.closest("button")) return;
      const card = event.target.closest("[data-note-id]");
      if (card) {
        event.preventDefault();
        openDetailModal(card.dataset.noteId);
      }
    });

    document.getElementById("grid-view").addEventListener("click", () => {
      state.view = "grid";
      localStorage.setItem("zhibu-view", state.view);
      document.getElementById("grid-view").classList.add("is-active");
      document.getElementById("list-view").classList.remove("is-active");
      renderDashboard();
    });

    document.getElementById("list-view").addEventListener("click", () => {
      state.view = "list";
      localStorage.setItem("zhibu-view", state.view);
      document.getElementById("list-view").classList.add("is-active");
      document.getElementById("grid-view").classList.remove("is-active");
      renderDashboard();
    });

    dom.activeFilters.addEventListener("click", (event) => {
      if (event.target.closest("[data-clear-subject]")) {
        state.subject = "";
        if (state.filter === "subject") state.filter = "all";
        renderDashboard();
      }
      if (event.target.closest("[data-clear-search]")) {
        state.search = "";
        dom.searchInput.value = "";
        renderDashboard();
      }
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    ["open-settings", "settings-desktop"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => openSettingsModal());
    });

    document.getElementById("export-data").addEventListener("click", exportLearningData);
    document.getElementById("mobile-menu").addEventListener("click", openSidebar);
    dom.mobileScrim.addEventListener("click", closeSidebar);

    const searchField = document.querySelector(".search-field");
    searchField.addEventListener("click", () => {
      if (window.innerWidth <= 760) {
        searchField.classList.add("is-expanded");
        dom.searchInput.focus();
      }
    });

    dom.searchInput.addEventListener("blur", () => {
      if (window.innerWidth <= 760 && !dom.searchInput.value) {
        searchField.classList.remove("is-expanded");
      }
    });

    dom.modalRoot.addEventListener("click", (event) => {
      if (event.target.classList.contains("modal-backdrop")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchField.classList.add("is-expanded");
        dom.searchInput.focus();
      }
      if (event.key === "Escape") {
        closeModal();
        closeSidebar();
      }
    });
  }

  async function init() {
    setTheme(state.theme);
    setupStaticEvents();
    hydrateIcons(document);

    // Render a useful first screen immediately. IndexedDB data replaces this
    // fallback as soon as the browser is ready.
    state.notes = createSeedNotes();
    renderDashboard();

    try {
      const [notes, attachments, settings] = await Promise.all([
        NotesDB.getAllNotes(),
        NotesDB.getAllAttachments(),
        NotesDB.getSetting("aiConfig", DEFAULT_SETTINGS),
      ]);

      state.notes = notes;
      state.attachments = attachments;
      state.settings = { ...DEFAULT_SETTINGS, ...(settings || {}) };

      if (state.notes.length === 0) {
        state.notes = createSeedNotes();
        await Promise.all(state.notes.map((note) => NotesDB.putNote(note)));
      }

      renderDashboard();
    } catch (error) {
      console.error(error);
      showToast(`本地数据库暂不可用，当前以临时模式浏览：${error.message}`, "error");
    }

    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  function openModal(content) {
    dom.modalRoot.innerHTML = `<div class="modal-backdrop">${content}</div>`;
    document.body.style.overflow = "hidden";
    hydrateIcons(dom.modalRoot);
    const modal = dom.modalRoot.querySelector(".modal");
    const focusTarget = modal?.querySelector("[autofocus], input, textarea, button");
    if (focusTarget) {
      requestAnimationFrame(() => focusTarget.focus());
    }
  }

  function closeModal() {
    if (activePreviewUrl) {
      URL.revokeObjectURL(activePreviewUrl);
      activePreviewUrl = null;
    }
    dom.modalRoot.innerHTML = "";
    document.body.style.overflow = "";
    state.returnNoteId = null;
    state.aiPreview = null;
  }

  function openCreateModal() {
    state.pendingFiles = [];
    state.aiPreview = null;

    const subjects = [...new Set(state.notes.map((note) => note.subject).filter(Boolean))];
    openModal(`
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="create-modal-title">
        <header class="modal-header">
          <div class="modal-title-group">
            <p>NEW LEARNING NOTE</p>
            <h2 id="create-modal-title">新建学习笔记</h2>
          </div>
          <button class="icon-button" type="button" data-close-modal aria-label="关闭">${icon("x")}</button>
        </header>
        <form id="create-note-form">
          <div class="modal-body">
            <div class="form-grid">
              <div class="field full">
                <label for="note-title">笔记标题</label>
                <input class="input" id="note-title" name="title" autofocus placeholder="例如：Transformer 的注意力机制" />
              </div>
              <div class="field">
                <label for="note-subject">所属领域</label>
                <input class="input" id="note-subject" name="subject" list="subject-options" placeholder="例如：AI 基础" />
                <datalist id="subject-options">
                  ${subjects.map((subject) => `<option value="${escapeHTML(subject)}"></option>`).join("")}
                  <option value="AI 基础"></option>
                  <option value="AI 应用"></option>
                  <option value="项目实战"></option>
                  <option value="阅读笔记"></option>
                </datalist>
              </div>
              <div class="field">
                <label for="note-tags">标签</label>
                <input class="input" id="note-tags" name="tags" placeholder="用逗号分隔，如：大模型, RAG" />
              </div>
              <div class="field full">
                <label for="note-body">笔记正文</label>
                <textarea class="textarea" id="note-body" name="body" placeholder="先写下你的理解；如果只导入附件，正文会自动使用提取出的资料内容。"></textarea>
              </div>
            </div>

            <section class="form-section">
              <div class="form-section-title">
                <div>
                  <h3>添加学习资料</h3>
                  <p>支持 Word、PDF、TXT、Markdown 和图片</p>
                </div>
                <span class="small-badge">保存在当前浏览器</span>
              </div>
              <label class="drop-zone" id="drop-zone" for="file-input">
                <input id="file-input" type="file" multiple accept=".doc,.docx,.pdf,.txt,.md,.markdown,.csv,.json,image/*" />
                ${icon("upload")}
                <strong>拖放文件到这里，或点击选择</strong>
                <span>Word / PDF 会自动尝试提取文字；图片可直接预览</span>
              </label>
              <div class="file-staging" id="file-staging"></div>
            </section>

            <section class="form-section">
              <div class="form-section-title">
                <div>
                  <h3>添加学习资料链接</h3>
                  <p>课程、论文、视频或工具页面</p>
                </div>
              </div>
              <div class="inline-form">
                <input class="input" id="resource-title" placeholder="链接名称" />
                <input class="input" id="resource-url" inputmode="url" placeholder="https://..." />
                <button class="button button-secondary" type="button" id="stage-resource">${icon("plus")} 添加</button>
              </div>
              <div class="resource-list" id="staged-resources" style="margin-top:10px"></div>
            </section>
          </div>
          <footer class="modal-footer">
            <button class="button button-secondary" type="button" data-close-modal>取消</button>
            <button class="button button-primary" type="submit" id="create-note-submit">
              ${icon("check")}
              保存笔记
            </button>
          </footer>
        </form>
      </div>
    `);

    const pendingResources = [];
    const fileInput = document.getElementById("file-input");
    const dropZone = document.getElementById("drop-zone");
    const form = document.getElementById("create-note-form");

    dom.modalRoot.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", closeModal);
    });

    fileInput.addEventListener("change", () => {
      stageFiles([...fileInput.files]);
      fileInput.value = "";
    });

    ["dragenter", "dragover"].forEach((eventName) => {
      dropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        dropZone.classList.add("is-dragging");
      });
    });

    ["dragleave", "drop"].forEach((eventName) => {
      dropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        dropZone.classList.remove("is-dragging");
      });
    });

    dropZone.addEventListener("drop", (event) => {
      stageFiles([...event.dataTransfer.files]);
    });

    document.getElementById("file-staging").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-file]");
      if (!button) return;
      state.pendingFiles = state.pendingFiles.filter((item) => item.id !== button.dataset.removeFile);
      renderStagedFiles();
    });

    document.getElementById("stage-resource").addEventListener("click", () => {
      const titleInput = document.getElementById("resource-title");
      const urlInput = document.getElementById("resource-url");
      const url = safeUrl(urlInput.value);
      if (!url) {
        showToast("请输入有效的 http/https 链接。", "error");
        urlInput.focus();
        return;
      }
      pendingResources.push({
        id: uid("res"),
        title: titleInput.value.trim() || new URL(url).hostname,
        url,
        description: "",
      });
      titleInput.value = "";
      urlInput.value = "";
      renderStagedResources(pendingResources);
      titleInput.focus();
    });

    document.getElementById("staged-resources").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-resource]");
      if (!button) return;
      const index = pendingResources.findIndex((item) => item.id === button.dataset.removeResource);
      if (index >= 0) pendingResources.splice(index, 1);
      renderStagedResources(pendingResources);
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submit = document.getElementById("create-note-submit");
      const title = document.getElementById("note-title").value.trim();
      const subject = document.getElementById("note-subject").value.trim() || "未分类";
      const tags = parseTags(document.getElementById("note-tags").value);
      let body = document.getElementById("note-body").value.trim();

      if (!title && state.pendingFiles.length === 0 && !body) {
        showToast("请至少填写标题、正文，或添加一份资料。", "error");
        document.getElementById("note-title").focus();
        return;
      }

      submit.disabled = true;
      submit.innerHTML = `${icon("refresh")} 正在保存…`;
      hydrateIcons(submit);

      try {
        if (state.pendingFiles.some((item) => item.promise)) {
          await Promise.allSettled(state.pendingFiles.map((item) => item.promise).filter(Boolean));
        }

        const extractedTexts = state.pendingFiles
          .map((item) => item.extractedText)
          .filter(Boolean);
        if (!body && extractedTexts.length) {
          body = extractedTexts.join("\n\n");
        }

        const firstFile = state.pendingFiles[0]?.file;
        const fallbackTitle = firstFile
          ? firstFile.name.replace(/\.[^.]+$/, "")
          : "未命名学习笔记";
        const now = nowISO();
        const note = {
          id: uid("note"),
          title: title || fallbackTitle,
          subject,
          tags,
          body,
          favorite: false,
          displayMode: "zh",
          translation: null,
          supplements: [],
          resources: pendingResources,
          createdAt: now,
          updatedAt: now,
        };

        await NotesDB.putNote(note);
        state.notes.push(note);

        const savedAttachments = [];
        for (const pending of state.pendingFiles) {
          const attachment = {
            id: pending.id,
            noteId: note.id,
            name: pending.file.name,
            type: pending.file.type || "application/octet-stream",
            size: pending.file.size,
            blob: pending.file,
            extractedText: pending.extractedText || "",
            createdAt: now,
          };
          await NotesDB.putAttachment(attachment);
          savedAttachments.push(attachment);
        }

        state.attachments.push(...savedAttachments);
        state.pendingFiles = [];
        renderDashboard();
        closeModal();
        showToast("笔记已保存。");
        openDetailModal(note.id);
      } catch (error) {
        console.error(error);
        submit.disabled = false;
        submit.innerHTML = `${icon("check")} 保存笔记`;
        hydrateIcons(submit);
        showToast(
          error.name === "QuotaExceededError"
            ? "浏览器存储空间不足，请移除部分大文件后重试。"
            : `保存失败：${error.message}`,
          "error",
        );
      }
    });
  }

  function stageFiles(files) {
    const existing = new Set(state.pendingFiles.map((item) => `${item.file.name}-${item.file.size}`));
    const accepted = files.filter((file) => {
      const key = `${file.name}-${file.size}`;
      if (!file.size || existing.has(key)) return false;
      existing.add(key);
      return true;
    });

    accepted.forEach((file) => {
      if (file.size > 60 * 1024 * 1024) {
        showToast(`${file.name} 较大，保存和读取可能需要一些时间。`);
      }
      const item = {
        id: uid("file"),
        file,
        extractedText: "",
        status: "pending",
      };
      item.promise = extractTextSafely(file)
        .then((text) => {
          item.extractedText = text || "";
          item.status = text ? "ready" : "stored";
        })
        .catch((error) => {
          console.warn("文件文字提取失败", file.name, error);
          item.status = "stored";
        });
      state.pendingFiles.push(item);
    });

    renderStagedFiles();
  }

  function renderStagedFiles() {
    const container = document.getElementById("file-staging");
    if (!container) return;
    container.innerHTML = state.pendingFiles
      .map((item) => {
        const meta = fileMeta(item.file.name, item.file.type);
        let statusText = "已准备保存";
        if (item.status === "pending") statusText = "正在提取正文…";
        if (item.status === "ready") statusText = `已提取 ${item.extractedText.length.toLocaleString("zh-CN")} 字`;
        if (item.status === "stored") statusText = "将保存原文件";
        return `
          <div class="staged-file">
            <span class="file-type-icon" style="--file-color:${meta.color};--file-bg:${meta.background}">
              ${icon(meta.icon)}
            </span>
            <div>
              <strong title="${escapeHTML(item.file.name)}">${escapeHTML(item.file.name)}</strong>
              <small>${meta.label} · ${formatBytes(item.file.size)} · ${statusText}</small>
            </div>
            <button class="staged-remove" type="button" data-remove-file="${escapeHTML(item.id)}" aria-label="移除 ${escapeHTML(item.file.name)}">
              ${icon("x")}
            </button>
          </div>
        `;
      })
      .join("");
  }

  function renderStagedResources(resources) {
    const container = document.getElementById("staged-resources");
    if (!container) return;
    container.innerHTML = resources
      .map(
        (resource) => `
        <div class="resource-card">
          <span class="resource-icon">${icon("link")}</span>
          <span class="resource-copy">
            <strong>${escapeHTML(resource.title)}</strong>
            <small>${escapeHTML(resource.url)}</small>
          </span>
          <button class="resource-delete" type="button" data-remove-resource="${escapeHTML(resource.id)}" aria-label="移除链接">
            ${icon("x")}
          </button>
        </div>
      `,
      )
      .join("");
  }

  const loadedScripts = new Map();

  function loadScript(url) {
    if (loadedScripts.has(url)) return loadedScripts.get(url);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("无法加载文档解析组件，请检查网络连接"));
      document.head.appendChild(script);
    });
    loadedScripts.set(url, promise);
    return promise;
  }

  async function extractTextSafely(file) {
    const kind = getFileKind(file.name, file.type);
    const extension = file.name.split(".").pop()?.toLowerCase() || "";

    try {
      if (kind === "text") {
        return (await file.text()).trim();
      }

      if (kind === "doc" && ["docx", "rtf"].includes(extension)) {
        await loadScript("https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js");
        if (!window.mammoth) throw new Error("Word 解析组件未就绪");
        const result = await window.mammoth.extractRawText({
          arrayBuffer: await file.arrayBuffer(),
        });
        return String(result.value || "").trim();
      }

      if (kind === "pdf") {
        await loadScript("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js");
        if (!window.pdfjsLib) throw new Error("PDF 解析组件未就绪");
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
        const pdf = await window.pdfjsLib.getDocument({
          data: new Uint8Array(await file.arrayBuffer()),
        }).promise;
        const pages = [];
        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          const page = await pdf.getPage(pageNumber);
          const content = await page.getTextContent();
          const text = content.items
            .map((item) => ("str" in item ? item.str : ""))
            .join(" ")
            .replace(/\s+/g, " ")
            .trim();
          pages.push(text ? `第 ${pageNumber} 页\n${text}` : "");
        }
        return pages.filter(Boolean).join("\n\n");
      }
    } catch (error) {
      console.warn(error);
      return "";
    }

    return "";
  }

  async function openDetailModal(noteId) {
    const note = getNoteById(noteId);
    if (!note) {
      showToast("这篇笔记不存在或已被删除。", "error");
      return;
    }

    let attachments = getAttachments(noteId);
    try {
      attachments = await NotesDB.getAttachmentsByNote(noteId);
      state.attachments = [
        ...state.attachments.filter((item) => item.noteId !== noteId),
        ...attachments,
      ];
    } catch (error) {
      console.warn(error);
    }

    if (state.aiPreview?.noteId !== noteId) {
      state.aiPreview = null;
    }

    const palette = subjectPalette(note.subject);
    const displayMode = getDisplayMode(note);
    const translationReady = hasTranslation(note);
    const translatedTitle = translationReady ? note.translation.title || "" : "";
    const titleMarkup =
      displayMode === "en" && translatedTitle
        ? `
          <input class="detail-title-input" id="detail-title" value="${escapeHTML(note.title)}"
            aria-label="中文原标题" hidden />
          <h2 class="translated-title is-primary">${escapeHTML(translatedTitle)}</h2>
        `
        : `
          <input class="detail-title-input" id="detail-title" value="${escapeHTML(note.title)}" aria-label="笔记标题" />
          ${
            displayMode === "bilingual" && translatedTitle
              ? `<h2 class="translated-title">${escapeHTML(translatedTitle)}</h2>`
              : ""
          }
        `;
    const bodyMarkup =
      displayMode !== "zh" && !translationReady
        ? `
          <div class="translation-empty">
            <span>${icon("languages")}</span>
            <h3>生成英文翻译，开始双语学习</h3>
            <p>AI 会逐段翻译正文，并整理关键词与复述提示。译文生成后会保存在这篇笔记中。</p>
            <button class="button button-soft" type="button" id="translate-note-now">
              ${icon("sparkles")} ${isAIConfigured() ? "AI 生成翻译" : "配置 AI 后翻译"}
            </button>
          </div>
        `
        : renderNoteBodyContent(note);
    openModal(`
      <div class="modal modal-detail" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
        <header class="modal-header">
          <div class="modal-title-group">
            <p>LEARNING NOTE</p>
            <h2 id="detail-modal-title">${escapeHTML(note.subject || "未分类")} · 笔记详情</h2>
          </div>
          <div class="modal-header-actions">
            <button class="button button-secondary" type="button" id="detail-download-note">
              ${icon("download")}
              <span>导出 Markdown</span>
            </button>
            <button class="icon-button" type="button" id="detail-close" aria-label="关闭">${icon("x")}</button>
          </div>
        </header>
        <div class="detail-layout">
          <main class="detail-main">
            ${titleMarkup}
            <div class="detail-meta">
              <span class="subject-pill" style="--accent-ink:${palette.ink};--accent-soft:${palette.soft}">
                ${escapeHTML(note.subject || "未分类")}
              </span>
              <span>最后更新于 ${fullDate(note.updatedAt)}</span>
              <span class="detail-meta-separator"></span>
              <button class="text-button" style="min-height:auto;padding:0;color:var(--ink-faint)" type="button" id="detail-edit-info">
                ${icon("edit")} 编辑分类与标签
              </button>
            </div>

            <div class="language-toolbar">
              <div class="language-toolbar-copy">
                <span>${icon("languages")}</span>
                <div>
                  <strong>阅读语言</strong>
                  <small>${translationReady ? "AI 译文已缓存，可随时切换" : "双语与英文模式由 AI 生成"}</small>
                </div>
              </div>
              <div class="language-switch" role="group" aria-label="选择笔记阅读语言">
                <button class="${displayMode === "zh" ? "is-active" : ""}" type="button" data-note-language="zh">中文</button>
                <button class="${displayMode === "bilingual" ? "is-active" : ""}" type="button" data-note-language="bilingual">中英双语</button>
                <button class="${displayMode === "en" ? "is-active" : ""}" type="button" data-note-language="en">English</button>
              </div>
              ${
                translationReady
                  ? `<button class="language-refresh" type="button" id="translation-refresh" title="重新生成翻译" aria-label="重新生成翻译">${icon("refresh")}</button>`
                  : ""
              }
            </div>

            <div class="form-grid" id="detail-info-editor" hidden style="margin:-10px 0 22px">
              <div class="field">
                <label for="detail-subject">所属领域</label>
                <input class="input" id="detail-subject" value="${escapeHTML(note.subject || "")}" list="detail-subject-options" />
                <datalist id="detail-subject-options">
                  ${[...new Set(state.notes.map((item) => item.subject).filter(Boolean))]
                    .map((subject) => `<option value="${escapeHTML(subject)}"></option>`)
                    .join("")}
                </datalist>
              </div>
              <div class="field">
                <label for="detail-tags">标签</label>
                <input class="input" id="detail-tags" value="${escapeHTML((note.tags || []).join(", "))}" />
              </div>
              <div class="field full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:8px">
                <button class="button button-secondary" type="button" id="detail-info-cancel">取消</button>
                <button class="button button-soft" type="button" id="detail-info-save">${icon("check")} 保存信息</button>
              </div>
            </div>

            <section class="content-section">
              <div class="content-section-head">
                <h3>${icon(displayMode === "bilingual" ? "languages" : "edit")} ${displayMode === "bilingual" ? "双语对照" : displayMode === "en" ? "English Reading" : "笔记正文"}</h3>
                <div class="section-actions">
                  <button class="button button-secondary" type="button" id="detail-edit-body">
                    ${displayMode === "zh" ? "编辑正文" : "编辑中文原文"}
                  </button>
                </div>
              </div>
              <div class="note-body ${displayMode === "bilingual" ? "is-bilingual" : displayMode === "en" ? "is-english" : ""}"
                id="detail-body-view">${bodyMarkup}</div>
              <textarea class="textarea body-editor" id="detail-body-editor" hidden>${escapeHTML(note.body || "")}</textarea>
              <div class="editor-actions" id="detail-body-actions" hidden>
                <button class="button button-secondary" type="button" id="detail-body-cancel">取消</button>
                <button class="button button-primary" type="button" id="detail-body-save">${icon("save")} 保存正文</button>
              </div>
              ${renderTranslationStudy(note)}
            </section>

            <section class="content-section">
              <div class="content-section-head">
                <h3>${icon("paperclip")} 学习资料 <span class="small-badge">${attachments.length}</span></h3>
              </div>
              <div class="attachment-list" id="detail-attachments">
                ${
                  attachments.length
                    ? attachments.map(renderAttachmentRow).join("")
                    : '<div class="empty-mini">还没有附件。你可以在新建笔记时导入 Word、PDF、文本或图片。</div>'
                }
              </div>
            </section>

            <section class="content-section">
              <div class="content-section-head">
                <h3>${icon("sparkles")} 内容补充 <span class="small-badge">${note.supplements?.length || 0}</span></h3>
              </div>
              <div class="supplement-composer">
                <textarea class="textarea" id="manual-supplement" placeholder="补充你的理解、疑问、案例或复习提示…"></textarea>
                <footer>
                  <button class="button button-soft" type="button" id="add-manual-supplement">
                    ${icon("plus")} 加入补充
                  </button>
                </footer>
              </div>
              <div class="supplements-list">
                ${
                  note.supplements?.length
                    ? note.supplements.map(renderSupplement).join("")
                    : '<div class="empty-mini">还没有补充内容。可以手动记录思考，也可以用右侧 AI 助手生成延伸知识点。</div>'
                }
              </div>
            </section>

            <section class="content-section" style="display:flex;justify-content:space-between;gap:12px;align-items:center">
              <span style="color:var(--ink-faint);font-size:9px">创建于 ${fullDate(note.createdAt)}</span>
              <button class="button button-secondary" type="button" id="detail-delete-note" style="color:#b94a3e">
                ${icon("trash")} 删除笔记
              </button>
            </section>
          </main>

          <aside class="detail-side">
            <section class="side-card ai-card">
              <div class="ai-card-head">
                <span class="ai-orb">${icon("sparkles")}</span>
                <h3>AI 学习搭档</h3>
              </div>
              <p>基于当前笔记与已提取的附件正文，生成能帮助你继续思考的学习补充。</p>
              <label for="ai-mode" class="sr-only">AI 补充方式</label>
              <select class="select" id="ai-mode">
                <option value="concept">概念深挖：解释原理与关键词</option>
                <option value="extend">知识延伸：补充关联知识</option>
                <option value="quiz">学习检查：生成问题与答案</option>
                <option value="project">项目应用：给出实践建议</option>
              </select>
              <button class="button" type="button" id="ai-generate" ${isAIConfigured() ? "" : 'data-needs-config="true"'}>
                ${icon("sparkles")}
                ${isAIConfigured() ? "生成补充内容" : "配置 AI 后生成"}
              </button>
              <div class="ai-status" style="${isAIConfigured() ? "--ai-status:#8dbe9a" : ""}">
                ${isAIConfigured() ? `已配置：${escapeHTML(state.settings.model || "本地模型")}` : "尚未配置 AI 接口"}
              </div>
              <div id="ai-result-target">${renderAIResult(state.aiPreview)}</div>
            </section>

            <section class="side-card" style="margin-top:14px">
              <div class="side-card-title">
                <h3>${icon("link")} 学习资料链接</h3>
                <button type="button" id="show-resource-form">${icon("plus")} 添加</button>
              </div>
              <div class="resource-list">
                ${
                  note.resources?.length
                    ? note.resources.map(renderResource).join("")
                    : '<div class="empty-mini">还没有延伸链接。添加论文、课程、视频或工具页面，随时回到原始资料。</div>'
                }
              </div>
              <form id="resource-form" hidden style="display:grid;gap:8px;margin-top:12px">
                <input class="input" id="detail-resource-title" placeholder="链接名称" />
                <input class="input" id="detail-resource-url" inputmode="url" placeholder="https://..." />
                <div style="display:flex;justify-content:flex-end;gap:7px">
                  <button class="button button-secondary" type="button" id="resource-cancel" style="min-height:32px;font-size:9px">取消</button>
                  <button class="button button-soft" type="submit" style="min-height:32px;font-size:9px">${icon("plus")} 保存链接</button>
                </div>
              </form>
            </section>

            <section class="side-card" style="margin-top:14px">
              <div class="side-card-title">
                <h3>${icon("notebook")} 笔记概览</h3>
              </div>
              <div class="resource-list">
                <div class="resource-card" style="cursor:default">
                  <span class="resource-icon">${icon("file")}</span>
                  <span class="resource-copy"><strong>${(note.body || "").length.toLocaleString("zh-CN")} 字</strong><small>正文长度</small></span>
                  <span></span>
                </div>
                <div class="resource-card" style="cursor:default">
                  <span class="resource-icon">${icon("paperclip")}</span>
                  <span class="resource-copy"><strong>${attachments.length} 份资料</strong><small>${formatBytes(attachments.reduce((sum, item) => sum + (item.size || 0), 0))}</small></span>
                  <span></span>
                </div>
                <div class="resource-card" style="cursor:default">
                  <span class="resource-icon">${icon("sparkles")}</span>
                  <span class="resource-copy"><strong>${(note.supplements || []).filter((item) => item.type === "ai").length} 条 AI 补充</strong><small>${(note.supplements || []).filter((item) => item.type === "manual").length} 条个人思考</small></span>
                  <span></span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    `);

    bindDetailEvents(note, attachments);
  }

  async function previewAttachment(noteId, attachmentId) {
    const attachment =
      state.attachments.find((item) => item.id === attachmentId) ||
      (await NotesDB.getAttachmentsByNote(noteId)).find((item) => item.id === attachmentId);

    if (!attachment) {
      showToast("找不到这份资料。", "error");
      return;
    }

    const meta = fileMeta(attachment.name, attachment.type);
    const kind = getFileKind(attachment.name, attachment.type);
    let content = "";

    if (activePreviewUrl) {
      URL.revokeObjectURL(activePreviewUrl);
      activePreviewUrl = null;
    }

    if (kind === "image") {
      activePreviewUrl = URL.createObjectURL(attachment.blob);
      content = `<div class="preview-body" style="display:grid;padding:18px"><img src="${activePreviewUrl}" alt="${escapeHTML(attachment.name)}" /></div>`;
    } else if (kind === "pdf") {
      activePreviewUrl = URL.createObjectURL(
        new Blob([attachment.blob], { type: "application/pdf" }),
      );
      content = `<div class="preview-body"><iframe src="${activePreviewUrl}" title="${escapeHTML(attachment.name)}"></iframe></div>`;
    } else if (
      attachment.extractedText ||
      ["text", "doc"].includes(kind)
    ) {
      let text = attachment.extractedText;
      if (!text && kind === "doc") {
        const file = new File([attachment.blob], attachment.name, { type: attachment.type });
        text = await extractTextSafely(file);
        if (text) {
          attachment.extractedText = text;
          await NotesDB.putAttachment(attachment);
          showToast("已从 Word 文档提取正文。");
        }
      }
      content = text
        ? `<div class="preview-body"><div class="preview-text">${escapeHTML(text)}</div></div>`
        : renderPreviewUnavailable(attachment);
    } else {
      content = renderPreviewUnavailable(attachment);
    }

    openModal(`
      <div class="modal modal-preview" role="dialog" aria-modal="true" aria-labelledby="preview-title">
        <header class="modal-header">
          <div class="modal-title-group">
            <p>${meta.label} · ${formatBytes(attachment.size)}</p>
            <h2 id="preview-title">${escapeHTML(attachment.name)}</h2>
          </div>
          <div class="modal-header-actions">
            <button class="button button-secondary" type="button" id="preview-download">
              ${icon("download")}
              <span>下载原文件</span>
            </button>
            <button class="icon-button" type="button" id="preview-close" aria-label="关闭">${icon("x")}</button>
          </div>
        </header>
        ${content}
      </div>
    `);
    document.getElementById("preview-close").addEventListener("click", () => openDetailModal(noteId));
    document.getElementById("preview-download").addEventListener("click", () => {
      downloadAttachment(attachment.id);
    });
    document.getElementById("preview-download-inline")?.addEventListener("click", () => {
      downloadAttachment(attachment.id);
    });
  }

  function renderPreviewUnavailable(attachment) {
    const meta = fileMeta(attachment.name, attachment.type);
    return `
      <div class="preview-body">
        <div class="preview-unavailable">
          ${icon(meta.icon)}
          <h3>暂时无法在页面中预览</h3>
          <p>${escapeHTML(attachment.name)} 已安全保存在当前浏览器。你可以下载原文件，在本地应用里打开。</p>
          <button class="button button-primary" type="button" id="preview-download-inline">
            ${icon("download")} 下载原文件
          </button>
        </div>
      </div>
    `;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadAttachment(attachmentId) {
    const attachment = state.attachments.find((item) => item.id === attachmentId);
    if (!attachment) {
      showToast("找不到这份资料。", "error");
      return;
    }
    downloadBlob(attachment.blob, attachment.name);
  }

  function downloadNoteMarkdown(note) {
    const attachments = getAttachments(note.id);
    const translation = hasTranslation(note) ? note.translation : null;
    const lines = [
      `# ${note.title}`,
      "",
      `- 领域：${note.subject || "未分类"}`,
      `- 标签：${(note.tags || []).join("、") || "无"}`,
      `- 创建时间：${fullDate(note.createdAt)}`,
      `- 更新时间：${fullDate(note.updatedAt)}`,
      "",
      "## 笔记正文",
      "",
      note.body || "（暂无正文）",
      "",
      ...(translation
        ? [
            "## English Translation",
            "",
            `### ${translation.title || note.title}`,
            "",
            ...(translation.paragraphs || []).flatMap((paragraph) => [
              paragraph.source || "",
              "",
              paragraph.target || "",
              "",
            ]),
            ...((translation.keyTerms || []).length
              ? [
                  "### Key Terms",
                  "",
                  ...(translation.keyTerms || []).map(
                    (term) => `- **${term.en}**（${term.zh}）：${term.explanation}`,
                  ),
                  "",
                ]
              : []),
            ...(translation.studyTip
              ? ["### Study Tip", "", translation.studyTip, ""]
              : []),
          ]
        : []),
      "## 学习资料",
      "",
      ...(attachments.length
        ? attachments.map((item) => `- ${item.name}（${formatBytes(item.size)}）`)
        : ["- 无"]),
      "",
      "## 学习链接",
      "",
      ...((note.resources || []).length
        ? note.resources.map((item) => `- [${item.title}](${item.url})`)
        : ["- 无"]),
      "",
      "## 内容补充",
      "",
      ...((note.supplements || []).length
        ? note.supplements.flatMap((item) => [
            `### ${item.type === "ai" ? "AI 延伸" : "个人思考"} · ${fullDate(item.createdAt)}`,
            "",
            item.content,
            "",
          ])
        : ["暂无。"]),
    ];
    const safeName = (note.title || "学习笔记").replace(/[\\/:*?"<>|]/g, "-");
    downloadBlob(new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" }), `${safeName}.md`);
  }

  function exportLearningData() {
    const data = {
      app: "知补 AI 学习笔记",
      version: 1,
      exportedAt: nowISO(),
      notes: state.notes.map((note) => ({
        ...note,
        attachments: getAttachments(note.id).map((attachment) => ({
          id: attachment.id,
          name: attachment.name,
          type: attachment.type,
          size: attachment.size,
          extractedText: attachment.extractedText || "",
          createdAt: attachment.createdAt,
        })),
      })),
    };
    downloadBlob(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" }),
      `知补学习数据-${new Date().toISOString().slice(0, 10)}.json`,
    );
    showToast("学习数据已导出；附件原文件请分别下载。");
  }

  function confirmAction({ title, message, confirmLabel = "确认", onConfirm }) {
    const layer = document.createElement("div");
    layer.className = "modal-backdrop";
    layer.style.zIndex = "130";
    layer.innerHTML = `
      <div class="modal modal-confirm" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
        <header class="modal-header">
          <div class="modal-title-group">
            <p>PLEASE CONFIRM</p>
            <h2 id="confirm-title">${escapeHTML(title)}</h2>
          </div>
          <button class="icon-button" type="button" data-confirm-cancel aria-label="关闭">${icon("x")}</button>
        </header>
        <div class="modal-body">
          <p style="margin:0;color:var(--ink-soft);font-size:12px;line-height:1.8">${escapeHTML(message)}</p>
        </div>
        <footer class="modal-footer">
          <button class="button button-secondary" type="button" data-confirm-cancel>取消</button>
          <button class="button button-danger" type="button" data-confirm-ok>${escapeHTML(confirmLabel)}</button>
        </footer>
      </div>
    `;
    dom.modalRoot.appendChild(layer);
    const remove = () => layer.remove();
    layer.querySelectorAll("[data-confirm-cancel]").forEach((button) =>
      button.addEventListener("click", remove),
    );
    layer.addEventListener("click", (event) => {
      event.stopPropagation();
      if (event.target === layer) remove();
    });
    layer.querySelector("[data-confirm-ok]").addEventListener("click", async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await onConfirm();
        remove();
      } catch (error) {
        console.error(error);
        button.disabled = false;
        showToast(`操作失败：${error.message}`, "error");
      }
    });
  }

  function isAIConfigured() {
    if (!state.settings.endpoint || !state.settings.model) return false;
    if (state.settings.provider === "ollama") return true;
    return Boolean(state.settings.apiKey);
  }

  function openSettingsModal({ returnNoteId = null } = {}) {
    state.returnNoteId = returnNoteId || null;
    const settings = state.settings;
    const isOllama = settings.provider === "ollama";

    openModal(`
      <div class="modal modal-settings" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <header class="modal-header">
          <div class="modal-title-group">
            <p>AI CONNECTION</p>
            <h2 id="settings-title">设置 AI 接口</h2>
          </div>
          <button class="icon-button" type="button" id="settings-close" aria-label="关闭">${icon("x")}</button>
        </header>
        <form id="settings-form">
          <div class="modal-body">
            <div class="settings-group">
              <h3>连接方式</h3>
              <div class="segmented" role="group" aria-label="AI 接口类型">
                <button type="button" data-provider="openai" class="${!isOllama ? "is-active" : ""}">
                  OpenAI 兼容接口
                </button>
                <button type="button" data-provider="ollama" class="${isOllama ? "is-active" : ""}">
                  Ollama 本地模型
                </button>
              </div>
              <p>兼容 OpenAI Chat Completions 协议的服务均可使用，例如 OpenAI、兼容云服务或本地代理。</p>
            </div>

            <div class="settings-group">
              <div class="field full">
                <label for="settings-endpoint">接口地址</label>
                <input class="input" id="settings-endpoint" type="url" value="${escapeHTML(settings.endpoint || "")}"
                  placeholder="https://api.openai.com/v1/chat/completions" />
                <small>填写完整的 Chat Completions 地址；Ollama 默认使用 /api/chat。</small>
              </div>
              <div class="field full">
                <label for="settings-model">模型名称</label>
                <input class="input" id="settings-model" value="${escapeHTML(settings.model || "")}" placeholder="gpt-4.1-mini" />
              </div>
              <div class="field full" id="api-key-field" ${isOllama ? "hidden" : ""}>
                <label for="settings-api-key">API Key</label>
                <input class="input" id="settings-api-key" type="password" autocomplete="off"
                  value="${escapeHTML(settings.apiKey || "")}" placeholder="sk-..." />
                <small>密钥只保存在当前浏览器的 IndexedDB 中，不会写入项目文件。</small>
              </div>
            </div>

            <div class="settings-group">
              <div class="notice-box">
                ${icon("alert")}
                <span>这是纯前端项目，请求会直接从浏览器发送到你配置的接口。请仅在可信设备上保存密钥；公开网站使用 API Key 存在泄露风险，正式产品建议接入自己的后端代理。</span>
              </div>
            </div>
          </div>
          <footer class="modal-footer">
            <button class="button button-secondary" type="button" id="settings-cancel">取消</button>
            <button class="button button-primary" type="submit">${icon("check")} 保存设置</button>
          </footer>
        </form>
      </div>
    `);

    let provider = isOllama ? "ollama" : "openai";
    const endpointInput = document.getElementById("settings-endpoint");
    const modelInput = document.getElementById("settings-model");
    const keyField = document.getElementById("api-key-field");

    dom.modalRoot.querySelectorAll("[data-provider]").forEach((button) => {
      button.addEventListener("click", () => {
        provider = button.dataset.provider;
        dom.modalRoot.querySelectorAll("[data-provider]").forEach((item) => {
          item.classList.toggle("is-active", item.dataset.provider === provider);
        });
        keyField.hidden = provider === "ollama";
        if (provider === "ollama") {
          if (!endpointInput.value || endpointInput.value.includes("api.openai.com")) {
            endpointInput.value = "http://127.0.0.1:11434/api/chat";
          }
          if (!modelInput.value || modelInput.value.includes("gpt-")) {
            modelInput.value = "qwen3:8b";
          }
        } else {
          if (!endpointInput.value || endpointInput.value.includes("11434")) {
            endpointInput.value = "https://api.openai.com/v1/chat/completions";
          }
          if (!modelInput.value || !modelInput.value.includes("gpt-")) {
            modelInput.value = "gpt-4.1-mini";
          }
        }
      });
    });

    const finish = () => {
      const returnId = state.returnNoteId;
      closeModal();
      if (returnId && getNoteById(returnId)) {
        openDetailModal(returnId);
      }
    };

    document.getElementById("settings-close").addEventListener("click", finish);
    document.getElementById("settings-cancel").addEventListener("click", finish);
    document.getElementById("settings-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const endpoint = safeUrl(endpointInput.value);
      if (!endpoint) {
        showToast("请输入有效的接口地址。", "error");
        endpointInput.focus();
        return;
      }
      if (!modelInput.value.trim()) {
        showToast("请填写模型名称。", "error");
        modelInput.focus();
        return;
      }
      state.settings = {
        ...state.settings,
        provider,
        endpoint,
        model: modelInput.value.trim(),
        apiKey: provider === "openai" ? document.getElementById("settings-api-key").value.trim() : "",
      };
      await NotesDB.setSetting("aiConfig", state.settings);
      showToast("AI 接口设置已保存。");
      finish();
    });
  }

  function buildAIPrompt(note, mode) {
    const instructions = {
      concept:
        "请解释这篇笔记中的核心概念、关键词和底层逻辑。指出容易混淆的地方，并给出一个直观类比。",
      extend:
        "请在这篇笔记的基础上补充关联知识、进阶观点和可能的知识盲区，帮助我建立知识连接。",
      quiz:
        "请生成 3-5 个由浅入深的学习检查问题，并给出简短答案或评分要点。",
      project:
        "请提出可执行的项目应用建议，包括一个小实验、实施步骤和验证方式。",
    };
    const attachmentText = getAttachments(note.id)
      .map((item) => item.extractedText)
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 9000);

    return [
      "你是一位严谨、善于启发的 AI 学习导师。你的任务不是替学生重写整篇笔记，而是提供有价值的补充。",
      "请使用中文，结构清晰，避免空泛套话，不要虚构事实。",
      "输出 250-500 字，使用小标题或编号，便于直接加入学习笔记。",
      "",
      `补充任务：${instructions[mode] || instructions.concept}`,
      "",
      `笔记标题：${note.title}`,
      `所属领域：${note.subject || "未分类"}`,
      `标签：${(note.tags || []).join("、") || "无"}`,
      "",
      "笔记正文：",
      (note.body || "（暂无正文）").slice(0, 11000),
      attachmentText ? `\n附件提取正文：\n${attachmentText}` : "",
    ].join("\n");
  }

  async function generateAISupplement(note) {
    const button = document.getElementById("ai-generate");
    const mode = document.getElementById("ai-mode").value;
    const target = document.getElementById("ai-result-target");
    const status = button.parentElement.querySelector(".ai-status");
    const originalButton = button.innerHTML;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    button.disabled = true;
    button.innerHTML = `${icon("sparkles")} 正在思考…`;
    status.textContent = "正在读取笔记并生成补充内容";
    status.style.setProperty("--ai-status", "#f0b973");
    target.innerHTML =
      '<div class="ai-loading"><span class="loading-dots"><i></i><i></i><i></i></span>正在生成，较长内容可能需要几十秒</div>';

    try {
      const prompt = buildAIPrompt(note, mode);
      let text = "";

      if (state.settings.provider === "ollama") {
        const response = await fetch(state.settings.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: state.settings.model,
            messages: [
              { role: "system", content: "你是一位严谨的中文 AI 学习导师。" },
              { role: "user", content: prompt },
            ],
            stream: false,
            options: { temperature: state.settings.temperature ?? 0.5 },
          }),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`接口返回 ${response.status}：${truncate(await response.text(), 160)}`);
        }
        const data = await response.json();
        text = data.message?.content || data.response || "";
      } else {
        const response = await fetch(state.settings.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.settings.apiKey}`,
          },
          body: JSON.stringify({
            model: state.settings.model,
            messages: [
              { role: "system", content: "你是一位严谨、善于启发的中文 AI 学习导师。" },
              { role: "user", content: prompt },
            ],
            temperature: state.settings.temperature ?? 0.5,
            stream: false,
          }),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`接口返回 ${response.status}：${truncate(await response.text(), 160)}`);
        }
        const data = await response.json();
        text =
          data.choices?.[0]?.message?.content ||
          data.choices?.[0]?.text ||
          data.output_text ||
          "";
      }

      text = String(text).trim();
      if (!text) throw new Error("接口没有返回文本内容");

      state.aiPreview = { noteId: note.id, text, mode, createdAt: nowISO() };
      target.innerHTML = renderAIResult(state.aiPreview);
      hydrateIcons(target);
      document.getElementById("ai-add-result").addEventListener("click", () => addAIPreviewToNote(note));
      status.textContent = `已由 ${state.settings.model} 生成，确认后加入笔记`;
      status.style.setProperty("--ai-status", "#8dbe9a");
    } catch (error) {
      console.error(error);
      const message =
        error.name === "AbortError"
          ? "请求超时，请检查接口状态后重试。"
          : error.message.includes("Failed to fetch")
            ? "无法连接接口。请检查地址、网络和 CORS 设置。"
            : error.message;
      target.innerHTML = `
        <div class="ai-result">
          <header><strong>生成失败</strong></header>
          <p style="color:var(--ink-soft);font-size:9px;line-height:1.65;margin:0">${escapeHTML(message)}</p>
        </div>
      `;
      status.textContent = "生成失败，可检查设置后重试";
      status.style.setProperty("--ai-status", "#e67b68");
      showToast(message, "error");
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.innerHTML = originalButton;
      hydrateIcons(button);
    }
  }

  async function addAIPreviewToNote(note) {
    if (!state.aiPreview?.text) return;
    note.supplements = note.supplements || [];
    note.supplements.unshift({
      id: uid("sup"),
      type: "ai",
      content: state.aiPreview.text,
      createdAt: nowISO(),
    });
    await persistNote(note, { rerender: false });
    state.aiPreview = null;
    showToast("AI 补充内容已加入笔记。");
    openDetailModal(note.id);
  }

  async function changeReadingLanguage(note, mode) {
    const nextMode = ["zh", "bilingual", "en"].includes(mode) ? mode : "zh";
    note.displayMode = nextMode;
    await persistNote(note, { rerender: false });
    await openDetailModal(note.id);

    if (nextMode === "zh" || hasTranslation(note)) return;
    if (!isAIConfigured()) {
      showToast("配置 AI 接口后，即可生成双语翻译和英文学习内容。");
      return;
    }
    generateNoteTranslation(note, nextMode);
  }

  function buildTranslationPrompt(note) {
    const body = (note.body || "").trim().slice(0, 12000);
    return [
      "Translate the following Chinese AI-learning note into natural, accurate academic English for a Chinese learner.",
      "Return valid JSON only. Do not wrap it in Markdown fences and do not add commentary.",
      'JSON schema: {"title":"English title","paragraphs":[{"source":"original Chinese paragraph","target":"English translation"}],"keyTerms":[{"en":"English term","zh":"Chinese term","explanation":"Concise English explanation"}],"studyTip":"One actionable study tip in English"}',
      "Preserve every meaningful paragraph and keep the source field exactly as supplied.",
      "Create 3-6 genuinely useful key terms from this note.",
      "",
      `Chinese title: ${note.title}`,
      "Chinese body:",
      body || "(The note has no body yet. Translate the title and create a useful study prompt.)",
    ].join("\n");
  }

  async function requestAIText(prompt, systemPrompt) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    try {
      let response;
      if (state.settings.provider === "ollama") {
        response = await fetch(state.settings.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: state.settings.model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: prompt },
            ],
            stream: false,
            options: { temperature: 0.2 },
          }),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`接口返回 ${response.status}：${truncate(await response.text(), 180)}`);
        }
        const data = await response.json();
        return String(data.message?.content || data.response || "").trim();
      }

      response = await fetch(state.settings.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.settings.apiKey}`,
        },
        body: JSON.stringify({
          model: state.settings.model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          temperature: 0.2,
          stream: false,
        }),
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`接口返回 ${response.status}：${truncate(await response.text(), 180)}`);
      }
      const data = await response.json();
      return String(
        data.choices?.[0]?.message?.content ||
          data.choices?.[0]?.text ||
          data.output_text ||
          "",
      ).trim();
    } finally {
      clearTimeout(timeout);
    }
  }

  function parseTranslationResponse(text, note) {
    const cleaned = String(text || "")
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");
    let parsed = null;

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        try {
          parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        } catch {
          parsed = null;
        }
      }
    }

    if (parsed && typeof parsed === "object") {
      const paragraphs = Array.isArray(parsed.paragraphs)
        ? parsed.paragraphs
            .map((paragraph) => ({
              source: String(paragraph?.source || ""),
              target: String(paragraph?.target || paragraph?.translation || ""),
            }))
            .filter((paragraph) => paragraph.target.trim())
        : [];
      const keyTerms = Array.isArray(parsed.keyTerms)
        ? parsed.keyTerms
            .map((term) => ({
              en: String(term?.en || ""),
              zh: String(term?.zh || ""),
              explanation: String(term?.explanation || ""),
            }))
            .filter((term) => term.en.trim())
            .slice(0, 6)
        : [];

      if (String(parsed.title || "").trim() || paragraphs.length) {
        return {
          title: String(parsed.title || note.title).trim(),
          paragraphs: paragraphs.length
            ? paragraphs
            : [{ source: note.body || "", target: String(parsed.body || "").trim() }],
          keyTerms,
          studyTip: String(parsed.studyTip || "").trim(),
          createdAt: nowISO(),
        };
      }
    }

    if (!cleaned) throw new Error("AI 没有返回可用的翻译内容");
    return {
      title: note.title,
      paragraphs: [{ source: note.body || "", target: cleaned }],
      keyTerms: [],
      studyTip: "Read the English version once, then retell the main idea in your own words.",
      createdAt: nowISO(),
    };
  }

  async function generateNoteTranslation(note, mode, { force = false } = {}) {
    const activeMode = ["bilingual", "en"].includes(mode) ? mode : "en";
    if (hasTranslation(note) && !force) {
      note.displayMode = activeMode;
      await persistNote(note, { rerender: false });
      openDetailModal(note.id);
      return;
    }

    const bodyView = document.getElementById("detail-body-view");
    const toolbar = document.querySelector(".language-toolbar");
    const buttons = [...document.querySelectorAll("[data-note-language], #translation-refresh")];
    if (bodyView) {
      bodyView.classList.remove("is-bilingual", "is-english");
      bodyView.innerHTML = `
        <div class="translation-loading" role="status">
          <span class="language-loading-orb">${icon("languages")}</span>
          <div>
            <strong>正在生成中英翻译与学习要点</strong>
            <p>AI 正在逐段翻译并整理关键词，通常需要十几秒。</p>
          </div>
          <span class="loading-dots"><i></i><i></i><i></i></span>
        </div>
      `;
    }
    toolbar?.classList.add("is-loading");
    buttons.forEach((button) => {
      button.disabled = true;
    });

    try {
      const response = await requestAIText(
        buildTranslationPrompt(note),
        "You are a precise bilingual translator and AI learning coach. Produce faithful English translations and concise study aids in valid JSON.",
      );
      note.translation = parseTranslationResponse(response, note);
      note.displayMode = activeMode;
      await persistNote(note, { rerender: false });
      showToast("翻译已生成并缓存，可以开始英文学习了。");
      openDetailModal(note.id);
    } catch (error) {
      console.error(error);
      const message =
        error.name === "AbortError"
          ? "翻译请求超时，请检查 AI 接口后重试。"
          : error.message.includes("Failed to fetch")
            ? "无法连接 AI 接口，请检查地址、网络和 CORS 设置。"
            : error.message;
      if (bodyView) {
        bodyView.innerHTML = `
          <div class="translation-empty is-error">
            <span>${icon("alert")}</span>
            <h3>翻译没有完成</h3>
            <p>${escapeHTML(message)}</p>
            <button class="button button-secondary" type="button" id="translate-retry">${icon("refresh")} 重新尝试</button>
          </div>
        `;
      }
      document.getElementById("translate-retry")?.addEventListener("click", () => {
        generateNoteTranslation(note, activeMode, { force });
      });
      toolbar?.classList.remove("is-loading");
      buttons.forEach((button) => {
        button.disabled = false;
      });
      showToast(message, "error");
    }
  }

  function renderAttachmentRow(attachment) {
    const meta = fileMeta(attachment.name, attachment.type);
    return `
      <div class="attachment-row" data-attachment-id="${escapeHTML(attachment.id)}">
        <span class="file-type-icon" style="--file-color:${meta.color};--file-bg:${meta.background}">
          ${icon(meta.icon)}
        </span>
        <div class="attachment-copy" data-preview-attachment="${escapeHTML(attachment.id)}" tabindex="0" role="button"
          aria-label="预览 ${escapeHTML(attachment.name)}">
          <strong title="${escapeHTML(attachment.name)}">${escapeHTML(attachment.name)}</strong>
          <small>${meta.label} · ${formatBytes(attachment.size)}${attachment.extractedText ? ` · 已提取 ${attachment.extractedText.length.toLocaleString("zh-CN")} 字` : ""}</small>
        </div>
        <div class="attachment-actions">
          <button class="attachment-action" type="button" data-preview-attachment="${escapeHTML(attachment.id)}" aria-label="预览">
            ${icon("eye")}
          </button>
          <button class="attachment-action" type="button" data-download-attachment="${escapeHTML(attachment.id)}" aria-label="下载">
            ${icon("download")}
          </button>
          <button class="attachment-action" type="button" data-delete-attachment="${escapeHTML(attachment.id)}" aria-label="删除附件">
            ${icon("trash")}
          </button>
        </div>
      </div>
    `;
  }

  function renderSupplement(supplement) {
    const isAI = supplement.type === "ai";
    return `
      <article class="supplement ${isAI ? "ai" : ""}" data-supplement-id="${escapeHTML(supplement.id)}">
        <header>
          <strong>${isAI ? `<span class="ai-badge">${icon("sparkles")} AI 延伸</span>` : "个人思考"}</strong>
          <span>${relativeDate(supplement.createdAt)}</span>
        </header>
        <p>${escapeHTML(supplement.content)}</p>
        <footer>
          <button type="button" data-delete-supplement="${escapeHTML(supplement.id)}">删除</button>
        </footer>
      </article>
    `;
  }

  function renderResource(resource) {
    return `
      <div class="resource-card">
        <span class="resource-icon">${icon("link")}</span>
        <a class="resource-copy" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">
          <strong>${escapeHTML(resource.title || resource.url)}</strong>
          <small>${escapeHTML(resource.description || new URL(resource.url).hostname)}</small>
        </a>
        <button class="resource-delete" type="button" data-delete-resource="${escapeHTML(resource.id)}" aria-label="删除链接">
          ${icon("x")}
        </button>
      </div>
    `;
  }

  function renderAIResult(preview) {
    if (!preview?.text) return "";
    return `
      <div class="ai-result">
        <header>
          <strong>生成结果</strong>
          <span class="small-badge">尚未加入笔记</span>
        </header>
        <pre>${escapeHTML(preview.text)}</pre>
        <button class="button" type="button" id="ai-add-result">${icon("plus")} 加入内容补充</button>
      </div>
    `;
  }

  function bindDetailEvents(note, attachments) {
    document.getElementById("detail-close").addEventListener("click", closeModal);
    document.getElementById("detail-download-note").addEventListener("click", () => downloadNoteMarkdown(note));

    const titleInput = document.getElementById("detail-title");
    const originalTitle = note.title;
    let translationInvalidatedByTitle = false;
    titleInput.addEventListener("input", () => {
      note.title = titleInput.value;
      if (note.title !== originalTitle && hasTranslation(note)) {
        note.translation = null;
        note.displayMode = "zh";
        translationInvalidatedByTitle = true;
      }
      scheduleNoteSave(note);
    });
    titleInput.addEventListener("blur", () => {
      if (!titleInput.value.trim()) {
        note.title = "未命名学习笔记";
        titleInput.value = note.title;
      }
      persistNote(note)
        .then(() => {
          if (translationInvalidatedByTitle) {
            translationInvalidatedByTitle = false;
            showToast("标题已修改，旧译文已失效。");
            openDetailModal(note.id);
          }
        })
        .catch(() => {});
    });

    document.querySelectorAll("[data-note-language]").forEach((button) => {
      button.addEventListener("click", () => changeReadingLanguage(note, button.dataset.noteLanguage));
    });
    document.getElementById("translate-note-now")?.addEventListener("click", () => {
      if (!isAIConfigured()) {
        state.returnNoteId = note.id;
        openSettingsModal({ returnNoteId: note.id });
        showToast("请先配置 AI 接口，然后生成笔记翻译。");
        return;
      }
      generateNoteTranslation(note, getDisplayMode(note));
    });
    document.getElementById("translation-refresh")?.addEventListener("click", () => {
      if (!isAIConfigured()) {
        state.returnNoteId = note.id;
        openSettingsModal({ returnNoteId: note.id });
        showToast("请先配置 AI 接口，然后重新生成翻译。");
        return;
      }
      generateNoteTranslation(note, getDisplayMode(note), { force: true });
    });

    const infoEditor = document.getElementById("detail-info-editor");
    document.getElementById("detail-edit-info").addEventListener("click", () => {
      infoEditor.hidden = !infoEditor.hidden;
    });
    document.getElementById("detail-info-cancel").addEventListener("click", () => {
      infoEditor.hidden = true;
      document.getElementById("detail-subject").value = note.subject || "";
      document.getElementById("detail-tags").value = (note.tags || []).join(", ");
    });
    document.getElementById("detail-info-save").addEventListener("click", async () => {
      note.subject = document.getElementById("detail-subject").value.trim() || "未分类";
      note.tags = parseTags(document.getElementById("detail-tags").value);
      await persistNote(note, { rerender: false });
      showToast("分类与标签已更新。");
      openDetailModal(note.id);
    });

    const bodyView = document.getElementById("detail-body-view");
    const bodyEditor = document.getElementById("detail-body-editor");
    const bodyActions = document.getElementById("detail-body-actions");
    const editBodyButton = document.getElementById("detail-edit-body");

    editBodyButton.addEventListener("click", () => {
      if (getDisplayMode(note) !== "zh") {
        note.displayMode = "zh";
        persistNote(note, { rerender: false }).then(() => openDetailModal(note.id));
        return;
      }
      bodyView.hidden = true;
      bodyEditor.hidden = false;
      bodyActions.hidden = false;
      editBodyButton.hidden = true;
      bodyEditor.style.height = `${Math.max(260, bodyEditor.scrollHeight + 20)}px`;
      bodyEditor.focus();
    });

    const cancelBodyEdit = () => {
      bodyEditor.value = note.body || "";
      bodyView.hidden = false;
      bodyView.innerHTML = renderNoteBodyContent(note);
      bodyEditor.hidden = true;
      bodyActions.hidden = true;
      editBodyButton.hidden = false;
    };

    document.getElementById("detail-body-cancel").addEventListener("click", cancelBodyEdit);
    document.getElementById("detail-body-save").addEventListener("click", async () => {
      const bodyChanged = note.body !== bodyEditor.value;
      note.body = bodyEditor.value;
      if (bodyChanged && hasTranslation(note)) {
        note.translation = null;
        note.displayMode = "zh";
      }
      await persistNote(note, { rerender: false });
      showToast("笔记正文已保存。");
      openDetailModal(note.id);
    });

    document.getElementById("add-manual-supplement").addEventListener("click", async () => {
      const input = document.getElementById("manual-supplement");
      const content = input.value.trim();
      if (!content) {
        input.focus();
        return;
      }
      note.supplements = note.supplements || [];
      note.supplements.unshift({
        id: uid("sup"),
        type: "manual",
        content,
        createdAt: nowISO(),
      });
      await persistNote(note, { rerender: false });
      showToast("个人补充已保存。");
      openDetailModal(note.id);
    });

    document.querySelector(".supplements-list").addEventListener("click", async (event) => {
      const button = event.target.closest("[data-delete-supplement]");
      if (!button) return;
      note.supplements = (note.supplements || []).filter(
        (supplement) => supplement.id !== button.dataset.deleteSupplement,
      );
      await persistNote(note, { rerender: false });
      showToast("补充内容已删除。");
      openDetailModal(note.id);
    });

    document.getElementById("detail-attachments").addEventListener("click", async (event) => {
      const previewTarget = event.target.closest("[data-preview-attachment]");
      if (previewTarget) {
        previewAttachment(note.id, previewTarget.dataset.previewAttachment);
        return;
      }
      const downloadTarget = event.target.closest("[data-download-attachment]");
      if (downloadTarget) {
        downloadAttachment(downloadTarget.dataset.downloadAttachment);
        return;
      }
      const deleteTarget = event.target.closest("[data-delete-attachment]");
      if (deleteTarget) {
        const attachment = attachments.find((item) => item.id === deleteTarget.dataset.deleteAttachment);
        if (!attachment) return;
        confirmAction({
          title: "删除这份资料？",
          message: `“${attachment.name}”将从当前笔记中移除，此操作无法撤销。`,
          confirmLabel: "删除资料",
          onConfirm: async () => {
            await NotesDB.deleteAttachment(attachment.id);
            state.attachments = state.attachments.filter((item) => item.id !== attachment.id);
            showToast("资料已删除。");
            openDetailModal(note.id);
          },
        });
      }
    });

    document.getElementById("detail-attachments").addEventListener("keydown", (event) => {
      const previewTarget = event.target.closest("[data-preview-attachment]");
      if (previewTarget && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        previewAttachment(note.id, previewTarget.dataset.previewAttachment);
      }
    });

    document.getElementById("show-resource-form").addEventListener("click", () => {
      const form = document.getElementById("resource-form");
      form.hidden = !form.hidden;
      if (!form.hidden) document.getElementById("detail-resource-title").focus();
    });
    document.getElementById("resource-cancel").addEventListener("click", () => {
      document.getElementById("resource-form").hidden = true;
    });
    document.getElementById("resource-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const title = document.getElementById("detail-resource-title").value.trim();
      const url = safeUrl(document.getElementById("detail-resource-url").value);
      if (!url) {
        showToast("请输入有效的 http/https 链接。", "error");
        document.getElementById("detail-resource-url").focus();
        return;
      }
      note.resources = note.resources || [];
      note.resources.push({
        id: uid("res"),
        title: title || new URL(url).hostname,
        url,
        description: "",
      });
      await persistNote(note, { rerender: false });
      showToast("学习资料链接已添加。");
      openDetailModal(note.id);
    });

    document.querySelector(".detail-side .resource-list").addEventListener("click", async (event) => {
      const button = event.target.closest("[data-delete-resource]");
      if (!button) return;
      note.resources = (note.resources || []).filter(
        (resource) => resource.id !== button.dataset.deleteResource,
      );
      await persistNote(note, { rerender: false });
      showToast("链接已移除。");
      openDetailModal(note.id);
    });

    document.getElementById("detail-delete-note").addEventListener("click", () => {
      confirmAction({
        title: "删除这篇笔记？",
        message: `“${note.title}”及其附件、补充内容和链接都会被永久删除。`,
        confirmLabel: "永久删除",
        onConfirm: async () => {
          await NotesDB.deleteNote(note.id);
          state.notes = state.notes.filter((item) => item.id !== note.id);
          state.attachments = state.attachments.filter((item) => item.noteId !== note.id);
          closeModal();
          renderDashboard();
          showToast("笔记已删除。");
        },
      });
    });

    const aiButton = document.getElementById("ai-generate");
    aiButton.addEventListener("click", () => {
      if (!isAIConfigured()) {
        state.returnNoteId = note.id;
        openSettingsModal({ returnNoteId: note.id });
        return;
      }
      generateAISupplement(note);
    });
    document.getElementById("ai-add-result")?.addEventListener("click", () => addAIPreviewToNote(note));
  }

  init();
})();
