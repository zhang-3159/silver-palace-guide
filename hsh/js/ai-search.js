/* 黑神话悟空攻略 · 本地智能问答检索（离线、零额度）
 * 思路：把全部攻略数据建成可检索条目 → 识别问题意图与实体 → 命中条目 → 组织成结构化答案。
 * 不是联网大模型，而是基于本地数据的语义检索 + 规则问答；所有答案都来自攻略数据本身。
 */
(function () {
  "use strict";

  var API = window.WukongGuideAPI || {};
  var chapters = window.CHAPTER_NAMES || [];
  var BOSSES = window.BOSSES || [], NPCS = window.NPCS || [], MAPS = window.MAPS || [];
  var QUESTS = window.QUESTS || [], RESOURCES = window.RESOURCES || {};
  var ENDINGS = window.ENDINGS || [], BUILDS = window.BUILDS || [], ROOTS = window.ROOTS || [];
  var FAQ = window.FAQ || [], ACHIEVEMENTS = window.ACHIEVEMENTS || [];
  var BASICS = window.BASICS || {};
  var SIT_SPOTS = window.SIT_SPOTS || [], SEEDS = window.SEEDS || [];
  var FROGS = window.FROGS || [], YINGSHEN = window.YINGSHEN || [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var ol = function (a) { return (a || []).map(function (x, i) { return "<li>" + esc(x) + "</li>"; }).join(""); };

  /* ---------- 知识索引 ---------- */
  var IDX = [];
  function add(type, name, ch, keywords, text, action) {
    IDX.push({
      type: type, name: name, ch: ch,
      kw: (keywords || []).concat([name]),
      text: text || "", action: action || null
    });
  }

  BOSSES.forEach(function (b) {
    add("boss", b.n, b.ch,
      [b.t, b.loc, (b.drop || []).join(" ")],
      [b.sum, (b.mech || []).join(" "), (b.tips || []).join(" "),
       (b.moves || []).map(function (m) { return m.n + m.d; }).join(" "), (b.drop || []).join(" ")].join(" "),
      function () { API.go("bosses"); API.openBoss(b.id); });
  });
  NPCS.forEach(function (n) {
    add("npc", n.n, n.ch, [n.role, n.loc], [n.use, n.tips].join(" "),
      function () { API.go("npcs"); API.openNpc(n.id); });
  });
  QUESTS.forEach(function (q) {
    add("quest", q.n, q.ch, [q.type, q.trigger], [q.trigger, (q.steps || []).join(" "), q.reward, q.warn].join(" "),
      function () { API.go("quests"); API.openQuest(q.id); });
  });
  function resNameCol(cat) { return cat === "spells" ? 1 : 0; } // 法术表首列是「类别」
  Object.keys(RESOURCES).forEach(function (key) {
    var c = RESOURCES[key], nc = resNameCol(key);
    c.items.forEach(function (row) {
      var nm = row[nc];
      add("res:" + key, nm, "",
        [c.label].concat(row.filter(function (_, i) { return i !== nc; })), row.join(" "),
        function () { API.go("resources"); API.openResource(key, nm); });
    });
  });
  MAPS.forEach(function (m) {
    var areas = m.areas.map(function (a) { return a.n + " " + a.temples.join(" "); }).join(" ");
    add("map", m.name, m.ch, [m.full, m.map, areas], m.route + " " + areas + " " + (m.tips || []).join(" "),
      function () { API.go("maps"); API.openMap(m.ch); });
  });
  // 全收集：打坐点、种子、六蛙、影神图
  SIT_SPOTS.forEach(function (x) {
    add("col:sit", x.n, x.ch, ["打坐", "蒲团", "打坐点", x.temple, x.loc],
      "打坐点 " + x.loc + " 土地庙" + x.temple + " " + x.how,
      function () { API.go("collectibles"); API.openCollectible(x.id); });
  });
  SEEDS.forEach(function (x) {
    add("col:seed", x.n, x.ch, ["种子", x.q, "辰龙", "栽培"],
      "种子 " + x.q + " " + x.how + " " + x.use,
      function () { API.go("collectibles"); API.openCollectible(x.id); });
  });
  FROGS.forEach(function (x) {
    add("col:frog", x.n, x.ch, ["蛙", "六只蛙", "蛙声一片", x.temple, x.loc],
      "六只蛙 " + x.loc + " 土地庙" + x.temple + " " + x.how,
      function () { API.go("collectibles"); API.openCollectible(x.id); });
  });
  YINGSHEN.forEach(function (x) {
    add("col:ys", x.n, x.ch, ["影神图", x.cat],
      "影神图 " + x.cat + " " + (x.ni ? "游戏内未独立收录" : "击败/剧情解锁"),
      function () { API.go("collectibles"); API.openCollectible(x.id); });
  });
  FAQ.forEach(function (f) { add("faq", f[0], "", [], f[1], function () { API.go("updates"); }); });
  ENDINGS.forEach(function (e) {
    add("ending", e.n, "", [e.tag], e.cond + " " + (e.flow || []).join(" ") + " " + e.note, function () { API.go("endings"); });
  });
  BUILDS.forEach(function (b) {
    var g = b.gear || {};
    var extra = b.tag.split(/[·\s]/).filter(function (x) { return x.length >= 2; });
    add("build", b.n, "", [b.tag].concat(extra), "配装 流派 推荐 " + b.desc + " " + [g.weapon, g.armor, g.spells, g.spirit, g.curios, g.wine].join(" "), function () { API.go("builds"); });
  });
  ROOTS.forEach(function (r) {
    add("root", r.n, r.ch, [r.boss], r.hint + " 来源：" + r.boss, function () { API.go("endings"); });
  });
  (BASICS.combat || []).forEach(function (c) { add("basic", c.n, "", [], c.d, function () { API.go("basics"); }); });

  /* ---------- 别名/容错 ---------- */
  var ALIAS = {
    "黑猴": "黑风山", "天命人": "大圣残躯", "二郎": "二郎显圣真君", "显圣真君": "二郎显圣真君",
    "大圣": "大圣残躯", "猴王": "大圣残躯", "黄风": "黄风大圣", "黄眉怪": "黄眉", "黄眉大王": "黄眉",
    "百眼": "百眼魔君", "蜈蚣精": "百眼魔君", "蜘蛛精": "紫蛛儿", "牛魔": "牛魔王", "铁扇": "铁扇公主",
    "八戒": "猪八戒", "悟能": "猪八戒", "老猪": "猪八戒", "三尖两刃刀": "三尖两刃枪",
    "飞龙鳞": "飞龙鳞片", "龙鳞": "飞龙鳞片", "四龙": "四渎失管", "定风": "定风珠", "绣花针": "缫丝为线",
    "辟火": "辟火罩", "芭蕉": "芭蕉扇", "金箍棒": "兽棍", "变身": "变化", "法术": "奇术",
    "5格": "珍玩栏", "洗点": "修行", "上香": "土地庙", "买图": "行旅图", "金光阵": "百眼魔君",
    "毒敌": "毒敌大王", "晦月": "晦月魔君", "石敢当": "石敢当", "石中人": "石中有声",
    "铜头": "铜头铁臂", "定身": "定身法", "散气": "聚形散气", "身外身": "身外身法",
    "大圣套装": "大圣套装", "天龙": "天龙棍", "珍玩栏": "珍玩栏", "梅山": "梅山 / 四将"
  };

  /* ---------- 意图识别 ---------- */
  var INTENTS = [
    { id: "beat", label: "打法攻略", re: /(怎么打|如何打|打法|怎么过|怎么打过|攻略|招式|克制|弱点|太难|打不过|怎么赢|如何应对|怎么处理)/ },
    { id: "get", label: "获取方式", re: /(怎么获得|怎么得|怎么拿|如何获得|如何拿到|在哪获得|哪里获得|哪里拿|哪里得|获取|获得方法|掉落|怎么开启|怎么解锁|如何解锁|怎么开|怎么进)/ },
    { id: "where", label: "位置地点", re: /(在哪|在哪里|在哪儿|位置|地点|哪个地图|哪个区域|第几章|在哪个|哪里找|怎么走)/ },
    { id: "flow", label: "任务流程", re: /(怎么做|流程|步骤|支线|任务|触发|前置|先做|顺序|怎么完成|怎么触发)/ },
    { id: "ending", label: "结局条件", re: /(结局|真结局|意根|戴金箍|不戴|隐藏结局|大圣残躯之后|通关)/ },
    { id: "build", label: "配装推荐", re: /(配装|流派|加点|天赋|带什么|装备推荐|build|厉害|最强|好用)/ },
    { id: "what", label: "资料查询", re: /(是什么|是什么效果|效果|作用|介绍|图鉴|有哪些|一览|有什么区别)/ }
  ];

  function detectIntent(q) {
    for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].re.test(q)) return INTENTS[i];
    return { id: "what", label: "资料查询" };
  }

  /* ---------- 检索打分 ---------- */
  function normalize(s) { return String(s || "").toLowerCase().replace(/[\s·「」【】《》、，。？！,.!?"'"']/g, ""); }

  function scoreItem(item, qRaw) {
    var q = normalize(qRaw), name = normalize(item.name);
    var s = 0;
    if (q === name) s += 120;
    else if (q.indexOf(name) >= 0 && name.length >= 2) s += 90 + name.length * 2;
    else if (name.indexOf(q) >= 0 && q.length >= 2) s += 70 + q.length * 2;
    // 关键词命中
    item.kw.forEach(function (k) {
      var kk = normalize(k);
      if (kk.length >= 2 && q.indexOf(kk) >= 0) s += 18 + kk.length;
    });
    // 正文命中
    var txt = normalize(item.text);
    q.replace(/[a-z0-9]/g, "").split("").forEach(function (ch) {
      if (ch && txt.indexOf(ch) >= 0) s += 1;
    });
    return s;
  }

  function search(q, limit) {
    var raw = q.trim();
    // 别名展开：把别名词替换为标准名参与匹配
    var expanded = raw;
    Object.keys(ALIAS).forEach(function (a) {
      if (raw.indexOf(a) >= 0) expanded += " " + ALIAS[a];
    });
    var scored = IDX.map(function (it) {
      return { it: it, s: Math.max(scoreItem(it, raw), scoreItem(it, expanded)) };
    }).filter(function (x) { return x.s > 0; });
    scored.sort(function (a, b) { return b.s - a.s; });
    // 同类型去重，避免精魄和头目重复占位
    var seen = {}, out = [];
    scored.forEach(function (x) {
      var key = x.it.type + ":" + x.it.name;
      if (seen[key]) return;
      seen[key] = 1; out.push(x.it);
    });
    return out.slice(0, limit || 6);
  }

  /* ---------- 答案组织 ---------- */
  function findBoss(name) {
    return BOSSES.filter(function (b) { return b.n === name; })[0] ||
      BOSSES.filter(function (b) { return name.indexOf(b.n) >= 0 || b.n.indexOf(name) >= 0; })[0];
  }
  function findQuest(name) {
    return QUESTS.filter(function (q) { return q.n === name || name.indexOf(q.n) >= 0 || q.n.indexOf(name) >= 0; })[0];
  }

  function answerBeat(hits, q) {
    var boss = hits.filter(function (h) { return h.type === "boss"; })[0];
    if (!boss) {
      var byName = findBoss(q);
      if (byName) boss = { name: byName.n, action: function () { API.go("bosses"); API.openBoss(byName.id); } };
    }
    if (boss) {
      var b = findBoss(boss.name);
      if (!b) return null;
      var html = '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(b.n) + " · 打法要点</div>";
      html += '<div class="ai-badges"><span class="ai-badge">' + esc(chapters[b.ch] || "第" + b.ch + "回") + '</span><span class="ai-badge">' + esc(b.t) + '</span><span class="ai-badge">难度 ' + "★".repeat(b.d) + "</span></div>";
      html += '<div class="ai-label">位置</div><div class="ai-val">' + esc(b.loc) + "</div>";
      if (b.mech && b.mech.length) html += '<div class="ai-label">机制要点</div><ol class="ai-steps">' + ol(b.mech) + "</ol>";
      if (b.moves && b.moves.length) {
        html += '<div class="ai-label">主要招式</div><ul class="ai-bullets">';
        b.moves.forEach(function (m) { html += "<li><b>" + esc(m.n) + "</b> — " + esc(m.d) + "</li>"; });
        html += "</ul>";
      }
      html += '<div class="ai-label">推荐打法</div><ol class="ai-steps">' + ol(b.tips) + "</ol>";
      if (b.drop && b.drop.length) html += '<div class="ai-label">击败掉落</div><div class="ai-val gold">' + esc(b.drop.join(" · ")) + "</div>";
      html += '<button class="ai-jump" data-jump="boss:' + esc(b.id) + '">查看完整 Boss 档案 →</button></div>';
      return { title: "已找到" + b.n + "的打法", html: html };
    }
    var qa = hits.filter(function (h) { return h.type === "faq"; })[0];
    if (qa) {
      return { title: "相关问题", html: '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(qa.name) + "</div><div class=\"ai-val\">" + esc(qa.text) + "</div></div>" };
    }
    return null;
  }

  function answerGet(hits, q) {
    var res = hits.filter(function (h) { return h.type.indexOf("res:") === 0; })[0];
    if (res) {
      var parts = res.name;
      var cat = Object.keys(RESOURCES).filter(function (k) {
        return RESOURCES[k].items.some(function (r) { return r[resNameCol(k)] === parts; });
      })[0];
      var row = cat ? RESOURCES[cat].items.filter(function (r) { return r[resNameCol(cat)] === parts; })[0] : null;
      var html = '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(parts) + ' <span class="ai-badge">' + esc(cat ? RESOURCES[cat].label : "资源") + "</span></div>";
      if (row) {
        var cols = RESOURCES[cat].cols, nc = resNameCol(cat);
        html += '<table class="ai-tbl"><tbody>';
        for (var i = 0; i < cols.length; i++) {
          if (i === nc) continue;
          html += "<tr><th>" + esc(cols[i]) + "</th><td>" + esc(row[i] || "—") + "</td></tr>";
        }
        html += "</tbody></table>";
      }
      // 关联支线：支线奖励/流程里提到该名字
      var related = QUESTS.filter(function (qq) {
        return (qq.reward + (qq.steps || []).join(" ") + qq.trigger).indexOf(parts) >= 0;
      })[0];
      if (related) {
        html += '<div class="ai-label">相关支线 · ' + esc(related.n) + "</div>";
        html += '<div class="ai-val">' + esc(related.trigger) + "</div>";
        html += '<ol class="ai-steps">' + ol(related.steps) + "</ol>";
        html += '<div class="ai-callout">奖励：' + esc(related.reward) + "</div>";
        html += '<button class="ai-jump" data-jump="quest:' + esc(related.id) + '">查看支线详情 →</button>';
      } else if (cat) {
        html += '<button class="ai-jump" data-jump="res:' + esc(cat) + "|" + esc(parts) + '">在资源图鉴中查看 →</button>';
      }
      html += "</div>";
      return { title: parts + " 的获取方式", html: html };
    }
    var q = hits.filter(function (h) { return h.type === "quest"; })[0];
    if (q) {
      var qq = QUESTS.filter(function (x) { return x.n === q.name; })[0];
      if (qq) return { title: qq.n + " · 获取流程", html: questCard(qq) };
    }
    return null;
  }

  function questCard(qq) {
    var html = '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(qq.n) + ' <span class="ai-badge">第' + esc(qq.ch) + "回 · " + esc(qq.type) + "</span></div>";
    html += '<div class="ai-label">触发</div><div class="ai-val">' + esc(qq.trigger) + "</div>";
    html += '<div class="ai-label">流程</div><ol class="ai-steps">' + ol(qq.steps) + "</ol>";
    html += '<div class="ai-callout">奖励：' + esc(qq.reward) + "</div>";
    html += '<div class="ai-note">注意：' + esc(qq.warn) + "</div>";
    html += '<button class="ai-jump" data-jump="quest:' + esc(qq.id) + '">查看支线详情 →</button></div>';
    return html;
  }

  function answerEnding(hits) {
    var html = '<div class="ai-answer-card"><div class="ai-card-hd">结局触发条件</div>';
    ENDINGS.forEach(function (e) {
      html += '<div class="ai-sub">' + esc(e.n) + ' <span class="ai-badge">' + esc(e.tag) + "</span></div>";
      html += '<div class="ai-val">' + esc(e.cond) + "</div>";
      html += '<ol class="ai-steps">' + ol(e.flow) + "</ol>";
      html += '<div class="ai-note">' + esc(e.note) + "</div>";
    });
    html += '<button class="ai-jump" data-jump="sec:endings">查看结局与六根 →</button></div>';
    return { title: "结局判定只看一件事：是否持有【意根】", html: html };
  }

  function answerBuild(hits, q) {
    var pick = BUILDS[0];
    if (/铜头|转震|反制|高手/.test(q)) pick = BUILDS[1];
    if (/变身|异常|毒|雷|火/.test(q)) pick = BUILDS[2];
    if (/召唤|身外身|懒人|毛猴/.test(q)) pick = BUILDS[3];
    var g = pick.gear || {};
    var html = '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(pick.n) + ' <span class="ai-badge">' + esc(pick.tag) + "</span></div>";
    html += '<div class="ai-val">' + esc(pick.desc) + "</div>";
    html += '<table class="ai-tbl"><tbody>';
    [["兵器", g.weapon], ["披挂", g.armor], ["法术", g.spells], ["精魄", g.spirit], ["珍玩", g.curios], ["酒食", g.wine]].forEach(function (r) {
      html += "<tr><th>" + r[0] + "</th><td>" + esc(r[1] || "—") + "</td></tr>";
    });
    html += "</tbody></table>";
    html += '<div class="ai-label">加点优先级</div><ul class="ai-bullets">' + ol(pick.skills).replace(/<li>/g, "<li>") + "</ul>";
    html += '<div class="ai-label">战斗循环</div><ol class="ai-steps">' + ol(pick.play) + "</ol>";
    html += '<button class="ai-jump" data-jump="sec:builds">查看全部四套流派 →</button></div>';
    return { title: "配装推荐", html: html };
  }

  function answerGeneral(hits, intent, q) {
    var top = hits[0];
    if (!top) return null;
    var html = '<div class="ai-answer-card"><div class="ai-card-hd">' + esc(top.name) + " <span class=\"ai-badge\">" + esc(typeLabel(top.type)) + "</span></div>";
    // 直接用命中条目的正文，按句号拆成易读片段
    var text = top.text || "";
    var segs = text.split(/(?<=[。！？])/).filter(Boolean).slice(0, 6);
    html += '<ul class="ai-bullets">' + segs.map(function (s) { return "<li>" + esc(s.trim()) + "</li>"; }).join("") + "</ul>";
    if (top.action) html += '<button class="ai-jump" data-jump="' + esc(jumpFor(top)) + '">查看完整条目 →</button>';
    html += "</div>";
    return { title: "找到「" + top.name + "」", html: html };
  }

  function typeLabel(t) {
    var map = { boss: "Boss", npc: "人物", quest: "支线", map: "地图", faq: "常见问题", ending: "结局", build: "流派", root: "根器", basic: "战斗机制" };
    if (t.indexOf("res:") === 0) return RESOURCES[t.slice(4)] ? RESOURCES[t.slice(4)].label : "资源";
    return map[t] || "资料";
  }
  function jumpFor(it) {
    if (it.type === "boss") { var b = findBoss(it.name); return b ? "boss:" + b.id : "sec:bosses"; }
    if (it.type === "npc") { var n = NPCS.filter(function (x) { return x.n === it.name; })[0]; return n ? "npc:" + n.id : "sec:npcs"; }
    if (it.type === "quest") { var q = findQuest(it.name); return q ? "quest:" + q.id : "sec:quests"; }
    if (it.type === "map") { var m = MAPS.filter(function (x) { return x.name === it.name; })[0]; return m ? "map:" + m.ch : "sec:maps"; }
    if (it.type.indexOf("res:") === 0) return "res:" + it.type.slice(4) + "|" + it.name;
    var secMap = { faq: "updates", ending: "endings", build: "builds", root: "endings", basic: "basics" };
    return "sec:" + (secMap[it.type] || "home");
  }

  function respond(q) {
    var hits = search(q, 8);
    var intent = detectIntent(q);
    var ans = null;
    if (intent.id === "beat") ans = answerBeat(hits, q);
    else if (intent.id === "get") ans = answerGet(hits, q);
    else if (intent.id === "flow" && hits.filter(function (h) { return h.type === "quest"; })[0]) {
      var qh = hits.filter(function (h) { return h.type === "quest"; })[0];
      var qq = findQuest(qh.name);
      if (qq) ans = { title: qq.n + " · 任务流程", html: questCard(qq) };
    } else if (intent.id === "ending") ans = answerEnding(hits);
    else if (intent.id === "build") ans = answerBuild(hits, q);
    if (!ans) ans = answerGeneral(hits, intent, q);
    if (!ans) {
      return {
        title: "没找到直接匹配",
        html: '<div class="ai-answer-card"><div class="ai-val">换个说法试试，比如「黄风大圣怎么打」「定风珠怎么拿」「梅山怎么开启」「真结局条件」「开荒配装」。也可以直接输入 Boss 或道具名称。</div></div>'
      };
    }
    // 附「相关条目」快捷跳转
    if (hits.length > 1) {
      var more = hits.slice(1, 4).map(function (h) {
        return '<button class="ai-chip" data-jump="' + esc(jumpFor(h)) + '">' + esc(h.name) + "</button>";
      }).join("");
      if (more) ans.html += '<div class="ai-related"><div class="ai-label">相关条目</div>' + more + "</div>";
    }
    return ans;
  }

  /* ---------- UI ---------- */
  var MODE = "cloud"; // cloud = 大模型问答（默认）, local = 本地检索
  var controller = null;

  var PANEL_HTML = [
    '<div class="ai-header"><div><b>✦ 天命人问答</b><span id="aiStatus">大模型问答 · 正在连接…</span></div><button class="ai-close" id="aiClose" aria-label="关闭">×</button></div>',
    '<div class="ai-modebar">',
    '<button class="ai-mode active" data-mode="cloud">✦ 大模型问答</button>',
    '<button class="ai-mode" data-mode="local">本地检索</button>',
    '<button class="ai-reset" id="aiReset" title="清空对话">↺ 新对话</button>',
    "</div>",
    '<div class="ai-quick"><div class="ai-label">试试这样问</div>',
    '<button class="ai-chip" data-q="黄风大圣怎么打">黄风大圣怎么打</button>',
    '<button class="ai-chip" data-q="定风珠怎么获得">定风珠怎么获得</button>',
    '<button class="ai-chip" data-q="梅山怎么开启">梅山怎么开启</button>',
    '<button class="ai-chip" data-q="真结局条件">真结局条件</button>',
    '<button class="ai-chip" data-q="绣花针怎么拿">绣花针怎么拿</button>',
    '<button class="ai-chip" data-q="开荒配装推荐">开荒配装推荐</button>',
    '<button class="ai-chip" data-q="幽魂精魄没吸到怎么办">幽魂精魄没吸到怎么办</button>',
    '<button class="ai-chip" data-q="百眼魔君金光阵怎么破">百眼魔君金光阵怎么破</button></div>',
    '<div class="ai-chat" id="aiChat"><div class="ai-welcome"><b>天命人，有何疑问？</b><p>大模型会结合本攻略库资料作答，支持连续追问。例如「虎先锋怎么打」「天龙棍怎么拿」「二郎神在哪」。</p></div></div>',
    '<form class="ai-form" id="aiForm"><input id="aiInput" autocomplete="off" placeholder="输入问题，回车发送…"><button type="submit" id="aiSend">发送</button></form>',
    '<div class="ai-footnote">大模型回答可能出错，关键数值请以本攻略库条目为准。切换「本地检索」可查看数据原文。</div>'
  ].join("");

  function ensurePanel() {
    var panel = $("#aiPanel");
    if (panel) return panel;
    panel = document.createElement("div");
    panel.className = "ai-panel";
    panel.id = "aiPanel";
    panel.hidden = true;
    panel.innerHTML = PANEL_HTML;
    document.body.appendChild(panel);
    panel.addEventListener("click", function (e) {
      if (e.target.closest("#aiClose")) { panel.hidden = true; if (controller) controller.abort(); return; }
      var jump = e.target.closest("[data-jump]");
      if (jump) { doJump(jump.dataset.jump); return; }
      var modeBtn = e.target.closest("[data-mode]");
      if (modeBtn) {
        MODE = modeBtn.dataset.mode;
        $$(".ai-mode", panel).forEach(function (b) { b.classList.toggle("active", b.dataset.mode === MODE); });
        var st = $("#aiStatus");
        if (MODE === "cloud") updateCloudStatus(); else if (st) st.textContent = "本地检索 · 数据原文";
        return;
      }
      if (e.target.closest("#aiReset")) { resetChat(); return; }
      if (e.target.closest("#aiStop")) { if (controller) controller.abort(); return; }
      if (e.target.closest("#aiRegen")) { var last = lastQuestion(); if (last) ask(last); return; }
      var chip = e.target.closest("[data-q]");
      if (chip) { ask(chip.dataset.q); }
    });
    $("#aiForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#aiInput"), q = input.value.trim();
      if (!q) return;
      input.value = "";
      ask(q);
    });
    updateCloudStatus();
    return panel;
  }

  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function updateCloudStatus() {
    var st = $("#aiStatus"); if (!st) return;
    var C = window.WukongAICloud;
    if (!C) { st.textContent = "大模型模块未加载"; return; }
    if (C.isReady()) { st.textContent = "大模型问答 · 已连接"; return; }
    st.textContent = "大模型问答 · 正在连接…";
    var p = C.init();
    if (p && p.then) p.then(function () {
      var s2 = $("#aiStatus"); if (s2) s2.textContent = "大模型问答 · 已连接";
    }).catch(function () {
      var s3 = $("#aiStatus"); if (s3) s3.textContent = "大模型问答 · 连接失败，请用本地检索";
    });
  }
  function lastQuestion() {
    var msgs = $$(".ai-me", $("#aiChat"));
    return msgs.length ? msgs[msgs.length - 1].textContent : "";
  }
  function resetChat() {
    if (controller) controller.abort();
    var chat = $("#aiChat");
    if (chat) chat.innerHTML = '<div class="ai-welcome"><b>天命人，有何疑问？</b><p>已开启新对话。上一轮的上下文不会带入本次回答。</p></div>';
    var C = window.WukongAICloud;
    // 清空模型上下文，但保留会话路由 id
    if (C && C.clearHistory) C.clearHistory();
  }
  function setSending(on) {
    var send = $("#aiSend");
    if (send) { send.textContent = on ? "停止" : "发送"; send.id = on ? "aiStop" : "aiSend"; }
  }

  function doJump(code) {
    var panel = $("#aiPanel"); if (panel) panel.hidden = true;
    if (!code) return;
    var p = code.split(":");
    if (p[0] === "sec" && API.go) API.go(p[1]);
    else if (p[0] === "boss" && API.openBoss) { API.go("bosses"); API.openBoss(p[1]); }
    else if (p[0] === "npc" && API.openNpc) { API.go("npcs"); API.openNpc(p[1]); }
    else if (p[0] === "quest" && API.openQuest) { API.go("quests"); API.openQuest(p[1]); }
    else if (p[0] === "map" && API.openMap) { API.go("maps"); API.openMap(p[1]); }
    else if (p[0] === "res" && API.openResource) {
      var idx = p[1].indexOf("|");
      API.go("resources"); API.openResource(p[1].slice(0, idx), p[1].slice(idx + 1));
    }
  }

  function ask(q) {
    var panel = ensurePanel();
    var chat = $("#aiChat"), welcome = $(".ai-welcome", chat);
    if (welcome) welcome.remove();
    var u = document.createElement("div");
    u.className = "ai-msg ai-me";
    u.textContent = q;
    chat.appendChild(u);
    chat.scrollTop = chat.scrollHeight;

    if (MODE === "local") {
      var typing = document.createElement("div");
      typing.className = "ai-msg ai-typing";
      typing.textContent = "正在检索攻略库…";
      chat.appendChild(typing);
      setTimeout(function () {
        typing.remove();
        var ans = respond(q);
        var box = document.createElement("div");
        box.className = "ai-msg ai-bot";
        box.innerHTML = '<div class="ai-reply-title">' + esc(ans.title) + "</div>" + ans.html;
        chat.appendChild(box);
        chat.scrollTop = chat.scrollHeight;
      }, 180);
      return;
    }

    /* 大模型流式作答 */
    var C = window.WukongAICloud;
    var box = document.createElement("div");
    box.className = "ai-msg ai-bot ai-streaming";
    box.innerHTML = '<div class="ai-reply-title">天命人问答 <span class="ai-badge">大模型</span></div><div class="ai-stream-text"></div>';
    chat.appendChild(box);
    var streamEl = $(".ai-stream-text", box);
    setSending(true);
    controller = new AbortController();

    C.ask(q,
      function (delta) {
        streamEl.textContent += delta;
        chat.scrollTop = chat.scrollHeight;
      },
      function (full, hits) {
        setSending(false);
        controller = null;
        box.classList.remove("ai-streaming");
        // 渲染为安全的 Markdown 摘要
        streamEl.innerHTML = C.toHtml(full);
        var rel = (hits || []).slice(0, 4).map(function (h) {
          return '<button class="ai-chip" data-jump="' + esc(jumpFor(h)) + '">' + esc(h.name) + "</button>";
        }).join("");
        if (rel) box.innerHTML += '<div class="ai-related"><div class="ai-label">资料来源 · 点开核对</div>' + rel + "</div>";
        chat.scrollTop = chat.scrollHeight;
      },
      function (msg) {
        setSending(false);
        controller = null;
        box.classList.remove("ai-streaming");
        streamEl.innerHTML = '<div class="ai-note">' + esc(msg) + '</div><button class="ai-jump" id="aiRegen">↻ 重新生成</button>';
        chat.scrollTop = chat.scrollHeight;
      },
      controller.signal
    );
  }

  function openPanel() {
    var panel = ensurePanel();
    panel.hidden = false;
    var input = $("#aiInput"); if (input) input.focus();
  }

  /* 顶部按钮 */
  function addButton() {
    if ($("#aiBtn")) return;
    var btn = document.createElement("button");
    btn.className = "ghost-btn ai-btn";
    btn.id = "aiBtn";
    btn.innerHTML = "✦ AI 问答";
    btn.title = "打开智能问答与资料溯源页面";
    var right = $(".topbar-right");
    if (right) right.insertBefore(btn, right.firstChild);
    btn.addEventListener("click", function () {
      location.href = "qa.html";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addButton);
  else addButton();

  window.WukongAI = { ask: ask, open: openPanel, search: search, respond: respond };
})();
