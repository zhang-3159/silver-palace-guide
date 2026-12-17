/* 大模型问答：基于本地检索结果作为资料依据（grounding），调用免密钥大模型流式作答。
 * 依赖：CDN 的 WorkBuddyCloud 全局、WukongAI.search（本地检索）、cloud-config.js
 */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var cfg = window.CLOUD_CONFIG || {};
  var cloud = null, model = null, initPromise = null;
  var history = []; // 应用自己维护的对话上下文
  var CONV_KEY = "wukong-ai-conv";
  var conversationId = null;

  try { conversationId = localStorage.getItem(CONV_KEY) || null; } catch (e) { conversationId = null; }
  if (!conversationId) {
    conversationId = "wk-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
    try { localStorage.setItem(CONV_KEY, conversationId); } catch (e) { /* ignore */ }
  }

  function sdk() { return window.WorkBuddyCloud; }

  function init() {
    if (initPromise) return initPromise;
    initPromise = new Promise(function (resolve, reject) {
      if (!sdk() || !sdk().createWorkBuddyCloud) {
        reject(new Error("SDK 未加载，请检查网络后刷新页面"));
        return;
      }
      if (!cfg.endpoint || !cfg.publishableKey) {
        reject(new Error("云服务配置缺失"));
        return;
      }
      cloud = sdk().createWorkBuddyCloud({
        endpoint: cfg.endpoint,
        oauthRelayBaseUrl: cfg.oauthRelayBaseUrl,
        publishableKey: cfg.publishableKey
      });
      // 取第一个可用模型
      cloud.llm.models.list().then(function (models) {
        var usable = (models || []).filter(function (m) {
          return m.disabled !== true && m.enabled !== false;
        });
        if (!usable.length) { reject(new Error("当前应用没有可用模型")); return; }
        // 优先选中文/通用模型，否则第一个
        var pref = usable.filter(function (m) {
          return /hunyuan|hy4|hy3|default|auto|balanced/i.test(m.id);
        });
        model = (pref[0] || usable[0]).id;
        resolve(model);
      }).catch(function (e) { reject(e); });
    });
    return initPromise;
  }

  /* 把本地检索命中条目整理成"资料依据"文本，防止大模型编造 */
  function buildGrounding(q) {
    var hits = (window.WukongAI && window.WukongAI.search(q, 6)) || [];
    if (!hits.length) return { ctx: "（本地资料库未检索到直接相关条目，请基于《黑神话：悟空》常识谨慎回答，并说明不确定性。）", hits: [] };
    var parts = hits.map(function (h, i) {
      return "【资料" + (i + 1) + "】" + h.name + "（" + (h.type || "") + "）\n" + (h.text || "").slice(0, 700);
    });
    return { ctx: parts.join("\n\n"), hits: hits };
  }

  var SYSTEM = "你是《黑神话：悟空》的资深攻略助手「天命人问答」。\n" +
    "规则：\n" +
    "1. 优先严格依据用户消息里给出的【参考资料】作答；资料里有明确数值、步骤、掉落、招式时，原样准确引用，不要改写数值。\n" +
    "2. 资料没有覆盖的部分，可基于你对游戏的了解补充，但必须明确说明「这部分资料库未收录，供参考」。\n" +
    "3. 回答用简体中文，结构清晰：先给结论，再用要点/步骤展开；打法类问题要包含机制、招式应对、推荐打法、掉落。\n" +
    "4. 不编造不存在的 Boss、道具、结局；若不确定就直说。\n" +
    "5. 语气像一位通关多次的老玩家，简洁实用，不啰嗦。";

  function errCode(err) {
    return (err && err.error && err.error.code) || "";
  }

  function errorText(err) {
    var code = errCode(err);
    var map = {
      capability_disabled: "管理员尚未开启 AI 能力，请联系站点管理员。",
      login_required: "该问答需要登录，请先登录后再提问。",
      model_not_granted: "当前模型不可用，请稍后重试。",
      quota_rate_limited: "大模型服务暂时限流或额度不足。",
      gateway_stream_interrupted: "回答被中断，请点击重新生成。",
      request_invalid_parameter: "请求参数有误，请重试；若持续出现请联系管理员。"
    };
    var msg = (err && err.message) || "";
    if (map[code]) return map[code];
    // SDK 有时只回 message（code 为 null），用关键词兜底，避免把限流误报成通用错误
    if (/限流|rate.?limit|too many requests/i.test(msg)) return "大模型服务请求过于频繁，稍后即可恢复。";
    if (/额度|quota|insufficient|余额/i.test(msg)) return "大模型服务额度暂时不足。";
    if (code && /^quota_/.test(code)) return "额度已用完，请联系站点管理员。";
    if (code && /^(gateway_|model_)/.test(code)) return "模型服务暂时不可用，请稍后重试。";
    if (/SDK 未加载|网络|Network/i.test(msg)) return "网络连接异常，请检查后重试。";
    return msg ? "出错了：" + msg : "出错了，请重试。";
  }

  /* 简单频控：两次提问间隔至少 1 秒，仅挡住误触连点；重试/重新生成不受限 */
  var lastAsk = 0;
  /* onError(msg, info) —— info: { code, hits, aborted, retryable }
   * hits 始终随错误回传，便于 UI 即使报错也能展示溯源资料并降级到本地答案 */
  function askStream(q, onDelta, onDone, onError, signal, opts) {
    opts = opts || {};
    var g = buildGrounding(q);
    var info = { code: "", hits: g.hits, aborted: false, retryable: true };

    // 用户主动中止，不做降级、不算频控
    if (signal && signal.aborted) return;

    var now = Date.now();
    if (!opts.retry && now - lastAsk < 1000) {
      info.code = "local_throttle";
      onError("提问太快了，请稍等 1 秒再试。", info);
      return;
    }
    lastAsk = now;

    init().then(function () {
      var userContent = "【参考资料】\n" + g.ctx + "\n\n【玩家问题】\n" + q;
      var messages = [{ role: "system", content: SYSTEM }];
      // 带上最近 3 轮对话上下文（不含 system），让追问连贯
      history.slice(-6).forEach(function (m) { messages.push(m); });
      messages.push({ role: "user", content: userContent });

      (async function () {
        var full = "";
        try {
          for await (const chunk of cloud.llm.chat.completions.create({
            model: model,
            messages: messages,
            stream: true,
            temperature: 0.7,
            signal: signal
          })) {
            var delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta;
            if (delta && delta.content) {
              full += delta.content;
              onDelta(delta.content);
            }
          }
          if (full) {
            history.push({ role: "user", content: q });
            history.push({ role: "assistant", content: full });
            if (history.length > 16) history = history.slice(-16);
          }
          onDone(full, g.hits);
        } catch (err) {
          if (signal && signal.aborted) {
            info.aborted = true;
            onError("已停止生成。", info);
            return;
          }
          info.code = errCode(err);
          info.retryable = info.code !== "capability_disabled" && info.code !== "login_required";
          onError(errorText(err), info);
        }
      })();
    }).catch(function (err) {
      info.code = errCode(err);
      onError(errorText(err), info);
    });
  }

  function markdownToHtml(text) {
    var lines = String(text || "").split("\n");
    var html = "", inList = false;
    function closeList() { if (inList) { html += "</ul>"; inList = false; } }
    lines.forEach(function (line) {
      var raw = esc(line);
      var h = raw.match(/^#{2,4}\s+(.+)$/);
      var bullet = raw.match(/^\s*[-*]\s+(.+)$/);
      var num = raw.match(/^\s*\d+\.\s+(.+)$/);
      if (h) { closeList(); html += "<h4>" + h[1] + "</h4>"; }
      else if (bullet || num) {
        if (!inList) { html += "<ul class='ai-bullets'>"; inList = true; }
        html += "<li>" + (bullet ? bullet[1] : num[1]) + "</li>";
      } else if (!raw.trim()) { closeList(); }
      else { closeList(); html += "<div class='ai-p'>" + raw + "</div>"; }
    });
    closeList();
    return html.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }

  window.WukongAICloud = {
    init: init,
    ask: askStream,
    toHtml: markdownToHtml,
    isReady: function () { return !!model; },
    clearHistory: function () { history = []; },
    status: function () { return model ? ("已连接 · " + model) : "未连接"; }
  };
})();
