/* ==========================================================================
   交互层 · 双语 / 倒计时 / 角色筛选 / 弹窗 / 复制
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SP_DATA;
  var LANG_KEY = "sp_lang";

  /* ---------- localStorage 安全封装 ----------
     Safari 旧版隐私模式、禁用站点数据、部分 WebView 与 file:// 下，
     访问 localStorage 会直接抛 SecurityError。这里全部兜底：
     读取失败按默认语言继续，写入失败仅放弃记忆，绝不中断后续渲染。 */
  function safeGetLang() {
    try {
      var v = window.localStorage.getItem(LANG_KEY);
      return v === "en" || v === "zh" ? v : "zh";
    } catch (err) {
      return "zh";
    }
  }
  function safeSetLang(v) {
    try {
      window.localStorage.setItem(LANG_KEY, v);
    } catch (err) {
      /* 无痕模式或存储被禁用：本次会话内切换仍然生效，只是不持久化 */
    }
  }

  var lang = safeGetLang();

  /* ---------- 双语工具 ---------- */
  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] != null ? obj[lang] : obj.zh;
  }
  function isZh() { return lang === "zh"; }
  function pick(zh, en) { return isZh() ? zh : en; }

  /* ---------- 静态文案字典 ---------- */
  var UI = {
    nav: {
      home: { zh: "首页", en: "Home" },
      guide: { zh: "新手开荒", en: "Starter Guide" },
      weapons: { zh: "武器图鉴", en: "Weapons" },
      chars: { zh: "角色图鉴", en: "Characters" },
      combat: { zh: "战斗系统", en: "Combat" },
      gacha: { zh: "抽卡与福利", en: "Gacha & Rewards" },
      systems: { zh: "玩法体系", en: "Systems" },
      terms: { zh: "名词解释", en: "Glossary" },
      growth: { zh: "养成规划", en: "Progression" },
      daily: { zh: "日常清单", en: "Daily Checklist" },
      roadmap: { zh: "版本路线", en: "Roadmap" }
    },
    common: {
      updated: { zh: "数据更新于", en: "Data updated" },
      sourceNote: {
        zh: "资料来源分三类：①官方渠道（2026 年 12 月 5 日《白银之城》官方公测前瞻特别节目、官方情报汇总及官方公告）——站内绝大多数内容；②测试期第三方资料整理——已逐条标注「测试期数据」，公测很可能已调整；③本站按官方机制推导的配队思路——非官方推荐。官方尚未披露的一律标「未公开」，不做推测填充。公测后数值可能调整，请以游戏内实际显示为准。",
        en: "Sources fall into three groups: 1) official channels (the 5 December 2026 Official Launch Special Preview, official info round-ups and announcements) — the large majority of this site; 2) third-party beta-period notes, each marked 'Beta data' because launch values may differ; 3) team-building ideas reasoned by this site from confirmed mechanics — not official recommendations. Unpublished items are marked 'Unannounced' rather than guessed. Values may change after launch; trust the in-game display."
      },
      unconfirmed: { zh: "未公开", en: "Unannounced" },
      beta: { zh: "测试期数据", en: "Beta data" },
      confirmed: { zh: "官方已确认", en: "Officially confirmed" },
      copy: { zh: "复制", en: "Copy" },
      copied: { zh: "已复制", en: "Copied" },
      days: { zh: "天", en: "Days" },
      hours: { zh: "时", en: "Hrs" },
      mins: { zh: "分", en: "Min" },
      secs: { zh: "秒", en: "Sec" },
      all: { zh: "全部", en: "All" },
      search: { zh: "搜索角色名、称号、武器…", en: "Search name, title, weapon…" },
      noResult: { zh: "没有符合条件的角色", en: "No matching characters" },
      resultCount: { zh: "共", en: "Showing" },
      unit: { zh: "名角色", en: "characters" },
      close: { zh: "关闭", en: "Close" },
      adLabel: { zh: "广告位", en: "Ad slot" },
      adHint: { zh: "此处预留广告位（AdSense / 百度联盟）", en: "Reserved ad slot (AdSense / Baidu Union)" },
      artNote: {
        zh: "本页配图为 AI 生成的氛围示意图，非游戏实机画面，也不含任何官方立绘或截图；角色立绘与数值以官方公布为准。",
        en: "Artwork on this page is AI-generated concept imagery — not in-game footage, and it contains no official art or screenshots. Official character art and values take precedence."
      },
      aiBadge: { zh: "AI 生成示意图", en: "AI-generated image" },
      srcLabel: { zh: "来源：", en: "Source: " }
    },
    compare: {
      title: { zh: "角色对比", en: "Character Comparison" },
      desc: { zh: "选两名角色并排比一比：身份、反应釜属性、稀有度、获取方式与强度档一目了然。强度档为社区观点，仅供培养优先级参考。", en: "Pick two characters to compare side by side: Identity, Reactor element, rarity, acquisition route and community tier at a glance. Tiers are community opinions — a rough priority guide only." },
      labelA: { zh: "角色 A", en: "Character A" },
      labelB: { zh: "角色 B", en: "Character B" },
      rarity: { zh: "稀有度", en: "Rarity" },
      identity: { zh: "身份 / 定位", en: "Identity / Role" },
      element: { zh: "反应釜属性", en: "Reactor element" },
      weapon: { zh: "武装", en: "Weapon" },
      source: { zh: "获取方式", en: "How to obtain" },
      tier: { zh: "社区强度档", en: "Community tier" },
      kit: { zh: "机制要点", en: "Kit highlights" },
      notTiered: { zh: "榜上未收录", en: "Not listed" },
      sameChar: { zh: "请选择两名不同的角色", en: "Please pick two different characters" }
    }
  };

  /* ---------- SVG 图标 sprite 内联注入（避免 file:// 下外部 use 被 CORS 拦截） ---------- */
  var SPRITE = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    '<symbol id="el-electro" viewBox="0 0 24 24"><path d="M13.5 2 5 13.5h5.2L9 22l9.5-12.2h-5.4L13.5 2z" fill="currentColor"/></symbol>' +
    '<symbol id="el-combustion" viewBox="0 0 24 24"><path d="M12 2c1 3.2 4.5 5 4.5 9.2 0 1.6-.6 2.9-1.6 3.9.3-1.4-.2-2.7-1.3-3.4-.2 1.9-1.4 2.9-1.4 4.6 0 1.4.9 2.5 2.2 2.7C11 20.3 8 17.8 8 14.6c0-2.2 1-3.9 2-5.3C10.4 6.6 11.4 4.4 12 2zm0 20a6 6 0 0 1-6-6c0-1.3.4-2.5 1.1-3.5C7 14 8.5 15.5 10.5 16c-.2-1.6.5-3 1.5-4 0 1.6 1 2.6 2 3.4.8.7 1.3 1.6 1.3 2.6 0 2.2-1.5 4-3.3 4z" fill="currentColor"/></symbol>' +
    '<symbol id="el-condense" viewBox="0 0 24 24"><path d="M12 2.5c3.3 4.2 6 7.7 6 11.2A6 6 0 0 1 6 13.7c0-3.5 2.7-7 6-11.2zm-2.6 11a.9.9 0 0 0-.9.9c0 1.4.9 2.6 2.2 3a.9.9 0 0 0 .5-1.7c-.6-.2-1-.8-1-1.3a.9.9 0 0 0-.8-.9z" fill="currentColor"/></symbol>' +
    '<symbol id="el-gravitas" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2a7.8 7.8 0 0 1 7.8 7.8c0 1.6-.5 3.1-1.3 4.3L15.6 12l2.5-3.8A5.6 5.6 0 0 0 12 6.4zm0 15.6A7.8 7.8 0 0 1 4.2 12c0-1.6.5-3.1 1.3-4.3L8.4 12l-2.5 3.8a5.6 5.6 0 0 0 6.1 1.8zM12 9.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4z" fill="currentColor"/></symbol>' +
    '<symbol id="el-radiation" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2c1.4 0 2.7.4 3.8 1l-2.4 4.2a3.4 3.4 0 0 0-2.8 0L8.2 5.2A7.8 7.8 0 0 1 12 4.2zM4.2 12c0-1.6.5-3.1 1.3-4.3l4.2 2.4a3.4 3.4 0 0 0 0 3.8l-4.2 2.4A7.8 7.8 0 0 1 4.2 12zm7.8 7.8a7.8 7.8 0 0 1-3.8-1l2.4-4.2a3.4 3.4 0 0 0 2.8 0l2.4 4.2a7.8 7.8 0 0 1-3.8 1zm6.5-3.4-4.2-2.4a3.4 3.4 0 0 0 0-3.8l4.2-2.4a7.8 7.8 0 0 1 0 8.6z" fill="currentColor"/></symbol>' +
    '<symbol id="el-purify" viewBox="0 0 24 24"><path d="M12 2 4 5.4v6.1c0 5 3.4 9.6 8 10.5 4.6-.9 8-5.5 8-10.5V5.4L12 2zm0 2.3 6 2.6v4.6c0 3.9-2.6 7.5-6 8.4-3.4-.9-6-4.5-6-8.4V6.9l6-2.6zm-1.1 4.2L8.3 11l1.9 1.9-1.9 1.9 1.1 1.1 1.9-1.9 1.9 1.9 1.1-1.1-1.9-1.9 1.9-1.9-1.1-1.1-1.9 1.9-1.9-1.9z" fill="currentColor"/></symbol>' +
    '<symbol id="el-corrupt" viewBox="0 0 24 24"><path d="M12 2c4.4 0 8 3.6 8 8 0 2.2-.9 4.2-2.3 5.6.2-1.9-.5-3.7-1.9-4.9-.3 2.4-1.6 4.2-3.3 5.3.4-1.4.2-2.9-.6-4.1-1.6 1.5-2.4 3.5-2.4 5.5 0 .9.2 1.8.5 2.6C6.4 19 4 15.9 4 12.2 4 8.5 6.1 5.4 9 3.6 9.6 2.5 10.7 2 12 2zm0 20c-1.1 0-2.1-.2-3-.6 1.4-.4 2.6-1.2 3.5-2.3.8 1 1.9 1.7 3.2 1.9-1.1.6-2.4 1-3.7 1z" fill="currentColor"/></symbol>' +
    '<symbol id="el-tba" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16.6" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="13" font-weight="700" fill="currentColor">?</text></symbol>' +
    "</svg>";

  var EL_ICON = {
    "电激": "el-electro",
    "燃烧": "el-combustion",
    "凝结": "el-condense",
    "重力": "el-gravitas",
    "辐射": "el-radiation",
    "纯化": "el-purify",
    "腐化": "el-corrupt",
    "未定": "el-tba"
  };

  function injectSprite() {
    if (document.getElementById("sp-sprite")) return;
    var holder = document.createElement("div");
    holder.id = "sp-sprite";
    holder.innerHTML = SPRITE;
    document.body.insertBefore(holder, document.body.firstChild);
  }

  function elIcon(name, size) {
    var id = EL_ICON[name] || "el-tba";
    return '<svg class="el-icon" width="' + (size || 16) + '" height="' + (size || 16) +
      '" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  }

  /* ---------- 导航渲染 ---------- */
  function renderNav() {
    var nav = document.getElementById("main-nav");
    if (!nav) return;
    var page = document.body.getAttribute("data-page");
    var items = [
      { key: "home", href: "index.html" },
      { key: "guide", href: "guide.html" },
      { key: "weapons", href: "weapons.html" },
      { key: "chars", href: "characters.html" },
      { key: "combat", href: "combat.html" },
      { key: "gacha", href: "gacha.html" },
      { key: "systems", href: "systems.html" },
      { key: "terms", href: "terms.html" },
      { key: "growth", href: "growth.html" },
      { key: "daily", href: "daily.html" },
      { key: "roadmap", href: "roadmap.html" }
    ];
    nav.innerHTML = items.map(function (it) {
      var cls = it.key === page ? ' class="active"' : "";
      return '<a href="' + it.href + '"' + cls + ">" + t(UI.nav[it.key]) + "</a>";
    }).join("");
  }

  /* ---------- 语言切换 ---------- */
  function applyStaticText() {
    document.documentElement.lang = isZh() ? "zh-CN" : "en";
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var parts = key.split(".");
      var val = UI;
      for (var i = 0; i < parts.length; i++) {
        if (val == null) break;
        val = val[parts[i]];
      }
      if (val) el.textContent = t(val);
    });
    var btns = document.querySelectorAll(".lang-switch button");
    btns.forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
  }

  function bindLangSwitch() {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.getAttribute("data-lang");
        safeSetLang(lang);
        renderAll();
      });
    });
  }

  /* ---------- 倒计时 ---------- */
  function renderCountdown() {
    var box = document.getElementById("countdown");
    if (!box) return;
    var target = new Date(D.meta.launchDate).getTime();

    function tick() {
      var now = Date.now();
      var diff = target - now;
      if (diff < 0) {
        box.innerHTML = '<div class="cd-cell" style="flex:1"><div class="cd-num" style="font-size:22px">' +
          pick("已公测", "Launched") + '</div><div class="cd-unit">' +
          pick("服务器已开启", "Servers are live") + "</div></div>";
        return;
      }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      var cells = [
        [d, UI.common.days],
        [h, UI.common.hours],
        [m, UI.common.mins],
        [s, UI.common.secs]
      ];
      box.innerHTML = cells.map(function (c) {
        return '<div class="cd-cell"><div class="cd-num">' +
          String(c[0]).padStart(2, "0") + '</div><div class="cd-unit">' + t(c[1]) + "</div></div>";
      }).join("");
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- 兑换码 ---------- */
  function renderCodes() {
    var host = document.getElementById("code-list");
    if (!host) return;
    host.innerHTML = D.codes.map(function (c) {
      var rewards = c.rewards.map(function (r) {
        return '<span class="reward-chip">' + t(r) + " <b>×" + r.qty + "</b></span>";
      }).join("");
      var codeTitle = c.code === "SILVERPALACE1214"
        ? pick("官方前瞻公布", "Official preview")
        : pick("第三方媒体汇总", "Third-party roundup");
      return '<div class="card card--pad-lg">' +
        '<div class="flex-between mb-14">' +
        '<div><span class="eyebrow">' + pick("公测兑换码", "Launch code") + '</span>' +
        '<h3 style="margin-top:4px">' + codeTitle + '</h3></div>' +
        '<span class="badge badge--warn">' + pick("12.14 开服后生效", "Active from 14 Dec") + '</span>' +
        "</div>" +
        '<div class="code-box"><span class="code-text">' + c.code + '</span>' +
        '<button class="btn btn--primary copy-btn" data-code="' + c.code + '">' + t(UI.common.copy) + "</button></div>" +
        '<div class="reward-list">' + rewards + "</div>" +
        '<div class="callout mt-20"><strong>' + pick("有效期：", "Valid: ") + "</strong>" +
        c.validFrom + " → " + c.validUntil + "<br>" +
        '<strong>' + pick("兑换方式：", "How to redeem: ") + "</strong>" + t(c.how) + "</div>" +
        '<p class="source-note">' + pick("来源：", "Source: ") + t(c.source) + "</p>" +
        "</div>";
    }).join("");
  }

  function bindCopy() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".copy-btn");
      if (!btn) return;
      var code = btn.getAttribute("data-code");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = t(UI.common.copied);
        setTimeout(function () { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done).catch(function () { fallbackCopy(code); done(); });
      } else {
        fallbackCopy(code);
        done();
      }
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ---------- 角色卡 ---------- */
  function stars(n) {
    return "★".repeat(n) + '<span style="color:#3a4150">' + "★".repeat(5 - n) + "</span>";
  }

  function charCardHtml(c) {
    var elClass = "el-" + (c.element === "未定" ? "未定" : c.element);
    var tags = "";
    if (c.element !== "未定") {
      tags += '<span class="tag tag--el">' + elIcon(c.element, 13) + pick(c.element, c.elementEn) + "</span>";
    } else {
      tags += '<span class="tag">' + elIcon("未定", 13) + t(UI.common.unconfirmed) + "</span>";
    }
    tags += '<span class="tag tag--role">' + t(c.role) + "</span>";
    tags += '<span class="tag">' + t(c.source) + "</span>";
    return '<article class="char-card" data-id="' + c.id + '">' +
      '<div class="char-top">' +
      '<div class="char-avatar ' + elClass + '">' + elIcon(c.element, 24) + "</div>" +
      "<div>" +
      '<div class="char-name">' + t(c.name) + "</div>" +
      '<div class="char-sub">' + t(c.title) + "</div>" +
      '<div class="stars">' + stars(c.rarity) + "</div>" +
      "</div></div>" +
      '<div class="char-tags">' + tags + "</div>" +
      '<p class="char-desc">' + t(c.desc) + "</p>" +
      "</article>";
  }

  function renderCharPreview() {
    var host = document.getElementById("char-preview");
    if (!host) return;
    var ids = ["cinderella", "redrose", "cynthia", "detective", "rex", "morgane"];
    host.innerHTML = ids.map(function (id) {
      var c = D.characters.filter(function (x) { return x.id === id; })[0];
      return c ? charCardHtml(c) : "";
    }).join("");
  }

  function renderTierList() {
    var host = document.getElementById("tier-list");
    var data = D.tierList;
    if (!host || !data) return;
    var tierCls = { T0: "badge--gold", T1: "badge--ok", T2: "", T3: "badge--warn" };
    var html = '<div class="callout callout--warn">' + t(data.disclaimer) + "</div>";
    html += data.tiers.map(function (tier) {
      var rows = tier.chars.map(function (c) {
        return '<li><strong>' + t(c.name) + "</strong> — " + t(c.reason) + "</li>";
      }).join("");
      return '<div class="card card--pad-lg">' +
        '<div class="flex-between mb-14">' +
        '<div><span class="badge ' + (tierCls[tier.tier] || "") + '">' + tier.tier + "</span>" +
        ' <strong style="margin-left:8px">' + t(tier.label) + "</strong></div>" +
        '<span class="small muted">' + t(tier.note) + "</span>" +
        "</div>" +
        '<ul class="num-list">' + rows + "</ul>" +
        "</div>";
    }).join("");
    host.innerHTML = html;
  }

  var filterState = { q: "", el: "all", role: "all", rarity: "all" };

  function renderCharList() {
    var host = document.getElementById("char-list");
    if (!host) return;

    var list = D.characters.filter(function (c) {
      if (filterState.el !== "all" && c.element !== filterState.el) return false;
      if (filterState.role !== "all" && t(c.role) !== filterState.role) return false;
      if (filterState.rarity !== "all" && String(c.rarity) !== filterState.rarity) return false;
      if (filterState.q) {
        var hay = [t(c.name), t(c.title), t(c.weapon), t(c.desc), t(c.source)].join(" ").toLowerCase();
        if (hay.indexOf(filterState.q.toLowerCase()) === -1) return false;
      }
      return true;
    });

    host.innerHTML = list.length
      ? list.map(charCardHtml).join("")
      : '<div class="card" style="grid-column:1/-1;text-align:center;color:var(--silver-500)">' + t(UI.common.noResult) + "</div>";

    var counter = document.getElementById("char-count");
    if (counter) {
      counter.textContent = t(UI.common.resultCount) + " " + list.length + " " + t(UI.common.unit);
    }
  }

  function renderCharFilters() {
    var elHost = document.getElementById("filter-el");
    var roleHost = document.getElementById("filter-role");
    var rarityHost = document.getElementById("filter-rarity");
    if (!elHost) return;

    var els = ["all"].concat(D.elements.map(function (e) { return e.zh; })).concat(["未定"]);
    elHost.innerHTML = els.map(function (e) {
      var label = e === "all" ? t(UI.common.all) : (e === "未定" ? t(UI.common.unconfirmed) : pick(e, (D.elements.filter(function (x) { return x.zh === e; })[0] || {}).en));
      return '<span class="chip' + (filterState.el === e ? " on" : "") + '" data-el="' + e + '">' + label + "</span>";
    }).join("");

    var roles = ["all"];
    D.characters.forEach(function (c) {
      var r = t(c.role);
      if (roles.indexOf(r) === -1) roles.push(r);
    });
    roleHost.innerHTML = roles.map(function (r) {
      return '<span class="chip' + (filterState.role === r ? " on" : "") + '" data-role="' + r + '">' +
        (r === "all" ? t(UI.common.all) : r) + "</span>";
    }).join("");

    if (rarityHost) {
      rarityHost.innerHTML = ["all", "5", "4"].map(function (r) {
        var label = r === "all" ? t(UI.common.all) : r + "★";
        return '<span class="chip' + (filterState.rarity === r ? " on" : "") + '" data-rarity="' + r + '">' + label + "</span>";
      }).join("");
    }

    var search = document.getElementById("char-search");
    if (search && !search.getAttribute("data-bound")) {
      search.setAttribute("data-bound", "1");
      search.setAttribute("placeholder", t(UI.common.search));
      search.addEventListener("input", function () {
        filterState.q = search.value.trim();
        renderCharList();
      });
    }
  }

  /* ---------- 角色对比 ---------- */
  var cmpState = { a: "cinderella", b: "detective" };

  function tierOfChar(name) {
    var TL = D.tierList;
    if (!TL || !TL.tiers) return null;
    for (var i = 0; i < TL.tiers.length; i++) {
      var tier = TL.tiers[i];
      var hit = (tier.chars || []).filter(function (x) { return t(x.name) === name; })[0];
      if (hit) return { tier: tier.tier, reason: t(hit.reason) };
    }
    return null;
  }

  function compareCol(c) {
    if (!c) return "";
    var elClass = "el-" + (c.element === "未定" ? "未定" : c.element);
    var elLabel = c.element === "未定" ? t(UI.common.unconfirmed) : pick(c.element, c.elementEn);
    var badge = c.dataStatus === "beta"
      ? '<span class="badge badge--warn">' + t(UI.common.beta) + "</span>"
      : c.dataStatus === "unconfirmed"
        ? '<span class="badge badge--warn">' + t(UI.common.unconfirmed) + "</span>"
        : '<span class="badge badge--ok">' + t(UI.common.confirmed) + "</span>";
    var tier = tierOfChar(t(c.name));
    var tierCls = tier ? ({ T0: "badge--gold", T1: "badge--ok", T2: "", T3: "badge--warn" }[tier.tier] || "") : "";
    var tierHtml = tier
      ? '<span class="badge ' + tierCls + '">' + escHtml(tier.tier) + "</span> " + escHtml(tier.reason)
      : '<span class="muted">' + escHtml(t(UI.compare.notTiered)) + "</span>";
    var kit = t(c.kit).map(function (k) { return "<li>" + escHtml(k) + "</li>"; }).join("");
    return '<div class="card card--pad-lg cmp-col">' +
      '<div class="char-top">' +
      '<div class="char-avatar ' + elClass + '" style="width:56px;height:56px;font-size:24px">' + elIcon(c.element, 26) + "</div>" +
      "<div><h3>" + escHtml(t(c.name)) + "</h3>" +
      '<div class="char-sub">' + escHtml(t(c.title)) + "</div>" +
      '<div class="stars">' + stars(c.rarity) + "</div></div></div>" +
      '<div class="pill-row mt-14">' + badge + "</div>" +
      '<dl class="cmp-dl">' +
      "<dt>" + escHtml(t(UI.compare.identity)) + "</dt><dd>" + escHtml(t(c.role)) + "</dd>" +
      "<dt>" + escHtml(t(UI.compare.element)) + "</dt><dd>" + elIcon(c.element, 14) + " " + escHtml(elLabel) + "</dd>" +
      "<dt>" + escHtml(t(UI.compare.weapon)) + "</dt><dd>" + escHtml(t(c.weapon)) + "</dd>" +
      "<dt>" + escHtml(t(UI.compare.source)) + "</dt><dd>" + escHtml(t(c.source)) + "</dd>" +
      "<dt>" + escHtml(t(UI.compare.tier)) + "</dt><dd>" + tierHtml + "</dd>" +
      "</dl>" +
      '<div class="mt-14"><h4>' + escHtml(t(UI.compare.kit)) + '</h4><ul class="checklist">' + kit + "</ul></div>" +
      "</div>";
  }

  function renderCharCompare() {
    var selA = document.getElementById("cmp-a");
    var selB = document.getElementById("cmp-b");
    var result = document.getElementById("cmp-result");
    if (!selA || !selB || !result) return;

    setTextSafe("cmp-title", t(UI.compare.title));
    setTextSafe("cmp-desc", t(UI.compare.desc));
    setTextSafe("cmp-label-a", t(UI.compare.labelA));
    setTextSafe("cmp-label-b", t(UI.compare.labelB));

    var opts = D.characters.map(function (c) {
      return '<option value="' + c.id + '">' + escHtml(t(c.name)) + (c.rarity === 5 ? " ★" : "") + "</option>";
    }).join("");
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    selA.value = cmpState.a;
    selB.value = cmpState.b;

    if (!selA.getAttribute("data-bound")) {
      selA.setAttribute("data-bound", "1");
      selB.setAttribute("data-bound", "1");
      selA.addEventListener("change", function () { cmpState.a = selA.value; renderCharCompare(); });
      selB.addEventListener("change", function () { cmpState.b = selB.value; renderCharCompare(); });
    }

    var ca = D.characters.filter(function (x) { return x.id === cmpState.a; })[0];
    var cb = D.characters.filter(function (x) { return x.id === cmpState.b; })[0];
    if (!ca || !cb || ca.id === cb.id) {
      result.innerHTML = '<div class="callout">' + escHtml(t(UI.compare.sameChar)) + "</div>";
      return;
    }
    result.innerHTML = '<div class="grid grid-2">' + compareCol(ca) + compareCol(cb) + "</div>";
  }

  function bindFilters() {
    document.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      if (chip.hasAttribute("data-el")) {
        filterState.el = chip.getAttribute("data-el");
        renderCharFilters();
        renderCharList();
      } else if (chip.hasAttribute("data-role")) {
        filterState.role = chip.getAttribute("data-role");
        renderCharFilters();
        renderCharList();
      } else if (chip.hasAttribute("data-rarity")) {
        filterState.rarity = chip.getAttribute("data-rarity");
        renderCharFilters();
        renderCharList();
      }
    });
  }

  /* ---------- 角色详情弹窗 ---------- */
  function openCharModal(id) {
    var c = D.characters.filter(function (x) { return x.id === id; })[0];
    var modal = document.getElementById("char-modal");
    if (!c || !modal) return;
    var elClass = "el-" + (c.element === "未定" ? "未定" : c.element);
    var kit = t(c.kit).map(function (k) { return "<li>" + k + "</li>"; }).join("");
    var statusBadge = c.dataStatus === "unconfirmed"
      ? '<span class="badge badge--warn">' + t(UI.common.unconfirmed) + "</span>"
      : c.dataStatus === "beta"
        ? '<span class="badge badge--warn">' + t(UI.common.beta) + "</span>"
        : '<span class="badge badge--ok">' + t(UI.common.confirmed) + "</span>";

    modal.querySelector(".modal-body").innerHTML =
      '<button class="modal-close" aria-label="close">&times;</button>' +
      '<div class="char-top">' +
      '<div class="char-avatar ' + elClass + '" style="width:60px;height:60px;font-size:26px">' + t(c.name).charAt(0) + "</div>" +
      '<div><h3>' + t(c.name) + "</h3>" +
      '<div class="char-sub">' + t(c.title) + "</div>" +
      '<div class="stars">' + stars(c.rarity) + "</div></div></div>" +
      '<div class="pill-row mt-14">' + statusBadge +
      '<span class="badge">' + elIcon(c.element, 14) + pick("反应釜：", "Reactor: ") + (c.element === "未定" ? t(UI.common.unconfirmed) : pick(c.element, c.elementEn)) + "</span>" +
      '<span class="badge">' + pick("定位：", "Role: ") + t(c.role) + "</span>" +
      "</div>" +
      '<div class="modal-section"><h4>' + pick("角色定位", "Overview") + '</h4><p>' + t(c.desc) + "</p></div>" +
      '<div class="modal-section"><h4>' + pick("获取方式", "How to obtain") + '</h4><p>' + t(c.source) + "</p></div>" +
      '<div class="modal-section"><h4>' + pick("武装", "Weapon") + '</h4><p>' + t(c.weapon) + "</p></div>" +
      '<div class="modal-section"><h4>' + pick("机制要点", "Kit highlights") + '</h4><ul class="checklist">' + kit + "</ul></div>";

    modal.classList.add("open");
  }

  function bindModal() {
    document.addEventListener("click", function (e) {
      var card = e.target.closest(".char-card");
      if (card) {
        openCharModal(card.getAttribute("data-id"));
        return;
      }
      if (e.target.closest(".modal-close") || e.target.classList.contains("modal-backdrop")) {
        var m = document.getElementById("char-modal");
        if (m) m.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var m = document.getElementById("char-modal");
        if (m) m.classList.remove("open");
      }
    });
  }

  /* ---------- 通用渲染：战斗风格 / 属性 ---------- */
  function renderCombatStyles() {
    var host = document.getElementById("combat-styles");
    if (!host) return;
    host.innerHTML = D.combatStyles.map(function (s) {
      return '<div class="card" style="padding:14px 16px">' +
        '<div style="font-family:var(--font-serif);font-size:16px;color:var(--silver-100)">' + t(s) + "</div>" +
        '<div class="small muted mt-8">' + pick(s.group, s.groupEn) + "</div></div>";
    }).join("");
  }

  function renderElements() {
    var host = document.getElementById("elements");
    if (!host) return;
    host.innerHTML = D.elements.map(function (e) {
      return '<div class="card el-card">' +
        '<div class="el-card-head"><span class="el-badge el-' + e.zh + '">' + elIcon(e.zh, 20) + "</span>" +
        '<div><div class="el-name">' + t(e) + '</div><div class="small muted">' + (isZh() ? e.en : "") + "</div></div></div>" +
        '<div class="small muted mt-8">' + t(e.note) + "</div></div>";
    }).join("");
  }

  function renderCombatLoop() {
    var host = document.getElementById("combat-loop");
    if (!host) return;
    host.innerHTML = D.combat.loop.map(function (l) { return "<li>" + t(l) + "</li>"; }).join("");
  }

  function renderModes() {
    var host = document.getElementById("combat-modes");
    if (!host) return;
    host.innerHTML = D.combat.modes.map(function (m) {
      return '<div class="card"><h3>' + t(m.name) + "</h3><p class='char-desc'>" + t(m.desc) + "</p></div>";
    }).join("");
  }

  function renderCombatNotes() {
    var host = document.getElementById("combat-notes");
    if (!host) return;
    host.innerHTML = D.combat.notes.map(function (n) { return "<li>" + t(n) + "</li>"; }).join("");
  }

  function renderTeams() {
    var host = document.getElementById("teams");
    if (!host) return;
    host.innerHTML = D.teams.map(function (tm) {
      var mem = (isZh() ? tm.members : tm.membersEn).map(function (m) {
        return '<span class="tag tag--role">' + m + "</span>";
      }).join("");
      return '<div class="card card--pad-lg">' +
        '<div class="flex-between mb-14"><h3>' + t(tm.name) + '</h3><span class="badge badge--gold">' + t(tm.tag) + "</span></div>" +
        '<div class="char-tags mb-14">' + mem + "</div>" +
        '<p class="char-desc">' + t(tm.logic) + "</p></div>";
    }).join("");
  }

  /* ---------- 抽卡 ---------- */
  function renderPools() {
    var host = document.getElementById("pools");
    if (!host) return;
    host.innerHTML = D.gacha.pools.map(function (p) {
      return "<tr>" +
        "<td><strong>" + t(p.name) + '</strong><div class="small muted">' + t(p.type) + "</div></td>" +
        '<td class="nowrap"><span class="hl">' + p.pity + "</span> " + pick("抽", "pulls") + "</td>" +
        "<td>" + t(p.pityText) + "</td>" +
        "<td>" + t(p.roster) + "</td>" +
        '<td class="small muted">' + t(p.note) + "</td>" +
        "</tr>";
    }).join("");
  }

  function renderCurrency() {
    var host = document.getElementById("currency");
    if (!host) return;
    host.innerHTML = D.gacha.currency.map(function (c) {
      return '<div class="card" style="padding:14px 16px">' +
        '<div style="color:var(--silver-100);font-weight:600">' + t(c) + "</div>" +
        '<div class="small muted mt-8">' + t(c.note) + "</div></div>";
    }).join("");
  }

  function renderRewards() {
    var host = document.getElementById("rewards");
    if (!host) return;
    host.innerHTML = D.rewards.map(function (r) {
      var items = r.items.map(function (i) { return "<li>" + t(i) + "</li>"; }).join("");
      return '<div class="card"><h3>' + t(r.name) + '</h3><ul class="checklist">' + items + "</ul>" +
        '<p class="small muted mt-14">' + t(r.note) + "</p></div>";
    }).join("");
  }

  /* ---------- 玩法 ---------- */
  function renderSystems() {
    var host = document.getElementById("systems");
    if (!host) return;
    host.innerHTML = D.systems.map(function (s) {
      return '<div class="card"><div class="flex-between mb-14">' +
        '<span class="eyebrow">' + s.layer + "</span>" +
        '<span class="badge">' + t(s.kind) + "</span></div>" +
        "<h3>" + t(s.name) + '</h3><p class="char-desc mt-8">' + t(s.desc) + "</p></div>";
    }).join("");
  }

  function renderLife() {
    var host = document.getElementById("life");
    if (!host) return;
    host.innerHTML = D.life.map(function (l) {
      var src = l.src
        ? '<p class="small muted mt-8"><span class="badge badge--warn" style="font-size:11px;padding:1px 6px">' +
          t(UI.common.beta) + '</span> ' + t(l.src) + "</p>"
        : "";
      return '<div class="card"><h3>' + t(l.name) + '</h3><p class="char-desc mt-8">' + t(l.desc) + "</p>" + src + "</div>";
    }).join("");
  }

  function renderChallenges() {
    var host = document.getElementById("challenges");
    if (!host) return;
    host.innerHTML = D.challenges.map(function (c) {
      return '<div class="card"><h3>' + t(c.name) + '</h3><p class="char-desc mt-8">' + t(c.desc) + "</p></div>";
    }).join("");
  }

  function renderTools() {
    var host = document.getElementById("tools");
    if (!host) return;
    host.innerHTML = D.detectiveTools.map(function (x) {
      return '<div class="card" style="padding:16px"><h3 style="font-size:16px">' + t(x.name) + "</h3>" +
        '<p class="char-desc mt-8">' + t(x.desc) + "</p></div>";
    }).join("");
  }

  /* ---------- 路线 / 联动 / FAQ ---------- */
  function renderRoadmap() {
    var host = document.getElementById("roadmap");
    if (!host) return;
    host.innerHTML = D.roadmap.map(function (r) {
      return '<div class="tl-item' + (r.now ? " now" : "") + '">' +
        '<span class="tl-dot"></span>' +
        '<div class="tl-date">' + r.date + "</div>" +
        '<div class="tl-title">' + t(r.title) + "</div>" +
        '<div class="tl-desc">' + t(r.desc) + "</div></div>";
    }).join("");
  }

  function renderCollabs() {
    var host = document.getElementById("collabs");
    if (!host) return;
    host.innerHTML = D.collabs.map(function (c) {
      return '<div class="card" style="padding:16px"><div style="color:var(--silver-100);font-weight:600">' + t(c) + "</div>" +
        '<div class="small muted mt-8">' + t(c.status) + "</div></div>";
    }).join("");
  }

  function renderFaq() {
    var host = document.getElementById("faq");
    if (!host) return;
    host.innerHTML = D.faq.map(function (f) {
      return '<div class="faq-item">' +
        '<button class="faq-q"><span>' + t(f.q) + '</span><span class="faq-icon">+</span></button>' +
        '<div class="faq-a">' + t(f.a) + "</div></div>";
    }).join("");
  }

  function bindFaq() {
    document.addEventListener("click", function (e) {
      var q = e.target.closest(".faq-q");
      if (!q) return;
      q.parentNode.classList.toggle("open");
    });
  }

  /* ---------- 移动端导航 ---------- */
  function bindNavToggle() {
    var btn = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () { nav.classList.toggle("open"); });
  }

  /* ---------- 广告位占位 ---------- */
  function renderAdSlots() {
    document.querySelectorAll(".ad-slot").forEach(function (slot) {
      // 未接入广告时保持隐藏，避免页面上出现「此处预留广告位」这类半成品文案。
      // 接入 AdSense / 百度联盟后：把广告代码填进 .ad-slot，并加上 data-ad-live 属性即可显示。
      if (!slot.hasAttribute("data-ad-live")) {
        slot.setAttribute("hidden", "");
        return;
      }
      slot.removeAttribute("hidden");
      if (slot.getAttribute("data-filled")) return;
      slot.innerHTML = "<span>" + t(UI.common.adLabel) + "</span><small>" + t(UI.common.adHint) + "</small>";
    });
  }

  /* ---------- 头图 AI 生成角标（图片被 cover 裁切后水印不可见，需显式标注） ---------- */
  function renderAiBadges() {
    document.querySelectorAll(".has-hero-img").forEach(function (sec) {
      if (sec.querySelector(".ai-badge")) return;
      var b = document.createElement("span");
      b.className = "ai-badge";
      b.textContent = t(UI.common.aiBadge);
      sec.appendChild(b);
    });
  }

  /* ---------- 抽卡规划计算器 ---------- */
  var CALC = {
    title: { zh: "投入资源", en: "Your resources" },
    crystal: { zh: "反应釜晶体", en: "Reactor Crystals" },
    crystalHint: { zh: "每 160 枚 = 1 抽", en: "160 per pull" },
    examine: { zh: "审视弹", en: "Examine Shots" },
    puzzle: { zh: "解谜弹", en: "Puzzle Shots" },
    deduction: { zh: "演绎弹", en: "Deduction Shots" },
    shotHint: { zh: "破幕道具，每枚 = 1 抽", en: "Pull items, 1 pull each" },
    pool: { zh: "目标卡池", en: "Target banner" },
    resultTitle: { zh: "可破幕次数", en: "Total pulls" },
    pulls: { zh: "抽", en: "pulls" },
    fromCrystal: { zh: "其中晶体兑换", en: "From crystals" },
    fromItems: { zh: "破幕道具", en: "Pull items" },
    pityLine: { zh: "距保底", en: "To pity" },
    pityYes: { zh: "已够保底，至少可得 1 个五星", en: "Enough for a guaranteed 5-star" },
    pityNeed: { zh: "还差 {n} 抽", en: "{n} more pulls" },
    pityNone: { zh: "先选一个卡池", en: "Pick a banner first" },
    note: {
      zh: "按官方保底规则与 160 晶体 = 1 抽估算，不含签到、活动赠送与命座/重复获取；实际以游戏内显示为准。",
      en: "Estimated from official pity rules and 160 crystals = 1 pull. Excludes login/event gifts and duplicates; trust the in-game display."
    }
  };

  function renderCalc() {
    var host = document.getElementById("pull-calc");
    if (!host) return;
    var pools = D.gacha.pools.filter(function (p) { return p.pity; });
    var opts = pools.map(function (p) {
      return '<option value="' + p.pity + '">' + t(p.name) + " · " + p.pity + "</option>";
    }).join("");
    host.innerHTML =
      '<div class="card card--pad-lg">' +
        '<div class="calc-form">' +
          calcInput("crystal", CALC.crystal, CALC.crystalHint, 0) +
          calcInput("examine", CALC.examine, CALC.shotHint, 0) +
          calcInput("puzzle", CALC.puzzle, CALC.shotHint, 0) +
          calcInput("deduction", CALC.deduction, CALC.shotHint, 0) +
          '<div class="calc-row"><label for="calc-pool">' + t(CALC.pool) + "</label>" +
            '<select id="calc-pool" class="search-input" style="min-width:0;padding:8px 10px">' + opts + "</select></div>" +
        "</div>" +
      "</div>" +
      '<div class="calc-result">' +
        '<div class="calc-big"><span class="calc-num" id="calc-total">0</span>' +
          '<span class="calc-unit">' + t(CALC.pulls) + "</span></div>" +
        '<div class="calc-lines" id="calc-lines"></div>' +
        '<div class="callout callout--ok" id="calc-pity"></div>' +
        '<p class="calc-note">' + t(CALC.note) + "</p>" +
      "</div>";
    var ids = ["crystal", "examine", "puzzle", "deduction", "pool"];
    ids.forEach(function (k) {
      var el = document.getElementById("calc-" + k);
      if (el) el.addEventListener("input", updateCalc);
    });
    updateCalc();
  }

  function calcInput(key, label, hint, val) {
    return '<div class="calc-row"><label for="calc-' + key + '">' + t(label) +
      "<small>" + t(hint) + "</small></label>" +
      '<input type="number" min="0" inputmode="numeric" id="calc-' + key + '" value="' + val + '"></div>';
  }

  function numVal(id) {
    var el = document.getElementById(id);
    if (!el) return 0;
    var n = parseInt(el.value, 10);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function updateCalc() {
    var crystal = numVal("calc-crystal");
    var items = numVal("calc-examine") + numVal("calc-puzzle") + numVal("calc-deduction");
    var fromCrystal = Math.floor(crystal / 160);
    var total = fromCrystal + items;
    var totalEl = document.getElementById("calc-total");
    if (totalEl) totalEl.textContent = String(total);
    var lines = document.getElementById("calc-lines");
    if (lines) {
      lines.innerHTML =
        t(CALC.fromCrystal) + ": <b>" + fromCrystal + "</b> &nbsp;·&nbsp; " +
        t(CALC.fromItems) + ": <b>" + items + "</b>";
    }
    var pityEl = document.getElementById("calc-pity");
    var sel = document.getElementById("calc-pool");
    if (pityEl && sel) {
      var pity = parseInt(sel.value, 10);
      if (total >= pity) {
        pityEl.innerHTML = "<strong>" + t(CALC.pityYes) + "</strong>";
      } else {
        pityEl.innerHTML = t(CALC.pityLine) + ": <strong>" +
          t(CALC.pityNeed).replace("{n}", String(pity - total)) + "</strong>";
      }
    } else if (pityEl) {
      pityEl.innerHTML = t(CALC.pityNone);
    }
  }

  /* ---------- 汇总渲染 ---------- */
  /* ---------- 武器 / 动机卡图鉴 ---------- */
  function renderWeapons() {
    var W = D.weapons;
    if (!W) return;
    var esc = function (s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    };
    var setText = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("weapon-intro", t(W.intro));
    setText("weapon-identity-note", t(W.identityNote));
    setText("weapon-signature-note", t(W.signatureNote));
    setText("weapon-fivestar-note", t(W.fiveStarNote));
    setText("weapon-arms-note", t(W.armsNote));
    setText("weapon-sources", t(W.sources));

    var mhost = document.getElementById("weapon-mechanics");
    if (mhost) {
      mhost.innerHTML = W.mechanics.map(function (m) {
        return '<div class="card card--pad-lg">' +
          '<span class="eyebrow">' + esc(t(m.k)) + "</span>" +
          '<p class="mt-8" style="color:var(--silver-200);line-height:1.75">' + esc(t(m.v)) + "</p>" +
          "</div>";
      }).join("");
    }

    var ihost = document.getElementById("weapon-identities");
    if (ihost) {
      ihost.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
        "<th>" + pick("身份（官方中文）", "Identity (official CN)") + "</th>" +
        "<th>" + pick("第三方英文用词", "Third-party EN term") + "</th>" +
        "<th>" + pick("本站已标注该身份的角色", "Characters tagged here") + "</th>" +
        "</tr></thead><tbody>" +
        W.identities.map(function (x) {
          return "<tr><td><b>" + esc(x.zh) + "</b></td><td>" + esc(x.en) +
            "</td><td>" + esc(t(x.chars)) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    var g = W.identityGuide;
    if (g) {
      setText("weapon-examples-intro", t(g.examplesIntro));
      var stephost = document.getElementById("weapon-identity-steps");
      if (stephost) {
        stephost.innerHTML = '<ol class="num-list">' + g.steps.map(function (s) {
          return "<li><div><b>" + esc(t(s.title)) + "</b>" +
            '<p class="mt-8" style="color:var(--silver-200);line-height:1.75">' + esc(t(s.body)) + "</p>" +
            '<p class="small muted mt-8">' + esc(t(s.tip)) + "</p></div></li>";
        }).join("") + "</ol>";
      }
      var exhost = document.getElementById("weapon-identity-examples");
      if (exhost) {
        exhost.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
          "<th>" + pick("角色", "Character") + "</th>" +
          "<th>" + pick("身份", "Identity") + "</th>" +
          "<th>" + pick("对策卡（同身份）", "Matching Motive") + "</th>" +
          "<th>" + pick("怎么拿", "How to get") + "</th>" +
          "</tr></thead><tbody>" +
          g.examples.map(function (x) {
            return "<tr><td><b>" + esc(t(x.char)) + "</b></td><td>" + esc(t(x.identity)) +
              "</td><td>" + esc(t(x.motive)) + "</td><td>" + esc(t(x.how)) + "</td></tr>";
          }).join("") + "</tbody></table></div>";
      }
      var myhost = document.getElementById("weapon-identity-myths");
      if (myhost) {
        myhost.innerHTML = '<div class="grid grid-2">' +
          g.myths.map(function (m) {
            return '<div class="card card--pad">' +
              '<h4 style="color:var(--warn);font-size:15px;margin:0 0 8px">' + esc(t(m.q)) + "</h4>" +
              '<p class="small" style="color:var(--silver-300);line-height:1.7;margin:0">' + esc(t(m.a)) + "</p>" +
              "</div>";
          }).join("") + "</div>";
      }
      var wthost = document.getElementById("weapon-walkthrough");
      if (wthost && g.walkthrough) {
        wthost.innerHTML = '<ol class="num-list">' + g.walkthrough.map(function (s) {
          return "<li><div><b>" + esc(t(s.title)) + "</b>" +
            '<p class="mt-8" style="color:var(--silver-200);line-height:1.75">' + esc(t(s.body)) + "</p>" +
            '<p class="small muted mt-8">' + esc(t(s.tip)) + "</p></div></li>";
        }).join("") + "</ol>";
      }
      setText("weapon-walkthrough-title", t(g.walkthroughTitle));
      setText("weapon-walkthrough-intro", t(g.walkthroughIntro));
      var wsum = document.getElementById("weapon-walkthrough-summary");
      if (wsum) {
        wsum.innerHTML = "<strong>" + esc(pick("一句话记住：", "In one line: ")) + "</strong>" +
          esc(pick("身份对 → 技能亮 → 才值得投入；身份错 → 白板 → 过渡用用就好，别养。",
                   "Identity matches → skill lights up → worth investing; Identity mismatches → stat stick → fine as a stopgap, but don't invest."));
      }
      setText("weapon-identity-note2", t(g.note));
      var st = document.getElementById("weapon-steps-title");
      if (st) st.textContent = t(g.stepsTitle);
      var et = document.getElementById("weapon-examples-title");
      if (et) et.textContent = t(g.examplesTitle);
      var mt = document.getElementById("weapon-myths-title");
      if (mt) mt.textContent = t(g.mythsTitle);
    }

    var shost = document.getElementById("weapon-signature");
    if (shost) {
      shost.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
        "<th>" + pick("卡名", "Motive") + "</th>" +
        "<th>" + pick("星级", "Rarity") + "</th>" +
        "<th>" + pick("关联角色", "Character") + "</th>" +
        "<th>" + pick("获取方式", "How to get") + "</th>" +
        "<th>" + pick("身份", "Identity") + "</th>" +
        "</tr></thead><tbody>" +
        W.signatureMotives.map(function (c) {
          return "<tr><td><b>" + esc(t(c.name)) + "</b></td>" +
            '<td><span class="badge badge--gold">' + c.star + "★</span></td>" +
            "<td>" + esc(t(c.char)) + "</td><td>" + esc(t(c.how)) +
            "</td><td>" + esc(t(c.identity)) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    var fhost = document.getElementById("weapon-fivestar");
    if (fhost) {
      fhost.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
        "<th>" + pick("英文卡名", "English name") + "</th>" +
        "<th>" + pick("身份", "Identity") + "</th>" +
        "<th>ATK (Lv.80)</th>" +
        "<th>" + pick("备注", "Note") + "</th>" +
        "</tr></thead><tbody>" +
        W.fiveStarMotives.map(function (c) {
          return "<tr><td>" + esc(c.en) + "</td>" +
            '<td><span class="tag">' + esc(c.identity) + "</span></td>" +
            "<td>" + c.atk + "</td><td>" + esc(t(c.note)) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    var ahost = document.getElementById("weapon-arms");
    if (ahost) {
      ahost.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
        "<th>" + pick("角色", "Character") + "</th>" +
        "<th>" + pick("专属武装", "Signature armament") + "</th>" +
        "<th>" + pick("属性", "Element") + "</th>" +
        "<th>" + pick("星级", "Rarity") + "</th>" +
        "</tr></thead><tbody>" +
        D.characters.map(function (c) {
          var elTxt = isZh() ? c.element : (c.elementEn || c.element);
          return "<tr><td><b>" + esc(t(c.name)) + "</b></td>" +
            "<td>" + esc(t(c.weapon)) + "</td><td>" + esc(elTxt) +
            "</td><td>" + c.rarity + "★</td></tr>";
        }).join("") + "</tbody></table></div>";
    }
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderGlossary() {
    var G = D.glossary;
    if (!G) return;
    setTextSafe("glossary-intro", t(G.intro));
    var host = document.getElementById("glossary-groups");
    if (host) {
      host.innerHTML = G.groups.map(function (grp) {
        var rows = grp.items.map(function (it) {
          return '<div class="card card--pad"><div class="gloss-term">' + escHtml(t(it.term)) +
            "</div><p class=\"small gloss-def\">" + escHtml(t(it.def)) + "</p></div>";
        }).join("");
        return '<div class="gloss-group"><h3 class="gloss-group-title">' + escHtml(t(grp.title)) +
          '</h3><div class="grid grid-2">' + rows + "</div></div>";
      }).join("");
    }
    setTextSafe("glossary-note", t(G.note));
  }

  /* ---------- 日常 / 周常可勾选清单 ---------- */
  function renderDaily() {
    var DD = D.daily;
    if (!DD) return;
    setTextSafe("daily-intro", t(DD.intro));
    setTextSafe("daily-reset-note", t(DD.resetNote));

    function loadState(key) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch (err) { return null; }
    }
    function saveState(key, val) {
      try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (err) {}
    }
    function dayStamp() {
      var d = new Date();
      return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    }
    function weekStamp() {
      var d = new Date();
      var mon = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      var wd = mon.getDay() || 7;
      mon.setDate(mon.getDate() - wd + 1);
      return mon.getFullYear() + "-" + (mon.getMonth() + 1) + "-" + mon.getDate();
    }

    var host = document.getElementById("daily-groups");
    if (host) {
      var state = {};
      DD.groups.forEach(function (grp) {
        var key = "sp_daily_" + grp.id;
        var stamp = grp.id === "daily" ? dayStamp() : weekStamp();
        var saved = loadState(key);
        if (!saved || saved.stamp !== stamp) saved = { stamp: stamp, checked: {} };
        state[grp.id] = saved;
      });

      host.innerHTML = DD.groups.map(function (grp) {
        var saved = state[grp.id];
        var rows = grp.items.map(function (it) {
          var on = !!saved.checked[it.id];
          return '<div class="dcheck-item' + (on ? " done" : "") + '">' +
            '<label class="dcheck-label">' +
            '<input type="checkbox" data-group="' + grp.id + '" data-cid="' + it.id + '"' + (on ? " checked" : "") + ">" +
            '<span class="dcheck-text">' + escHtml(t(it.text)) + "</span></label>" +
            '<p class="dcheck-tip">' + escHtml(t(it.tip)) + "</p></div>";
        }).join("");
        var done = grp.items.filter(function (it) { return saved.checked[it.id]; }).length;
        return '<div class="card card--pad-lg daily-group">' +
          '<div class="daily-group-head"><div><span class="eyebrow">' + escHtml(grp.eyebrow) +
          '</span><h3 class="mt-8">' + escHtml(t(grp.title)) + "</h3>" +
          '<p class="small muted mt-8">' + escHtml(t(grp.note)) + "</p></div>" +
          '<span class="daily-progress" data-progress="' + grp.id + '">' + done + " / " + grp.items.length + "</span></div>" +
          '<div class="dcheck-list mt-14">' + rows + "</div></div>";
      }).join("");

      if (!host.getAttribute("data-bound")) {
        host.setAttribute("data-bound", "1");
        host.addEventListener("change", function (e) {
          var box = e.target;
          if (!box.hasAttribute || !box.hasAttribute("data-cid")) return;
          var gid = box.getAttribute("data-group");
          var cid = box.getAttribute("data-cid");
          var key = "sp_daily_" + gid;
          var st = loadState(key);
          if (!st) st = { stamp: (gid === "daily" ? dayStamp() : weekStamp()), checked: {} };
          if (box.checked) st.checked[cid] = true; else delete st.checked[cid];
          saveState(key, st);
          var item = box.closest(".dcheck-item");
          if (item) item.classList.toggle("done", box.checked);
          var prog = host.querySelector('[data-progress="' + gid + '"]');
          if (prog) {
            var grp = DD.groups.filter(function (g2) { return g2.id === gid; })[0];
            var n = grp ? grp.items.filter(function (it) { return st.checked[it.id]; }).length : 0;
            prog.textContent = n + " / " + (grp ? grp.items.length : 0);
          }
        });
      }
    }

    var B = DD.budget;
    if (B) {
      setTextSafe("daily-budget-title", t(B.title));
      var bh = document.getElementById("daily-budget");
      if (bh) {
        bh.innerHTML = [B.stamina, B.coin].map(function (b) {
          return '<div class="card card--pad"><h4>' + escHtml(t(b.title)) +
            '</h4><p class="small mt-8">' + escHtml(t(b)) + "</p></div>";
        }).join("");
      }
    }
    setTextSafe("daily-note", t(DD.note));
  }

  function renderGrowth() {
    var R = D.growth;
    if (!R) return;
    setTextSafe("growth-intro", t(R.intro));
    setTextSafe("growth-setup-note", t(R.setupNote));
    setTextSafe("growth-steps-title", t(R.stepsTitle));
    var sh = document.getElementById("growth-steps");
    if (sh) {
      sh.innerHTML = '<ol class="num-list">' + R.steps.map(function (s) {
        return "<li><div><b>" + escHtml(t(s.title)) + "</b>" +
          '<p class="mt-8" style="color:var(--silver-200);line-height:1.75">' + escHtml(t(s.body)) + "</p></div></li>";
      }).join("") + "</ol>";
    }
    setTextSafe("growth-resource-title", t(R.resourceTitle));
    var rh = document.getElementById("growth-resources");
    if (rh) {
      rh.innerHTML = '<div class="wtable-wrap"><table class="wtable"><thead><tr>' +
        "<th>" + pick("资源", "Resource") + "</th>" +
        "<th>" + pick("来源", "Sources") + "</th>" +
        "<th>" + pick("用途 / 优先级", "Use / priority") + "</th>" +
        "</tr></thead><tbody>" + R.resources.map(function (x) {
          return "<tr><td><b>" + escHtml(t(x.name)) + "</b></td><td>" + escHtml(t(x.src)) +
            "</td><td>" + escHtml(t(x.use)) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }
    setTextSafe("growth-priority-title", t(R.priorityTitle));
    var ph = document.getElementById("growth-priorities");
    if (ph) {
      ph.innerHTML = '<ul class="checklist">' + R.priorities.map(function (x) {
        return "<li>" + escHtml(t(x)) + "</li>";
      }).join("") + "</ul>";
    }
    setTextSafe("growth-pitfall-title", t(R.pitfallTitle));
    var pih = document.getElementById("growth-pitfalls");
    if (pih) {
      pih.innerHTML = '<ul class="checklist">' + R.pitfalls.map(function (x) {
        return "<li>" + escHtml(t(x)) + "</li>";
      }).join("") + "</ul>";
    }
    setTextSafe("growth-note", t(R.note));
  }

  function setTextSafe(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderAll() {
    renderNav();
    applyStaticText();
    renderAiBadges();
    renderCountdown();
    renderCodes();
    renderCharPreview();
    renderTierList();
    renderCharFilters();
    renderCharList();
    renderCharCompare();
    renderCombatStyles();
    renderElements();
    renderCombatLoop();
    renderModes();
    renderCombatNotes();
    renderTeams();
    renderPools();
    renderCurrency();
    renderRewards();
    renderSystems();
    renderLife();
    renderChallenges();
    renderTools();
    renderRoadmap();
    renderCollabs();
    renderFaq();
    renderCalc();
    renderWeapons();
    renderGlossary();
    renderGrowth();
    renderDaily();
    renderAdSlots();
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectSprite();
    bindLangSwitch();
    bindCopy();
    bindFilters();
    bindModal();
    bindFaq();
    bindNavToggle();
    renderAll();
  });
})();
