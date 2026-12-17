/* 黑神话：悟空攻略手册 · 交互脚本 */
(function () {
  "use strict";

  var KEY = "wukong-guide-progress-v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var tags = function (arr, cls) {
    return (arr || []).map(function (x) { return '<span class="tag ' + (cls || "") + '">' + esc(x) + "</span>"; }).join("");
  };
  var ol = function (arr) {
    return '<ol class="steps">' + (arr || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
  };
  var ul = function (arr) {
    return "<ul>" + (arr || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  };

  var stored = [];
  try { stored = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { stored = []; }
  if (!Array.isArray(stored)) stored = [];

  var S = {
    sec: "home",
    bossCh: "all", bossType: "all", bossHidden: "all", bossDiff: "all", bossQ: "",
    npcCh: "all", npcQ: "",
    mapCh: 1,
    resTab: "spirits", resQ: "",
    achQ: "",
    colTab: "sit",
    done: new Set(stored)
  };

  var CHAPTER_NAMES = window.CHAPTER_NAMES || [];
  var BOSSES = window.BOSSES || [];
  var MAPS = window.MAPS || [];
  var NPCS = window.NPCS || [];
  var RESOURCES = window.RESOURCES || {};
  var BASICS = window.BASICS || {};
  var BUILDS = window.BUILDS || [];
  var QUESTS = window.QUESTS || [];
  var ENDINGS = window.ENDINGS || [];
  var ROOTS = window.ROOTS || [];
  var ACHIEVEMENTS = window.ACHIEVEMENTS || [];
  var UPDATES = window.UPDATES || [];
  var FAQ = window.FAQ || [];
  var SIT_SPOTS = window.SIT_SPOTS || [];
  var SEEDS = window.SEEDS || [];
  var FROGS = window.FROGS || [];
  var YINGSHEN = window.YINGSHEN || [];
  var PORTRAITS = window.PORTRAITS || { bosses: {}, npcs: {} };
  var MAP_IMAGES = window.MAP_IMAGES || {};

  var CH_COLORS = ["#7fae6b", "#d4ac6a", "#7aa6c9", "#b08ad6", "#e05a44", "#f0d49a"];
  /* 无立绘时按章节配色 + 首字生成风格化占位图（零额度、离线可用） */
  function fallbackArt(name, ch) {
    var c = CH_COLORS[(Number(ch) || 1) - 1] || "#d4ac6a";
    var letter = String(name || "?").charAt(0);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c + '" stop-opacity=".38"/>' +
      '<stop offset="1" stop-color="#171310"/></linearGradient></defs>' +
      '<rect width="400" height="240" fill="url(#g)"/>' +
      '<circle cx="200" cy="112" r="72" fill="none" stroke="' + c + '" stroke-opacity=".28" stroke-width="2"/>' +
      '<text x="200" y="150" font-size="96" fill="' + c + '" opacity=".8" text-anchor="middle" font-family="serif">' + letter + '</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function bossArt(b) { return (PORTRAITS.bosses && PORTRAITS.bosses[b.id]) || fallbackArt(b.n, b.ch); }
  function npcArt(n) { return (PORTRAITS.npcs && PORTRAITS.npcs[n.id]) || fallbackArt(n.n, n.ch); }
  function cardPortrait(src, name, cls) {
    return '<div class="portrait ' + (cls || "") + '"><img loading="lazy" src="' + esc(src) + '" alt="' + esc(name) + '"><span class="portrait-name">' + esc(name) + "</span></div>";
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(Array.from(S.done))); } catch (e) { /* ignore */ }
    updateProgress();
  }

  function templeId(ch, name) { return "temple:" + ch + ":" + name; }

  function allTrackables() {
    var out = [];
    BOSSES.forEach(function (b) { out.push(b.id); });
    MAPS.forEach(function (m) {
      m.areas.forEach(function (a) { a.temples.forEach(function (t) { out.push(templeId(m.ch, t)); }); });
    });
    Object.keys(RESOURCES).forEach(function (k) {
      RESOURCES[k].items.forEach(function (_, i) { out.push("res:" + k + ":" + i); });
    });
    QUESTS.forEach(function (q) { out.push(q.id); });
    ACHIEVEMENTS.forEach(function (_, i) { out.push("ach:" + i); });
    [].concat(SIT_SPOTS, SEEDS, FROGS, YINGSHEN).forEach(function (x) { out.push(x.id); });
    return out;
  }

  function updateProgress() {
    var all = allTrackables();
    var n = all.filter(function (id) { return S.done.has(id); }).length;
    var pct = all.length ? Math.round(n / all.length * 100) : 0;
    var bar = $("#progressBar"); if (bar) bar.style.width = pct + "%";
    var p1 = $("#progressPct"); if (p1) p1.textContent = pct + "%";
    var p2 = $("#progressText"); if (p2) p2.textContent = n + " / " + all.length;
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 1800);
  }

  function openModal(html) {
    $("#modalBody").innerHTML = html;
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-panel").scrollTop = 0;
  }
  function closeModal() {
    $("#modal").hidden = true;
    document.body.style.overflow = "";
  }

  function secHead(title, sub) {
    return '<div class="sec-head"><h2>' + esc(title) + "</h2><p>" + esc(sub) + "</p></div>";
  }

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    var hidden = BOSSES.filter(function (b) { return b.hid; }).length;
    var temples = MAPS.reduce(function (s, m) {
      return s + m.areas.reduce(function (t, a) { return t + a.temples.length; }, 0);
    }, 0);
    var resCount = Object.keys(RESOURCES).reduce(function (s, k) { return s + RESOURCES[k].items.length; }, 0);

    var html = [
      '<div class="hero"><h2>天命人，此路该如何走？</h2>',
      '<p>从黑风山到花果山，一份把人物、Boss、地图、资源、支线与结局串在一起的手册。资料按游戏内数据整理，关键节点已标注「别漏」，适合一周目开荒与补收集。</p>',
      '<div class="hero-tags"><span>六回全流程</span><span>Boss 打法与掉落</span><span>隐藏支线链</span><span>全资源速查</span><span>真结局条件</span></div></div>',
      '<div class="stat-row">',
      '<div class="stat"><b>' + BOSSES.length + "</b><span>Boss / 头目条目</span></div>",
      '<div class="stat"><b>' + hidden + "</b><span>隐藏 Boss</span></div>",
      '<div class="stat"><b>' + temples + "</b><span>土地庙点位</span></div>",
      '<div class="stat"><b>' + resCount + "</b><span>资源条目</span></div>",
      "</div>",
      "<h3>六回路线总览</h3>",
      '<div class="grid">'
    ];
    MAPS.forEach(function (m) {
      var mapImg = MAP_IMAGES[m.ch];
      var thumb = mapImg
        ? '<div class="map-thumb"><img loading="lazy" src="' + esc(mapImg) + '" alt="' + esc(m.map) + '"><span class="thumb-ch">第' + m.ch + "回 · " + esc(m.map) + "</span></div>"
        : "";
      html.push('<div class="card clickable" data-go="maps" data-map-ch="' + m.ch + '">',
        thumb,
        '<div class="card-title"><span class="tag gold">第' + m.ch + "回</span>" + esc(m.name) + " · " + esc(m.full) + "</div>",
        '<div class="card-sub">行旅图：' + esc(m.map) + " · " + esc(m.cost) + "</div>",
        '<p>' + esc(m.route) + "</p></div>");
    });
    html.push("</div>", "<h3>一周目最关键的 6 件事</h3>", '<div class="grid wide">');
    [
      ["定身法", "牯护院战中黑风山土地传授，开荒第一神技。"],
      ["幽魂精魄", "第一章前期最强打断技；没吸到就土地庙【拾遗】。"],
      ["定风珠", "第二章黄金引路支线，黄风大圣三阶段必需。"],
      ["绣花针", "第四章紫云山隐藏线，百眼魔君金光阵直接破。"],
      ["梅山线", "第三章开启，击败二郎神取【意根】，决定真结局。"],
      ["珍玩栏", "每番轮回击败寅虎 +1，最多 5 格，别忘扩。"]
    ].forEach(function (x, i) {
      html.push('<div class="card"><div class="card-title"><span class="tag red">' + (i + 1) + "</span>" + esc(x[0]) + "</div><p>" + esc(x[1]) + "</p></div>");
    });
    html.push("</div>", "<h3>快速入口</h3>", '<div class="filters">');
    [["bosses", "Boss 攻略"], ["maps", "地图 / 土地庙"], ["resources", "资源图鉴"], ["quests", "支线与隐藏"], ["endings", "真结局条件"]].forEach(function (x) {
      html.push('<button class="chip" data-go="' + x[0] + '">' + x[1] + " →</button>");
    });
    html.push("</div>");
    $("#home").innerHTML = html.join("");
  }

  /* ---------------- 新手入门 ---------------- */
  function renderBasics() {
    var html = [secHead("新手入门", "把战斗底层逻辑和资源规则先理清，后面少走很多弯路。"), "<h3>常用操作</h3>", '<div class="table-wrap"><table><thead><tr><th>动作</th><th>按键</th><th>说明</th></tr></thead><tbody>'];
    BASICS.controls.forEach(function (r) {
      html.push("<tr><td>" + esc(r[0]) + '</td><td class="nowrap"><span class="kbd">' + esc(r[1]) + "</span></td><td>" + esc(r[2]) + "</td></tr>");
    });
    html.push("</tbody></table></div>", "<h3>核心战斗机制</h3>", '<div class="grid wide">');
    BASICS.combat.forEach(function (c, ci) {
      html.push('<div class="card" data-qa-anchor="basic-' + ci + '"><div class="card-title">' + esc(c.n) + "</div><p>" + esc(c.d) + "</p></div>");
    });
    html.push("</div>", "<h3>资源与货币</h3>", '<div class="table-wrap"><table><thead><tr><th>资源</th><th>用途</th></tr></thead><tbody>');
    BASICS.currencies.forEach(function (r) { html.push("<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"); });
    html.push("</tbody></table></div>", "<h3>开荒避坑清单</h3>", '<div class="callout warn"><b>这些节点错过很难补：</b>' + ul(BASICS.tips) + "</div>");
    $("#basics").innerHTML = html.join("");
  }

  /* ---------------- 流派配装 ---------------- */
  function renderBuilds() {
    var html = [secHead("流派配装", "四套思路覆盖开荒、反制、异常与召唤。天赋可免费重修，放心试。"), '<div class="grid wide">'];
    BUILDS.forEach(function (b, bi) {
      html.push('<div class="card" data-qa-anchor="build-' + bi + '" style="border-top:3px solid ' + b.color + '">',
        '<div class="card-title">' + esc(b.n) + '</div><div class="card-sub">' + esc(b.tag) + "</div>",
        "<p>" + esc(b.desc) + "</p>",
        '<div class="kv">',
        "<dt>兵器</dt><dd>" + esc(b.gear.weapon) + "</dd>",
        "<dt>披挂</dt><dd>" + esc(b.gear.armor) + "</dd>",
        "<dt>法术</dt><dd>" + esc(b.gear.spells) + "</dd>",
        "<dt>精魄</dt><dd>" + esc(b.gear.spirit) + "</dd>",
        "<dt>珍玩</dt><dd>" + esc(b.gear.curios) + "</dd>",
        "<dt>酒食</dt><dd>" + esc(b.gear.wine) + "</dd>",
        "</div>",
        "<h4>加点优先级</h4>" + ul(b.skills),
        "<h4>战斗循环</h4>" + ol(b.play),
        "</div>");
    });
    html.push("</div>");
    $("#builds").innerHTML = html.join("");
  }

  /* ---------------- 人物 ---------------- */
  function npcDetail(n) {
    return [
      '<div class="detail-hero"><div class="detail-portrait"><img src="' + esc(npcArt(n)) + '" alt="' + esc(n.n) + '"></div>',
      '<div class="detail-head"><h2 style="color:var(--gold-2);font-family:var(--serif);margin-top:0">' + esc(n.n) + "</h2>",
      '<div class="tags">' + tags(["第" + n.ch + "回", n.role]) + "</div>",
      '<dl class="kv"><dt>位置</dt><dd>' + esc(n.loc) + "</dd><dt>身份</dt><dd>" + esc(n.role) + "</dd></dl></div></div>",
      "<h3>作用</h3><p>" + esc(n.use) + "</p>",
      '<div class="callout tip"><b>提示：</b>' + esc(n.tips) + "</div>"
    ].join("");
  }

  function renderNpcs() {
    var q = S.npcQ.trim().toLowerCase();
    var list = NPCS.filter(function (n) {
      if (S.npcCh !== "all" && String(n.ch) !== S.npcCh) return false;
      if (!q) return true;
      return (n.n + n.role + n.loc + n.use + n.tips).toLowerCase().indexOf(q) >= 0;
    });
    var html = [secHead("人物图鉴", "关键 NPC 的功能、出现章节与不可错过的作用。"), '<div class="filters">',
      '<div class="chip-group"><button class="chip ' + (S.npcCh === "all" ? "active" : "") + '" data-filter="npc-ch" data-val="all">全部</button>'];
    [1, 2, 3, 4, 5, 6].forEach(function (c) {
      html.push('<button class="chip ' + (S.npcCh === String(c) ? "active" : "") + '" data-filter="npc-ch" data-val="' + c + '">第' + c + "回</button>");
    });
    html.push('</div><input type="search" id="npcQ" placeholder="搜索人物…" value="' + esc(S.npcQ) + '"><span class="filter-count">' + list.length + " 位</span></div>", '<div class="grid">');
    list.forEach(function (n) {
      html.push('<div class="card clickable" data-open-npc="' + esc(n.id) + '">',
        cardPortrait(npcArt(n), n.n),
        '<div class="card-title">' + esc(n.n) + '</div><div class="card-sub">' + tags(["第" + n.ch + "回", n.role]) + "</div>",
        "<p>" + esc(n.use) + "</p></div>");
    });
    if (!list.length) html.push('<div class="empty">没有匹配的人物</div>');
    html.push("</div>");
    $("#npcs").innerHTML = html.join("");
  }

  /* ---------------- Boss ---------------- */
  function bossDetail(b) {
    var done = S.done.has(b.id);
    var html = [
      '<div class="detail-hero"><div class="detail-portrait"><img src="' + esc(bossArt(b)) + '" alt="' + esc(b.n) + '"></div>',
      '<div class="detail-head"><h2 style="color:var(--gold-2);font-family:var(--serif);margin-top:0">' + esc(b.n) + "</h2>",
      '<div class="tags">' + tags([CHAPTER_NAMES[b.ch] || "第" + b.ch + "回", b.t, "难度 " + "★".repeat(b.d)], "gold") + (b.hid ? tags(["隐藏"], "red") : "") + "</div>",
      '<dl class="kv"><dt>位置</dt><dd>' + esc(b.loc) + "</dd><dt>掉落</dt><dd>" + esc((b.drop || []).join(" · ")) + "</dd></dl></div></div>",
      "<h3>档案</h3><p>" + esc(b.sum) + "</p>"
    ];
    if (b.mech && b.mech.length) html.push("<h3>机制要点</h3>" + ol(b.mech));
    if (b.moves && b.moves.length) {
      html.push('<h3>主要招式</h3><div class="table-wrap"><table><thead><tr><th>招式</th><th>说明</th></tr></thead><tbody>');
      b.moves.forEach(function (m) { html.push("<tr><td>" + esc(m.n) + "</td><td>" + esc(m.d) + "</td></tr>"); });
      html.push("</tbody></table></div>");
    }
    html.push("<h3>推荐打法</h3>" + ol(b.tips));
    html.push('<div class="callout ' + (done ? "tip" : "warn") + '"><b>' + (done ? "已击败" : "未击败") + "</b> · 点击下面按钮切换收集状态。</div>");
    html.push('<p><button class="ghost-btn" data-toggle="' + esc(b.id) + '">' + (done ? "✓ 已击败（点击取消）" : "□ 标记为已击败") + "</button></p>");
    return html.join("");
  }

  function renderBosses() {
    var q = S.bossQ.trim().toLowerCase();
    var list = BOSSES.filter(function (b) {
      if (S.bossCh !== "all" && String(b.ch) !== S.bossCh) return false;
      if (S.bossType !== "all" && b.t !== S.bossType) return false;
      if (S.bossHidden === "hidden" && !b.hid) return false;
      if (S.bossHidden === "normal" && b.hid) return false;
      if (S.bossDiff !== "all" && String(b.d) !== S.bossDiff) return false;
      if (!q) return true;
      return (b.n + b.loc + b.sum + (b.drop || []).join(" ") + (b.tips || []).join(" ")).toLowerCase().indexOf(q) >= 0;
    });
    var html = [secHead("Boss 攻略", "按章节浏览全部头目、妖王与首领；点击卡片查看机制、招式与掉落。"), '<div class="tabs">',
      '<button class="tab ' + (S.bossCh === "all" ? "active" : "") + '" data-filter="boss-ch" data-val="all">全部</button>'];
    [1, 2, 3, 4, 5, 6].forEach(function (c) {
      html.push('<button class="tab ' + (S.bossCh === String(c) ? "active" : "") + '" data-filter="boss-ch" data-val="' + c + '">第' + c + "回</button>");
    });
    html.push("</div>", '<div class="filters">', '<div class="chip-group">');
    [["all", "全部类型"], ["头目", "头目"], ["妖王", "妖王"], ["首领", "首领"]].forEach(function (x) {
      html.push('<button class="chip ' + (S.bossType === x[0] ? "active" : "") + '" data-filter="boss-type" data-val="' + x[0] + '">' + x[1] + "</button>");
    });
    html.push("</div>", '<div class="chip-group">');
    [["all", "全部"], ["hidden", "仅隐藏"], ["normal", "仅主线"]].forEach(function (x) {
      html.push('<button class="chip ' + (S.bossHidden === x[0] ? "active" : "") + '" data-filter="boss-hidden" data-val="' + x[0] + '">' + x[1] + "</button>");
    });
    html.push("</div>", '<div class="chip-group">');
    [["all", "全难度"], ["3", "★★★"], ["4", "★★★★"], ["5", "★★★★★"]].forEach(function (x) {
      html.push('<button class="chip ' + (S.bossDiff === x[0] ? "active" : "") + '" data-filter="boss-diff" data-val="' + x[0] + '">' + x[1] + "</button>");
    });
    html.push('</div><input type="search" id="bossQ" placeholder="搜索 Boss 名称 / 掉落…" value="' + esc(S.bossQ) + '"><span class="filter-count">' + list.length + " 条</span></div>", '<div class="grid">');
    list.forEach(function (b) {
      var done = S.done.has(b.id);
      html.push('<div class="card clickable boss-card" data-open-boss="' + esc(b.id) + '">',
        cardPortrait(bossArt(b), b.n),
        '<button class="check ' + (done ? "done" : "") + '" data-toggle="' + esc(b.id) + '" title="标记击败">✓</button>',
        '<div class="meta">' + tags([b.t], "blue") + (b.hid ? tags(["隐藏"], "red") : "") + '<span class="diff">' + "★".repeat(b.d) + "</span></div>",
        '<div class="card-title">' + esc(b.n) + "</div>",
        '<div class="card-sub">' + esc(CHAPTER_NAMES[b.ch] || "") + " · " + esc(b.loc) + "</div>",
        '<div class="sum">' + esc(b.sum) + "</div>",
        '<div class="drop">掉落：' + esc((b.drop || []).join(" / ")) + "</div></div>");
    });
    if (!list.length) html.push('<div class="empty">没有匹配的 Boss，试试清空筛选。</div>');
    html.push("</div>");
    $("#bosses").innerHTML = html.join("");
  }

  /* ---------------- 地图 ---------------- */
  function renderMaps() {
    var m = MAPS.filter(function (x) { return x.ch === S.mapCh; })[0] || MAPS[0];
    var html = [secHead("地图与土地庙", "六回行旅图、土地庙点位与关键路线。点击土地庙可标记是否已上香。"), '<div class="tabs">'];
    MAPS.forEach(function (x) {
      html.push('<button class="tab ' + (x.ch === S.mapCh ? "active" : "") + '" data-filter="map-ch" data-val="' + x.ch + '">第' + x.ch + "回 · " + esc(x.name) + "</button>");
    });
    html.push("</div>");
    var banner = MAP_IMAGES[m.ch]
      ? '<div class="map-banner"><img src="' + esc(MAP_IMAGES[m.ch]) + '" alt="' + esc(m.map) + '"><div class="map-banner-cap"><h3>' + esc(m.name) + " · " + esc(m.full) + "</h3><p>行旅图【" + esc(m.map) + "】 · " + esc(m.cost) + "</p></div></div>"
      : "";
    html.push(banner, '<div class="callout"><b>行旅图：</b>' + esc(m.map) + " · " + esc(m.cost) + '<div style="margin-top:6px">' + esc(m.route) + "</div></div>", '<div class="grid wide">');
    m.areas.forEach(function (a) {
      html.push('<div class="map-area"><h4>' + esc(a.n) + "</h4>", '<div class="temples">');
      a.temples.forEach(function (t) {
        var id = templeId(m.ch, t);
        html.push('<span class="temple ' + (S.done.has(id) ? "done" : "") + '" data-toggle="' + esc(id) + '" title="点击标记上香">' + (S.done.has(id) ? "✓ " : "") + esc(t) + "</span>");
      });
      html.push("</div><p class=\"small muted\" style=\"margin:8px 0 0\">" + esc(a.note) + "</p></div>");
    });
    html.push("</div>", "<h3>地图快捷键与记号</h3>", '<div class="table-wrap"><table><thead><tr><th>按键</th><th>功能</th></tr></thead><tbody>');
    window.MAP_SHORTCUTS.forEach(function (x) { html.push('<tr><td class="nowrap"><span class="kbd">' + esc(x.k) + "</span></td><td>" + esc(x.d) + "</td></tr>"); });
    html.push("</tbody></table></div>", "<h3>土地庙功能一览</h3>", '<div class="grid">');
    window.SHRINE_FUNCTIONS.forEach(function (f) {
      html.push('<div class="card"><div class="card-title">' + esc(f.n) + "</div><p>" + esc(f.d) + "</p></div>");
    });
    html.push("</div>");
    $("#maps").innerHTML = html.join("");
  }

  /* ---------------- 支线 ---------------- */
  function questDetail(q) {
    var done = S.done.has(q.id);
    return [
      '<h2 style="color:var(--gold-2);font-family:var(--serif)">' + esc(q.n) + "</h2>",
      '<div class="tags">' + tags(["第" + q.ch + "回", q.type], "gold") + "</div>",
      "<h3>触发</h3><p>" + esc(q.trigger) + "</p>",
      "<h3>流程</h3>" + ol(q.steps),
      '<div class="callout tip"><b>奖励：</b>' + esc(q.reward) + "</div>",
      '<div class="callout warn"><b>注意：</b>' + esc(q.warn) + "</div>",
      '<p><button class="ghost-btn" data-toggle="' + esc(q.id) + '">' + (done ? "✓ 已完成（点击取消）" : "□ 标记为已完成") + "</button></p>"
    ].join("");
  }

  function renderQuests() {
    var html = [secHead("支线与隐藏", "隐藏地图、关键道具与真结局链条。橙色「别漏」节点建议在关底前完成。"), '<div class="grid wide">'];
    QUESTS.forEach(function (q) {
      var done = S.done.has(q.id);
      html.push('<div class="card clickable" data-open-quest="' + esc(q.id) + '">',
        '<button class="check ' + (done ? "done" : "") + '" data-toggle="' + esc(q.id) + '" title="标记完成">✓</button>',
        '<div class="card-title">' + esc(q.n) + '</div><div class="card-sub">' + tags(["第" + q.ch + "回", q.type]) + "</div>",
        "<p><b>触发：</b>" + esc(q.trigger) + "</p>",
        ol(q.steps),
        '<div class="callout tip"><b>奖励：</b>' + esc(q.reward) + "</div>",
        '<div class="callout warn">' + esc(q.warn) + "</div></div>");
    });
    html.push("</div>");
    $("#quests").innerHTML = html.join("");
  }

  /* ---------------- 资源 ---------------- */
  function renderResources() {
    var cat = RESOURCES[S.resTab] || RESOURCES.spirits;
    var q = S.resQ.trim().toLowerCase();
    var rows = cat.items.filter(function (row) {
      if (!q) return true;
      return row.join(" ").toLowerCase().indexOf(q) >= 0;
    });
    var html = [secHead("资源图鉴", "精魄、珍玩、变化、法术、兵器、法宝、酒食、葫芦、披挂与丹药，一页速查。"), '<div class="tabs">'];
    Object.keys(RESOURCES).forEach(function (k) {
      html.push('<button class="tab ' + (k === S.resTab ? "active" : "") + '" data-filter="res-tab" data-val="' + k + '">' + esc(RESOURCES[k].label) + "</button>");
    });
    html.push("</div>", '<div class="callout">' + esc(cat.desc) + "</div>", '<div class="filters">',
      '<input type="search" id="resQ" placeholder="搜索' + esc(cat.label) + '…" value="' + esc(S.resQ) + '">',
      '<span class="filter-count">' + rows.length + " / " + cat.items.length + " 条</span></div>",
      '<div class="table-wrap"><table><thead><tr><th style="width:42px">✓</th>');
    cat.cols.forEach(function (c) { html.push("<th>" + esc(c) + "</th>"); });
    html.push("</tr></thead><tbody>");
    rows.forEach(function (row) {
      var idx = cat.items.indexOf(row);
      var id = "res:" + S.resTab + ":" + idx;
      var done = S.done.has(id);
      html.push('<tr><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(id) + '">' + (done ? "✓" : "") + "</button></td>");
      html.push('<td class="nowrap"><b>' + esc(row[0]) + "</b></td>");
      for (var i = 1; i < cat.cols.length; i++) html.push("<td>" + esc(row[i] || "") + "</td>");
      html.push("</tr>");
    });
    if (!rows.length) html.push('<tr><td colspan="' + (cat.cols.length + 1) + '" class="empty">没有匹配条目</td></tr>');
    html.push("</tbody></table></div>");
    $("#resources").innerHTML = html.join("");
  }

  /* ---------------- 全收集清单 ---------------- */
  var COL_TABS = [
    { k: "sit", label: "打坐点 · 蒲团", data: SIT_SPOTS, ach: "入定蒲团五十五难", note: "全 24 处蒲团打坐，提升修为并解锁成就。点表格 ✓ 逐项打卡。" },
    { k: "seed", label: "种子", data: SEEDS, ach: "收集全部种子", note: "采集药材约 5% 掉落，击败特定精怪必掉。交给辰龙（画里乾坤支线）栽培，定期收药材。" },
    { k: "frog", label: "六只蛙", data: FROGS, ach: "蛙声一片六十六难", note: "每回各一只蛙，全部击败后可将「波波浪浪」精魄升至神珍级，伤害极高。" },
    { k: "ys", label: "影神图", data: YINGSHEN, ach: "半个不少七十三难", note: "图鉴共 210 条（游戏内收录 203）：小妖 90、头目 55、妖王 26、人物 32，另有 7 项游戏内未独立收录。全收集至少需二番轮回；大圣残躯、袁守诚须通关后解锁。" }
  ];

  function renderCollectibles() {
    var tab = COL_TABS.filter(function (t) { return t.k === S.colTab; })[0] || COL_TABS[0];
    var doneCnt = tab.data.filter(function (x) { return S.done.has(x.id); }).length;
    var html = [secHead("全收集清单", "打坐点、种子、六只蛙与影神图逐项核对，点击 ✓ 打卡，进度自动保存在本地。"), '<div class="tabs">'];
    COL_TABS.forEach(function (t) {
      var c = t.data.filter(function (x) { return S.done.has(x.id); }).length;
      html.push('<button class="tab ' + (t.k === S.colTab ? "active" : "") + '" data-filter="col-tab" data-val="' + t.k + '">' + esc(t.label) + " <small>" + c + "/" + t.data.length + "</small></button>");
    });
    html.push("</div>", '<div class="callout tip"><b>' + esc(tab.ach) + "：</b>" + esc(tab.note) + "</div>",
      '<div class="filters"><span class="filter-count">' + doneCnt + " / " + tab.data.length + " 已收集 · " + Math.round(doneCnt / tab.data.length * 100) + "%</span></div>",
      '<div class="table-wrap"><table><thead><tr><th style="width:42px">✓</th>');

    if (tab.k === "sit") {
      html.push("<th>打坐点</th><th>章回</th><th>区域</th><th>最近土地庙</th><th>到达路线</th></tr></thead><tbody>");
      tab.data.forEach(function (x) {
        html.push('<tr data-qa-anchor="col-' + esc(x.id) + '"><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(x.id) + '">' + (S.done.has(x.id) ? "✓" : "") + "</button></td>",
          '<td class="nowrap"><b>' + esc(x.n) + "</b></td><td>第" + x.ch + "回</td><td>" + esc(x.loc) + "</td><td>「" + esc(x.temple) + "」</td><td>" + esc(x.how) + "</td></tr>");
      });
    } else if (tab.k === "seed") {
      html.push("<th>种子</th><th>品质</th><th>章回</th><th>获取方式</th><th>栽培产出</th></tr></thead><tbody>");
      tab.data.forEach(function (x) {
        html.push('<tr data-qa-anchor="col-' + esc(x.id) + '"><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(x.id) + '">' + (S.done.has(x.id) ? "✓" : "") + "</button></td>",
          '<td class="nowrap"><b>' + esc(x.n) + "</b></td><td>" + esc(x.q) + "</td><td>第" + x.ch + "回</td><td>" + esc(x.how) + "</td><td>" + esc(x.use) + "</td></tr>");
      });
    } else if (tab.k === "frog") {
      html.push("<th>蛙</th><th>章回</th><th>位置</th><th>土地庙</th><th>寻找路线</th></tr></thead><tbody>");
      tab.data.forEach(function (x) {
        html.push('<tr data-qa-anchor="col-' + esc(x.id) + '"><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(x.id) + '">' + (S.done.has(x.id) ? "✓" : "") + "</button></td>",
          '<td class="nowrap"><b>' + esc(x.n) + "</b></td><td>第" + x.ch + "回</td><td>" + esc(x.loc) + "</td><td>「" + esc(x.temple) + "」</td><td>" + esc(x.how) + "</td></tr>");
      });
    } else {
      html.push("<th>影神图条目</th><th>类别</th><th>章回</th><th>获取方式</th></tr></thead><tbody>");
      var catCh = { 小妖: "击败对应敌人（巫山小妖为主线获得）", 头目: "击败对应敌人；大姐/三姐/五妹/六妹主线、四姐支线", 妖王: "击败对应妖王", 人物: "击败/主线/支线获得，详见人物图鉴" };
      var lastCat = "";
      tab.data.forEach(function (x) {
        if (x.cat !== lastCat) {
          html.push('<tr class="ys-group"><td colspan="5">' + esc(x.cat) + " · " + tab.data.filter(function (y) { return y.cat === x.cat; }).length + " 条</td></tr>");
          lastCat = x.cat;
        }
        html.push('<tr data-qa-anchor="col-' + esc(x.id) + '"><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(x.id) + '">' + (S.done.has(x.id) ? "✓" : "") + "</button></td>",
          '<td class="nowrap"><b>' + esc(x.n) + "</b>" + (x.ni ? ' <span class="tag red">未独立收录</span>' : "") + '</td><td>' + esc(x.cat) + "</td><td>" + (x.ch ? "第" + x.ch + "回" : "跨回") + "</td><td>" + esc(catCh[x.cat]) + "</td></tr>");
      });
    }
    html.push("</tbody></table></div>",
      '<div class="callout"><b>提示：</b>影神图未独立收录的 7 项（菇男、狮天兵、幽魂、蘑女、九叶灵芝精、石猿、青面獠牙兽）不占用收集进度；此处列出供对照。注：BWIKI 曾误标「小灵芝精」未收录，实为收录条目，已按官方 203 收录数更正。</div>');
    $("#collectibles").innerHTML = html.join("");
  }

  /* ---------------- 结局 ---------------- */
  function renderEndings() {
    var html = [secHead("结局与周目", "分歧点只有一个：是否持有大圣第六根【意根】。"), '<div class="grid wide">'];
    ENDINGS.forEach(function (e, ei) {
      html.push('<div class="card" data-qa-anchor="ending-' + ei + '" style="border-top:3px solid ' + e.color + '">',
        '<div class="card-title">' + esc(e.n) + '</div><div class="card-sub">' + tags([e.tag], "gold") + "</div>",
        "<p><b>触发：</b>" + esc(e.cond) + "</p>",
        "<h4>流程</h4>" + ol(e.flow),
        '<div class="callout warn">' + esc(e.note) + "</div></div>");
    });
    html.push("</div>", "<h3>六根与章节</h3>", '<div class="table-wrap"><table><thead><tr><th>章回</th><th>根器</th><th>来源</th><th>要点</th></tr></thead><tbody>');
    ROOTS.forEach(function (r, ri) {
      html.push('<tr data-qa-anchor="root-' + ri + '"><td>第' + r.ch + '回</td><td class="nowrap"><b>' + esc(r.n) + "</b></td><td>" + esc(r.boss) + "</td><td>" + esc(r.hint) + "</td></tr>");
    });
    html.push("</tbody></table></div>", '<div class="callout tip"><b>意根链一句话版：</b>第一章辟火罩 → 第二章定风珠 + 石中人/疯虎 → 第三章瓜田 + 小张太子/翠笠武师 → 浮屠界壁画进梅山 → 击败二郎神 → 最终战自动真结局。</div>');
    $("#endings").innerHTML = html.join("");
  }

  /* ---------------- 成就 ---------------- */
  function renderAchievements() {
    var q = S.achQ.trim().toLowerCase();
    var html = [secHead("八十一难成就", "精选关键成就与解锁条件。完整 81 项以游戏内成就列表为准。"), '<div class="filters">',
      '<input type="search" id="achQ" placeholder="搜索成就…" value="' + esc(S.achQ) + '"></div>',
      '<div class="table-wrap"><table><thead><tr><th style="width:42px">✓</th><th>成就</th><th>达成条件</th></tr></thead><tbody>'];
    ACHIEVEMENTS.forEach(function (a, i) {
      if (q && (a[0] + a[1]).toLowerCase().indexOf(q) < 0) return;
      var id = "ach:" + i;
      var done = S.done.has(id);
      html.push('<tr><td><button class="check" style="position:static;display:grid" data-toggle="' + esc(id) + '">' + (done ? "✓" : "") + "</button></td>",
        "<td>" + esc(a[0]) + "</td><td>" + esc(a[1]) + "</td></tr>");
    });
    html.push("</tbody></table></div>");
    $("#achievements").innerHTML = html.join("");
  }

  /* ---------------- 版本 ---------------- */
  function renderUpdates() {
    var html = [secHead("版本与更新", "发售内容与后续挑战模式。具体更新条目以游戏内版本和官方公告为准。"), '<div class="grid wide">'];
    UPDATES.forEach(function (u) {
      html.push('<div class="card"><div class="card-title">' + esc(u.v) + '</div><div class="card-sub">' + esc(u.date) + "</div>" + ul(u.items) + "</div>");
    });
    html.push("</div>", "<h3>常见问题</h3>");
    FAQ.forEach(function (f, fi) {
      html.push('<details class="card" data-qa-anchor="faq-' + fi + '" style="margin-bottom:8px"><summary style="cursor:pointer;font-weight:600;color:var(--gold-2)">' + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>");
    });
    $("#updates").innerHTML = html.join("");
  }

  var RENDER = {
    home: renderHome, basics: renderBasics, builds: renderBuilds, npcs: renderNpcs,
    bosses: renderBosses, maps: renderMaps, quests: renderQuests, resources: renderResources,
    collectibles: renderCollectibles,
    endings: renderEndings, achievements: renderAchievements, updates: renderUpdates
  };

  function renderCurrent() {
    if (RENDER[S.sec]) RENDER[S.sec]();
    updateProgress();
  }

  function go(sec, opts) {
    if (!RENDER[sec]) sec = "home";
    S.sec = sec;
    $$(".section").forEach(function (el) { el.hidden = el.id !== sec; });
    $$(".nav-link").forEach(function (a) { a.classList.toggle("active", a.dataset.sec === sec); });
    renderCurrent();
    if (!opts || !opts.noHash) location.hash = sec;
    window.scrollTo({ top: 0, behavior: "auto" });
    $("#sidebar").classList.remove("open");
  }

  /* ---------------- 全局搜索 ---------------- */
  function searchIndex() {
    var idx = [];
    BOSSES.forEach(function (b) {
      idx.push({ t: b.n, s: "Boss · " + (CHAPTER_NAMES[b.ch] || "") + " · " + b.loc, sec: "bosses", act: ["boss", b.id], k: (b.n + b.loc + b.sum + (b.drop || []).join(" ")).toLowerCase() });
    });
    NPCS.forEach(function (n) {
      idx.push({ t: n.n, s: "人物 · 第" + n.ch + "回 · " + n.role, sec: "npcs", act: ["npc", n.id], k: (n.n + n.role + n.loc + n.use).toLowerCase() });
    });
    MAPS.forEach(function (m) {
      m.areas.forEach(function (a) { a.temples.forEach(function (t) {
        idx.push({ t: t, s: "土地庙 · " + m.name + " · " + a.n, sec: "maps", act: ["map", m.ch], k: (t + a.n + m.name).toLowerCase() });
      }); });
    });
    Object.keys(RESOURCES).forEach(function (key) {
      var c = RESOURCES[key];
      c.items.forEach(function (row, i) {
        idx.push({ t: row[0], s: c.label + " · " + (row[1] || ""), sec: "resources", act: ["res", key, i], k: (row.join(" ")).toLowerCase() });
      });
    });
    QUESTS.forEach(function (q) {
      idx.push({ t: q.n, s: "支线 · 第" + q.ch + "回 · " + q.type, sec: "quests", act: ["quest", q.id], k: (q.n + q.trigger + (q.steps || []).join(" ")).toLowerCase() });
    });
    [].concat(SIT_SPOTS, SEEDS, FROGS, YINGSHEN).forEach(function (x) {
      idx.push({ t: x.n, s: "全收集 · " + (x.cat || (x.temple ? "打坐点/六蛙" : "种子")), sec: "collectibles", act: ["col", x.id], k: (x.n + " " + (x.how || "") + " " + (x.loc || "")).toLowerCase() });
    });
    FAQ.forEach(function (f) {
      idx.push({ t: f[0], s: "常见问题", sec: "updates", act: null, k: (f[0] + f[1]).toLowerCase() });
    });
    return idx;
  }
  var INDEX = searchIndex();

  function runSearch() {
    var input = $("#globalSearch");
    var box = $("#searchResults");
    var q = input.value.trim().toLowerCase();
    if (!q) { box.hidden = true; box.innerHTML = ""; return; }
    var hits = INDEX.filter(function (x) { return x.k.indexOf(q) >= 0; }).slice(0, 14);
    box.innerHTML = hits.length ? hits.map(function (x, i) {
      return '<div class="sr-item" data-hit="' + i + '"><div class="sr-title">' + esc(x.t) + '</div><div class="sr-sub">' + esc(x.s) + "</div></div>";
    }).join("") : '<div class="sr-empty">没有找到相关内容</div>';
    box._hits = hits;
    box.hidden = false;
  }

  /* ---------------- 事件 ---------------- */
  /* 定位到某个全收集条目：切到对应标签并高亮滚动 */
  function openCollectible(id) {
    var tab = "sit";
    if (SEEDS.some(function (x) { return x.id === id; })) tab = "seed";
    else if (FROGS.some(function (x) { return x.id === id; })) tab = "frog";
    else if (YINGSHEN.some(function (x) { return x.id === id; })) tab = "ys";
    S.colTab = tab;
    renderCollectibles();
    var el = document.querySelector('[data-qa-anchor="col-' + id.replace(/"/g, "") + '"]');
    if (el) {
      el.classList.add("qa-anchor-hit");
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); }
      setTimeout(function () { el.classList.remove("qa-anchor-hit"); }, 3200);
    }
  }

  function toggleDone(id) {
    if (S.done.has(id)) S.done.delete(id); else S.done.add(id);
    save();
    var open = !$("#modal").hidden;
    var active = $("#modalBody");
    var wasModal = "";
    if (open && active.querySelector("[data-toggle]")) wasModal = active.querySelector("[data-toggle]").dataset.toggle;
    renderCurrent();
    if (open) {
      if (wasModal.indexOf("b-") === 0) {
        var b = BOSSES.filter(function (x) { return x.id === wasModal; })[0];
        if (b) openModal(bossDetail(b));
      } else if (wasModal.indexOf("q-") === 0) {
        var q = QUESTS.filter(function (x) { return x.id === wasModal; })[0];
        if (q) openModal(questDetail(q));
      }
    }
    toast(S.done.has(id) ? "已标记完成" : "已取消标记");
  }

  document.addEventListener("click", function (e) {
    var t = e.target;

    if (t.closest("[data-close]")) { closeModal(); return; }

    var tg = t.closest("[data-toggle]");
    if (tg) { e.stopPropagation(); toggleDone(tg.dataset.toggle); return; }

    var goEl = t.closest("[data-go]");
    if (goEl) {
      var sec = goEl.dataset.go;
      if (goEl.dataset.mapCh) S.mapCh = Number(goEl.dataset.mapCh);
      go(sec);
      return;
    }

    var hit = t.closest("[data-hit]");
    if (hit) {
      var x = ($("#searchResults")._hits || [])[Number(hit.dataset.hit)];
      if (!x) return;
      $("#searchResults").hidden = true;
      $("#globalSearch").value = "";
      go(x.sec);
      if (x.act) {
        if (x.act[0] === "boss") {
          var b = BOSSES.filter(function (z) { return z.id === x.act[1]; })[0];
          if (b) openModal(bossDetail(b));
        } else if (x.act[0] === "npc") {
          var n = NPCS.filter(function (z) { return z.id === x.act[1]; })[0];
          if (n) openModal(npcDetail(n));
        } else if (x.act[0] === "quest") {
          var q = QUESTS.filter(function (z) { return z.id === x.act[1]; })[0];
          if (q) openModal(questDetail(q));
        } else if (x.act[0] === "res") {
          S.resTab = x.act[1]; S.resQ = "";
          renderResources();
          var table = $("#resources .table-wrap");
          if (table) table.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (x.act[0] === "map") {
          S.mapCh = x.act[1];
          renderMaps();
        } else if (x.act[0] === "col") {
          openCollectible(x.act[1]);
        }
      }
      return;
    }

    var nav = t.closest(".nav-link");
    if (nav) { e.preventDefault(); go(nav.dataset.sec); return; }

    var filter = t.closest("[data-filter]");
    if (filter) {
      var v = filter.dataset.val;
      switch (filter.dataset.filter) {
        case "boss-ch": S.bossCh = v; break;
        case "boss-type": S.bossType = v; break;
        case "boss-hidden": S.bossHidden = v; break;
        case "boss-diff": S.bossDiff = v; break;
        case "npc-ch": S.npcCh = v; break;
        case "map-ch": S.mapCh = Number(v); break;
        case "res-tab": S.resTab = v; S.resQ = ""; break;
        case "col-tab": S.colTab = v; break;
      }
      renderCurrent();
      return;
    }

    var ob = t.closest("[data-open-boss]");
    if (ob) {
      var bb = BOSSES.filter(function (z) { return z.id === ob.dataset.openBoss; })[0];
      if (bb) openModal(bossDetail(bb));
      return;
    }
    var on = t.closest("[data-open-npc]");
    if (on) {
      var nn = NPCS.filter(function (z) { return z.id === on.dataset.openNpc; })[0];
      if (nn) openModal(npcDetail(nn));
      return;
    }
    var oq = t.closest("[data-open-quest]");
    if (oq) {
      var qq = QUESTS.filter(function (z) { return z.id === oq.dataset.openQuest; })[0];
      if (qq) openModal(questDetail(qq));
      return;
    }

    if (t.closest("#menuBtn")) { $("#sidebar").classList.toggle("open"); return; }
    if (t.closest("#backTop")) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (t.closest("#progressBtn")) {
      var all = allTrackables();
      var n = all.filter(function (id) { return S.done.has(id); }).length;
      toast("收集进度：" + n + " / " + all.length + "（" + Math.round(n / all.length * 100) + "%）");
      return;
    }
    if (t.closest("#exportBtn")) {
      var blob = new Blob([JSON.stringify(Array.from(S.done), null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "wukong-guide-progress.json";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("进度已导出");
      return;
    }
    if (t.closest("#importBtn")) { $("#importFile").click(); return; }
    if (t.closest("#resetBtn")) {
      if (confirm("清空所有收集进度？此操作不可撤销。")) { S.done.clear(); save(); renderCurrent(); toast("进度已清空"); }
      return;
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.id === "globalSearch") { runSearch(); return; }
    if (el.id === "bossQ") {
      S.bossQ = el.value; renderBosses();
      var n = $("#bossQ"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
      return;
    }
    if (el.id === "npcQ") {
      S.npcQ = el.value; renderNpcs();
      var n2 = $("#npcQ"); if (n2) { n2.focus(); n2.setSelectionRange(n2.value.length, n2.value.length); }
      return;
    }
    if (el.id === "resQ") {
      S.resQ = el.value; renderResources();
      var n3 = $("#resQ"); if (n3) { n3.focus(); n3.setSelectionRange(n3.value.length, n3.value.length); }
      return;
    }
    if (el.id === "achQ") {
      S.achQ = el.value; renderAchievements();
      var n4 = $("#achQ"); if (n4) { n4.focus(); n4.setSelectionRange(n4.value.length, n4.value.length); }
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); $("#searchResults").hidden = true; }
  });

  $("#importFile").addEventListener("change", function (e) {
    var f = e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var arr = JSON.parse(r.result);
        if (!Array.isArray(arr)) throw new Error("bad");
        arr.forEach(function (id) { S.done.add(id); });
        save(); renderCurrent(); toast("已导入 " + arr.length + " 条进度");
      } catch (err) { toast("导入失败：文件格式不正确"); }
    };
    r.readAsText(f);
    e.target.value = "";
  });

  window.addEventListener("scroll", function () {
    $("#backTop").classList.toggle("show", window.scrollY > 400);
  }, { passive: true });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-wrap")) $("#searchResults").hidden = true;
  });

  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (h && h !== S.sec && RENDER[h]) go(h, { noHash: true });
  });

  updateProgress();
  go(location.hash.replace("#", "") || "home", { noHash: true });

  /* 供本地 AI 问答模块调用：跳转到指定条目并打开详情 */
  window.WukongGuideAPI = {
    go: go,
    openBoss: function (id) {
      var b = BOSSES.filter(function (x) { return x.id === id; })[0];
      if (b) openModal(bossDetail(b));
    },
    openNpc: function (id) {
      var n = NPCS.filter(function (x) { return x.id === id; })[0];
      if (n) openModal(npcDetail(n));
    },
    openQuest: function (id) {
      var q = QUESTS.filter(function (x) { return x.id === id; })[0];
      if (q) openModal(questDetail(q));
    },
    openResource: function (tab, q) {
      S.resTab = tab; S.resQ = q || "";
      renderResources();
    },
    openMap: function (ch) {
      S.mapCh = Number(ch) || 1;
      renderMaps();
    },
    openCollectible: openCollectible
  };

  /* 从问答溯源页跳转过来时，按 ?open= 参数定位并展开对应条目 */
  (function () {
    var code = "";
    try {
      code = new URLSearchParams(location.search).get("open") || "";
    } catch (e) { code = ""; }
    if (!code) return;
    setTimeout(function () {
      var p = code.split(":");
      var api = window.WukongGuideAPI;
      if (p[0] === "boss") api.openBoss(p[1]);
      else if (p[0] === "npc") api.openNpc(p[1]);
      else if (p[0] === "quest") api.openQuest(p[1]);
      else if (p[0] === "map") api.openMap(p[1]);
      else if (p[0] === "res") {
        var i = p[1].indexOf("|");
        if (i > 0) api.openResource(p[1].slice(0, i), p[1].slice(i + 1));
      }       else if (p[0] === "sec" && RENDER[p[1]]) go(p[1]);
      else if (p[0] === "col") { go("collectibles"); api.openCollectible(p[1]); }
      else if (p[0] === "anchor") {
        var anchor = p[1];
        var el = document.querySelector('[data-qa-anchor="' + anchor.replace(/"/g, "") + '"]');
        if (el) {
          if (el.tagName === "DETAILS") el.open = true;
          el.classList.add("qa-anchor-hit");
          try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); }
          setTimeout(function () { el.classList.remove("qa-anchor-hit"); }, 3200);
        }
      }
    }, 60);
  })();
})();
