/* ==========================================================================
   数据层
   三类来源，站内逐条标注：
     dataStatus: "confirmed"   → 官方前瞻 / 官方公告 / 官方情报汇总
     dataStatus: "beta"        → 测试期第三方资料整理，公测数值可能已调整
     dataStatus: "unconfirmed" → 官方尚未披露，不做推测填充
   配队思路为本站按官方已确认机制推导，非官方推荐
   ========================================================================== */

window.SP_DATA = {
  meta: {
    updated: "2026-12-16",
    launchDate: "2026-12-14T10:00:00+08:00",
    predownload: "2026-12-11",
    versionEnd: "2027-01-24"
  },

  /* ---------------- 角色 ---------------- */
  characters: [
    {
      id: "detective",
      name: { zh: "侦探", en: "Detective" },
      title: { zh: "乌鸦的利爪 · 代号「鸦喙」", en: "The Raven's Talon" },
      rarity: 5,
      role: { zh: "英雄", en: "Hero" },
      element: "重力",
      elementEn: "Gravitas",
      source: { zh: "主角 · 初始可用", en: "Protagonist · Starter" },
      weapon: { zh: "变形武装 / 枪械（液银驱动）", en: "Morphing arms / firearms (Silverium-driven)" },
      desc: {
        zh: "玩家扮演的侦探本人，也是队伍的战术核心。战斗里有两项专属能力：「观察」能让时间停住，用来读清敌人的动作；「洞悉」则用来在证人或嫌疑人身上看出破绽。实战中主要负责给敌人挂弱点标记、帮队友攒切换能量，同时用枪械补中距离伤害。案件推进同样靠这套能力。",
        en: "The Detective you play, and the tactical centre of the squad. Two abilities are unique to this role: Observe freezes time so you can read what an enemy is doing, while Insight picks out details on a witness or suspect. In a fight the Detective marks weak points, feeds switch energy to the rest of the team and covers mid-range with firearms. The same toolkit drives the investigation side."
      },
      kit: {
        zh: ["弱点标记：标出敌人破绽，同时为全队累积切换能量", "能量转化：官方提到转化率上限约 50%，可以嵌进连招里", "探案四件套：观察（时停）、洞悉、线索板、思维空间"],
        en: ["Weak-point mark: exposes openings while building switch energy for the team", "Energy conversion: officially capped at roughly 50%, and it can be woven into combos", "Investigative kit: Observe (time stop), Insight, clue board and Mind Space"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "cinderella",
      name: { zh: "灰姑娘", en: "Cinderella" },
      title: { zh: "蝼蚁的复仇", en: "The Ant's Revenge" },
      rarity: 5,
      role: { zh: "凶手", en: "Killer" },
      element: "燃烧",
      elementEn: "Combustion",
      source: { zh: "1.0 上半 · 限时剧目限定", en: "1.0 Phase 1 · Limited Banner" },
      weapon: { zh: "机械南瓜战车 / 机关枪 / 水晶鞋", en: "Mechanical pumpkin chariot / machine gun / glass slipper" },
      desc: {
        zh: "1.0 上半限定，正面硬刚型输出。玩法上是一条资源循环：普攻命中攒资源 → 技能把资源换成爆发。绝技开启后进入「淬火」状态，这段时间招式是强化版，结束时有一波收尾爆发——排轴的关键就是让这波收尾落在敌人虚弱窗口里。燃烧属性，可站激燃路线的燃烧位。",
        en: "The 1.0 Phase 1 limited unit and a head-on brawler. Her play pattern is a resource loop: basics bank resource, skills convert it into burst. The ultimate opens a Tempered state where moves are upgraded, with a finishing burst on exit — the whole rotation question is landing that burst inside an enemy's Stagger window. Combustion puts her on the burn side of an Ignition line."
      },
      kit: {
        zh: ["资源循环：普攻攒资源 → 技能把资源换成扫射", "绝技「淬火」：招式换成强化版，收尾战车冲场引爆", "排轴要点：让战车的爆发对齐敌人虚弱窗口", "专属处决：特定敌人有单独演出"],
        en: ["Resource loop: basics bank resource, skills convert it into barrages", "Ultimate Tempered: upgraded moves, chariot detonation on exit", "Rotation tip: line the chariot burst up with an enemy's Stagger window", "Unique finisher: certain enemies get their own execution scene"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "redrose",
      name: { zh: "红蔷薇", en: "Red Rose" },
      title: { zh: "舞者", en: "Dancer" },
      rarity: 5,
      role: { zh: "救星", en: "Savior" },
      element: "燃烧",
      elementEn: "Combustion",
      source: { zh: "1.0 下半 · 限时剧目限定", en: "1.0 Phase 2 · Limited Banner" },
      weapon: { zh: "藏在鞋中的双枪 / 玫瑰花瓣", en: "Twin pistols hidden in her shoes / rose petals" },
      desc: {
        zh: "高机动连击型输出，1.0 下半限定。她的特点是位移和输出不冲突——移动过程中连段不断，这在需要频繁躲预警的战斗里比站桩输出更稳。燃烧属性让她能站在激燃路线的燃烧位上。剧情方面，她与杀手家族「绯落拉」的关系是「私人委托」里的一条线，抽到角色后才能看到。",
        en: "A high-mobility combo dealer and the 1.0 Phase 2 limited unit. Her defining trait is that movement and damage do not conflict — strings continue while she repositions, which holds up better than stationary damage in fights full of telegraphs. Combustion puts her on the burn side of an Ignition line. Story-wise, her tie to the Fellora assassin family runs through her Private Commission, which you only see after pulling her."
      },
      kit: {
        zh: ["舞步机动：高速位移的同时不中断输出", "枪械 + 花瓣连击：多段连段", "情报网络：私人委托剧情里揭开绯落拉这条线"],
        en: ["Dance mobility: reposition at speed without dropping damage", "Gun and petal strings: multi-hit combos", "Spy network: her Private Commission arc opens the Fellora thread"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "cynthia",
      name: { zh: "馨西亚二世", en: "Cynthia II" },
      title: { zh: "千金", en: "Heiress" },
      rarity: 5,
      role: { zh: "证人", en: "Witness" },
      element: "未定",
      elementEn: "TBA",
      source: { zh: "十四日推演 · 14 天签到免费获取", en: "14-Day Deduction · free via login event" },
      weapon: { zh: "回旋镖", en: "Boomerang" },
      desc: {
        zh: "公测最划算的一项福利——累计登录 14 天就能免费拿到手，她的专属五星动机卡「午间梦之谜」也一起送。战斗定位偏辅助：回旋镖打出去会给一片区域挂增伤，切到别的角色后这个效果还在；被动带护盾，能减少队伍减员。",
        en: "The most generous launch giveaway: 14 days of logins and she is yours, bundled with her signature 5-star Motive 'The Midday Dream Mystery'. She leans support — her boomerang tags an area with damage amplification that outlives her time on field, and a passive shield cuts the odds of losing a squad member."
      },
      kit: {
        zh: ["回旋镖范围增伤：切人后效果继续生效", "被动护盾：降低减员风险", "专属动机卡「午间梦之谜」随签到一起送"],
        en: ["Boomerang area amplification: still active after she swaps out", "Passive shield: lowers the risk of losing a unit", "Signature Motive 'The Midday Dream Mystery' included with the login event"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "rex",
      name: { zh: "雷可司", en: "Rex" },
      title: { zh: "英雄", en: "Hero" },
      rarity: 5,
      role: { zh: "英雄", en: "Hero" },
      element: "电激",
      elementEn: "Electro",
      source: { zh: "首演剧目（新手池）", en: "Debut Performance (beginner banner)" },
      weapon: { zh: "双短棍 / 长棍", en: "Twin batons / long staff" },
      desc: {
        zh: "电激属性的主力输出。双短棍普攻频率高，适合快速攒能量；等敌人露出破绽再换成长棍打蓄力横扫，附带的雷伤能稳定给目标挂上感电。",
        en: "The main Electro damage dealer. Twin batons hit fast and build energy quickly; when an opening appears she switches to the long staff for a charged sweep whose lightning reliably applies Electrified."
      },
      kit: {
        zh: ["双短棍高频普攻：攒能量快", "长棍蓄力横扫：破绽窗口里打爆发", "感电挂载：给电激反应铺路"],
        en: ["Fast twin-baton basics: quick energy gain", "Charged staff sweep: burst inside an opening", "Electrified application: sets up Electro reactions"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "gratia",
      name: { zh: "库拉蒂", en: "Gratia" },
      title: { zh: "护卫", en: "Guardian" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "未定",
      elementEn: "TBA",
      source: { zh: "首演剧目（新手池）", en: "Debut Performance (beginner banner)" },
      weapon: { zh: "盾牌", en: "Shield" },
      desc: {
        zh: "站前排扛伤害的位置。盾牌冲锋能打断敌人正在放的招式，给输出位让出一段安全时间，同时顶住精英怪的强攻。",
        en: "A front-line damage sponge. Her shield charge interrupts whatever an enemy is winding up, buying the damage dealers a safe window while she absorbs elite pressure."
      },
      kit: {
        zh: ["盾牌冲锋：打断敌方招式", "承伤定位：顶住精英怪强攻"],
        en: ["Shield charge: interrupts enemy attacks", "Tank role: absorbs elite pressure"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "tinsley",
      name: { zh: "汀思黎", en: "Tinsley" },
      title: { zh: "优等生", en: "Star Student" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "纯化",
      elementEn: "Purify",
      source: { zh: "基础剧目（常驻）/ 首演剧目", en: "Basic Performance / Debut Performance" },
      weapon: { zh: "可变形长兵器（近战 ⇄ 枪炮）", en: "Morphing polearm (melee ⇄ cannon)" },
      desc: {
        zh: "双形态角色，同一套装备覆盖两种交战距离。贴身时用近战形态，敌人拉开距离就切枪炮形态继续输出——这个特点让她在需要频繁拉扯的战斗里比单一形态的角色更省一个位置。纯化属性目前同样没有已公开的反应搭档。",
        en: "A two-form unit whose single weapon covers both engagement ranges. Up close she fights in melee form; when the enemy backs off she switches to cannon form and keeps the damage going — which saves a squad slot in fights that demand constant repositioning. Her Purify tag likewise has no publicly confirmed reaction partner."
      },
      kit: {
        zh: ["形态切换：近战 ⇄ 枪炮", "纯化属性：反应釜标签为纯化"],
        en: ["Form swap: melee ⇄ cannon", "Purify attribute: her Reactor tag is Purify"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "morgane",
      name: { zh: "摩戈", en: "Morgane" },
      title: { zh: "守墓人", en: "Gravekeeper" },
      rarity: 5,
      role: { zh: "亡者", en: "Deceased" },
      element: "腐化",
      elementEn: "Corrupt",
      source: { zh: "基础剧目（常驻）/ 首演剧目", en: "Basic Performance / Debut Performance" },
      weapon: { zh: "轮椅（藤蔓 · 枯木 · 液银）", en: "Wheelchair (vines, deadwood, Silverium)" },
      desc: {
        zh: "范围型角色，输出靠操纵植物铺场。绝技是她的核心：轮椅会变形把她抬离地面，进入一段时间的持续轰炸——这是全队最长的站桩输出窗口之一，需要队友在这段期间把敌人留在她的落点范围里。腐化属性意味着她目前没有已公开的反应搭档，配队时按位置而非属性考虑。",
        en: "An area-oriented unit whose damage comes from laying plant fields. Her ultimate is the centrepiece: the chair transforms and lifts her off the ground for a sustained bombardment — one of the longest stationary damage windows in the game, and it needs teammates to keep enemies inside her landing zone for the duration. Her Corrupt tag has no publicly confirmed reaction partner yet, so build around the role rather than the attribute."
      },
      kit: {
        zh: ["铺场输出：植物范围覆盖", "绝技：升空后持续轰炸，窗口长但需要队友留人", "腐化属性：暂无已公开的反应组合"],
        en: ["Field damage: plant-based area coverage", "Ultimate: airborne sustained bombardment — long window, needs allies to hold targets", "Corrupt: no publicly confirmed reaction pairing yet"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "susan",
      name: { zh: "梭闪", en: "Susan" },
      title: { zh: "信使", en: "Messenger" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "重力",
      elementEn: "Gravitas",
      source: { zh: "固定剧目（常驻）", en: "Fixed Performance (standard)" },
      weapon: { zh: "可变形机械弓（弓 ⇄ 双刃）", en: "Morphing mech bow (bow ⇄ twin blades)" },
      desc: {
        zh: "和汀思黎同属双形态角色，但她的两种形态更偏进攻：弓形态处理中远距离，双刃形态贴身打连段。区别在于汀思黎的切换更像换距离，梭闪的切换更像换打法。重力属性是主角和多名护卫携带的标签，属性本身不构成她的独有优势。",
        en: "Another two-form unit, but both of her forms lean offensive: the bow handles mid-to-long range, the twin blades chain combos up close. Where Tinsley's swap mainly changes distance, Susan's swap changes her whole approach. Gravitas is shared with the Detective and several Guardians, so the tag gives her no exclusive edge."
      },
      kit: {
        zh: ["弓形态：远程输出", "双刃形态：近战", "重力属性"],
        en: ["Bow form: ranged damage", "Twin-blade form: melee", "Gravitas attribute"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "feys",
      name: { zh: "菲斯", en: "Feys" },
      title: { zh: "招待", en: "Host" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "重力",
      elementEn: "Gravitas",
      source: { zh: "固定剧目（常驻）", en: "Fixed Performance (standard)" },
      weapon: { zh: "手提箱（冲锋枪 / 水枪 / 短刃）", en: "Suitcase (SMGs / water gun / short blades)" },
      desc: {
        zh: "队里的续航位，同时提供护盾和治疗两种保障——这两项在官方给出的「稳妥结构」里只占一格，所以她的价值在于省位置。开荒期如果抽到，可以直接把队伍编成官方说的 1 坦控 + 2 输出 + 1 治疗，不必再找单独的护盾角色。",
        en: "The sustain slot: she supplies both shields and healing. Since those two things share a single cell in the official 'steady' team shape, her value is slot economy. Pull her early and you can run the official 1 tank-control + 2 damage + 1 healer structure without hunting for a separate shield unit."
      },
      kit: {
        zh: ["护盾：降低减员风险", "治疗：续航支撑", "重力属性"],
        en: ["Shields: lowers the risk of losing a unit", "Healing: sustain support", "Gravitas attribute"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "cordelia",
      name: { zh: "考狄莱", en: "Cordelia" },
      title: { zh: "坏学生", en: "Delinquent" },
      rarity: 4,
      role: { zh: "亡者", en: "Deceased" },
      element: "燃烧",
      elementEn: "Combustion",
      source: { zh: "预约里程碑奖励 · 免费四星", en: "Pre-registration milestone · free 4-star" },
      weapon: { zh: "改造巨型电锯（园艺工具）", en: "Modified giant chainsaw (gardening tool)" },
      desc: {
        zh: "预约里程碑送的四星，零成本入手。她是突进型角色，靠高机动直接冲进敌阵——这在开荒期有两个实际用途：清小怪时进场快，以及补燃烧属性位（如果你打算走电激 + 燃烧的激燃路线）。四星数值上限低于五星，定位是过渡而非主力。",
        en: "The free 4-star from the pre-registration milestone, so she costs nothing. She is a diver who engages with high mobility, which has two practical uses early on: fast entry when clearing trash, and filling a Combustion slot if you plan to run the Electro + Combustion Ignition line. A 4-star ceiling sits below 5-stars, so treat her as a bridge rather than a carry."
      },
      kit: {
        zh: ["骑锯冲阵：高机动突进", "燃烧属性：可与雷系触发激燃反应"],
        en: ["Chainsaw charge: high-mobility engage", "Combustion: pairs with Electro for Ignition"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "bunsen",
      name: { zh: "蓝舌", en: "Bunsen" },
      title: { zh: "卫生员", en: "Sanitiser" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "重力",
      elementEn: "Gravitas",
      source: { zh: "后续版本「旧愿与新雪」限定", en: "Later version 'Of Bygone Dreams and First Snow' · Limited" },
      weapon: { zh: "吸尘器「维多利亚女王」", en: "Vacuum cleaner 'Queen Vactoria'" },
      desc: {
        zh: "在联合矿物公司（UMI）做卫生员，武器是一台叫「维多利亚女王」的吸尘器——大概是全角色里最离谱的一把。绝技会召出液银形态的维多利亚女王，对敌人做五次俯冲攻击。专属动机卡叫「降神会之谜」，题材取自声称能跟死者对话的降神会。",
        en: "A Sanitiser on UMI's payroll whose weapon is a vacuum cleaner named Queen Vactoria — comfortably the strangest in the roster. Her ultimate calls up a Silverium Queen Vactoria for five plunging strikes. Her signature Motive is 'The Seance Mystery', drawn from séances that claim to speak with the dead."
      },
      kit: {
        zh: ["绝技：召出液银女王做五次俯冲", "专属动机卡「降神会之谜」", "重力属性 · 护卫定位"],
        en: ["Ultimate: five plunging attacks from a Silverium Queen", "Signature Motive 'The Seance Mystery'", "Gravitas · Guardian role"]
      },
      dataStatus: "confirmed"
    },
    {
      id: "bansheng",
      name: { zh: "绊生", en: "Bansheng" },
      title: { zh: "联合矿物公司 · 清道夫", en: "UMI · Sweeper" },
      rarity: 5,
      role: { zh: "支援（官方定位）", en: "Support (official)" },
      element: "重力",
      elementEn: "Gravitas",
      source: { zh: "1.1「旧愿与新雪」限定角色", en: "1.1 'Of Bygone Dreams and First Snow' limited" },
      weapon: { zh: "吸尘器（重力武器）", en: "Vacuum cleaner (gravity weapon)" },
      desc: {
        zh: "联合矿物公司探索部顾问，负责处理砾区的「特殊污染事件」；因特殊经历身体停留在十二岁，实际是位资历很深的女性。官方前瞻确认她将于 1.1 至银日版本作为新限定角色实装，定位护卫、使用重力武器吸尘器。具体战斗机制尚未公布，媒体推测偏向聚怪与控制增益，本站不做定论。",
        en: "A UMI Exploration Department consultant handling 'special contamination incidents' in the Gravel district; her body is forever that of a twelve-year-old, though she is a seasoned veteran. The official preview confirmed her as a new limited unit in the 1.1 Silver Day version, a Guardian using a gravity vacuum weapon. Combat mechanics are unpublished; media speculate about grouping and control support, which this site does not treat as confirmed."
      },
      kit: {
        zh: ["官方确认：1.1 版本新限定、护卫定位、重力武器吸尘器", "媒体推测：聚怪与控制增益（未经官方证实，仅供参考）", "具体技能机制：待官方公布"],
        en: ["Official: new 1.1 limited, Guardian role, gravity vacuum weapon", "Media speculation: grouping and control support (unconfirmed, for reference only)", "Specific skills: awaiting official reveal"]
      },
      dataStatus: "beta"
    },
    {
      id: "er",
      name: { zh: "尔阁", en: "Er" },
      title: { zh: "控场 / 减抗", en: "Control / Shred" },
      rarity: 5,
      role: { zh: "支援", en: "Support" },
      element: "未定",
      elementEn: "TBA",
      source: { zh: "测试期可玩角色", en: "Playable in beta tests" },
      weapon: { zh: "干扰装置", en: "Disruption devices" },
      desc: {
        zh: "测试期出现过的控场型角色。核心手段是投掷干扰装置：落点范围造成眩晕，同时削减敌人的抗性。满足特定线索条件时自身移速会提高；搭配神经毒素、鸡尾酒这类装备能把减益覆盖面铺得更开。整体和线索系统有联动。",
        en: "A control-oriented unit seen during the beta. The core tool is a thrown disruption device that stuns an area and strips enemy resistance. Meeting certain clue conditions raises his move speed, and neurotoxin or cocktail gear widens how far the debuffs reach. It all ties back into the clue system."
      },
      kit: {
        zh: ["范围眩晕：能打断敌方召唤", "抗性削减：测试期数据里叠满约 45%，公测可能已调整", "线索联动：满足条件时移速提升"],
        en: ["Area stun: interrupts enemy summons", "Resistance shred: beta data put a full stack near 45%; launch values may differ", "Clue synergy: move speed bonus when conditions are met"]
      },
      dataStatus: "beta"
    },
    {
      id: "afu",
      name: { zh: "阿芙", en: "Afu" },
      title: { zh: "前排坦克", en: "Front-line Tank" },
      rarity: 5,
      role: { zh: "护卫", en: "Guardian" },
      element: "未定",
      elementEn: "TBA",
      source: { zh: "测试期可玩角色", en: "Playable in beta tests" },
      weapon: { zh: "剑（可配重剑）", en: "Sword (greatsword viable)" },
      desc: {
        zh: "测试期的前排坦克。蓄力战技能强行把仇恨拉到自己身上，同时给队友挂一层短时间的减伤护盾；被动还带抗性加成，扛大范围伤害比较稳。能量节奏是她的关键——测试期数据里核心效果最长约 12 秒，40 级之后能量获取效率才到峰值。",
        en: "A front-line tank from the beta. Her charged skill forces aggro onto herself and hands the team a short damage-reduction shield; a passive adds resistance, which holds up against wide-area damage. Energy pacing is what makes or breaks her — beta data had the core effect lasting about 12 seconds, with energy gain peaking after level 40."
      },
      kit: {
        zh: ["蓄力战技：强行吸引仇恨", "减伤护盾：给队友短时保护", "被动抗性加成", "能量不能断档：测试期核心效果约 12 秒"],
        en: ["Charged skill: forced aggro", "Damage-reduction shield for allies", "Passive resistance bonus", "Energy must not drop: beta core effect ran about 12s"]
      },
      dataStatus: "beta"
    },
    {
      id: "lauren",
      name: { zh: "劳伦", en: "Lauren" },
      title: { zh: "电击拳套", en: "Shock Gauntlets" },
      rarity: 5,
      role: { zh: "输出", en: "Damage" },
      element: "电激",
      elementEn: "Electro",
      source: { zh: "测试期可玩角色", en: "Playable in beta tests" },
      weapon: { zh: "电击拳套", en: "Shock gauntlets" },
      desc: {
        zh: "测试期出现过的电激输出。电击拳套能持续给目标挂感电，普攻连段手感顺滑；自身身板比较扎实，队伍前排吃紧时能顶上去。",
        en: "An Electro damage dealer from the beta. Shock gauntlets keep Electrified on the target and the basic string feels smooth; he is sturdy enough to step in when the front line is thin."
      },
      kit: {
        zh: ["持续感电挂载", "普攻连段手感顺滑", "身板扎实，前排吃紧时可顶位"],
        en: ["Sustained Electrified application", "Smooth basic string", "Sturdy enough to cover a thin front line"]
      },
      dataStatus: "beta"
    },
    {
      id: "bianqin",
      name: { zh: "边沁", en: "Bentham" },
      title: { zh: "秘书 · 联合矿物公司", en: "Secretary · UMI" },
      rarity: 5,
      role: { zh: "输出（谐振 / 凝结 C）", en: "DPS (resonance / condensation)" },
      element: "未定",
      elementEn: "TBA",
      source: { zh: "4 星 · 首期概率提升", en: "4-star · rate-up in phase 1" },
      weapon: { zh: "未公开", en: "Unannounced" },
      desc: {
        zh: "联合矿物公司的秘书，剧情里的重要人物，实际掌控公司并对权力有强烈执念。战斗上是少见的「谐振 / 凝结」型主 C：拥有资金与流动资产双资源槽，普攻与技能积攒资源并叠加谐振层数，切队友引爆打出高额伤害，适合速切队。养成上不靠技能等级，重点堆振幅系数至 100%。以下机制来自公测后第三方媒体攻略整理，官方前瞻未逐项说明，请以游戏内实际显示为准。",
        en: "A UMI secretary and a major story figure who secretly controls the company and craves power. In combat she is a rare resonance / condensation main DPS: two resource gauges, Funds and Liquid Assets, are built up through basic attacks and skills to stack resonance, then a teammate swaps in to detonate it — well suited to quick-swap teams. She does not rely on skill levels; the priority is stacking the amplitude coefficient to 100%. These mechanics come from third-party guides after launch, not itemised in official previews — trust the in-game values."
      },
      kit: {
        zh: ["双资源槽：资金用于解锁技能，流动资产强化普攻", "谐振叠层：攒满后切队友引爆，速切输出", "养成重点：堆振幅系数至 100%，而非技能等级", "来源：3DM / 九游 / 第一手游等公测后第三方攻略整理"],
        en: ["Two gauges: Funds unlock skills, Liquid Assets empower basics", "Resonance stacks: swap in a teammate to detonate for burst damage", "Build focus: amplitude coefficient to 100%, not skill levels", "Source: third-party guides after launch (3DM, 9Game, DIYiYou)"]
      },
      dataStatus: "beta"
    }
  ],

  /* ---------------- 公测角色强度参考（社区整理，非官方） ----------------
     来源：公测后多家游戏媒体/社区整理（九游、52PK、3DM、微信公众号攻略号等）
     口径不完全一致，本站取多来源交叉印证的分档；非官方数值，仅供培养优先级参考。
  ------------------------------------------------------------------ */
  tierList: {
    updated: "2026-12-15",
    disclaimer: {
      zh: "以下分档整理自公测后多家游戏媒体与社区攻略（九游、52PK、3DM、游戏狗等），各来源口径并不完全一致，本站取交叉印证后的一致部分。强度榜属第三方观点、非官方数据，且随版本与实机环境变化，仅供培养优先级参考，请以自己的队伍与游戏内实际表现为准。",
      en: "These tiers are compiled from multiple game-media and community guides after launch (9Game, 52PK, 3DM, GameDog, etc.). Their rankings do not fully agree; this site keeps only the parts they cross-confirm. Tier lists are third-party opinions, not official data, and shift with patches and real-game conditions — use them only as a rough priority guide and trust your own roster and in-game results."
    },
    tiers: [
      {
        tier: "T0",
        label: { zh: "资源优先拉满", en: "Top priority" },
        note: { zh: "开荒与攻坚都泛用，优先投入资源", en: "Versatile for story and endgame; invest first" },
        chars: [
          { name: { zh: "灰姑娘", en: "Cinderella" }, reason: { zh: "开服最强燃烧主 C，大招倍率高，清怪与对单兼备（1.0 上半限定）", en: "Top combustion DPS at launch, high-burst ultimate, strong for both mobs and bosses (1.0 phase 1 limited)" } },
          { name: { zh: "馨西亚二世", en: "Cynthia II" }, reason: { zh: "签到免费获取的泛用增伤辅助，挂全元素易伤，适配任何队伍", en: "Free login 5-star support; applies all-element vulnerability, fits any team" } },
          { name: { zh: "汀思黎", en: "Tinsley" }, reason: { zh: "顶级副 C / 压制手，蓄力射程远带追踪，功能与输出兼备", en: "Top sub-DPS / suppressor, long-range homing charge attacks, utility plus damage" } }
        ]
      },
      {
        tier: "T1",
        label: { zh: "体系核心", en: "Core of a composition" },
        note: { zh: "成体系后强度高，需搭配对应队友", en: "Strong within a dedicated team; needs matching partners" },
        chars: [
          { name: { zh: "侦探", en: "Detective" }, reason: { zh: "免费五星主 C，手法正确时枪械循环流畅，官方钦定的开荒搭档", en: "Free 5-star DPS with smooth firearm cycling when played well; the official story-mode partner" } },
          { name: { zh: "雷可司", en: "Rekis" }, reason: { zh: "电激振幅主 C，持续输出强，需电系辅助配合", en: "Electric-resonance DPS with sustained damage; wants electric supports" } },
          { name: { zh: "摩戈", en: "Mogo" }, reason: { zh: "守墓人，范围压制与留场输出，体系核心", en: "Gravekeeper with area suppression and lingering damage; a team core" } },
          { name: { zh: "库拉蒂", en: "Gratia" }, reason: { zh: "泛用生存位，全队护盾 + 充能，开荒高难保命首选", en: "Universal sustain: party-wide shield and energy, the safest pick for hard content" } },
          { name: { zh: "古科", en: "Guco" }, reason: { zh: "为全队增伤，蓄力技能让敌人受更多纯化伤害", en: "Party damage buff; charged skills make enemies take more Purification damage" } }
        ]
      },
      {
        tier: "T2",
        label: { zh: "按需培养", en: "Situational" },
        note: { zh: "补齐缺口或对应属性时使用；档内顺序为本站按泛用性与成本推断，社区原榜未分先后", en: "Fill a gap or cover an element; within-tier order is this site's estimate by versatility and cost — community lists do not rank within tiers" },
        chars: [
          { name: { zh: "梭闪", en: "Suoshan" }, reason: { zh: "聚怪并提高群伤，能配免费主 C 侦探打蓄力一发，泛用性最高", en: "Groups enemies and boosts AoE; pairs with the free DPS Detective for a charged finisher — most versatile here" } },
          { name: { zh: "考狄莱", en: "Cordelia" }, reason: { zh: "免费获取，火队缺打晕就能上，零成本但转速依赖连击", en: "Free to obtain; fills fire-team stun at no cost, though rotation depends on combos" } },
          { name: { zh: "格林", en: "Green" }, reason: { zh: "电伤增幅，配 T1 雷可司体系价值明确；换属性队优势缩水", en: "Amplifies Electric damage; clear synergy with T1 Rekis, less useful off-element" } },
          { name: { zh: "菲斯", en: "Fayce" }, reason: { zh: "护盾随防御成长，缺盾时好用；与 T1 库拉蒂功能重叠", en: "Shield scales with DEF; useful when you lack sustain, but overlaps with T1 Gratia" } },
          { name: { zh: "边沁", en: "Bentham" }, reason: { zh: "冰队缺主 C 可顶，但要先攒资源，小怪战常没叠起来就结束", en: "Stand-in ice DPS, but needs ramp-up that short fights rarely allow" } },
          { name: { zh: "阿芙", en: "Afu" }, reason: { zh: "远程火系输出不差，但已有 T0 灰姑娘就没位置", en: "Solid ranged fire DPS, but displaced once you have T0 Cinderella" } },
          { name: { zh: "劳伦", en: "Lauren" }, reason: { zh: "贴脸连拳打晕，手短是硬伤，敌人后跳容易空后几拳", en: "Close-range stun combos; short reach means later punches often miss after an enemy backstep" } }
        ]
      },
      {
        tier: "T3",
        label: { zh: "功能位 / 后期再练", en: "Niche / later" },
        note: { zh: "有特定缺口或后期资源充裕时再考虑", en: "Pick for a specific need or after your core roster is built" },
        chars: [
          { name: { zh: "咯噔队长", en: "Captain Gudeng" }, reason: { zh: "打晕首领快，但动作耗时，易耽误主力输出", en: "Fast boss stuns, but long animations can cost DPS time" } },
          { name: { zh: "蓝舌", en: "Blue Tongue" }, reason: { zh: "需攒满飞镖才有全队增伤，大招偏辐射队", en: "Needs full dart stacks for party buff; ultimate suits radiation teams" } },
          { name: { zh: "尔阁", en: "Erge" }, reason: { zh: "出手快，为凝结队增伤；非该体系收益低", en: "Quick hits and Condensation buff; weak outside that team" } },
          { name: { zh: "法索", en: "Fasuo" }, reason: { zh: "能回血加攻，缺治疗时别跳过", en: "Heals and buffs ATK; worth it if you lack a healer" } }
        ]
      }
    ]
  },

  /* ---------------- 战斗：11 种作战风格 ---------------- */
  combatStyles: [
    { zh: "战技输出", en: "Skill Damage", group: "输出", groupEn: "Damage" },
    { zh: "谐振输出", en: "Resonance Damage", group: "输出", groupEn: "Damage" },
    { zh: "破势压制", en: "Break Suppress", group: "压制", groupEn: "Suppress" },
    { zh: "战技压制", en: "Skill Suppress", group: "压制", groupEn: "Suppress" },
    { zh: "谐振压制", en: "Resonance Suppress", group: "压制", groupEn: "Suppress" },
    { zh: "战场支援", en: "Battlefield Support", group: "支援", groupEn: "Support" },
    { zh: "战技支援", en: "Skill Support", group: "支援", groupEn: "Support" },
    { zh: "谐振支援", en: "Resonance Support", group: "支援", groupEn: "Support" },
    { zh: "生存治疗", en: "Survival Heal", group: "治疗", groupEn: "Heal" },
    { zh: "战技治疗", en: "Skill Heal", group: "治疗", groupEn: "Heal" },
    { zh: "谐振治疗", en: "Resonance Heal", group: "治疗", groupEn: "Heal" }
  ],

  /* ---------------- 战斗：7 种反应釜属性 ---------------- */
  elements: [
    { zh: "电激", en: "Electro", note: { zh: "给目标挂感电，与燃烧碰撞可触发激燃", en: "Applies Electrified; collides with Combustion for Ignition" } },
    { zh: "燃烧", en: "Combustion", note: { zh: "铺出燃烧领域，与电激碰撞可触发激燃", en: "Lays burn fields; collides with Electro for Ignition" } },
    { zh: "凝结", en: "Condense", note: { zh: "官方确认的七属性之一，反应方式待实机验证", en: "One of the seven confirmed attributes; reactions await hands-on testing" } },
    { zh: "重力", en: "Gravitas", note: { zh: "主角与多名护卫角色携带", en: "Carried by the Detective and several Guardians" } },
    { zh: "辐射", en: "Radiation", note: { zh: "官方确认的七属性之一，反应方式待实机验证", en: "One of the seven confirmed attributes; reactions await hands-on testing" } },
    { zh: "纯化", en: "Purify", note: { zh: "汀思黎携带", en: "Carried by Tinsley" } },
    { zh: "腐化", en: "Corrupt", note: { zh: "摩戈携带", en: "Carried by Morgane" } }
  ],

  /* ---------------- 抽卡 ---------------- */
  gacha: {
    term: { zh: "破幕", en: "Break the Curtain" },
    pools: [
      {
        name: { zh: "首演剧目", en: "Debut Performance" },
        type: { zh: "角色 · 新手池", en: "Character · Beginner" },
        pity: 50,
        pityText: { zh: "至多 50 次破幕必得 5 星角色", en: "5-star guaranteed within 50 pulls" },
        roster: { zh: "雷可司 / 库拉蒂 / 汀思黎 / 馨西亚二世 / 摩戈", en: "Rex / Gratia / Tinsley / Cynthia II / Morgane" },
        note: { zh: "新手首演必得五星，这次保底最便宜，优先用掉", en: "A guaranteed 5-star for new players and the cheapest pity in the game — spend it first" }
      },
      {
        name: { zh: "基础剧目", en: "Basic Performance" },
        type: { zh: "角色 · 常驻", en: "Character · Standard" },
        pity: 80,
        pityText: { zh: "80 次破幕内必得 5 星角色", en: "5-star guaranteed within 80 pulls" },
        roster: { zh: "常驻五星角色", en: "Standard 5-star roster" },
        note: { zh: "常驻池，不会出现限定角色", en: "Standard pool; limited characters do not appear here" }
      },
      {
        name: { zh: "限时剧目", en: "Limited Performance" },
        type: { zh: "角色 · 限定", en: "Character · Limited" },
        pity: 100,
        pityText: { zh: "100 次破幕内必得当期限定 5 星", en: "Featured 5-star guaranteed within 100 pulls" },
        roster: { zh: "1.0 上半「蝼蚁的复仇」灰姑娘 / 下半红蔷薇", en: "1.0 Phase 1 Cinderella / Phase 2 Red Rose" },
        note: { zh: "「不歪池」：100 抽内必得当期限定，没有大小保底", en: "No off-banner risk: the featured unit is guaranteed within 100" }
      },
      {
        name: { zh: "固定独白", en: "Fixed Monologue" },
        type: { zh: "动机卡 · 常驻", en: "Motive · Standard" },
        pity: 80,
        pityText: { zh: "80 次破幕内必得 5 星动机卡", en: "5-star Motive guaranteed within 80 pulls" },
        roster: { zh: "常驻五星动机卡", en: "Standard 5-star Motives" },
        note: { zh: "动机卡的作用接近专属武器，是战斗构筑里的一环", en: "Motives function much like signature weapons — one part of a build" }
      },
      {
        name: { zh: "限时独白", en: "Limited Monologue" },
        type: { zh: "动机卡 · 限定", en: "Motive · Limited" },
        pity: 80,
        pityText: { zh: "80 次破幕内必得当期限定 5 星动机卡", en: "Featured 5-star Motive guaranteed within 80 pulls" },
        roster: { zh: "1.0：灰姑娘「她心，炉芯」/ 红蔷薇「蔷薇战争」", en: "1.0: Cinderella / Red Rose signature Motives" },
        note: { zh: "同样没有歪卡风险，抽取成本能提前算出来", en: "Also no off-banner risk, so the cost can be planned in advance" }
      }
    ],
    currency: [
      { zh: "反应釜晶体", en: "Reactor Crystal", note: { zh: "每 160 枚可兑换 1 枚破幕道具", en: "160 crystals exchange for 1 pull item" } },
      { zh: "审视弹", en: "Examine Shot", note: { zh: "破幕道具之一", en: "One of the pull items" } },
      { zh: "解谜弹", en: "Puzzle Shot", note: { zh: "破幕道具之一", en: "One of the pull items" } },
      { zh: "演绎弹", en: "Deduction Shot", note: { zh: "破幕道具之一", en: "One of the pull items" } },
      { zh: "盎司", en: "Ounces", note: { zh: "游戏内基础货币", en: "Base in-game currency" } },
      { zh: "古董币", en: "Antique Coin", note: { zh: "房产与情报中心产出，可在商店兑换五星动机卡与晶体", en: "Produced by property and the intel centre; redeemable for 5-star Motives and crystals" } }
    ]
  },

  /* ---------------- 兑换码 ---------------- */
  codes: [
    {
      code: "SILVERPALACE1214",
      status: "active",
      validFrom: "2026-12-14",
      validUntil: "2026-12-21 23:59 (UTC+8)",
      source: { zh: "公测前瞻特别节目（12 月 5 日）", en: "Launch Special Preview (5 Dec)" },
      rewards: [
        { zh: "反应釜晶体", en: "Reactor Crystal", qty: 1600 },
        { zh: "盎司", en: "Ounces", qty: 30000 },
        { zh: "《万物研究》入门篇", en: "The Science of All Things: Vol. I", qty: 40 },
        { zh: "预谋的纸质书签", en: "Paper Bookmark of Conspiracy", qty: 40 },
        { zh: "本能的秘藏箱", en: "Instinct Cache Crate", qty: 10 },
        { zh: "标准聚合原液", en: "Standard Polymerised Concentrate", qty: 4 },
        { zh: "不灭的淬火链剑", en: "Everburning Chainsword", qty: 1 },
        { zh: "瓶中小人胚胎", en: "Embryo in a Bottle", qty: 1 },
        { zh: "孪生银河", en: "Twin Argent Strands", qty: 1 }
      ],
      how: {
        zh: "游戏内【设置】→【账户】→【兑换码】输入使用；同一角色仅限使用 1 次。奖励通过【邮件】发放，邮件有效期 30 天。也可在官网兑换。",
        en: "In game: Settings → Account → Redeem Code. One use per character. Rewards arrive via Mail and stay valid for 30 days. The official website also accepts it."
      }
    },
    {
      code: "SILVERPALACE1217",
      status: "active",
      validFrom: "2026-12-14",
      validUntil: "2026-12-21 23:59 (UTC+8)",
      source: { zh: "多家游戏媒体汇总（官方前瞻节目未公布此码，以游戏内可兑换为准）", en: "Aggregated by multiple game media (not announced in the official preview; use only if redeemable in game)" },
      rewards: [
        { zh: "具体奖励以游戏内兑换提示为准", en: "Exact rewards shown in game on redemption", qty: 1 }
      ],
      how: {
        zh: "游戏内【设置】→【账户】→【兑换码】输入；此码来自第三方媒体汇总，官方前瞻节目只公布了 SILVERPALACE1214，能否兑换请以游戏内实际提示为准。",
        en: "In game: Settings → Account → Redeem Code. This code comes from third-party media round-ups; the official preview only announced SILVERPALACE1214, so check the in-game prompt to see whether it works."
      }
    }
  ],

  /* ---------------- 公测福利 ---------------- */
  rewards: [
    {
      name: { zh: "十四日推演（14 天签到）", en: "14-Day Deduction (login event)" },
      items: [
        { zh: "5 星角色「馨西亚二世·千金」", en: "5-star Cynthia II" },
        { zh: "5 星专属动机卡「午间梦之谜」", en: "5-star Motive 'The Midday Dream Mystery'" },
        { zh: "液银马匹「信风」", en: "Silverium steed 'Trade Wind'" },
        { zh: "审视弹 ×10", en: "Examine Shot ×10" },
        { zh: "演绎弹 ×20", en: "Deduction Shot ×20" }
      ],
      note: { zh: "开服最该先领的一项：登录就送五星角色加她的专武", en: "The first thing to claim at launch: a 5-star plus her signature Motive just for logging in" }
    },
    {
      name: { zh: "预约里程碑", en: "Pre-registration milestones" },
      items: [
        { zh: "反应釜晶体 1200 / 1400", en: "Reactor Crystals 1200 / 1400" },
        { zh: "演绎弹 ×50 / ×20", en: "Deduction Shot ×50 / ×20" },
        { zh: "4 星角色「考狄莱·坏学生」", en: "4-star Cordelia" },
        { zh: "《万物研究》第三卷 ×10（2000 万档）", en: "The Science of All Things: Vol. III ×10 (20M tier)" }
      ],
      note: { zh: "全球预约已突破 3000 万；3000 万档奖励是一个新四星角色，目前只有剪影，身份未确认", en: "Pre-registrations passed 30 million; the 30M tier is a new 4-star shown only as a silhouette, identity unconfirmed" }
    },
    {
      name: { zh: "「疑案开幕」预抽卡活动（已结束）", en: "Case Opening pre-draw event (ended)" },
      items: [
        { zh: "10 抽内必得 4 星动机卡「求知欲之谜」", en: "4-star Motive 'Thirst for Knowledge' guaranteed within 10 pulls" },
        { zh: "参与可抽 5080 显卡与实物周边", en: "Chance to win an RTX 5080 and physical merch" }
      ],
      note: { zh: "网页活动，已于 12 月 13 日 23:59 结束，现在无法再参与", en: "Web event, ended 13 December 23:59 — no longer available" }
    },
    {
      name: { zh: "公测兑换码", en: "Launch redeem codes" },
      items: [
        { zh: "SILVERPALACE1214 → 1600 反应釜晶体（约 10 抽）+ 养成材料（官方前瞻公布）", en: "SILVERPALACE1214 → 1,600 crystals (~10 pulls) + materials (announced in official preview)" },
        { zh: "SILVERPALACE1217 → 多家媒体汇总，奖励以游戏内提示为准", en: "SILVERPALACE1217 → aggregated by media outlets; rewards shown in game" }
      ],
      note: { zh: "12 月 14 日开服后生效，12 月 21 日 23:59 截止（UTC+8）", en: "Active from launch on 14 Dec, expires 21 Dec 23:59 UTC+8" }
    },
    {
      name: { zh: "「致侦探的见面礼」登录福利（12.15 起）", en: "A Detective's Welcome login gift (from 15 Dec)" },
      items: [
        { zh: "累计登录 3 天：审视弹 ×20", en: "3-day cumulative login: Examine Shot ×20" },
        { zh: "累计登录 3 天：解谜弹 ×10", en: "3-day cumulative login: Puzzle Shot ×10" }
      ],
      note: { zh: "官方于 12 月 14 日晚追加的公测福利，12 月 15 日起累计登录 3 天领取；来源为好游快爆官方入驻渠道，具体以游戏内活动页为准。", en: "A launch bonus added by the official team on the evening of 14 Dec: log in 3 days from 15 Dec to claim. Sourced from the official channel on 3839 ( HaoYou KuaiBao); trust the in-game event page." }
    },
    {
      name: { zh: "1100 万下载纪念 · 连送 30 抽（12.15–12.17）", en: "11M downloads milestone · 30 pulls over 3 days (15–17 Dec)" },
      items: [
        { zh: "12 月 15 日至 17 日连续三天，游戏内邮件发放合计 30 次抽取福利", en: "From 15 to 17 Dec, 30 pulls in total delivered via in-game mail over three days" }
      ],
      note: { zh: "全球下载量突破 1100 万后官方发放的庆祝福利（据中关村在线 12 月报道）；具体道具与领奖条件以游戏内邮件为准。", en: "A celebration gift for passing 11 million global downloads (reported by ZOL in December); exact items and claim conditions per the in-game mail." }
    }
  ],

  /* ---------------- 玩法体系 ---------------- */
  systems: [
    {
      layer: "L1",
      name: { zh: "重案追踪", en: "Major Case Pursuit" },
      kind: { zh: "主线 · 剧场版", en: "Main story · theatrical" },
      desc: {
        zh: "主线本体，1.0 第一章是《焚尽灰姑娘》，接在二测「无名焦尸案」「白银失窃案」之后。这一层决定你的主线进度和核心叙事推进，也是新玩家最先接触的内容。",
        en: "The main storyline, carrying the core narrative. Officially described as a generously sized detective drama with action set pieces threaded through it. Chapter 1 is 'Burn the Cinderella', picking up after the beta's Unnamed Charred Body and Silver Theft cases."
      }
    },
    {
      layer: "L2",
      name: { zh: "奇案调查 / 奇案推演", en: "Curious Deduction" },
      kind: { zh: "多结局 · 可重推", en: "Multi-ending · replayable" },
      desc: {
        zh: "单桩案件的完整推理流程：勘查、推理、还原案发现场。结论下错会进假结局，但能回到之前的节点重选，所以不存在卡关。已公开的两个案例是《死体苏生之谜》和《玛利亚夫人的来信》。这是本站最推荐优先体验的一层——它决定你对侦探这套工具（观察、洞悉、线索板、思维空间）的熟练度。",
        en: "The most detective-flavoured layer. You examine the scene, reason it through and reconstruct what happened, and your conclusions decide the ending — true or false. Two cases are public: 'The Mystery of the Revived Corpse' (Faso opens the coffin for an autopsy) and 'A Letter from Lady Maria' (a ghost appears in a mansion). A wrong call lands you in a false ending, but you can return to an earlier node and choose again."
      }
    },
    {
      layer: "L3",
      name: { zh: "私人委托", en: "Private Commissions" },
      kind: { zh: "角色专属剧情", en: "Character story arcs" },
      desc: {
        zh: "按角色分开的专属剧情，抽到对应角色才能看。内容是角色自己的过往，也是了解角色设定的主要途径——红蔷薇与杀手家族「绯落拉」的关系就藏在这里。",
        en: "Per-character story arcs about their own history. This is where Red Rose's connection to the Fellora assassin family comes out."
      }
    },
    {
      layer: "L4",
      name: { zh: "密会邀请", en: "Rendezvous Invitations" },
      kind: { zh: "好感度 · 定制剧情", en: "Affection · bespoke scenes" },
      desc: {
        zh: "好感度达标后解锁的双人互动剧情，按角色单独定制。官方举例的是阿芙：侦探陪她练文法、看她在厨房练手、在事务所对面的凉亭听她讲烦恼。",
        en: "Two-person scenes gated behind affection and tailored to each character. In Afu's rendezvous the Detective practises grammar with her, watches her work in the kitchen, then hears her worries in the pavilion across from the office."
      }
    },
    {
      layer: "L5",
      name: { zh: "大世界随机案件", en: "Open-world random cases" },
      kind: { zh: "街头突发 / 连环案 / 悬赏令", en: "Street / serial / bounty" },
      desc: {
        zh: "铺在大世界里的三层内容：街头随机突发、无提示的连环案、悬赏令。特点是随时可能触发——小案子现场几分钟就能结，但一条线索可能牵出连环案，需要自己追溯并在线索板上拼证据。跑图时顺带完成，不必专门去接。",
        en: "Spread across the whole open world: random street incidents, serial cases with no prior hint, bounty warrants — you can be pulled into trouble just walking around. A small case can be closed on the spot in minutes, but one stray clue may open a serial case you have to trace yourself and assemble on the clue board."
      }
    },
    {
      layer: "委托",
      name: { zh: "市民差事 / 轶闻任务", en: "Citizen Errands / Anecdote Quests" },
      kind: { zh: "日常内容", en: "Routine content" },
      desc: {
        zh: "官方把委托事项分成市民差事和轶闻任务两类。日常资源主要从这里来，偶尔也能翻出剧情彩蛋和特殊素材。",
        en: "Officially the commission list splits into citizen errands and anecdote quests. Routine resources come from here, and it occasionally turns up story surprises and special materials."
      }
    }
  ],

  /* ---------------- 生活系统 ---------------- */
  life: [
    {
      name: { zh: "房产与管家", en: "Property & Butler" },
      desc: {
        zh: "买下房产后能指定一名角色当管家，管家提供好感度、材料、战斗加成几类增益；高阶房产的管家还能扫荡已通关的副本。好感度达标后可邀请角色入住，部分角色有专属家具互动。房产本身也是「古董币」的产出源之一，所以不只是装饰。",
        en: "Buy a street shop (Jon's Pizza, for instance) or a luxury flat and decorate it however you like. Then appoint a character as butler for affection gains, material pickups and combat buffs; butlers at higher-tier properties can also sweep dungeons you have cleared. Once affection is high enough you can invite characters to move in, and some have signature furniture that draws them over for a special interaction when clicked."
      }
    },
    {
      name: { zh: "古董币经济", en: "Antique Coin economy" },
      desc: {
        zh: "房产和情报中心会产出「古董币」，这能直接在商店换五星动机卡和反应釜晶体——不抽卡也能拿到五星专武，靠的就是这条渠道。",
        en: "Property and the intel centre produce Antique Coins, which the shop takes for 5-star Motives and Reactor Crystals — this is the route to a 5-star signature Motive without touching the gacha."
      }
    },
    {
      name: { zh: "咖啡工坊", en: "Coffee Workshop" },
      desc: {
        zh: "自己动手调一杯饮品：先选基础配料（牛奶、冰块、热水、糖浆），再选风味（经典香草、馥郁榛果、琥珀焦糖、雪顶之类）。",
        en: "Mix a drink yourself: choose a base (milk, ice, hot water, syrup), then a flavour (classic vanilla, rich hazelnut, amber caramel, snow top and similar)."
      },
      src: { zh: "配料与风味名称来自测试期第三方资料整理，公测可能调整", en: "Ingredient and flavour names come from beta-period third-party notes and may change at launch" }
    },
    {
      name: { zh: "红藤秘弈", en: "Red Vine Gambit" },
      desc: {
        zh: "游戏内置的卡牌小游戏，可以找喜欢的角色打上一局。",
        en: "A card minigame built into the game — sit down for a round with a character you like."
      }
    },
    {
      name: { zh: "多参数相机", en: "Multi-parameter camera" },
      desc: {
        zh: "公测版新增了暂停抓拍、景深、时间与天气调整；合影时还能调角色的动作和表情。",
        en: "The launch build adds pause capture, depth of field, and time and weather control, plus pose and expression tweaks for group shots."
      }
    },
    {
      name: { zh: "液银马匹与骑术", en: "Silverium steeds & riding" },
      desc: {
        zh: "跑图载具。二测反馈的操控问题在公测版做了两处调整：手感重调，并加入智能避障。骑术需要逐项学习，其中「腾空步」是原地起飞的关健技能。",
        en: "The Silverium steed's handling was retuned after beta feedback and given smart obstacle avoidance. Riding skills have to be learned one by one — the key one, Soaring Step, has the steed rear up and take off from a standstill. 39 riding skills are learnable in the launch build."
      },
      src: { zh: "「39 项」为测试期第三方资料统计，公测可能调整", en: "The figure of 39 comes from beta-period third-party counts and may change at launch" }
    }
  ],

  /* ---------------- 高难 / 挑战 ---------------- */
  challenges: [
    {
      name: { zh: "希尔伯特旅馆", en: "The Hilbert Hotel" },
      desc: {
        zh: "远郊的高难副本，规则特殊：只允许 1 名主控加 3 名辅助上场。这意味着你平时养的主 C 在这里只能上一个，另外三个位置必须从辅助角色里挑——练度分配上值得提前留一手。",
        en: "A high-difficulty dungeon out in the suburbs. Its rules are rewritten to one lead plus three supports, deliberately pushing you off your usual team habits and giving characters who normally sit in a support seat a turn in the driver's seat."
      }
    },
    {
      name: { zh: "集群噩梦", en: "Cluster Nightmare" },
      desc: {
        zh: "一项藏得比较深的高难内容，公测版本里和希尔伯特旅馆一起构成硬核挑战这部分。",
        en: "A well-hidden high-difficulty mode that joins the Hilbert Hotel to form the hardcore slice of the launch build."
      }
    },
    {
      name: { zh: "代号：贪渎之屋", en: "Codename: House of Greed" },
      desc: {
        zh: "未来版本的多人玩法，不在公测版本内。场景是空间扭曲、房间随机拼接的废弃大宅，队伍进去搜宝并要面对怪物。核心机制是跑团式骰子检定，检定力量、敏捷、神智、智力四项属性。首次公开是在科隆游戏展的 PV《真相之债》。",
        en: "A multiplayer mode scheduled for a future version. It takes place in a haunted abandoned house whose rooms splice together at random; teams go in to search for treasure while staying clear of dangerous creatures. Checks are rolled on dice against Strength, Agility, Sanity and Wisdom. It first appeared in the gamescom PV 'Debt of Truth'."
      }
    }
  ],

  /* ---------------- 战斗机制 ---------------- */
  combat: {
    loop: [
      { zh: "进攻：派生攻击接出更长连段", en: "Attack: derived attacks extend the string" },
      { zh: "累积谐振值：单属性谐振值积满触发谐振效果", en: "Build Resonance: filling one attribute's gauge triggers its Resonance effect" },
      { zh: "攒液滴：能量充满的角色切换入场时触发奇袭技", en: "Store Droplets: a fully charged character fires an Ambush skill on swap-in" },
      { zh: "读预警：敌人身上闪黄光或红光就是准备出手", en: "Read the tell: a yellow or red glint means an attack is coming" },
      { zh: "化解或闪避，然后反击", en: "Parry or dodge, then counter" },
      { zh: "把晕眩值打满，敌人进入虚弱", en: "Fill the Stagger gauge and the enemy is weakened" },
      { zh: "趁虚弱集中输出，或者直接处决", en: "Burst while it is weak, or execute" }
    ],
    modes: [
      {
        name: { zh: "经典模式", en: "Classic Mode" },
        desc: { zh: "给有动作游戏基础的玩家准备的，战斗体验保持完整", en: "For players with an action-game background; the combat experience stays intact" }
      },
      {
        name: { zh: "简化模式", en: "Simplified Mode" },
        desc: { zh: "给想轻松玩的玩家准备的，重心放在剧情、探索和收集上。移动端单手就能打出连招和化解，PC 端也能开，辅助项想关就关", en: "For a relaxed run, with the weight on story, exploration and collection. Combos and parries work one-handed on mobile, it is available on PC too, and each assist can be switched off" }
      }
    ],
    notes: [
      { zh: "技能特效做得比较克制，混战里敌人动作和状态变化更容易看清", en: "VFX stay restrained, so enemy motion and state changes remain readable in a crowd" },
      { zh: "队伍最多四人满编。角色没有固定职业方向，看你给他装什么武器——重剑偏战士，弓弩和法器偏远程", en: "Squads cap at four. No role is locked to a character; it follows the weapon equipped — greatswords lean warrior, bows and catalysts lean ranged" },
      { zh: "稳一点的编法是 1 个前排坦控 + 2 个核心输出 + 1 个治疗辅助；想激进就 3 输出 + 1 个功能位", en: "The steadier shape is one front-line tank-control, two damage dealers and a healer; the aggressive shape is three damage dealers plus one utility slot" }
    ]
  },

  /* ---------------- 配队思路（本站推演，非官方推荐） ---------------- */
  teams: [
    {
      name: { zh: "雷火激燃思路", en: "Electro–Combustion Ignition" },
      tag: { zh: "本站推演 · 反应爆发", en: "Site-derived · Reaction burst" },
      members: ["电激位", "燃烧位", "前排位", "功能位"],
      membersEn: ["Electro slot", "Combustion slot", "Front line", "Utility"],
      logic: {
        zh: "官方已确认的机制里，电激给目标挂感电、燃烧铺出领域，两者碰撞会触发激燃反应抬升伤害。所以一个电激角色加一个燃烧角色是这套思路的骨架。剩下两格按官方给的两种编法补：稳一点就加前排坦控和治疗辅助；想抢伤害就再塞一个输出，第四格带控制或护盾。公测前没有实机数值，具体人选等开服后按手牌定。",
        en: "Among the officially confirmed mechanics, Electro applies Electrified and Combustion lays fields, and the two colliding triggers Ignition for more damage. One Electro plus one Combustion unit is therefore the backbone. Fill the other two slots with either of the official shapes: front-line tank-control and a healer for stability, or a third damage dealer with control or shields in the last slot. No hands-on numbers exist before launch, so pick the actual units once you see what you pull."
      }
    },
    {
      name: { zh: "续航探案思路", en: "Sustain for long investigations" },
      tag: { zh: "本站推演 · 长线跑图", en: "Site-derived · Long sessions" },
      members: ["续航位", "输出位", "输出位", "前排位"],
      membersEn: ["Sustain slot", "Damage slot", "Damage slot", "Front line"],
      logic: {
        zh: "跑图探案耗时长，容错比爆发更重要。官方机制里有两处可以借力：一是切换角色时能用攒下的液滴放奇袭技，所以带两个能交替上场的输出比单核更稳；二是护盾和治疗类角色负责兜底。这套思路不追求速通，核心是别减员。",
        en: "Investigation sessions run long, so tolerance matters more than burst. Two confirmed mechanics help here: swapping in with stored Droplets fires an Ambush skill, so two damage dealers who alternate beat a single carry; and shield or healing units cover the gaps. This shape is not chasing speed clears — the point is not to lose anyone."
      }
    },
    {
      name: { zh: "三输出搏上限思路", en: "Triple-damage ceiling" },
      tag: { zh: "本站推演 · 操作要求高", en: "Site-derived · Demanding" },
      members: ["输出位", "输出位", "输出位", "功能位"],
      membersEn: ["Damage slot", "Damage slot", "Damage slot", "Utility"],
      logic: {
        zh: "官方提到过「3 输出 + 1 功能位」这种激进结构。三个输出轮流上场，靠切换时的奇袭技打连携，第四格不带治疗，改成控制或护盾来兜防御。代价是容错低——三个输出得同时打出暴击并触发连携，功能位还得稳住全队防御，手法不到位很容易翻车。",
        en: "The aggressive shape of three damage dealers plus one utility slot is one the official notes mention. Three carries rotate on field and chain link attacks through swap-in Ambush skills, while the fourth slot drops healing for control or shields to hold the defence. The price is tolerance: all three have to crit and link while the utility keeps the squad's defence steady, and sloppy play gets punished."
      }
    }
  ],

  /* ---------------- 探案工具 ---------------- */
  detectiveTools: [
    { name: { zh: "观察（时停）", en: "Observe (time stop)" }, desc: { zh: "让时间停住来环视现场，能揭穿伪装成人类的狼人", en: "Freeze time to survey a scene and unmask werewolves in disguise" } },
    { name: { zh: "洞悉", en: "Insight" }, desc: { zh: "证人或嫌疑人出现时，进一步看穿细节", en: "Pick out further detail when a witness or suspect appears" } },
    { name: { zh: "线索板", en: "Clue board" }, desc: { zh: "把零散证据排开，拼成完整的案情", en: "Lay out scattered evidence until it forms a coherent case" } },
    { name: { zh: "思维空间", en: "Mind Space" }, desc: { zh: "把案情可视化：提出一个假说，看这一版案件如何发生；推错了可以回溯重推", en: "Visualise the case: propose a hypothesis and watch that version play out; a wrong call can be rewound" } },
    { name: { zh: "侦探的「妙妙工具」", en: "Detective's gadgets" }, desc: { zh: "各种协助探案的小道具", en: "An assortment of small investigative aids" } }
  ],

  /* ---------------- 版本路线 ---------------- */
  roadmap: [
    {
      date: "2026-12-11",
      title: { zh: "预下载开启", en: "Pre-download opens" },
      desc: { zh: "官方前瞻里确认 12 月 11 日开预下载，具体几点等官方公告", en: "The launch preview confirmed 11 December for pre-download; the exact hour is still to be announced" },
      now: false
    },
    {
      date: "2026-12-14",
      title: { zh: "全球公测 · 版本「焚尽灰姑娘」", en: "Global launch · Version 'Burn the Cinderella'" },
      desc: { zh: "PC、PS5、iOS、Android 同步开服（UTC+8）。开放城区「爵区」，主线第一章《焚尽灰姑娘》同时解锁，兑换码 SILVERPALACE1214 从这天起才能用", en: "Simultaneous launch on PC, PS5, iOS and Android (UTC+8). The Peerage district opens with story chapter one, and code SILVERPALACE1214 becomes usable from this date" },
      now: true
    },
    {
      date: "2026-12-14 → 12-21",
      title: { zh: "兑换码有效期", en: "Redeem code window" },
      desc: { zh: "SILVERPALACE1214（官方公布）与 SILVERPALACE1217（媒体汇总）均到 12 月 21 日 23:59（UTC+8）为止，过期作废", en: "SILVERPALACE1214 (official) and SILVERPALACE1217 (media-roundup) both run until 21 December 23:59 UTC+8 and are void afterwards" },
      now: false
    },
    {
      date: "2026-12-14 → 12-20",
      title: { zh: "公测主题快闪「乌鸦的归来」", en: "Launch pop-up 'The Raven's Return'" },
      desc: { zh: "在上海、广州、成都三地办的线下快闪", en: "Offline pop-ups in Shanghai, Guangzhou and Chengdu" },
      now: false
    },
    {
      date: "2027-01-24",
      title: { zh: "1.0 版本结束", en: "Version 1.0 ends" },
      desc: { zh: "常规版本周期 42 天，「焚尽灰姑娘」在这一天收尾", en: "The regular 42-day version cycle wraps up here" },
      now: false
    },
    {
      date: "2027-01-25 → 02-18",
      title: { zh: "至银日庆典版本「旧愿与新雪」", en: "Silver Day version 'Of Bygone Dreams and First Snow'" },
      desc: { zh: "白银城一年里最盛大的庆典。内容有新角色「绊生」（联合矿物公司清道夫）、限定角色蓝舌、奇案《通灵降神之谜》、节日活动「心花怒放之夜」，还有和《开心消消乐》的跨界联动", en: "The city's biggest celebration of the year. It adds Bansheng (a UMI Sweeper), limited Bunsen, the Curious Deduction 'The Séance Mystery', the 'Night of Blooming Hearts' event and the Anipop crossover" },
      now: false
    },
    {
      date: "未来版本",
      title: { zh: "代号：贪渎之屋", en: "Codename: House of Greed" },
      desc: { zh: "多人玩法，骰子检定 + 搜宝 + 社交。官方没给日期，公测版本里没有", en: "Multiplayer with dice checks, treasure hunting and social play. No date has been given and it is not in the launch build" },
      now: false
    },
    {
      date: "规划中",
      title: { zh: "新城区：砾区 / 垂缘田野", en: "New districts: Gravel / Hanging Verge Fields" },
      desc: { zh: "砾区的工业污染更重；垂缘田野以前很安静，现在正慢慢荒下去", en: "The Gravel district is more heavily polluted by industry; the Hanging Verge Fields were once quiet and are slowly falling into ruin" },
      now: false
    }
  ],

  /* ---------------- 联动 ---------------- */
  collabs: [
    { zh: "《开心消消乐》跨界联动", en: "Anipop crossover", status: { zh: "随「旧愿与新雪」版本上线", en: "Arrives with Of Bygone Dreams and First Snow" } },
    { zh: "阿瑟·柯南·道尔基金会（The Conan Doyle Estate）", en: "The Conan Doyle Estate", status: { zh: "全球文化企划，柯南·道尔继曾孙 Richard Pooley 出镜", en: "Global cultural project, with Richard Pooley appearing" } },
    { zh: "公测主题曲《破晓》（陈致逸作曲）", en: "Launch theme 'Daybreak' (composed by Chen Zhiyi)", status: { zh: "即将上线", en: "Coming soon" } },
    { zh: "QQ 音乐 / 上海公共交通卡 / 罗森 / 雷蛇", en: "QQ Music / Shanghai transit card / Lawson / Razer", status: { zh: "官方均标注 COMING SOON", en: "All marked COMING SOON" } },
    { zh: "Good Smile / FuRyu / Just.Foto / 万达广场", en: "Good Smile / FuRyu / Just.Foto / Wanda Plaza", status: { zh: "手办、联名相框、快闪场地", en: "Figures, co-branded photo frames, pop-up venues" } },
    { zh: "官方周边旗舰店「白银之城二次曲百货」", en: "Official merch flagship store", status: { zh: "筹备中", en: "In preparation" } }
  ],

  /* ---------------- FAQ ---------------- */
  faq: [
    {
      q: { zh: "《白银之城》什么时候公测？有哪些平台？", en: "When does Silver Palace launch and on which platforms?" },
      a: {
        zh: "2026 年 12 月 14 日全球同步公测（UTC+8），登陆 PC、PlayStation 5、iOS 与 Android。预下载 12 月 11 日开启。",
        en: "Global launch on 14 December 2026 (UTC+8) across PC, PlayStation 5, iOS and Android. Pre-download opens 11 December."
      }
    },
    {
      q: { zh: "现在还能预约吗？预约奖励有什么？", en: "Can I still pre-register, and what are the rewards?" },
      a: {
        zh: "可以，通过官网或各应用商店预约。预约里程碑奖励包括 4 星角色「考狄莱·坏学生」、演绎弹、反应釜晶体（1200 / 1400 档）等。全球预约量已突破 3000 万。",
        en: "Yes, via the official site or your store. Milestone rewards include 4-star Cordelia, Deduction Shots and Reactor Crystals (1200 / 1400 tiers). Pre-registrations have passed 30 million."
      }
    },
    {
      q: { zh: "有哪些兑换码？什么时候截止？", en: "What redeem codes are there, and when do they expire?" },
      a: {
        zh: "SILVERPALACE1214 是官方前瞻节目公布的兑换码，12 月 14 日开服后生效，有效期至 12 月 21 日 23:59（UTC+8），给 1600 反应釜晶体等奖励。另有 SILVERPALACE1217 由多家游戏媒体汇总公布、官方前瞻未提及，能否兑换以游戏内提示为准。都在【设置】→【账户】→【兑换码】输入，同一角色限用 1 次，奖励通过邮件发放，邮件有效期 30 天。",
        en: "SILVERPALACE1214 was announced in the official preview, active from launch on 14 December until 21 December 23:59 UTC+8, giving 1,600 crystals and more. A second code, SILVERPALACE1217, is aggregated by several game media but was not mentioned in the official preview — check the in-game prompt to see if it works. Redeem under Settings → Account → Redeem Code, once per character; rewards arrive by mail and stay valid for 30 days."
      }
    },
    {
      q: { zh: "卡池保底是多少？会歪吗？", en: "What are the pity rules? Can I lose the 50/50?" },
      a: {
        zh: "官方采用「不歪池」设计：新手池「首演剧目」至多 50 抽必得五星；常驻「基础剧目」80 抽内必得五星；限定「限时剧目」100 抽内必得当期限定五星。动机卡方面，常驻「固定独白」与限定「限时独白」均为 80 抽内必得五星。",
        en: "There is no 50/50: the Debut Performance banner guarantees a 5-star within 50 pulls; the standard Basic Performance within 80; the Limited Performance guarantees the featured 5-star within 100. Motive banners (Fixed and Limited Monologue) both guarantee a 5-star within 80."
      }
    },
    {
      q: { zh: "开服能拿多少抽？", en: "How many pulls can I get at launch?" },
      a: {
        zh: "官方口径是新手累计可获得 100 抽以上福利。社区统计开服签到 + 新手活动合计约 146 抽（此数字为社区汇总，非官方数据）。此外兑换码 1600 反应釜晶体约等于 10 抽。",
        en: "Officially, newcomers get more than 100 pulls. Community tallies put login plus beginner events at roughly 146 pulls (a community estimate, not official). The code's 1,600 crystals add about 10 more."
      }
    },
    {
      q: { zh: "签到送的五星是谁？", en: "Which 5-star does the login event give?" },
      a: {
        zh: "完成 14 天签到「十四日推演」可免费获得五星角色「馨西亚二世·千金」，并同步赠送她的专属五星动机卡「午间梦之谜」，另有液银马匹「信风」、审视弹 ×10、演绎弹 ×20。",
        en: "Completing the 14-day '14-Day Deduction' login event grants 5-star Cynthia II plus her signature 5-star Motive 'The Midday Dream Mystery', the Silverium steed Trade Wind, 10 Examine Shots and 20 Deduction Shots."
      }
    },
    {
      q: { zh: "手机操作太难怎么办？", en: "What if mobile controls feel too hard?" },
      a: {
        zh: "公测实装「简化模式」：移动端单手即可完成连招与化解，PC 端同样可开启，且辅助项可自由开关。喜欢完整动作体验可保留「经典模式」。",
        en: "Launch adds Simplified Mode: one-handed combos and parries on mobile, also available on PC with freely toggled assists. Keep Classic Mode if you want the full action experience."
      }
    },
    {
      q: { zh: "不抽卡能拿到五星专武吗？", en: "Can I get a 5-star signature Motive without gacha?" },
      a: {
        zh: "可以。房产与情报中心产出的「古董币」可在商店直接兑换五星动机卡与晶体；签到也会直接赠送馨西亚二世的专属五星动机卡。",
        en: "Yes. Antique Coins from property and the intel centre can be redeemed for 5-star Motives and crystals, and the login event hands out Cynthia II's signature Motive outright."
      }
    },
    {
      q: { zh: "公测开放哪些地图？", en: "Which maps open at launch?" },
      a: {
        zh: "公测首发开放城区「爵区」，主线第一章《焚尽灰姑娘》在此展开。后续版本规划开放工业污染更严重的「砾区」与逐渐荒凉的「垂缘田野」。",
        en: "Launch opens the Peerage district, where story chapter one unfolds. Later versions plan to add the more polluted Gravel district and the fading Hanging Verge Fields."
      }
    },
    {
      q: { zh: "配置要求高吗？中端手机能玩吗？", en: "Are the specs demanding? Will a mid-range phone run it?" },
      a: {
        zh: "游戏基于虚幻引擎 5，官方在公测 FAQ 公布了完整配置。PC 推荐：i7-12700 / Ryzen 7 5800X，RTX 3060 / RX 6600 XT，显存 8GB、内存 16GB、Win 11 21H2，预留 115GB；最低：i7-8700 / Ryzen 5 3600，GTX 1060 6GB / RX 580 8GB，显存 6GB、内存 12GB、Win 10 22H2。手机端 iOS 推荐 iPhone 15 Pro / A17、内存 8GB，最低 iOS 16 / iPhone 13 Pro；安卓推荐骁龙 8 Gen 3 / 天玑 9300，最低骁龙 8 Gen 1 / 天玑 9000，均需 8GB 内存。官方称中端机也能放心玩。",
        en: "Built on Unreal Engine 5, with full specs published in the launch FAQ. PC recommended: i7-12700 / Ryzen 7 5800X, RTX 3060 / RX 6600 XT, 8GB VRAM, 16GB RAM, Windows 11 21H2, 115GB storage. Minimum: i7-8700 / Ryzen 5 3600, GTX 1060 6GB / RX 580 8GB, 6GB VRAM, 12GB RAM, Windows 10 22H2. Mobile — iOS recommended iPhone 15 Pro / A17 with 8GB RAM, minimum iOS 16 / iPhone 13 Pro; Android recommended Snapdragon 8 Gen 3 / Dimensity 9300, minimum Snapdragon 8 Gen 1 / Dimensity 9000, both with 8GB RAM. Officials say mid-range devices run it comfortably."
      }
    },
    {
      q: { zh: "游戏是单机还是需要联网？", en: "Is it single-player or always online?" },
      a: {
        zh: "属于需要联网的抽卡制二游（角色与动机卡通过「破幕」获取）。未来版本将上线多人玩法「代号：贪渎之屋」。",
        en: "It is an online gacha title — characters and Motives come through the Break the Curtain system. A multiplayer mode, House of Greed, arrives in a future version."
      }
    },
    {
      q: { zh: "这站的资料可信吗？", en: "How reliable is this site's data?" },
      a: {
        zh: "站内内容分三类，逐条标注。①官方渠道：2026 年 12 月 5 日公测前瞻特别节目、官方情报汇总与官方公告，站内绝大多数内容属于这一类。②测试期数据：尔阁、阿芙、劳伦三名角色的机制与数值，以及咖啡工坊配料、骑术数量等细节来自测试期第三方资料整理，站内标注「测试期数据」，公测很可能已调整。③本站推演：配队思路是按官方已确认机制推导的，不是官方推荐。官方尚未披露的一律标「未公开」，不做推测填充。公测后数值可能调整，请以游戏内实际显示为准。",
        en: "Content here falls into three labelled groups. 1) Official sources: the 5 December 2026 launch preview, official info round-ups and announcements — the large majority of the site. 2) Beta-period data: the mechanics and numbers for Er, Afu and Lauren, plus details such as coffee ingredients and riding-skill counts, come from third-party beta notes and are marked 'Beta data'; launch values may well differ. 3) Site-derived: the team-building ideas are reasoned from confirmed mechanics, not official recommendations. Anything unpublished is marked 'Unannounced' rather than guessed. Values may change after launch — trust the in-game display."
      }
    },
    {
      q: { zh: "身份匹配是什么？新手怎么配卡？", en: "What is Identity matching, and how do starters pair Motives?" },
      a: {
        zh: "动机卡带六种身份之一（英雄／凶手／救星／证人／护卫／亡者）。任何角色都能装任何卡，但只有角色身份与卡片身份一致时，卡片技能才生效；不符就只剩 HP／ATK 白板。新手做法：先看角色身份→找同身份的卡→优先用专属卡→组队时每人各配各的。详见武器图鉴的身份匹配四步与贯穿实例。",
        en: "Every Motive carries one of six Identities (Hero / Outlaw / Saviour / Witness / Guardian / Victim). Any character can equip any card, but the Motive Skill activates only when the character's Identity matches the card's; a mismatch leaves a plain HP/ATK stat stick. Starter flow: check the character's Identity → find a matching card → prefer signature Motives → equip each party member separately. See the four-step guide and walkthrough on the Weapons page."
      }
    },
    {
      q: { zh: "身份不符的卡还能用吗？该养吗？", en: "Can I use a mismatched Motive? Should I invest in it?" },
      a: {
        zh: "能装备，也照常提供 HP 和 ATK，过渡期当白板用没问题；但技能不生效，不值得喂共鸣材料。优先把资源投给身份对口、会长期使用的卡：先看身份对不对，再看 ATK，最后才决定共鸣。",
        en: "Yes — it can be equipped and still grants HP and ATK, so it is fine as a temporary stat stick. But its skill stays inactive, so don't feed it Resonate materials. Invest in matching cards you'll keep long-term: check Identity first, then ATK, then decide on Resonance."
      }
    },
    {
      q: { zh: "动机卡怎么养？增幅和共鸣有什么区别？", en: "How do I build a Motive? Amplify vs Resonate?" },
      a: {
        zh: "「增幅」消耗材料与金币提升等级、HP 与 ATK（五星上限 80 级）；「共鸣」喂入重复卡提升动机卡技能，最多 5 阶，只强化技能、不改基础属性。前期先把主力卡增幅到能用等级，重复卡再拿去做共鸣。",
        en: "Amplify spends materials and coins to raise level, HP and ATK (five-stars cap at Lv.80). Resonate consumes duplicates to strengthen the Motive Skill up to Tier 5 — it changes only the skill, never base stats. Early on, Amplify your main card to a usable level, then use duplicates for Resonance."
      }
    },
    {
      q: { zh: "开服后追加了哪些福利？30 抽怎么领？", en: "What launch bonuses were added after release? How do I claim the 30 pulls?" },
      a: {
        zh: "两条开服后新增：①官方 12 月 14 日晚追加「致侦探的见面礼」，12 月 15 日起累计登录 3 天可领审视弹 ×20、解谜弹 ×10；②全球下载破 1100 万，12 月 15 日至 17 日连续三天通过游戏内邮件发放合计 30 次抽取福利。具体道具与条件以游戏内活动页与邮件为准。",
        en: "Two bonuses were added after launch: 1) the official 'A Detective's Welcome' on the evening of 14 Dec — log in 3 days from 15 Dec for 20 Examine Shots and 10 Puzzle Shots; 2) passing 11 million global downloads triggers 30 pulls in total, delivered by in-game mail daily from 15 to 17 Dec. Exact items and conditions per the in-game event page and mail."
      }
    },
    {
      q: { zh: "每天上线该先做什么？有没有清单？", en: "What should I do first each day? Is there a checklist?" },
      a: {
        zh: "有，本站「日常清单」页按每日 / 每周列好了可勾选流程，勾选状态按日 / 按周自动重置。顺序上：先领签到与限时活动奖励、看有没有新兑换码，再清委托、收古董币，最后把体力投进主线或养成材料。清体力别让它溢出，福利别放到过期。",
        en: "Yes — the Daily Checklist page lists a tickable daily/weekly routine that auto-resets each day/week. Order: claim sign-in and limited-event rewards first, check for new codes, then run commissions and collect Antique Coins, and finally spend stamina on the story or upgrade materials. Don't let stamina cap out or rewards expire."
      }
    },
    {
      q: { zh: "回归玩家 / 中途入坑，资源该往哪投？", en: "Returning player or jumping in late — where should resources go?" },
      a: {
        zh: "先围绕一名主 C 组四人队，把资源集中投给身份对口、会长期使用的主力，别平摊。古董币是长期资源，优先换五星动机卡再考虑晶体；新手池那次 50 抽保底是一次性的，别乱用。具体优先级见「养成规划」，每日该补什么见「日常清单」。",
        en: "Build a four-person team around one main DPS and concentrate resources on matching, long-term carries rather than spreading thin. Antique Coins are long-term: redeem a 5-star Motive before crystals. The beginner banner's 50-pull pity is one-time only — don't waste it. See Growth Planning for priorities and the Daily Checklist for what to catch up on."
      }
    },
    {
      q: { zh: "抽卡该抽限定池还是常驻池？保底怎么算？", en: "Should I pull limited or standard banners? How does pity work?" },
      a: {
        zh: "推荐优先「首演剧目」新手池——有一次 50 抽保底，用完就没了。之后资源优先给限时剧目（1.0 上半灰姑娘 / 下半红蔷薇），常驻池随缘。各池保底与所需道具可用「抽卡规划计算器」按你手里的晶体和破幕道具估算。强度档只是社区观点，别为榜单数字盲抽。",
        en: "Prioritise the 'Opening Performance' beginner banner — it has a one-time 50-pull pity. After that, save for the limited banners (1.0 Phase 1 Cinderella / Phase 2 Red Rose); treat the standard banner as optional. Use the Gacha Planner to estimate pulls from your crystals and Break-the-Curtain items. Tier lists are community opinion — don't pull blindly for a ranking number."
      }
    },
    {
      q: { zh: "这站的信息准吗？为什么有些写「未公开 / 测试期数据」？", en: "Is this site accurate? Why do some entries say 'Unannounced / Beta data'?" },
      a: {
        zh: "站内信息按三类逐条标注：①官方渠道——公测前瞻、官方情报与公告，占绝大多数；②测试期第三方资料——尔阁、阿芙、劳伦的机制数值，咖啡配料、骑术数量等，已标「测试期数据」，公测可能已调整；③本站按官方机制推导的配队思路——非官方推荐。官方没披露的一律标「未公开」，不猜测填充。公测后数值请以游戏内显示为准。",
        en: "Information is labelled by source: 1) official channels — the launch preview, official info and announcements, the large majority; 2) third-party beta notes — Erge, Afu and Lauren's numbers, coffee ingredients, riding-skill counts, all marked 'Beta data' and possibly changed at launch; 3) this site's team ideas reasoned from confirmed mechanics — not official recommendations. Anything unpublished is marked 'Unannounced' rather than guessed. After launch, trust the in-game display."
      }
    }
  ],

  /* ---------------- 武器 / 动机卡图鉴 ---------------- */
  weapons: {
    intro: {
      zh: "《白银之城》没有传统的独立武器栏。角色的「武器」分两层：一层是每名角色自带的专属武装（灰姑娘的机械南瓜战车、梭闪的可变形机械弓、蓝舌的吸尘器等），在本页下方逐条列出；另一层是真正可抽取、可更换的装备「动机卡」——官方公测前瞻明确其定位类似专属武器，通过「独白」卡池获取，培养后直接提升战力。本页把这两层合并整理为一份武器图鉴。",
      en: "Silver Palace has no separate weapon slot. A character's 'weapon' has two layers: the signature armament each character carries (Cinderella's mechanical pumpkin chariot, Susan's folding mech bow, Bunsen's vacuum cleaner and so on), listed further down this page; and the equippable, swappable gear called a Motive. The official launch preview describes a Motive as akin to a signature weapon — it comes from the Monologue banner and raises combat power directly when invested in. This page gathers both layers into one weapon index."
    },
    mechanics: [
      { k: { zh: "装备位", en: "Slot" }, v: { zh: "每名角色可装备 1 张动机卡；卡分 3 / 4 / 5 星三档。", en: "Each character equips one Motive; Motives come in 3-, 4- and 5-star rarities." } },
      { k: { zh: "卡片提供", en: "Stats" }, v: { zh: "基础 HP 与 ATK，外加一个具名的被动效果「动机卡技能」。", en: "Base HP and ATK plus one named passive, the Motive Skill." } },
      { k: { zh: "命名规律", en: "Naming" }, v: { zh: "卡名统一为「××之谜」，卡面对应游戏里各类谜题；五星卡养到满突破可解锁内层卡面与专属记忆。", en: "Names follow the pattern 'The [word] Mystery' and the art maps to in-game mysteries; a fully broken-through 5-star unlocks an inner card face and a专属 memory." } },
      { k: { zh: "获取", en: "Acquisition" }, v: { zh: "「独白」卡池：限定与常驻均为 80 抽内必得 5 星，160 反应釜晶体 = 1 抽。另有免费来源：14 日签到、剧情挑战、房产产出的古董币商店兑换。", en: "The Monologue banner guarantees a 5-star within 80 pulls on both limited and standard banners; 160 Reactor Crystals per pull. Motives also come free from the 14-day login event, story challenges, and the Antique Coin shop funded by property income." } },
      { k: { zh: "养成", en: "Progression" }, v: { zh: "「增幅」消耗材料与金币提升等级、HP 与 ATK（5 星最终上限 80 级）；「共鸣」喂入重复卡提升动机卡技能，最多 5 阶，只增强技能、不改基础属性。", en: "Amplify spends materials and coins to raise level, HP and ATK (5-star cap Lv.80). Resonate feeds duplicates to strengthen the Motive Skill up to Tier 5; it changes only the skill, never the base stats." } },
      { k: { zh: "身份匹配", en: "Identity" }, v: { zh: "最关键的一条：任何角色都能装备任何动机卡，但「动机卡技能」只在装备者身份与卡片身份相同时才生效（游戏内以红字提示）。身份不符时，这张卡只剩 HP / ATK，等于白板。", en: "The key rule: any character can equip any Motive, but the Motive Skill activates only when the wearer's Identity matches the card's (the game shows this in red). A mismatched Motive keeps its HP and ATK but is otherwise a stat stick." } }
    ],
    identityNote: {
      zh: "动机卡带「身份」标签，共六种。下表中文称号取自官方前瞻与本站角色图鉴；第三方英文攻略站 Silver Palace Build 把这套系统称为 Identity，用词为 Hero / Outlaw / Saviour / Witness / Guardian / Victim，与官方中文并非逐字对应，且个别角色的身份归属两方口径存在差异——请以游戏内显示为准。身份也不等同于「输出 / 支援」这类战斗定位，或 11 种作战风格。",
      en: "Every Motive carries one of six Identities. The Chinese labels below come from the official preview and this site's character index; the third-party English guide Silver Palace Build calls the same system Identity (Hero / Outlaw / Saviour / Witness / Guardian / Victim), which does not map word-for-word onto the official Chinese terms, and the two sources disagree on a few characters' assignments. Trust the in-game display. Identity is also separate from combat roles like DPS/Support and from the 11 combat styles."
    },
    identities: [
      { zh: "英雄", en: "Hero", chars: { zh: "侦探、雷可司", en: "Detective, Rex" } },
      { zh: "凶手", en: "Outlaw / Killer", chars: { zh: "灰姑娘", en: "Cinderella" } },
      { zh: "救星", en: "Saviour / Savior", chars: { zh: "红蔷薇", en: "Red Rose" } },
      { zh: "证人", en: "Witness", chars: { zh: "馨西亚二世", en: "Cynthia II" } },
      { zh: "护卫", en: "Guardian", chars: { zh: "库拉蒂、汀思黎、梭闪、菲斯、阿芙、蓝舌", en: "Gratia, Tinsley, Susan, Feys, Afu, Bunsen" } },
      { zh: "亡者", en: "Victim / Deceased", chars: { zh: "摩戈、考狄莱", en: "Morgane, Cordelia" } }
    ],
    identityGuide: {
      stepsTitle: { zh: "新手四步：把身份配明白", en: "Four steps: get Identity right" },
      steps: [
        {
          title: { zh: "第 1 步：先认身份，别先看属性", en: "Step 1: Read the Identity, not the Element" },
          body: { zh: "打开角色图鉴，每个角色都归在六种身份之一：英雄、凶手、救星、证人、护卫、亡者。这个标签才是决定动机卡技能能否生效的开关——它和电激、燃烧这类属性，以及输出／辅助这类战斗定位是三套不同的系统，别混着看。", en: "Open the character index: every character carries one of six Identities — Hero, Outlaw, Saviour, Witness, Guardian, Victim. That tag is the switch deciding whether a Motive Skill works. It is separate from Elements (Electro, Combustion, …) and from combat roles (DPS, Support, …)." },
          tip: { zh: "不确定抽到的角色是什么身份？在角色图鉴点开卡片，「机制要点」上方就有身份标签。", en: "Not sure of a character's Identity? Open their card in the character index — the tag sits above the kit highlights." }
        },
        {
          title: { zh: "第 2 步：配卡只对身份，不对星级", en: "Step 2: Match the Identity, not the rarity" },
          body: { zh: "选动机卡先看卡面身份：和角色一致，技能才会点亮；不一致，卡片照常提供 HP／ATK，但技能不生效，游戏会用红字提示。所以同身份的四星卡往往比身份不符的五星卡实用。前期缺卡时同身份低星卡可以先顶上，别给异身份卡砸共鸣材料。", en: "Check the Motive's Identity first: a match lights up the Motive Skill; a mismatch still gives HP and ATK but the skill stays inactive, with a red in-game warning. A matching four-star is often more useful than a mismatched five-star. Use lower-rarity matches early, and do not spend Resonate materials on mismatched cards." },
          tip: { zh: "判断口诀：先看身份对不对，再看 ATK 高不高，最后才看共鸣材料投不投。", en: "Rule of thumb: check Identity first, then ATK, and only then decide whether to invest Resonate materials." }
        },
        {
          title: { zh: "第 3 步：优先用角色自带的专属卡", en: "Step 3: Prioritise the character's signature Motive" },
          body: { zh: "官方已确认的专属卡天然同身份：灰姑娘×石中流火之谜（凶手）、红蔷薇×血洗礼之谜（救星）、馨西亚二世×午间梦之谜（证人，14 日签到白送）。拿到对应角色就顺着这个配，不用再查表。", en: "Confirmed signature Motives always match their owner: Cinderella × The Burning Stone Mystery (Outlaw), Red Rose × The Bloodbath Mystery (Saviour), Cynthia II × The Midday Dream Mystery (Witness, free from the 14-day login). Once you have the character, follow these pairs — no lookup needed." },
          tip: { zh: "馨西亚二世和她的专武都是签到白送，是新手最早能凑齐的一套完整配对。", en: "Cynthia II and her signature Motive are both free from login rewards — the first complete pair most starters can assemble." }
        },
        {
          title: { zh: "第 4 步：没有专属卡，就按身份去换／抽", en: "Step 4: No signature? Trade or pull by Identity" },
          body: { zh: "古董币能在商店换五星动机卡，定向挑自己主力角色身份的那张；抽「独白」卡池前也先看本期 UP 卡的身份是否对得上，别为了 ATK 数字盲抽。常驻与限定独白都是 80 抽内必得五星，规划好晶体再下手。", en: "Antique Coins buy five-star Motives in the shop — pick one matching your main carry. Before pulling a Monologue banner, check whether the featured card's Identity fits your roster; don't chase ATK numbers blind. Both standard and limited Monologue banners guarantee a five-star within 80 pulls, so plan crystals first." },
          tip: { zh: "晶体不够？先用本站的抽卡规划计算器算能破幕几次，再决定要不要为一张卡攒资源。", en: "Short on crystals? Use this site's gacha planner to see how many pulls you can afford before saving for one card." }
        }
      ],
      examplesTitle: { zh: "配对速查：常见角色配什么卡", en: "Quick match: who pairs with what" },
      examplesIntro: { zh: "下表只列身份一定对得上的组合。五星英文卡名官方未公布中文译名，本站不擅自翻译；具体卡面请以游戏内显示为准。", en: "Only guaranteed Identity matches are listed. No official Chinese names exist for the five-star cards below, so this site does not translate them; trust the in-game card face." },
      examples: [
        { char: { zh: "侦探（主角）", en: "Detective (protagonist)" }, identity: { zh: "英雄", en: "Hero" }, motive: { zh: "英雄身份卡，如 The Doppelganger Mystery 等五星，或四星「求知欲之谜」", en: "Hero Motives, e.g. the five-star The Doppelganger Mystery, or the four-star Thirst for Knowledge" }, how: { zh: "主角免费，先用任意英雄卡过渡", en: "Free protagonist — any Hero Motive works as a starter" } },
        { char: { zh: "灰姑娘", en: "Cinderella" }, identity: { zh: "凶手", en: "Outlaw" }, motive: { zh: "石中流火之谜（官方中文）", en: "The Burning Stone Mystery (official CN)" }, how: { zh: "1.0 上半限时独白「她心、炉芯」UP", en: "Featured in the 1.0 first-half Limited Monologue" } },
        { char: { zh: "红蔷薇", en: "Red Rose" }, identity: { zh: "救星", en: "Saviour" }, motive: { zh: "血洗礼之谜（官方中文）", en: "The Bloodbath Mystery (official CN)" }, how: { zh: "1.0 下半限时独白「蔷薇战争」UP", en: "Featured in the 1.0 second-half Limited Monologue" } },
        { char: { zh: "馨西亚二世", en: "Cynthia II" }, identity: { zh: "证人", en: "Witness" }, motive: { zh: "午间梦之谜（官方中文）", en: "The Midday Dream Mystery (official CN)" }, how: { zh: "14 日签到「十四日推演」免费赠送", en: "Free from the 14-day login event" } },
        { char: { zh: "雷可司", en: "Rex" }, identity: { zh: "英雄", en: "Hero" }, motive: { zh: "英雄身份五星卡（The Ordinance Mystery 等）", en: "Five-star Hero Motives (The Ordinance Mystery, etc.)" }, how: { zh: "常驻独白／古董币商店定向换", en: "Standard Monologue or targeted Antique Coin trade" } },
        { char: { zh: "护卫组：库拉蒂、汀思黎、梭闪、菲斯、阿芙、蓝舌", en: "Guardians: Gratia, Tinsley, Susan, Feys, Afu, Bunsen" }, identity: { zh: "护卫", en: "Guardian" }, motive: { zh: "护卫身份五星卡，如 The Chivalry Mystery", en: "Five-star Guardian Motives, e.g. The Chivalry Mystery" }, how: { zh: "1.0 五星卡表内有多张，按角色挑", en: "Several appear in the 1.0 five-star list — pick by character" } },
        { char: { zh: "亡者组：摩戈、考狄莱", en: "Victims: Morgane, Cordelia" }, identity: { zh: "亡者", en: "Victim" }, motive: { zh: "亡者身份五星卡，如 The Little Mermaid Mystery", en: "Five-star Victim Motives, e.g. The Little Mermaid Mystery" }, how: { zh: "同上，按角色挑", en: "Same as above — pick by character" } }
      ],
      mythsTitle: { zh: "四个最容易踩的坑", en: "Four common mistakes" },
      myths: [
        { q: { zh: "身份就是属性吗？", en: "Is Identity the same as Element?" }, a: { zh: "不是。属性是反应釜七属性（电激／燃烧／凝结／重力／辐射／纯化／腐化），身份是卡片与角色的配对标签，两套系统互不影响。", en: "No. Elements are the seven Reactor attributes (Electro / Combustion / Condense / Gravitas / Radiation / Purify / Corrupt); Identity is the card-to-character pairing tag. They are independent." } },
        { q: { zh: "身份就是输出／辅助定位吗？", en: "Is Identity the same as a combat role?" }, a: { zh: "不是。输出、支援、压制、治疗是 11 种作战风格，属于战斗分工；身份取的是「凶手、证人」这类叙事角色，不能互换。", en: "No. Damage, Support, Suppress and Heal are the 11 combat styles — combat duties. Identity is a narrative role like 'Outlaw' or 'Witness'. They are not interchangeable." } },
        { q: { zh: "五星卡一定强过同身份的四星卡？", en: "Is a five-star always better than a matching four-star?" }, a: { zh: "不一定。身份不符的五星只有白板属性、技能不亮；同身份四星能完整触发技能。先看身份，再看 ATK 和共鸣等级。", en: "Not necessarily. A mismatched five-star is a stat stick with a dead skill; a matching four-star triggers its skill fully. Check Identity first, then ATK and Resonate tier." } },
        { q: { zh: "两套来源的身份归属对不上，听谁的？", en: "Two sources disagree on a character's Identity — which wins?" }, a: { zh: "以游戏内角色详情和卡面显示为准。本站中文称号取自官方前瞻，英文用词取自第三方攻略站，个别角色归属存在差异，详见上方说明。", en: "Trust the in-game character details and card face. The Chinese labels here come from the official preview, the English terms from a third-party guide, and they disagree on a few characters." } }
      ],
      walkthroughTitle: { zh: "贯穿实例：从零配好第一队", en: "Walkthrough: build your first matched team" },
      walkthroughIntro: { zh: "用一个真实开局把身份规则走一遍。不认识的角色，按上面的身份表和配对速查表对号入座即可。", en: "Run through one realistic starter scenario. For characters you don't recognise, match them against the Identity table and cheat sheet above." },
      walkthrough: [
        {
          title: { zh: "① 先认清手里已有的牌", en: "① Work out what you already have" },
          body: { zh: "开局签到「十四日推演」白送五星馨西亚二世和她的专属卡午间梦之谜——角色是证人，卡也是证人，这是你第一套现成的对口组合，进游戏先给她装上，技能直接就能亮。主角侦探则是英雄身份。", en: "The 14-day login event gives you the five-star Cynthia II and her signature Motive The Midday Dream Mystery for free — she is a Witness and the card is a Witness. That is your first ready-made pair: equip it and the skill lights up immediately. The protagonist Detective is a Hero." },
          tip: { zh: "判断一套卡配没配对，就看装上去后技能是否点亮、有没有红字提示。", en: "To check whether a pair is correct, see whether the skill lights up and whether a red warning appears." }
        },
        {
          title: { zh: "② 给主角找张英雄卡过渡", en: "② Give the protagonist a Hero Motive to start" },
          body: { zh: "侦探是英雄，先找任意一张英雄身份的卡给他。低星没关系——身份对了技能照样生效，星级只决定 HP/ATK 高低。前期用低星对口卡，远胜一张身份不符的高星白板。", en: "The Detective is a Hero, so give him any Hero Motive. Low rarity is fine: a correct Identity still activates the skill, and rarity only changes HP/ATK. A low-rarity match beats a high-rarity stat stick early on." }
        },
        {
          title: { zh: "③ 抽到新角色，第一件事查身份", en: "③ Pull a new character? Check their Identity first" },
          body: { zh: "比如你抽到了灰姑娘。别急着配卡，先打开角色图鉴或游戏内角色详情，确认她的身份是凶手。记下「凶手」这两个字——接下来所有配卡判断都围绕它，和她是输出还是护卫无关。", en: "Say you pull Cinderella. Before equipping anything, open the character index or in-game details and confirm her Identity is Outlaw. Remember 'Outlaw' — every following decision hinges on it, regardless of whether she is a damage dealer or guardian." }
        },
        {
          title: { zh: "④ 顺着身份找她的卡", en: "④ Follow that Identity to her Motive" },
          body: { zh: "凶手身份的卡里，最理想的是她的专属卡石中流火之谜（官方确认、身份必然一致）。在卡池详情或图鉴里核对卡片身份标签，吻合再装。装上去后技能点亮、无红字，就成了。", en: "Among Outlaw Motives, the ideal pick is her signature The Burning Stone Mystery (officially confirmed, guaranteed to match). Check the card's Identity tag in the banner details or index and equip it only if it matches. Skill active, no red warning — done." }
        },
        {
          title: { zh: "⑤ 怎么拿到、拿到后怎么养", en: "⑤ How to get it, and how to invest" },
          body: { zh: "石中流火之谜在 1.0 上半限时独白 UP，80 抽内必得五星；也可用房产产出的古董币在商店定向换。拿到后先把「增幅」拉到能用等级，再用重复卡做「共鸣」强化技能。身份不符的卡只增幅当白板，别喂共鸣材料。", en: "The Burning Stone Mystery is featured in the 1.0 first-half Limited Monologue, with a five-star guaranteed within 80 pulls; it can also be traded for with Antique Coins from property. Once obtained, Amplify it to a usable level, then use duplicates to Resonate the skill. Mismatched cards get Amplify only as stat sticks — never feed them Resonate materials." }
        },
        {
          title: { zh: "⑥ 组队时，每人各配各的卡", en: "⑥ In a team, every member matches their own card" },
          body: { zh: "四人队有四个独立位置，每名角色各有身份，都要单独装一张同身份卡：灰姑娘配凶手卡、馨西亚二世配证人卡、侦探配英雄卡……一张卡不会全队共享。这是新手最常见的误会，务必逐人检查技能是否点亮。", en: "A four-person team has four independent slots. Each character has their own Identity and needs their own matching Motive: Cinderella an Outlaw card, Cynthia II a Witness card, the Detective a Hero card. Motives are not shared across the party — a very common starter mistake. Check each member's skill individually." }
        }
      ],
      note: { zh: "四步流程、贯穿实例与配对建议为本站按官方已确认规则整理的推演，不是官方推荐；卡名、身份与获取方式见本页上方表格，数值以游戏内为准。", en: "The four-step workflow, walkthrough and pairing advice are this site's reasoning from confirmed mechanics, not official recommendations. Card names, Identities and acquisition routes are in the tables above; trust the in-game values." }
    },
    signatureMotives: [
      { name: { zh: "石中流火之谜", en: "The Burning Stone Mystery" }, star: 5, char: { zh: "灰姑娘", en: "Cinderella" }, how: { zh: "1.0 上半限时独白「她心、炉芯」UP", en: "Featured in the 1.0 first-half Limited Monologue" }, identity: { zh: "凶手", en: "Outlaw" } },
      { name: { zh: "血洗礼之谜", en: "The Bloodbath Mystery" }, star: 5, char: { zh: "红蔷薇", en: "Red Rose" }, how: { zh: "1.0 下半限时独白「蔷薇战争」UP", en: "Featured in the 1.0 second-half Limited Monologue" }, identity: { zh: "救星", en: "Saviour" } },
      { name: { zh: "午间梦之谜", en: "The Midday Dream Mystery" }, star: 5, char: { zh: "馨西亚二世", en: "Cynthia II" }, how: { zh: "14 日签到「十四日推演」免费赠送", en: "Free from the 14-day login event" }, identity: { zh: "证人", en: "Witness" } },
      { name: { zh: "求知欲之谜", en: "Thirst for Knowledge" }, star: 4, char: { zh: "—", en: "—" }, how: { zh: "「疑案开幕」预抽卡 10 抽必得（12.13 已结束）", en: "10-pull guarantee in the pre-draw event (ended 13 Dec)" }, identity: { zh: "英雄", en: "Hero" } }
    ],
    signatureNote: {
      zh: "以上四张卡的中文名、星级与获取方式均出自 2026-12-05 官方公测前瞻特别节目（机核 GCORES 汇总），属官方已确认信息。本站角色档案另提及「降神会之谜」为蓝舌的专属动机卡，但官方前瞻未单独确认其卡名与星级，故不列入此表。第三方英文站把「午间梦之谜」记作 The Daydream Mystery、「求知欲之谜」记作 The Curiosity Mystery，属译名差异。",
      en: "The Chinese names, rarities and acquisition routes of the four cards above come from the 5 December 2026 official launch preview (round-up by GCORES) and are officially confirmed. This site's character archive also mentions 'The Seance Mystery' as Bunsen's signature, but the preview did not confirm its name or rarity, so it is excluded here. The English guide lists 'The Daydream Mystery' and 'The Curiosity Mystery' for two of them — a translation difference."
    },
    fiveStarMotives: [
      { en: "The Doppelganger Mystery", identity: "Hero", atk: 551, note: { zh: "", en: "" } },
      { en: "The Ordinance Mystery", identity: "Hero", atk: 525, note: { zh: "", en: "" } },
      { en: "The Peter Pan Mystery", identity: "Hero", atk: 499, note: { zh: "", en: "" } },
      { en: "The Chivalry Mystery", identity: "Guardian", atk: 525, note: { zh: "", en: "" } },
      { en: "The Cinderella Mystery", identity: "Guardian", atk: 499, note: { zh: "", en: "" } },
      { en: "The Burning Stone Mystery", identity: "Outlaw", atk: 525, note: { zh: "灰姑娘专属，官方中文「石中流火之谜」", en: "Cinderella's signature; official CN: 石中流火之谜" } },
      { en: "The Little Red Riding Hood Mystery", identity: "Outlaw", atk: 499, note: { zh: "", en: "" } },
      { en: "The Unrecognised Gear Mystery", identity: "Guardian", atk: 525, note: { zh: "", en: "" } },
      { en: "The Little Mermaid Mystery", identity: "Victim", atk: 499, note: { zh: "", en: "" } },
      { en: "The Bloodbath Mystery", identity: "Saviour", atk: 525, note: { zh: "红蔷薇专属，官方中文「血洗礼之谜」", en: "Red Rose's signature; official CN: 血洗礼之谜" } },
      { en: "The Love and Death Mystery", identity: "Victim", atk: 525, note: { zh: "", en: "" } },
      { en: "The Snow White Mystery", identity: "Saviour", atk: 499, note: { zh: "", en: "" } },
      { en: "The Daydream Mystery", identity: "Witness", atk: 525, note: { zh: "馨西亚二世专属，官方中文「午间梦之谜」", en: "Cynthia II's signature; official CN: 午间梦之谜" } },
      { en: "The Sleeping Beauty Mystery", identity: "Witness", atk: 499, note: { zh: "", en: "" } }
    ],
    fiveStarNote: {
      zh: "此表为 1.0 版本 14 张 5 星动机卡的英文卡名、身份与满级（Lv.80）ATK，整理自第三方攻略站 Silver Palace Build 标注为「1.0 游戏文件」的数据，并非官方发布。该站统计 1.0 共 72 张动机卡（14 张 5 星 / 40 张 4 星 / 18 张 3 星）。除上表三张已有官方中文名外，其余卡名官方未公布中文译名，本站不擅自翻译；数值与命名一律以游戏内显示为准。",
      en: "This table lists the 14 five-star Motives of version 1.0 with their English names, Identities and Lv.80 ATK, compiled from data the third-party guide Silver Palace Build labels '1.0 game files' — not an official publication. That site counts 72 Motives in 1.0 (14 five-star / 40 four-star / 18 three-star). Apart from the three cards with confirmed Chinese names above, no official Chinese names have been published and this site does not invent translations. Trust the in-game display for both names and numbers."
    },
    armsNote: {
      zh: "下表为本作 17 名角色的自带专属武装，取自本站角色图鉴（官方前瞻与官方情报汇总）。这类武装与角色绑定、不可更换，与可抽取的「动机卡」是两回事；「未公开」表示官方尚未披露，本站不做推测填充。",
      en: "Below are the signature armaments of all 17 characters, taken from this site's character index (official preview and official info round-ups). These are bound to the character and cannot be swapped — a different thing from the pullable Motives. 'Unannounced' means the official sources have not revealed it and this site does not guess."
    },
    sources: {
      zh: "来源分三类：①官方渠道——2026-12-05 公测前瞻特别节目（机核 GCORES 汇总）确认动机卡定位、卡池保底、专属卡中文名与签到赠送；②本站角色图鉴——17 名角色的专属武装与六种身份中文称号；③第三方数据——Silver Palace Build 整理的 1.0 游戏文件卡表（14 张 5 星及 72 张总数），非官方发布，已单独标注。两套来源的身份归属存在个别差异，请以游戏内显示为准。",
      en: "Sources fall into three groups: 1) official — the 5 Dec 2026 launch preview (GCORES round-up) confirms what Motives are, banner guarantees, signature card names and login rewards; 2) this site's character index — the 17 signature armaments and the six Chinese Identity labels; 3) third-party — the 1.0 game-file card list from Silver Palace Build (14 five-stars, 72 total), not an official release and labelled as such. The two sources differ on a few Identity assignments; trust the in-game display."
    }
  },

  /* ---------------- 新手名词解释 ---------------- */
  glossary: {
    intro: {
      zh: "《白银之城》有一套自己的术语，新手常被「破幕」「独白」「反应釜」绕晕。这里把站内会用到的黑话按系统分组，一次讲清。术语含义来自官方公测前瞻与游戏内通用叫法，个别细节以游戏内显示为准。",
      en: "Silver Palace uses its own vocabulary, and newcomers often get tangled up in terms like Break the Curtain, Monologue and Reactor. This page groups the jargon in plain language by system. Meanings follow the official launch preview and in-game naming; trust the in-game display for specifics."
    },
    groups: [
      {
        title: { zh: "抽卡", en: "Gacha" },
        items: [
          { term: { zh: "破幕", en: "Break the Curtain" }, def: { zh: "本作对「抽卡」的称呼。抽一次叫一次破幕，分获取角色的「剧目」和获取动机卡的「独白」两大类。", en: "The game's word for pulling. Each pull is one Break the Curtain, split into Performances (characters) and Monologues (Motives)." } },
          { term: { zh: "剧目", en: "Performance" }, def: { zh: "角色卡池。含新手「首演剧目」（至多 50 抽必得五星）、常驻「基础剧目」（80 抽内必得五星）、限定「限时剧目」（100 抽内必得当期五星）。", en: "Character banners: the Debut Performance (5-star within 50 pulls, beginners only), Basic Performance (within 80) and Limited Performance (featured 5-star within 100)." } },
          { term: { zh: "独白", en: "Monologue" }, def: { zh: "动机卡（武器）卡池。常驻「固定独白」与限定「限时独白」均在 80 抽内必得五星动机卡。", en: "Motive (weapon) banners. Both the Fixed Monologue (standard) and Limited Monologue guarantee a 5-star Motive within 80 pulls." } },
          { term: { zh: "不歪池", en: "No off-banner" }, def: { zh: "官方保底设计：限定角色池 100 抽内必得当期五星，没有传统大小保底、不会歪到常驻；限定独白同理。", en: "The official pity design: the limited character banner guarantees the featured 5-star within 100 pulls, with no 50/50 loss to the standard pool; the same applies to limited Monologues." } },
          { term: { zh: "审视弹 / 解谜弹 / 演绎弹", en: "Examine / Puzzle / Deduction Shot" }, def: { zh: "三种「破幕道具」，用于抽卡；160 反应釜晶体可兑换 1 枚破幕道具。活动与签到常直接送这些道具。", en: "The three pull currencies used for Break the Curtain; 160 Reactor Crystals convert to one pull item. Events and logins often hand them out directly." } }
        ]
      },
      {
        title: { zh: "角色与战斗", en: "Characters & Combat" },
        items: [
          { term: { zh: "反应釜（属性）", en: "Reactor (Element)" }, def: { zh: "战斗属性系统，共七种：电激、燃烧、凝结、重力、辐射、纯化、腐化。不同属性碰撞可触发反应，如电激＋燃烧触发激燃。", en: "The combat element system, seven in total: Electro, Combustion, Condense, Gravitas, Radiation, Purify and Corrupt. Colliding elements trigger reactions — e.g. Electro plus Combustion causes Ignition." } },
          { term: { zh: "作战风格", en: "Combat Style" }, def: { zh: "角色在战斗中的分工标签，共 11 种，归为输出、压制、支援、治疗四类，如战技输出、谐振治疗。和「身份」是两套系统。", en: "A character's combat-duty tag, 11 types grouped into Damage, Suppress, Support and Heal — e.g. Skill Damage, Resonance Heal. Separate from Identity." } },
          { term: { zh: "身份", en: "Identity" }, def: { zh: "动机卡的配对标签，共六种：英雄、凶手、救星、证人、护卫、亡者。角色身份与卡片身份一致，卡片技能才生效。详见武器图鉴。", en: "A Motive's pairing tag, six kinds: Hero, Outlaw, Saviour, Witness, Guardian and Victim. A Motive's skill works only when its Identity matches the wearer's. See the Weapons page." } },
          { term: { zh: "谐振 / 振幅", en: "Resonance / Amplitude" }, def: { zh: "两类战斗机制，是部分角色的核心输出方式；如边沁的振幅体系需把振幅系数堆到 100%，靠机制而非技能等级。", en: "Two combat mechanics central to some characters' damage; e.g. Bentham's Amplitude build stacks the amplitude coefficient to 100%, relying on mechanics rather than skill levels." } },
          { term: { zh: "简化模式", en: "Simplified Mode" }, def: { zh: "公测新增的操作辅助：移动端可单手完成连招与化解，PC 端也能开启，辅助项可自由开关；想要完整动作体验可用「经典模式」。", en: "A launch accessibility feature: one-handed combos and parries on mobile, also on PC, with freely toggled assists; use Classic Mode for the full action experience." } }
        ]
      },
      {
        title: { zh: "养成与资源", en: "Progression & Resources" },
        items: [
          { term: { zh: "动机卡", en: "Motive" }, def: { zh: "本作官方口径里的「武器系统」——可抽取、可更换的卡片，提供 HP／ATK 与一个具名技能。不是独立武器栏，角色另有不可更换的专属武装。", en: "The game's term for its weapon system — a pullable, swappable card granting HP/ATK and a named skill. There is no separate weapon slot; characters also have fixed signature armaments." } },
          { term: { zh: "增幅", en: "Amplify" }, def: { zh: "动机卡养成之一，消耗材料与金币提升等级、HP 与 ATK（五星上限 80 级）。", en: "One way to build a Motive: spend materials and coins to raise level, HP and ATK (five-stars cap at Lv.80)." } },
          { term: { zh: "共鸣", en: "Resonate" }, def: { zh: "动机卡养成之二，喂入重复卡提升动机卡技能，最多 5 阶；只强化技能、不改基础属性。身份不符的卡不值得投入共鸣。", en: "The other Motive upgrade: feed duplicates to strengthen the Motive Skill up to Tier 5. It changes only the skill, never base stats. Don't Resonate mismatched cards." } },
          { term: { zh: "反应釜晶体", en: "Reactor Crystal" }, def: { zh: "抽卡货币，每 160 枚可兑换 1 枚破幕道具；兑换码、签到、成长活动、房产产出都是来源。", en: "The gacha currency; 160 convert to one pull item. Sources include redeem codes, logins, growth events and property income." } },
          { term: { zh: "古董币", en: "Antique Coin" }, def: { zh: "房产与情报中心产出的货币，可在商店直接兑换五星动机卡与反应釜晶体——不抽卡也能拿专武的关键渠道。", en: "Currency produced by property and the intel centre; redeemable in-shop for 5-star Motives and Reactor Crystals — the key route to signature weapons without pulling." } },
          { term: { zh: "盎司", en: "Ounces" }, def: { zh: "游戏内基础货币，用于养成等日常消耗。", en: "The game's base currency, used for everyday progression costs." } }
        ]
      },
      {
        title: { zh: "世界与玩法", en: "World & Modes" },
        items: [
          { term: { zh: "侦探视角", en: "Detective Vision" }, def: { zh: "调查玩法：可暂停时间、观察现场细节、收集证据，再通过推演还原案件真相。", en: "The investigation mode: pause time, examine scene details, collect evidence, then reconstruct the case through deduction." } },
          { term: { zh: "集群噩梦", en: "Cluster Nightmare" }, def: { zh: "时空错乱类的据点战斗玩法，大世界探索内容之一。", en: "A time-distortion stronghold combat mode, part of the open-world exploration content." } },
          { term: { zh: "希尔伯特旅馆", en: "Hilbert Hotel" }, def: { zh: "敌人无限刷新的挑战玩法，进入后战斗规则改变：操作 1 名主角色搭 3 名辅助角色迎战。", en: "An endless-enemy challenge that changes the combat rules: fight with one main character plus three supports." } },
          { term: { zh: "液态银马", en: "Silverium Steed" }, def: { zh: "游戏内载具，可在城中驰骋漂移，并能借气流腾空做立体移动。", en: "The in-game mount: ride and drift through the city, and ride air currents for vertical traversal." } }
        ]
      }
    ],
    note: {
      zh: "术语含义整理自 2026-12-05 官方公测前瞻特别节目与游戏内通用叫法；数值、保底与具体规则请以游戏内显示为准。",
      en: "Terms are compiled from the 5 Dec 2026 official launch preview and common in-game naming. Values, pity and exact rules follow the in-game display."
    }
  },

  /* ---------------- 养成材料与优先级 ---------------- */
  growth: {
    intro: {
      zh: "养成资源有限，前期最怕铺太散。这一页把角色与动机卡的养成层次、资源来源和投入优先级整理成一张可执行清单。游戏对各角色的具体材料消耗官方未完整公开，本站不臆造数量——下表为按已确认机制给出的投入顺序建议，具体消耗以游戏内为准。",
      en: "Progression resources are limited, and the biggest early mistake is spreading them too thin. This page turns character and Motive progression into an actionable checklist of layers, resource sources and priorities. The official full material costs per character are not published, so this site does not invent quantities — the tables below are investment-order advice based on confirmed mechanics; check in-game costs."
    },
    setupNote: {
      zh: "重要前提：动机卡必须先满足身份匹配，技能才生效；身份不符的卡只当白板，不值得投入养成资源。配卡前先回武器图鉴看身份规则。",
      en: "Key prerequisite: a Motive's skill works only after Identity matching. A mismatched card is just a stat stick and isn't worth progression resources. Check the Identity rules on the Weapons page first."
    },
    stepsTitle: { zh: "养成四层：先做什么、后做什么", en: "Four layers: what to do first" },
    steps: [
      { title: { zh: "① 定主 C，集中投入", en: "① Pick a main carry, invest hard" }, body: { zh: "资源先集中给 1 名主 C + 1 名辅助，成型后再扩第二队。主 C 优先用新手池或签到白给的五星（侦探、雷可司、汀思黎、馨西亚二世等），强度分档见角色图鉴。", en: "Concentrate resources on one main carry plus one support, then build a second team once they are online. Use a five-star from the beginner banner or login rewards (Detective, Rex, Tinsley, Cynthia II, etc.) — see the character index for tiers." } },
      { title: { zh: "② 拉等级与武器", en: "② Raise level and Motive" }, body: { zh: "先把主 C 等级和动机卡「增幅」到能用档位（五星动机卡上限 80 级）；动机卡增幅加 HP／ATK，是稳定收益。", en: "First bring the carry's level and Motive Amplify to a usable tier (five-star Motives cap at Lv.80). Amplifying a Motive raises HP/ATK — a stable return." } },
      { title: { zh: "③ 有重复卡再做共鸣", en: "③ Resonate only with duplicates" }, body: { zh: "「共鸣」喂重复卡提升动机卡技能，最多 5 阶，只强化技能不改属性。只在身份对口、会长期用的卡上做；没有重复卡就先跳过。", en: "Resonate feeds duplicates to boost the Motive Skill, up to Tier 5, changing only the skill. Do it only on matching, long-term cards; skip it if you lack duplicates." } },
      { title: { zh: "④ 看机制补专精", en: "④ Fine-tune by mechanic" }, body: { zh: "最后按角色机制补专精：如边沁需要把振幅系数堆到 100%，靠机制而非技能等级；这类角色养前先看清机制，别按常规顺序硬堆等级。", en: "Finally, tune to the character's mechanic: Bentham, for example, needs the Amplitude coefficient stacked to 100%, relying on mechanics rather than skill level. Read the mechanic before investing in such characters." } }
    ],
    resourceTitle: { zh: "资源从哪来", en: "Where resources come from" },
    resources: [
      { name: { zh: "反应釜晶体", en: "Reactor Crystal" }, src: { zh: "兑换码、签到、成长叙事／履迹、开服邮件、1100 万下载纪念福利", en: "Redeem codes, logins, growth story/traces, launch mail, 11M-download bonus" }, use: { zh: "换破幕道具抽卡（160 = 1 抽）", en: "Exchange for pull items (160 = 1 pull)" } },
      { name: { zh: "古董币", en: "Antique Coin" }, src: { zh: "房产与情报中心定期产出", en: "Produced periodically by property and the intel centre" }, use: { zh: "商店直接兑换五星动机卡与晶体——不抽卡拿专武的关键", en: "Redeem 5-star Motives and crystals in-shop — the key free route to signature Motives" } },
      { name: { zh: "养成材料", en: "Upgrade materials" }, src: { zh: "关卡掉落、活动、商店兑换", en: "Stage drops, events and shop redemption" }, use: { zh: "用于动机卡增幅与角色升级，兑换码也送一批", en: "Used for Motive Amplify and character levels; redeem codes also grant some" } },
      { name: { zh: "重复动机卡", en: "Duplicate Motives" }, src: { zh: "抽卡获得，古董币兑换", en: "Gacha pulls and Antique Coin trades" }, use: { zh: "只用于身份对口的卡做共鸣，别喂错", en: "Use only on matching, long-term Motives" } }
    ],
    priorityTitle: { zh: "前期投入优先级（本站建议）", en: "Early investment priorities (site advice)" },
    priorities: [
      { zh: "S：主 C 等级 + 对口五星动机卡（含签到白给的一套）", en: "S: main carry level + matching 5-star Motive (including the free login pair)" },
      { zh: "A：一名泛用辅助（如馨西亚二世，全元素易伤）", en: "A: one versatile support (e.g. Cynthia II, all-element damage amp)" },
      { zh: "B：生存位（库拉蒂全队护盾，或法斯／菲斯替代）", en: "B: a sustain slot (Gratia's party shield, or Faust/Feys as substitutes)" },
      { zh: "C：第二队核心，成型后再扩", en: "C: a second team's core, after the first is online" },
      { zh: "D：测试期角色（尔阁、阿芙、劳伦等，公测可能已调整，先观望）", en: "D: beta-period characters (Er, Afu, Lauren, etc.; values may have changed at launch — wait and see)" }
    ],
    pitfallTitle: { zh: "容易浪费资源的坑", en: "Resource traps to avoid" },
    pitfalls: [
      { zh: "古董币是长期资源，别前期换光晶体而错过五星动机卡。", en: "Antique Coins are a long-term resource — don't burn them all on crystals and miss a 5-star Motive." },
      { zh: "新手池只有一次 50 抽保底机会，用完就没了，别随手乱抽。", en: "The beginner banner's 50-pull pity is a one-time deal — don't spend it casually." },
      { zh: "身份不符的高星卡别砸共鸣材料，技能不生效，纯浪费。", en: "Never spend Resonate materials on a high-rarity mismatched card — its skill won't work." },
      { zh: "振幅体系角色（如边沁）要专门堆机制系数，别按常规优先级硬堆技能等级。", en: "Amplitude characters like Bentham need mechanic-specific stacking, not a blind skill-level grind." }
    ],
    note: {
      zh: "本站不公布官方未披露的材料数量；具体消耗请以游戏内养成界面为准。投入顺序为按官方已确认机制给出的建议，非官方推荐。",
      en: "This site does not publish material quantities the developers have not disclosed. Check in-game costs. The investment order is advice reasoned from confirmed mechanics, not an official recommendation."
    }
  },

  /* ---------------- 日常 / 周常清单 ---------------- */
  daily: {
    intro: {
      zh: "把每天、每周该做的事列成可勾选的清单，照着走一遍就不会漏。勾选状态会保存在本机浏览器里，每日项按天、每周项按周自动重置。",
      en: "A checkable to-do list of what to do each day and each week — run through it and nothing gets missed. Checkmarks are saved in your browser; daily items reset each day and weekly items each week."
    },
    resetNote: {
      zh: "每日项在北京时间 04:00 前后按游戏日重置，每周项按周一重置（具体以游戏内为准）。清单只是提醒，实际刷新时间请看游戏内。",
      en: "Daily items reset around 04:00 Beijing time with the game day, weekly items on Monday (check in-game for exact times). This list is a reminder only — trust the in-game reset clock."
    },
    groups: [
      {
        id: "daily",
        eyebrow: "Daily",
        title: { zh: "每日必做", en: "Every day" },
        note: { zh: "十分钟清一遍，资源不溢出、福利不漏领。", en: "Ten minutes a day keeps resources from overflowing and freebies from expiring." },
        items: [
          { id: "login", text: { zh: "登录签到，领当日奖励", en: "Log in and claim the daily sign-in" }, tip: { zh: "开服追加的「致侦探的见面礼」需累计登录 3 天领审视弹 ×20、解谜弹 ×10；30 抽下载福利也在 12.15–12.17 期间按登录发放。", en: "The launch 'Detective's Welcome Gift' needs 3 cumulative logins for 20 Insight Shots and 10 Deduction Shots; the 30-pull download gift also lands via login during 15–17 Dec." } },
          { id: "stamina", text: { zh: "清空体力，别让它溢出浪费", en: "Spend your stamina — don't let it cap out" }, tip: { zh: "优先推进主线与角色/动机卡养成材料本，体力规划详见养成规划页。", en: "Prioritise the main story and character/Motive upgrade materials; see the Growth page for stamina planning." } },
          { id: "commissions", text: { zh: "清市民差事 / 轶闻任务", en: "Run citizen errands and anecdote quests" }, tip: { zh: "日常资源主要从委托里来，偶尔还有剧情彩蛋和特殊素材。", en: "Routine resources come mainly from commissions, with occasional story surprises and special materials." } },
          { id: "coin", text: { zh: "收房产与情报中心产出的古董币", en: "Collect Antique Coins from property and the intel centre" }, tip: { zh: "古董币能在商店换五星动机卡和反应釜晶体，是不抽卡拿专武的关键。", en: "Antique Coins buy 5-star Motives and Reactor Crystals — the key route to a signature Motive without pulling." } },
          { id: "codes", text: { zh: "看一眼兑换码页有没有新码", en: "Check the codes page for new redeem codes" }, tip: { zh: "兑换码会过期（官方码 12.21 截止），进游戏【设置】→【账户】→【兑换码】输入。", en: "Codes expire (the official one ends 21 Dec); redeem under Settings → Account → Redeem Code." } },
          { id: "events", text: { zh: "看限时活动与邮件，别漏领截止奖励", en: "Check limited events and mail for expiring rewards" }, tip: { zh: "活动奖励与邮件都有有效期，邮件通常保留 30 天。", en: "Event rewards and mail both expire; mail is usually kept for 30 days." } }
        ]
      },
      {
        id: "weekly",
        eyebrow: "Weekly",
        title: { zh: "每周该刷", en: "Each week" },
        note: { zh: "高难与周期内容，练度够了再安排，不必每天硬刷。", en: "Hard and periodic content — tackle it once your roster is strong enough, no need to grind daily." },
        items: [
          { id: "hilbert", text: { zh: "打一圈希尔伯特旅馆", en: "Run the Hilbert Hotel" }, tip: { zh: "规则是 1 名主控 + 3 名辅助，平时练的辅助角色在这里能顶上，值得提前留一手练度。", en: "Rules force one lead plus three supports — characters who usually sit on the bench get a turn, so keep a few supports levelled." } },
          { id: "nightmare", text: { zh: "挑战集群噩梦", en: "Take on Cluster Nightmare" }, tip: { zh: "藏得较深的高难内容，和希尔伯特旅馆一起构成公测的硬核挑战部分。", en: "A well-hidden high-difficulty mode that, with the Hilbert Hotel, forms the launch build's hardcore slice." } },
          { id: "reserve", text: { zh: "盘一次练度与资源结余", en: "Review your roster and resource balance" }, tip: { zh: "看看这周养错的角色/卡有没有，古董币和晶体该往哪投，别铺太散。", en: "Check for mis-invested characters/cards and decide where coins and crystals go next — don't spread too thin." } }
        ]
      }
    ],
    budget: {
      title: { zh: "体力与古董币怎么分", en: "Where to spend stamina and coins" },
      stamina: {
        title: { zh: "体力", en: "Stamina" },
        zh: "先主线推进度、解锁玩法，再补主 C 的养成材料；身份不符的动机卡只当白板过渡，别为它专门刷材料。",
        en: "Push the main story first to unlock systems, then farm materials for your main DPS. A mismatched Motive is only a stat stick — don't farm materials just for it."
      },
      coin: {
        title: { zh: "古董币", en: "Antique Coins" },
        zh: "长期资源，优先换五星动机卡，再考虑换反应釜晶体；前期换光晶体而错过专武是常见浪费。",
        en: "A long-term resource: redeem 5-star Motives first, then Reactor Crystals. Burning all your coins on crystals early and missing a signature Motive is a common waste."
      }
    },
    note: {
      zh: "清单项目按官方已确认的玩法与开服公告整理；具体数值、刷新时间与奖励内容以游戏内实际显示为准。勾选状态仅存本机浏览器，换设备不会同步。",
      en: "Items are organised from officially confirmed systems and launch announcements. Exact numbers, reset times and rewards follow the in-game display. Checkmarks are stored only in this browser and do not sync across devices."
    }
  }
};
