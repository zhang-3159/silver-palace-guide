/* 天命人问答 · 资料溯源页
 * 左侧对话（大模型流式 / 本地检索双模式），右侧展示本次回答引用的原始条目，可展开全文、跳转回攻略原文。
 * 依赖：data-*.js、ai-search.js（WukongAI.search/respond）、ai-cloud.js（WukongAICloud）
 */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var chapters = window.CHAPTER_NAMES || [];
  var BOSSES = window.BOSSES || [], NPCS = window.NPCS || [], MAPS = window.MAPS || [];
  var QUESTS = window.QUESTS || [], RESOURCES = window.RESOURCES || {};
  var SIT_SPOTS = window.SIT_SPOTS || [], SEEDS = window.SEEDS || [];
  var FROGS = window.FROGS || [], YINGSHEN = window.YINGSHEN || [];

  var MODE = "cloud";
  var controller = null;
  var toastTimer = null;

  /* ---------- 溯源资料展开用的完整原文 ---------- */
  function hitDetail(h) {
    var t = h.type, n = h.name;
    if (t === "boss") {
      var b = BOSSES.filter(function (x) { return x.n === n; })[0];
      if (!b) return null;
      var rows = [
        ["位置", b.loc], ["类型", b.t + " · 难度 " + "★".repeat(b.d)],
        ["档案", b.sum], ["机制要点", (b.mech || []).join("；")],
        ["主要招式", (b.moves || []).map(function (m) { return m.n + "：" + m.d; }).join("；")],
        ["推荐打法", (b.tips || []).join("；")], ["击败掉落", (b.drop || []).join(" · ")]
      ];
      return { rows: rows, jump: "boss:" + b.id, sec: "bosses" };
    }
    if (t === "npc") {
      var p = NPCS.filter(function (x) { return x.n === n; })[0];
      if (!p) return null;
      return { rows: [["位置", p.loc], ["身份", p.role], ["作用", p.use], ["提示", p.tips]], jump: "npc:" + p.id, sec: "npcs" };
    }
    if (t === "quest") {
      var q = QUESTS.filter(function (x) { return x.n === n; })[0];
      if (!q) return null;
      return { rows: [["章回", "第" + q.ch + "回 · " + q.type], ["触发", q.trigger], ["流程", (q.steps || []).join(" → ")], ["奖励", q.reward], ["注意", q.warn]], jump: "quest:" + q.id, sec: "quests" };
    }
    if (t.indexOf("res:") === 0) {
      var cat = t.slice(4), list = (RESOURCES[cat] || {}).items || [];
      var nc = cat === "spells" ? 1 : 0;
      var row = list.filter(function (r) { return r[nc] === n; })[0];
      if (!row) return null;
      var cols = (RESOURCES[cat] || {}).cols || [];
      var rows2 = [];
      for (var i = 0; i < cols.length; i++) if (i !== nc) rows2.push([cols[i], row[i] || "—"]);
      return { rows: rows2, jump: "res:" + cat + "|" + n, sec: "resources" };
    }
    if (t === "map") {
      var m = MAPS.filter(function (x) { return x.name === n; })[0];
      if (!m) return null;
      var areas = m.areas.map(function (a) { return a.n + "（" + (a.temples || []).join("、") + "）"; }).join("；");
      return { rows: [["行旅图", m.map], ["路线", m.route], ["区域与土地庙", areas], ["提示", (m.tips || []).join("；")]], jump: "map:" + m.ch, sec: "maps" };
    }
    if (t.indexOf("col:") === 0) {
      var lists2 = { "col:sit": SIT_SPOTS, "col:seed": SEEDS, "col:frog": FROGS, "col:ys": YINGSHEN };
      var item = (lists2[t] || []).filter(function (x) { return x.n === n; })[0];
      if (!item) return null;
      var rows3 = [], tag2 = t.slice(4);
      if (tag2 === "sit") rows3 = [["章回", "第" + item.ch + "回"], ["区域", item.loc], ["最近土地庙", "「" + item.temple + "」"], ["路线", item.how], ["成就", "入定蒲团五十五难"]];
      else if (tag2 === "seed") rows3 = [["品质", item.q], ["章回", "第" + item.ch + "回"], ["获取", item.how], ["栽培产出", item.use]];
      else if (tag2 === "frog") rows3 = [["章回", "第" + item.ch + "回"], ["位置", item.loc], ["土地庙", "「" + item.temple + "」"], ["路线", item.how], ["成就", "蛙声一片六十六难"]];
      else rows3 = [["类别", item.cat], ["章回", item.ch ? "第" + item.ch + "回" : "跨回"], ["收录", item.ni ? "游戏内未独立收录" : "已收录"], ["成就", "半个不少七十三难"]];
      return { rows: rows3, jump: "col:" + item.id, sec: "collectibles" };
    }
    var secMap = { faq: "updates", ending: "endings", build: "builds", root: "endings", basic: "basics" };
    var sec = secMap[t] || "home";
    // 按名称反查数组索引，生成精确锚点，让跳转落到条目本身而非板块顶部
    var lists = { faq: window.FAQ, ending: window.ENDINGS, build: window.BUILDS, root: window.ROOTS, basic: (window.BASICS || {}).combat };
    var nameOf = { faq: function (x) { return x[0]; }, ending: function (x) { return x.n; }, build: function (x) { return x.n; }, root: function (x) { return x.n; }, basic: function (x) { return x.n; } };
    var list = lists[t] || [], idx = -1;
    for (var i = 0; i < list.length; i++) if (nameOf[t](list[i]) === n) { idx = i; break; }
    var jump = idx >= 0 ? ("anchor:" + t + "-" + idx) : ("sec:" + sec);
    return { rows: [["原文", h.text]], jump: jump, sec: sec };
  }

  function typeLabel(t) {
    if (t.indexOf("res:") === 0) return (RESOURCES[t.slice(4)] || {}).label || "资源";
    if (t === "col:sit") return "打坐点";
    if (t === "col:seed") return "种子";
    if (t === "col:frog") return "六只蛙";
    if (t === "col:ys") return "影神图";
    return { boss: "Boss", npc: "人物", quest: "支线", map: "地图", faq: "常见问题", ending: "结局", build: "流派", root: "根器", basic: "战斗机制" }[t] || "资料";
  }

  /* ---------- 资料溯源渲染 ---------- */
  function renderSources(hits, mode) {
    var body = $("#qaSourceBody"), cnt = $("#qaSrcCount"), tag = $("#qaSrcTag");
    if (!body) return;
    if (!hits || !hits.length) {
      cnt.textContent = "未命中直接资料";
      tag.textContent = mode === "cloud" ? "GROUNDING" : "LOCAL";
      body.innerHTML = '<div class="qa-src-empty"><div class="qa-src-empty-icon">◈</div><b>本次未命中直接资料</b><p>' +
        (mode === "cloud" ? "模型基于通用知识作答，攻略库暂无完全匹配的条目。换个更具体的说法试试。" : "换个说法或关键词再试。") + "</p></div>";
      return;
    }
    cnt.textContent = "本次回答引用 " + hits.length + " 条原始资料";
    tag.textContent = mode === "cloud" ? "GROUNDING" : "LOCAL";
    var html = '<div class="qa-src-list">';
    hits.slice(0, 6).forEach(function (h, i) {
      var d = hitDetail(h);
      html += '<details class="qa-src-item" data-i="' + i + '">';
      html += '<summary><span class="qa-src-no">' + (i + 1) + '</span><span class="qa-src-main"><b>' + esc(h.name) + '</b>' +
        '<span class="qa-src-meta"><span class="qa-badge">' + esc(typeLabel(h.type)) + '</span>' +
        (h.ch ? '<span>' + esc(chapters[h.ch] || "第" + h.ch + "回") + "</span>" : "") + "</span></span>" +
        '<span class="qa-src-arrow">▾</span></summary>';
      html += '<div class="qa-src-detail">';
      if (d && d.rows && d.rows.length) {
        html += '<table class="qa-src-tbl"><tbody>';
        d.rows.forEach(function (r) {
          if (!r[1]) return;
          html += "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
        });
        html += "</tbody></table>";
      } else {
        html += '<p class="qa-src-raw">' + esc(h.text || "—") + "</p>";
      }
      if (d && d.jump) {
        var href = "index.html?open=" + encodeURIComponent(d.jump) + "#" + esc(d.sec);
        html += '<a class="qa-src-jump" href="' + href + '" target="_blank" rel="noopener">在攻略中查看原文 →</a>';
      }
      html += "</div></details>";
    });
    html += "</div>";
    html += '<div class="qa-src-hint">提示：点击条目展开完整原文；编号与模型回答引用的【资料 N】一一对应。</div>';
    body.innerHTML = html;
  }

  function setSourceLoading() {
    var body = $("#qaSourceBody"), cnt = $("#qaSrcCount");
    if (cnt) cnt.textContent = "正在检索攻略库…";
    if (body) body.innerHTML = '<div class="qa-src-loading"><i></i>正在检索并整理原始资料</div>';
  }

  /* ---------- 对话渲染 ---------- */
  function pushUser(q) {
    var chat = $("#qaChat"), welcome = $(".qa-welcome", chat);
    if (welcome) welcome.remove();
    var u = document.createElement("div");
    u.className = "qa-msg qa-me";
    u.textContent = q;
    chat.appendChild(u);
    chat.scrollTop = chat.scrollHeight;
  }

  function newBot(title, badge) {
    var chat = $("#qaChat");
    var box = document.createElement("div");
    box.className = "qa-msg qa-bot";
    box.innerHTML = '<div class="qa-reply-hd">' + esc(title) + (badge ? '<span class="qa-badge">' + esc(badge) + "</span>" : "") + "</div>" +
      '<div class="qa-reply-body"></div>';
    chat.appendChild(box);
    chat.scrollTop = chat.scrollHeight;
    return { box: box, body: $(".qa-reply-body", box) };
  }

  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function setSending(on) {
    var send = $("#qaSend");
    if (!send) return;
    send.textContent = on ? "停止" : "发送";
    send.id = on ? "qaStop" : "qaSend";
  }

  function resetChat() {
    if (controller) controller.abort();
    controller = null;
    setSending(false);
    var chat = $("#qaChat");
    if (chat) chat.innerHTML = WELCOME_HTML;
    var C = window.WukongAICloud;
    if (C && C.clearHistory) C.clearHistory();
    renderSources(null, MODE);
    var cnt = $("#qaSrcCount"); if (cnt) cnt.textContent = "等待提问…";
    toast("已开启新对话");
  }

  var WELCOME_HTML = $("#qaChat") ? $("#qaChat").innerHTML : "";

  /* ---------- 提问 ---------- */
  function ask(q, opts) {
    opts = opts || {};
    q = String(q || "").trim();
    if (!q) return;
    pushUser(q);
    setSourceLoading();
    var input = $("#qaInput"); if (input) input.value = "";

    if (MODE === "local") {
      var typing = document.createElement("div");
      typing.className = "qa-msg qa-bot qa-typing";
      typing.textContent = "正在检索攻略库…";
      $("#qaChat").appendChild(typing);
      setTimeout(function () {
        typing.remove();
        var hits = (window.WukongAI && WukongAI.search(q, 6)) || [];
        var ans = (window.WukongAI && WukongAI.respond(q)) || { title: "", html: "" };
        var b = newBot(ans.title || "检索结果", "本地检索");
        b.body.innerHTML = ans.html;
        renderSources(hits, "local");
        $("#qaChat").scrollTop = $("#qaChat").scrollHeight;
      }, 160);
      return;
    }

    var C = window.WukongAICloud;
    if (!C) {
      var b0 = newBot("大模型模块未加载", "错误");
      b0.body.innerHTML = '<div class="qa-note">请检查脚本是否完整加载，或切换「本地检索」模式。</div>';
      return;
    }
    var b = newBot("天命人问答", "大模型");
    b.box.classList.add("qa-streaming");
    var textEl = document.createElement("div");
    textEl.className = "qa-stream-text";
    b.body.appendChild(textEl);
    setSending(true);
    controller = new AbortController();

    C.ask(q,
      function (delta) {
        textEl.textContent += delta;
        $("#qaChat").scrollTop = $("#qaChat").scrollHeight;
      },
      function (full, hits) {
        setSending(false); controller = null;
        b.box.classList.remove("qa-streaming");
        textEl.innerHTML = C.toHtml(full);
        var rel = (hits || []).slice(0, 4).map(function (h) {
          var jump = jumpCode(h);
          return '<button class="ai-chip" data-go="' + esc(jump) + '">' + esc(h.name) + "</button>";
        }).join("");
        if (rel) b.body.innerHTML += '<div class="qa-related"><div class="qa-label">引用资料 · 右侧可展开核对</div>' + rel + "</div>";
        renderSources(hits, "cloud");
        $("#qaChat").scrollTop = $("#qaChat").scrollHeight;
      },
      function (msg, info) {
        setSending(false); controller = null;
        b.box.classList.remove("qa-streaming");
        info = info || {};
        var hits = info.hits || [];

        // 用户主动停止：不降级，保留已生成内容
        if (info.aborted) {
          textEl.innerHTML = '<div class="qa-note qa-note-muted">' + esc(msg) + "</div>";
          renderSources(hits, "cloud");
          return;
        }
        // 前端连点频控：不降级，简单提示即可
        if (info.code === "local_throttle") {
          textEl.innerHTML = '<div class="qa-note qa-note-muted">' + esc(msg) + "</div>";
          return;
        }

        // 大模型失败 → 自动降级到本地检索，保证用户始终拿到答案
        var ans = (window.WukongAI && WukongAI.respond(q)) || { title: "", html: "" };
        var badgeEl = $(".qa-badge", b.box);
        if (badgeEl) badgeEl.textContent = "本地检索（自动降级）";
        textEl.innerHTML =
          '<div class="qa-fallback-note"><b>' + esc(msg) + "</b> 已自动切换本地检索，答案直接取自攻略库原文，离线可用、无消耗。</div>" +
          '<div class="qa-fallback-body">' + (ans.html || '<div class="qa-note">本地资料库暂无对应条目，请换个说法再试。</div>') + "</div>" +
          (info.retryable === false ? "" : '<div class="qa-fallback-act"><button class="ai-chip" data-regen>↻ 重试大模型</button></div>');
        // 溯源照常渲染，不再显示"回答未完成"
        renderSources(hits, "cloud");
        $("#qaChat").scrollTop = $("#qaChat").scrollHeight;
      },
      controller.signal,
      { retry: !!opts.retry }
    );
  }

  function jumpCode(h) {
    var d = hitDetail(h);
    return d && d.jump ? d.jump : "sec:home";
  }

  /* ---------- 事件 ---------- */
  function navigate(code) {
    if (!code) return;
    var p = code.split(":");
    if (p[0] === "res") {
      var i = p[1].indexOf("|");
      location.href = "index.html?open=" + encodeURIComponent(code) + "#resources";
    } else {
      location.href = "index.html?open=" + encodeURIComponent(code) + "#" + ((hitSec(code)) || "home");
    }
  }
  function hitSec(code) {
    var p = code.split(":");
    var map = { boss: "bosses", npc: "npcs", quest: "quests", map: "maps", res: "resources", col: "collectibles", sec: null };
    if (p[0] === "sec") return p[1];
    if (p[0] === "anchor") {
      var t = (p[1] || "").split("-")[0];
      return { faq: "updates", ending: "endings", build: "builds", root: "endings", basic: "basics" }[t] || "home";
    }
    return map[p[0]] || "home";
  }

  document.addEventListener("DOMContentLoaded", function () {
    WELCOME_HTML = $("#qaChat") ? $("#qaChat").innerHTML : "";

    $("#qaForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#qaInput"), q = input.value.trim();
      if (!q) return;
      if ($("#qaStop")) { toast("回答进行中，可点「停止」后再提问"); return; }
      input.value = "";
      ask(q);
    });

    document.addEventListener("click", function (e) {
      if (e.target.closest("#qaReset")) { resetChat(); return; }
      if (e.target.closest("#qaStop")) {
        if (controller) controller.abort();
        controller = null; setSending(false); return;
      }
      if (e.target.closest("[data-regen]")) {
        var msgs = $$(".qa-me", $("#qaChat"));
        if (msgs.length) ask(msgs[msgs.length - 1].textContent, { retry: true });
        return;
      }
      var goBtn = e.target.closest("[data-go]");
      if (goBtn) { navigate(goBtn.dataset.go); return; }
      var jumpBtn = e.target.closest("[data-jump]");
      if (jumpBtn) { navigate(jumpBtn.dataset.jump); return; }
      var chip = e.target.closest("[data-q]");
      if (chip) { ask(chip.dataset.q); return; }
      var modeBtn = e.target.closest("[data-mode]");
      if (modeBtn) {
        MODE = modeBtn.dataset.mode;
        $$(".qa-mode-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.mode === MODE); });
        updateStatus();
        toast(MODE === "cloud" ? "已切换：大模型问答（结合资料溯源）" : "已切换：本地检索（离线、零消耗）");
        return;
      }
      var srcJump = e.target.closest(".qa-src-jump");
      if (srcJump) return; // 交给浏览器新窗口打开
    });

    updateStatus();
  });

  function updateStatus() {
    var st = $("#qaStatus"); if (!st) return;
    var C = window.WukongAICloud;
    if (MODE === "local") {
      st.className = "qa-status local";
      st.innerHTML = "<i></i>本地检索 · 离线可用";
      return;
    }
    st.className = "qa-status";
    if (!C) { st.innerHTML = "<i></i>大模型模块未加载"; return; }
    if (C.isReady()) { st.innerHTML = "<i></i>大模型问答 · 已连接"; return; }
    st.innerHTML = "<i></i>大模型问答 · 连接中…";
    var p = C.init();
    if (p && p.then) p.then(function () {
      var s2 = $("#qaStatus");
      if (s2 && MODE === "cloud") { s2.className = "qa-status"; s2.innerHTML = "<i></i>大模型问答 · 已连接"; }
    }).catch(function () {
      var s3 = $("#qaStatus");
      if (s3 && MODE === "cloud") { s3.className = "qa-status err"; s3.innerHTML = "<i></i>连接失败 · 请用本地检索"; }
    });
  }

  window.WukongQA = { ask: ask, renderSources: renderSources, mode: function () { return MODE; }, hitDetail: hitDetail, jumpCode: jumpCode };
})();
