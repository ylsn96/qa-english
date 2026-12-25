// Clinical QA (GCP) English Learning Hub - Expanded Core Data
// 160 GCP/Clinical QA Vocab Terms | 16 Micro-Texts | Rich Daily Menu | 8 Email Templates | 4 AI Prompts

window.CLINICAL_QA_DATA = {
  // Rich selectable daily learning menu (each item can jump directly to a module!)
  dailyMenu: [
    { id: "m_micro", cat: "5分钟微任务", duration: "5 min", label: "精读 1 张 5 分钟微文本并跟读", desc: "点击词句发音，记住 3 句高频表达", jump: "today_micro" },
    { id: "m_vocab10", cat: "5分钟微任务", duration: "5 min", label: "刷 10 张 GCP 词卡（翻卡自测）", desc: "在词卡页切换翻卡模式，把不熟的标星", jump: "vocab" },
    { id: "m_review_star", cat: "5分钟微任务", duration: "5 min", label: "复习 5 个星标生词", desc: "专攻之前收藏的生词，巩固记忆曲线", jump: "vocab_star" },
    { id: "m_audio", cat: "通勤磨耳朵", duration: "10 min", label: "通勤磨耳朵：听 1 集英文播客", desc: "BBC 6 Minute English 或 Clinical Trial Podcast，不查词抓大意", jump: "practice" },
    { id: "m_ai_speak", cat: "口语输出", duration: "5 min", label: "AI 语音开口对话 3–5 轮", desc: "复制 1 条 QA 陪练 Prompt 给豆包/ChatGPT 练口语", jump: "practice" },
    { id: "m_email_read", cat: "书面实战", duration: "5 min", label: "精读 1 篇检查计划/CAPA 邮件模板", desc: "熟悉结构与礼貌句型，默写 2 个开头/结尾句", jump: "templates" },
    { id: "m_email_write", cat: "书面实战", duration: "10 min", label: "结合手头工作仿写 1 封短邮件", desc: "脱敏后套用模板写 5–8 句，发给 AI 润色", jump: "templates" },
    { id: "m_doc_para", cat: "深度输入", duration: "10 min", label: "站内文书馆精读 1–2 个段落", desc: "直接点生词看释义并一键收藏，不用跳转外部网页", jump: "reading" },
    { id: "m_inspection_qa", cat: "核查备战", duration: "5 min", label: "模拟回答 2 个 FDA/EMA 核查提问", desc: "用“不猜测、先核实”的黄金句型开口练", jump: "practice" },
    { id: "m_smalltalk", cat: "日常社交", duration: "5 min", label: "练习 3 句出差/日常 Small Talk", desc: "放松心态，积累茶歇、餐饮、差旅自然表达", jump: "today_micro" }
  ],

  phases: [
    {
      id: "phase1",
      badge: "Phase 1",
      title: "基础夯实与脱敏期",
      durationHint: "参考体感：4–6 周（不设死期，达标即进阶）",
      goal: "突破临床试验 QA 高频词障碍，建立每日 5 分钟无痛学习惯性，能看懂 80% 跨国邮件并套用模板回复常规事项。",
      focusTags: ["160 核心 GCP 词", "基础邮件套用", "慢速磨耳朵", "AI 开口破冰"],
      milestones: [
        { id: "p1_m1", text: "160 个核心 GCP/QA 词中，看到英文能 3 秒内反应中文含义达到 80% 以上" },
        { id: "p1_m2", text: "能套用模板独立写出 3 类基础邮件（稽查排期对齐、请求 TMF 文件、会议纪要跟进）" },
        { id: "p1_m3", text: "累计完成 10 次以上 5 分钟 AI 语音对话，能流畅做 1 分钟 Clinical QA 英文自我介绍" },
        { id: "p1_m4", text: "听 BBC 6 Minute English 等慢速职场音频能抓到 70% 以上主旨" }
      ]
    },
    {
      id: "phase2",
      badge: "Phase 2",
      title: "实战场景突破期",
      durationHint: "参考体感：6–8 周",
      goal: "攻克「各类检查/稽查计划沟通」「Audit Finding & CAPA 书面表达」「跨国会议听懂抓重点与简短发言」。",
      focusTags: ["检查计划全流程", "CAPA 根因博弈", "跨国会议救场", "站内文书精读"],
      milestones: [
        { id: "p2_m1", text: "能独立起草或修改英文 Audit Agenda / Audit Notification，并礼貌回应排期冲突" },
        { id: "p2_m2", text: "能看懂国外 CRO/Site 的 CAPA 计划，并用英文书面指出根因分析（RCA）的不足" },
        { id: "p2_m3", text: "完成「站内文书精读馆」全部 6 篇精读并掌握其中的高频句型" },
        { id: "p2_m4", text: "在 AI 模拟的 5 分钟跨国会议中，能用救场句型听懂重点并清晰表达 QA 立场" }
      ]
    },
    {
      id: "phase3",
      badge: "Phase 3",
      title: "巩固自如与核查备战期",
      durationHint: "持续迭代",
      goal: "从容应对 FDA/EMA/MHRA 药政核查准备（Inspection Readiness）问答、礼貌处理问题升级，海外出差与日常社交自如。",
      focusTags: ["FDA/EMA 模拟问答", "不看模板快速回信", "问题升级沟通", "海外差旅 Small Talk"],
      milestones: [
        { id: "p3_m1", text: "面对突发英文工作邮件（核查日程变动、严重 PD 升级），15 分钟内给出专业书面回复" },
        { id: "p3_m2", text: "能用英文流畅完成 10 分钟 FDA/EMA Inspection Readiness 模拟问答（遵守核查黄金法则）" },
        { id: "p3_m3", text: "海外出差与日常社交（航班、酒店、点餐、会议茶歇 Small Talk）自然自信" }
      ]
    }
  ],

  microTexts: [
    {
      id: "mt01", tag: "检查计划沟通", title: "跨国会议开场与对齐稽查计划", readTime: "3–5 min",
      scenario: "和欧美申办方/CRO 团队开短会，对齐下一季度的研究中心或供应商稽查计划。",
      sentences: [
        { en: "Thanks everyone for joining across time zones. Today, I'd like to briefly align on our Q3 audit plan.", zh: "感谢大家跨时区参会。今天我想和大家简要对齐一下我们 Q3 的稽查计划。" },
        { en: "Our tentative window is the second week of July, and we're happy to adjust around patient visits.", zh: "我们暂定的时间窗是 7 月第二周，也很乐意配合受试者访视时间微调。" },
        { en: "Could you confirm who our main point of contact will be for audit logistics?", zh: "请问稽查后勤协调方面的主要对接人是谁？" }
      ],
      phrases: ["across time zones (跨时区)", "align on (就……达成一致)", "tentative window (暂定时间窗)", "point of contact (主要对接人)"]
    },
    {
      id: "mt02", tag: "检查计划沟通", title: "协调稽查日程冲突（Audit Agenda）", readTime: "3–5 min",
      scenario: "对方回复 PI 当天有门诊，希望微调访谈时段或把部分环节改为远程。",
      sentences: [
        { en: "No problem at all—we completely understand that patient care comes first.", zh: "完全没问题，我们非常理解受试者/患者的诊疗优先。" },
        { en: "Would it work if we move the PI interview to Tuesday morning and review the ISF on Monday afternoon?", zh: "如果我们把 PI 访谈挪到周二上午，周一下午先查研究者文件夹（ISF），这样合适吗？" },
        { en: "I'll send over an updated draft of the audit agenda by end of day.", zh: "我今天下班前会把更新后的稽查日程草案发给您。" }
      ],
      phrases: ["patient care comes first (患者诊疗优先)", "Would it work if... (如果……合适吗)", "ISF (研究者文件夹)", "by end of day (今日下班前)"]
    },
    {
      id: "mt03", tag: "检查计划沟通", title: "确认稽查前资料调阅与系统权限", readTime: "3–5 min",
      scenario: "稽查前一周，核实 eTMF/EDC 只读权限以及 Pre-Audit Document Request 清单。",
      sentences: [
        { en: "Could you please confirm if read-only access to the eTMF and EDC has been granted for our audit team?", zh: "请问能确认一下，我们稽查团队的 eTMF 和 EDC 只读权限是否已开通吗？" },
        { en: "We also noticed the latest Delegation Log hasn't been uploaded to the secure portal yet.", zh: "我们也注意到最新版授权分工表还没有上传到安全门户。" },
        { en: "Having these pre-audit documents ready in advance will help us save a lot of interview time on site.", zh: "提前准备好这些稽查前资料，能帮我们在现场节省大量访谈时间。" }
      ],
      phrases: ["read-only access (只读权限)", "granted (已授予)", "secure portal (安全传输平台)", "in advance (提前)"]
    },
    {
      id: "mt04", tag: "检查计划沟通", title: "协商远程/混合稽查方案（Remote/Hybrid Audit）", readTime: "3–5 min",
      scenario: "受限于签证、差旅或研究中心空间，与国外团队协商改为混合稽查模式。",
      sentences: [
        { en: "Given the tight travel schedule, we propose conducting a hybrid audit for Site 205.", zh: "考虑到紧凑的差旅安排，我们建议对 205 中心采用混合稽查模式。" },
        { en: "We can review the eTMF and EDC data remotely first, followed by a focused one-day on-site visit for source documents.", zh: "我们可以先远程审阅 eTMF 和 EDC 数据，随后进行一天聚焦的现场访视来核查原始病历。" },
        { en: "Let's do a quick 5-minute tech check beforehand to ensure screen sharing works smoothly.", zh: "我们提前做个 5 分钟的设备测试，确保屏幕共享顺畅。" }
      ],
      phrases: ["hybrid audit (混合稽查)", "focused on-site visit (聚焦式现场访视)", "tech check (设备/网络测试)", "screen sharing (屏幕共享)"]
    },
    {
      id: "mt05", tag: "稽查现场", title: "稽查首次会议（Opening Meeting）专业开场", readTime: "3–5 min",
      scenario: "正式开始现场或远程稽查时，用专业、合作、不具压迫感的语气定下基调。",
      sentences: [
        { en: "Thank you for hosting us today. The goal of this audit is to verify GCP compliance and support data integrity.", zh: "感谢今天的接待。本次稽查的目的是核实 GCP 合规性并保障数据可靠性。" },
        { en: "Let's quickly walk through the agenda to make sure the interview slots still work for your team.", zh: "我们先快速过一遍日程，确认访谈时段对你们团队仍然合适。" },
        { en: "If we spot any potential issues, we'll raise them transparently so there are no surprises at the closing meeting.", zh: "如果发现任何潜在问题，我们会透明沟通，不会在末次会议上搞突然袭击。" }
      ],
      phrases: ["host (接待)", "walk through (逐项过一遍)", "interview slots (访谈时段)", "no surprises (没有突发意外)"]
    },
    {
      id: "mt06", tag: "稽查现场", title: "稽查总结会（Closing Meeting）通报初步发现", readTime: "3–5 min",
      scenario: "末次会议上，先肯定亮点，再客观清晰地陈述初步观察项，并说明后续报告与 CAPA 时间表。",
      sentences: [
        { en: "First, we want to commend your team for the well-organized regulatory binder and prompt support.", zh: "首先，我们要赞扬你们团队把法规文件夹整理得非常井然有序，且支持非常及时。" },
        { en: "We have two preliminary observations to share today—please note the final grading will be confirmed in the written report.", zh: "今天有两项初步观察结果需要分享，最终分级将在书面报告中确认。" },
        { en: "You can expect the formal audit report within 15 business days, followed by a 30-day window for CAPA submission.", zh: "正式稽查报告将在 15 个工作日内发出，随后您有 30 天时间提交 CAPA 计划。" }
      ],
      phrases: ["commend (赞扬/肯定)", "preliminary observations (初步观察项)", "final grading (最终分级)", "business days (工作日)"]
    },
    {
      id: "mt07", tag: "CAPA 沟通", title: "温和但坚定地退回不够充分的 CAPA", readTime: "3–5 min",
      scenario: "受稽查方把根因简单写成“人为失误”，措施只写“重新培训”，QA 需要礼貌要求深化。",
      sentences: [
        { en: "I appreciate the quick turnaround on the CAPA plan. Most actions look solid.", zh: "感谢这么快提交 CAPA 计划，大部分措施都很扎实。" },
        { en: "For Finding 2, 'human error' feels more like a symptom than the true root cause.", zh: "针对发现项 2，“人为失误”听起来更像表象，而不是真正的根本原因。" },
        { en: "Beyond retraining, what system check can we add to prevent this from happening again?", zh: "除了重新培训，我们还能增加什么系统性核查来防止再次发生？" }
      ],
      phrases: ["quick turnaround (快速回复)", "symptom (表象)", "true root cause (真正的根因)", "preventive control (预防控制)"]
    },
    {
      id: "mt08", tag: "CAPA 沟通", title: "跟进逾期 CAPA 关闭证据（Closure Evidence）", readTime: "3–5 min",
      scenario: "CAPA 计划已到截止日，需要提醒对方提供客观关闭证据（如签字培训记录、修订版 SOP）。",
      sentences: [
        { en: "We noticed that the target completion date for CAPA #3 passed last week.", zh: "我们注意到 CAPA #3 的目标完成日期上周已经过了。" },
        { en: "Could you share the objective closure evidence, such as the revised SOP and signed training log?", zh: "能分享一下客观关闭证据吗？比如修订后的 SOP 和签字的培训记录。" },
        { en: "If you need a brief extension, please send us a short justification so we can log it in our QA tracker.", zh: "如果需要短暂延期，请发我们一份简短说明理由，方便我们在 QA 追踪表中记录。" }
      ],
      phrases: ["target completion date (目标完成日)", "objective closure evidence (客观关闭证据)", "brief extension (短暂延期)", "justification (合理性说明)"]
    },
    {
      id: "mt09", tag: "方案偏离", title: "讨论重大方案偏离（Major Protocol Deviation）", readTime: "3–5 min",
      scenario: "在项目周会上询问一个重大方案偏离的处理进展、伦理上报与数据影响评估。",
      sentences: [
        { en: "Could you give us a quick update on the major protocol deviation logged for Site 104?", zh: "能同步一下 104 中心记录的那条重大方案偏离的最新进展吗？" },
        { en: "Has the impact assessment on subject safety and data integrity been documented in the eTMF?", zh: "关于受试者安全性和数据可靠性的影响评估，已经归档到 eTMF 了吗？" },
        { en: "Please ensure it is reported to the IRB within the required timeline.", zh: "请确保在规定时限内向伦理委员会完成上报。" }
      ],
      phrases: ["give a quick update (同步最新进展)", "impact assessment (影响评估)", "required timeline (规定时限)"]
    },
    {
      id: "mt10", tag: "药物警戒", title: "核查 SAE 24 小时上报与数据库核对", readTime: "3–5 min",
      scenario: "在稽查或月度例会上，确认严重不良事件（SAE）是否满足 24 小时上报时限并与临床库一致。",
      sentences: [
        { en: "We checked the awareness date in the medical chart and noticed the SAE was reported after 48 hours.", zh: "我们核对了病历中的知悉日期，发现这例 SAE 是在 48 小时后才上报的。" },
        { en: "Has the safety database been reconciled with the clinical database prior to the interim analysis?", zh: "在期中分析之前，安全性数据库和临床数据库已经完成核对一致了吗？" },
        { en: "Please verify whether the PI's causality assessment is clearly documented in the source notes.", zh: "请核实主要研究者的相关性评估是否已在原始病历中清晰记录。" }
      ],
      phrases: ["awareness date (知悉日期)", "reconcile (核对一致)", "interim analysis (期中分析)", "causality assessment (相关性评估)"]
    },
    {
      id: "mt11", tag: "文档与数据", title: "讨论 eTMF 完整性与 ALCOA+ 数据可靠性", readTime: "3–5 min",
      scenario: "锁库前向临床运营团队强调 eTMF 同步归档和原始记录的 ALCOA+ 合规要求。",
      sentences: [
        { en: "Ahead of database lock, we need to ensure our eTMF completeness score reaches at least 95%.", zh: "在锁库之前，我们需要确保 eTMF 完整度评分至少达到 95%。" },
        { en: "Remember, source corrections must follow ALCOA+—draw a single line through the error, initial, and date it.", zh: "记住，原始记录修改必须符合 ALCOA+——划单线、签名缩写并注明日期。" },
        { en: "Never use correction fluid or overwrite original entries without an audit trail.", zh: "绝对不要使用涂改液，也不要在没有审计追踪的情况下直接覆盖原始记录。" }
      ],
      phrases: ["ahead of database lock (在锁库前)", "draw a single line (划单横线)", "initial and date (签缩写和日期)", "overwrite (覆盖)"]
    },
    {
      id: "mt12", tag: "CRO 监管", title: "供应商/CRO 质量监管月度对齐会", readTime: "3–5 min",
      scenario: "作为申办方 QA，与外包 CRO 的质量负责人回顾关键质量指标（KQI）与监控报告。",
      sentences: [
        { en: "Under ICH-GCP, the sponsor retains ultimate responsibility, so active CRO oversight is a top priority for us.", zh: "根据 ICH-GCP，申办方保留最终责任，因此主动监管 CRO 是我们的头等大事。" },
        { en: "Could you walk us through the overdue monitoring visit reports from last month?", zh: "能带我们过一下上个月那些逾期的监查访视报告（MVR）吗？" },
        { en: "Let's agree on a remediation timeline to clear the backlog before our vendor audit.", zh: "我们来商定一个整改时间表，在供应商稽查前清掉这些积压任务。" }
      ],
      phrases: ["retains ultimate responsibility (保留最终责任)", "monitoring visit report (监查报告)", "clear the backlog (清理积压)"]
    },
    {
      id: "mt13", tag: "药政核查", title: "FDA/EMA 核查准备（黄金应答法则）", readTime: "3–5 min",
      scenario: "面对药政核查官提问，牢记：只答所问、绝不猜测、跨部门职责清晰移交。",
      sentences: [
        { en: "Let me make sure I understand your question correctly—are you asking about the ICF version control process?", zh: "我先确认一下是否准确理解了您的问题——您是在问知情同意书的版本控制流程吗？" },
        { en: "I don't have the exact date off the top of my head, so I'd rather verify it in the eTMF and bring you the record.", zh: "我凭记忆不确定确切日期，我更倾向于去 eTMF 核实后把准确记录拿给您。" },
        { en: "That falls under Clinical Operations' responsibility; let me bring in our Study Manager to give you an accurate answer.", zh: "这属于临床运营的职责范围，我请项目经理来为您准确解答。" }
      ],
      phrases: ["off the top of my head (凭记忆)", "verify in the eTMF (在 eTMF 中核实)", "fall under ... responsibility (属于……职责)"]
    },
    {
      id: "mt14", tag: "会议救场", title: "听不清或对方语速太快时，如何优雅救场", readTime: "3–5 min",
      scenario: "跨国电话会口音重、语速快或听漏专业缩写时，体面地请对方放慢或文字确认。",
      sentences: [
        { en: "Sorry, the audio broke up for a second—could you please repeat the last point?", zh: "抱歉，刚才声音断了一下，能麻烦重复最后一点吗？" },
        { en: "Just to make sure we're on the same page, did you mean the audit agenda needs to move to Thursday?", zh: "确认一下我们理解一致，您的意思是稽查日程需要改到周四吗？" },
        { en: "Could you share that acronym or document name in the chat box? That would be super helpful.", zh: "能麻烦把那个缩写或文件名发在聊天框里吗？这会非常有帮助。" }
      ],
      phrases: ["break up (声音断续)", "on the same page (达成共识)", "acronym (首字母缩写)", "chat box (聊天框)"]
    },
    {
      id: "mt15", tag: "海外日常", title: "海外出差见面破冰与职场 Small Talk", readTime: "3–5 min",
      scenario: "第一次和邮件往来很久的海外同事/CRA 线下见面，轻松自然地开启寒暄。",
      sentences: [
        { en: "It's great to finally put a face to the name after all those emails!", zh: "发了这么多邮件，终于见到真人了，真高兴！" },
        { en: "The flight was smooth, though I'm still adjusting to the jet lag a little bit.", zh: "航班挺顺利的，不过我还在稍微倒时差。" },
        { en: "Do you have any local restaurant recommendations near the hotel? I'd love to try something authentic.", zh: "酒店附近有什么本地餐厅推荐吗？我很想尝尝地道的菜。" }
      ],
      phrases: ["put a face to the name (见到真人)", "adjust to jet lag (倒时差)", "authentic (地道的)"]
    },
    {
      id: "mt16", tag: "海外日常", title: "出差酒店入住、打车与餐厅点餐", readTime: "3–5 min",
      scenario: "国外出差落地后的高频生活对话，简单礼貌、一学就会。",
      sentences: [
        { en: "Hi, I have a reservation under my name—could I get a receipt for my company expense report?", zh: "你好，我用我的名字订了房——可以给我开一张公司报销用的收据吗？" },
        { en: "Excuse me, could you recommend a dish that's not too spicy? I'm allergic to peanuts.", zh: "打扰一下，能推荐一道不太辣的菜吗？我对花生过敏。" },
        { en: "Could we get the check whenever you're ready? We'd like to split the bill, please.", zh: "您方便时麻烦结一下账？我们想分开买单（AA）。" }
      ],
      phrases: ["expense report (报销单)", "allergic to (对……过敏)", "get the check (买单)", "split the bill (分开结账)"]
    }
  ],

  // 160 High-Frequency Clinical Trial QA (GCP) & Workplace Terms (Zero GMP!)
  vocab: [
    // 1. 检查与稽查计划 (25)
    { id: "v001", term: "Annual Audit Plan", sub: "/ˈænjuəl ˈɔːdɪt plæn/", zh: "年度稽查计划", cat: "检查与稽查计划", ex: "Please review the draft Annual Audit Plan and share your feedback by Friday." },
    { id: "v002", term: "Study-Specific Audit Plan", sub: "SSAP", zh: "项目专项稽查计划", cat: "检查与稽查计划", ex: "The study-specific audit plan outlines the scope and timeline for Phase III." },
    { id: "v003", term: "Audit Agenda", sub: "/ˈɔːdɪt əˈdʒendə/", zh: "稽查日程表", cat: "检查与稽查计划", ex: "Attached please find the proposed Audit Agenda for next week's visit." },
    { id: "v004", term: "Audit Notification", sub: "/ˌnəʊtɪfɪˈkeɪʃən/", zh: "稽查通知函", cat: "检查与稽查计划", ex: "We will send the formal audit notification at least 4 weeks in advance." },
    { id: "v005", term: "Audit Scope", sub: "/skəʊp/", zh: "稽查范围", cat: "检查与稽查计划", ex: "The audit scope covers informed consent, source data, and IP accountability." },
    { id: "v006", term: "Opening Meeting", sub: "首次会议", zh: "稽查开场会", cat: "检查与稽查计划", ex: "During the opening meeting, we will confirm the agenda and key contacts." },
    { id: "v007", term: "Closing Meeting", sub: "Close-out", zh: "稽查总结会 / 末次会议", cat: "检查与稽查计划", ex: "Preliminary observations will be shared at the closing meeting." },
    { id: "v008", term: "Logistics", sub: "/ləˈdʒɪstɪks/", zh: "后勤安排（会议室/权限/行程）", cat: "检查与稽查计划", ex: "Could you please confirm the audit logistics, including eTMF read-only access?" },
    { id: "v009", term: "Pre-Audit Request", sub: "Document Request", zh: "稽查前资料调阅清单", cat: "检查与稽查计划", ex: "Please upload the pre-audit request documents to the secure portal." },
    { id: "v010", term: "Remote / Hybrid Audit", sub: "On-site vs Remote", zh: "远程稽查 / 混合稽查", cat: "检查与稽查计划", ex: "Due to travel constraints, we propose conducting a hybrid or remote audit." },
    { id: "v011", term: "For-Cause Audit", sub: "Directed Audit", zh: "有因稽查（针对特定风险）", cat: "检查与稽查计划", ex: "A for-cause audit was triggered due to high protocol deviation rates." },
    { id: "v012", term: "Vendor Qualification Audit", sub: "VQA", zh: "供应商资质稽查", cat: "检查与稽查计划", ex: "We need to schedule a vendor qualification audit for the central lab." },
    { id: "v013", term: "Routine Audit", sub: "/ruːˈtiːn/", zh: "常规例行稽查", cat: "检查与稽查计划", ex: "Site 102 was selected for a routine GCP audit based on high enrollment." },
    { id: "v014", term: "System Audit", sub: "Process Audit", zh: "体系稽查（如 PV、eTMF 体系）", cat: "检查与稽查计划", ex: "We plan to conduct an internal pharmacovigilance system audit in Q4." },
    { id: "v015", term: "Lead Auditor", sub: "Co-Auditor", zh: "主稽查员 / 联合稽查员", cat: "检查与稽查计划", ex: "Sarah will serve as Lead Auditor and coordinate all site communications." },
    { id: "v016", term: "Auditee", sub: "/ˌɔːdɪˈtiː/", zh: "受稽查方", cat: "检查与稽查计划", ex: "The auditee requested a two-week extension to prepare the CAPA plan." },
    { id: "v017", term: "Site Selection Criteria", sub: "Risk-based", zh: "稽查中心筛选标准", cat: "检查与稽查计划", ex: "Our site selection criteria include enrollment speed and SAE frequency." },
    { id: "v018", term: "Audit Certificate", sub: "/səˈtɪfɪkət/", zh: "稽查证明（归入 TMF）", cat: "检查与稽查计划", ex: "Once the audit is complete, an Audit Certificate will be filed in the eTMF." },
    { id: "v019", term: "Read-Only Access", sub: "System Access", zh: "系统只读访问权限", cat: "检查与稽查计划", ex: "Please grant read-only access to the EDC portal two days before the audit." },
    { id: "v020", term: "Interview Slot", sub: "/slɒt/", zh: "访谈时间段", cat: "检查与稽查计划", ex: "We reserved a 30-minute interview slot with the Principal Investigator." },
    { id: "v021", term: "Scheduling Conflict", sub: "/ˈkɒnflɪkt/", zh: "日程/排期冲突", cat: "检查与稽查计划", ex: "Please let us know early if there is any scheduling conflict with clinic days." },
    { id: "v022", term: "Point of Contact", sub: "POC", zh: "主要对接人", cat: "检查与稽查计划", ex: "Who will be the primary point of contact during the on-site visit?" },
    { id: "v023", term: "Inspection Readiness Plan", sub: "IRP", zh: "药政核查准备计划", cat: "检查与稽查计划", ex: "We updated the Inspection Readiness Plan ahead of the NDA submission." },
    { id: "v024", term: "Mock Inspection", sub: "Mock Interview", zh: "模拟药政核查 / 模拟访谈", cat: "检查与稽查计划", ex: "QA will host a mock inspection for the study team next Tuesday." },
    { id: "v025", term: "Front Room / Back Room", sub: "War Room", zh: "核查前场室 / 后台支持室", cat: "检查与稽查计划", ex: "All documents must pass Back Room QC before delivery to the Front Room." },

    // 2. GCP与法规基础 (22)
    { id: "v026", term: "GCP", sub: "Good Clinical Practice", zh: "药物临床试验质量管理规范", cat: "GCP与法规基础", ex: "All study activities must be conducted in compliance with ICH-GCP." },
    { id: "v027", term: "ICH E6(R3)", sub: "ICH Guideline", zh: "国际人用药品注册技术协调会 GCP 指南（第3版）", cat: "GCP与法规基础", ex: "We are updating our SOPs to align with ICH E6(R3) requirements." },
    { id: "v028", term: "Sponsor", sub: "/ˈspɒnsər/", zh: "申办方", cat: "GCP与法规基础", ex: "The Sponsor is responsible for implementing quality assurance systems." },
    { id: "v029", term: "CRO", sub: "Contract Research Org.", zh: "合同研究组织", cat: "GCP与法规基础", ex: "We will conduct a routine CRO oversight audit in Q3." },
    { id: "v030", term: "Investigator Site", sub: "Site / Center", zh: "临床试验研究中心", cat: "GCP与法规基础", ex: "Three investigator sites have been selected for routine GCP audits." },
    { id: "v031", term: "PI / Sub-I", sub: "Principal / Sub-Investigator", zh: "主要研究者 / 助理研究者", cat: "GCP与法规基础", ex: "The PI is responsible for the medical care of trial subjects." },
    { id: "v032", term: "CRC", sub: "Clinical Research Coordinator", zh: "临床研究协调员", cat: "GCP与法规基础", ex: "The CRC assists the PI with scheduling visits and maintaining the ISF." },
    { id: "v033", term: "CRA", sub: "Clinical Research Associate", zh: "临床监查员", cat: "GCP与法规基础", ex: "The CRA monitors site compliance and performs source data verification." },
    { id: "v034", term: "IRB / IEC", sub: "Ethics Committee", zh: "机构审查委员会 / 独立伦理委员会", cat: "GCP与法规基础", ex: "IRB approval must be obtained prior to subject enrollment." },
    { id: "v035", term: "Regulatory Authority", sub: "FDA / EMA / NMPA", zh: "药品监管机构", cat: "GCP与法规基础", ex: "The site must remain inspection-ready for any regulatory authority." },
    { id: "v036", term: "Inspection Readiness", sub: "/ɪnˈspekʃən ˈredinəs/", zh: "药政核查准备状态", cat: "GCP与法规基础", ex: "We are holding a mock interview to enhance our inspection readiness." },
    { id: "v037", term: "BIMO", sub: "Bioresearch Monitoring", zh: "FDA 生物研究监测项目（临床核查）", cat: "GCP与法规基础", ex: "The site is preparing for a potential FDA BIMO inspection." },
    { id: "v038", term: "21 CFR Part 11", sub: "FDA Regulation", zh: "FDA 电子记录与电子签名法规", cat: "GCP与法规基础", ex: "The EDC system must be validated in compliance with 21 CFR Part 11." },
    { id: "v039", term: "IND / NDA / BLA", sub: "Regulatory Filing", zh: "临床试验申请 / 新药上市申请 / 生物制品申请", cat: "GCP与法规基础", ex: "We are conducting a pre-NDA TMF audit before regulatory submission." },
    { id: "v040", term: "Warning Letter", sub: "Form FDA 483", zh: "FDA 警告信 / 现场核查缺陷表", cat: "GCP与法规基础", ex: "Unresolved 483 observations may escalate into a formal Warning Letter." },
    { id: "v041", term: "Sponsor Oversight", sub: "/ˈəʊvəsaɪt/", zh: "申办方质量监督", cat: "GCP与法规基础", ex: "Regulatory inspectors closely evaluate documented sponsor oversight of CROs." },
    { id: "v042", term: "RBQM", sub: "Risk-Based Quality Mgmt", zh: "基于风险的质量管理", cat: "GCP与法规基础", ex: "ICH E6(R3) emphasizes RBQM and Critical-to-Quality factors." },
    { id: "v043", term: "CtQ Factors", sub: "Critical to Quality", zh: "关键质量因素", cat: "GCP与法规基础", ex: "Quality assurance should focus on Critical-to-Quality factors." },
    { id: "v044", term: "Quality Tolerance Limit", sub: "QTL", zh: "质量容忍度限值", cat: "GCP与法规基础", ex: "Exceeding a predefined QTL triggers an immediate quality review." },
    { id: "v045", term: "Confidentiality / Privacy", sub: "GDPR / HIPAA", zh: "受试者隐私与保密性", cat: "GCP与法规基础", ex: "Subject identifiers must be redacted to protect patient privacy." },
    { id: "v046", term: "Declaration of Helsinki", sub: "Ethical Principle", zh: "赫尔辛基宣言（医学伦理基石）", cat: "GCP与法规基础", ex: "The study complies with GCP and the Declaration of Helsinki." },
    { id: "v047", term: "Applicable Regulations", sub: "Local Laws", zh: "适用法规（含当地法规）", cat: "GCP与法规基础", ex: "The trial must follow the protocol, GCP, and all applicable local regulations." },

    // 3. 临床运营与文档 (28)
    { id: "v048", term: "TMF / eTMF", sub: "Trial Master File", zh: "临床试验主文档 / 电子主文档", cat: "临床运营与文档", ex: "A TMF completeness review is scheduled prior to database lock." },
    { id: "v049", term: "ISF", sub: "Investigator Site File", zh: "研究者文件夹（研究中心侧）", cat: "临床运营与文档", ex: "Please verify that all IRB approvals are filed in the ISF." },
    { id: "v050", term: "Protocol Deviation", sub: "PD", zh: "方案偏离", cat: "临床运营与文档", ex: "All major protocol deviations must be documented and reported to the IRB." },
    { id: "v051", term: "Protocol Amendment", sub: "/əˈmendmənt/", zh: "方案修正案", cat: "临床运营与文档", ex: "Protocol Amendment 3 must be approved by the IRB before implementation." },
    { id: "v052", term: "ICF", sub: "Informed Consent Form", zh: "知情同意书", cat: "临床运营与文档", ex: "We verified that the latest IRB-approved ICF version was signed." },
    { id: "v053", term: "Re-consent", sub: "/ˌriːkənˈsent/", zh: "重新签署知情同意", cat: "临床运营与文档", ex: "Active subjects must be re-consented when new safety risks emerge." },
    { id: "v054", term: "SDV", sub: "Source Data Verification", zh: "原始数据核查", cat: "临床运营与文档", ex: "The CRA performed 100% SDV for primary efficacy endpoints." },
    { id: "v055", term: "SDR", sub: "Source Data Review", zh: "原始数据审阅（侧重流程与质量）", cat: "临床运营与文档", ex: "SDR focuses on verifying protocol compliance and clinical quality." },
    { id: "v056", term: "Source Document", sub: "Medical Chart / EMR", zh: "原始文件 / 原始病历", cat: "临床运营与文档", ex: "Source documents should be attributable, legible, and contemporaneous." },
    { id: "v057", term: "ALCOA+", sub: "Data Integrity", zh: "数据可靠性原则（可归因/清晰/同步/原始/准确等）", cat: "临床运营与文档", ex: "Electronic records must meet ALCOA+ criteria throughout the trial lifecycle." },
    { id: "v058", term: "CRF / eCRF", sub: "Case Report Form", zh: "病例报告表", cat: "临床运营与文档", ex: "Discrepancies between source notes and eCRF entries were identified." },
    { id: "v059", term: "EDC", sub: "Electronic Data Capture", zh: "电子数据采集系统", cat: "临床运营与文档", ex: "All eCRF queries in EDC must be resolved prior to database lock." },
    { id: "v060", term: "IP Accountability", sub: "Investigational Product", zh: "试验用药品计数与管理", cat: "临床运营与文档", ex: "IP accountability logs and temperature excursion records will be reviewed." },
    { id: "v061", term: "Temperature Excursion", sub: "/ɪkˈskɜːʃən/", zh: "温度超温/偏离记录（药房储运）", cat: "临床运营与文档", ex: "A temperature excursion occurred in the pharmacy fridge over the weekend." },
    { id: "v062", term: "Delegation Log", sub: "/ˌdelɪˈɡeɪʃən lɒɡ/", zh: "授权分工表", cat: "临床运营与文档", ex: "Please ensure the delegation log is signed and dated by the PI." },
    { id: "v063", term: "Training Log", sub: "/ˈtreɪnɪŋ lɒɡ/", zh: "培训记录表", cat: "临床运营与文档", ex: "Protocol amendment training logs were missing for two sub-investigators." },
    { id: "v064", term: "SOP", sub: "Standard Operating Proc.", zh: "标准操作规程", cat: "临床运营与文档", ex: "The process was not executed in accordance with the current SOP." },
    { id: "v065", term: "Audit Trail", sub: "/ˈɔːdɪt treɪl/", zh: "审计追踪（系统操作留痕）", cat: "临床运营与文档", ex: "We reviewed the EDC audit trail to verify the timing of data changes." },
    { id: "v066", term: "Database Lock", sub: "DBL", zh: "数据库锁库", cat: "临床运营与文档", ex: "All critical eTMF documents must be finalized prior to database lock." },
    { id: "v067", term: "MVR", sub: "Monitoring Visit Report", zh: "监查访视报告", cat: "临床运营与文档", ex: "Several MVRs were finalized beyond the 10-business-day SOP timeline." },
    { id: "v068", term: "SIV", sub: "Site Initiation Visit", zh: "中心启动访视", cat: "临床运营与文档", ex: "All site staff were trained on the protocol during the SIV." },
    { id: "v069", term: "COV", sub: "Close-Out Visit", zh: "中心关闭访视", cat: "临床运营与文档", ex: "Unused investigational products were returned prior to the COV." },
    { id: "v070", term: "CV & Medical License", sub: "Essential Docs", zh: "研究者简历与执业医师证", cat: "临床运营与文档", ex: "Updated CVs and valid medical licenses are required in the TMF." },
    { id: "v071", term: "Financial Disclosure Form", sub: "FDF", zh: "财务利益披露表", cat: "临床运营与文档", ex: "Signed Financial Disclosure Forms were verified for all listed investigators." },
    { id: "v072", term: "IB", sub: "Investigator's Brochure", zh: "研究者手册", cat: "临床运营与文档", ex: "The new version of the IB includes updated safety information." },
    { id: "v073", term: "Certified Copy", sub: "/ˈsɜːtɪfaɪd/", zh: "核证副本", cat: "临床运营与文档", ex: "Scanned paper charts must be verified as certified copies per SOP." },
    { id: "v074", term: "Note to File", sub: "NTF", zh: "情况说明文件（切忌滥用）", cat: "临床运营与文档", ex: "A Note to File explains the gap, but it cannot replace a proper CAPA." },
    { id: "v075", term: "CSR", sub: "Clinical Study Report", zh: "临床试验总结报告", cat: "临床运营与文档", ex: "QA performs a QC audit of the final CSR before regulatory submission." },

    // 4. 医学与药物警戒 (25)
    { id: "v076", term: "SAE", sub: "Serious Adverse Event", zh: "严重不良事件", cat: "医学与药物警戒", ex: "SAEs must be reported to the Sponsor within 24 hours of awareness." },
    { id: "v077", term: "SUSAR", sub: "Suspected Unexpected...", zh: "可疑且非预期严重不良反应", cat: "医学与药物警戒", ex: "Expedited reporting timelines for SUSARs were verified during the audit." },
    { id: "v078", term: "AE", sub: "Adverse Event", zh: "不良事件", cat: "医学与药物警戒", ex: "All adverse events must be assessed for causality and severity." },
    { id: "v079", term: "Causality Assessment", sub: "/kɔːˈzæləti/", zh: "相关性评估（是否与试验药相关）", cat: "医学与药物警戒", ex: "Only a qualified physician may perform the causality assessment." },
    { id: "v080", term: "Concomitant Medication", sub: "ConMeds", zh: "合并用药", cat: "医学与药物警戒", ex: "Prohibited concomitant medications were administered to Subject 102." },
    { id: "v081", term: "Eligibility Criteria", sub: "Inclusion / Exclusion", zh: "入选/排除标准（入排标准）", cat: "医学与药物警戒", ex: "Two subjects were enrolled without meeting all eligibility criteria." },
    { id: "v082", term: "Primary Endpoint", sub: "/ˈpraɪməri ˈendpɔɪnt/", zh: "主要终点（疗效指标）", cat: "医学与药物警戒", ex: "Accurate assessment of the primary endpoint is critical to data integrity." },
    { id: "v083", term: "Randomization & Blinding", sub: "/ˌrændəmaɪˈzeɪʃən/", zh: "随机化与设盲", cat: "医学与药物警戒", ex: "Unintentional unblinding could compromise the integrity of the trial." },
    { id: "v084", term: "Emergency Unblinding", sub: "Code Break", zh: "紧急破盲", cat: "医学与药物警戒", ex: "Emergency unblinding is permitted only when essential for subject safety." },
    { id: "v085", term: "Placebo", sub: "/pləˈsiːbəʊ/", zh: "安慰剂", cat: "医学与药物警戒", ex: "Subjects were randomized 1:1 to receive either active drug or placebo." },
    { id: "v086", term: "Screening Failure", sub: "Screen Fail", zh: "筛选失败", cat: "医学与药物警戒", ex: "Reasons for screening failures must be recorded in the screening log." },
    { id: "v087", term: "Baseline", sub: "/ˈbeɪslaɪn/", zh: "基线（给药前初始状态）", cat: "医学与药物警戒", ex: "Baseline lab values were compared against post-treatment assessments." },
    { id: "v088", term: "Medical History", sub: "MedHx", zh: "既往病史", cat: "医学与药物警戒", ex: "Relevant medical history was verified against the hospital EMR." },
    { id: "v089", term: "Vital Signs", sub: "BP / HR / Temp", zh: "生命体征（血压/心率/体温）", cat: "医学与药物警戒", ex: "Vital signs were collected pre-dose and 2 hours post-dose." },
    { id: "v090", term: "ECG", sub: "Electrocardiogram", zh: "心电图", cat: "医学与药物警戒", ex: "The PI signed and dated the ECG printout confirming clinical significance." },
    { id: "v091", term: "Clinically Significant", sub: "CS / NCS", zh: "有临床意义 / 无临床意义", cat: "医学与药物警戒", ex: "Abnormal lab results must be marked as CS or NCS by an investigator." },
    { id: "v092", term: "Dosage / Regimen", sub: "/ˈdəʊsɪdʒ / ˈredʒɪmən/", zh: "剂量 / 给药方案", cat: "医学与药物警戒", ex: "Any dose modification must strictly follow the protocol dosing table." },
    { id: "v093", term: "Withdrawal / Drop-out", sub: "Discontinuation", zh: "退出试验 / 脱落", cat: "医学与药物警戒", ex: "Subject 105 withdrew consent due to personal travel reasons." },
    { id: "v094", term: "Lost to Follow-up", sub: "LTFU", zh: "失访", cat: "医学与药物警戒", ex: "The site documented three phone attempts before marking the subject LTFU." },
    { id: "v095", term: "Safety Database Reconciliation", sub: "SAE Recon", zh: "安全性数据库核对", cat: "医学与药物警戒", ex: "Quarterly SAE reconciliation ensures zero discrepancies between PV and EDC." },
    { id: "v096", term: "DSMB / IDMC", sub: "Data Safety Monitoring", zh: "独立数据监查委员会", cat: "医学与药物警戒", ex: "The DSMB reviews unblinded safety data at predefined intervals." },
    { id: "v097", term: "DSUR", sub: "Dev. Safety Update Report", zh: "研发期间安全性更新报告", cat: "医学与药物警戒", ex: "Annual DSUR submissions were verified during the PV system audit." },
    { id: "v098", term: "PK / PD", sub: "Pharmacokinetics", zh: "药代动力学 / 药效学", cat: "医学与药物警戒", ex: "Exact blood draw timestamps are critical for PK sample analysis." },
    { id: "v099", term: "Central Laboratory", sub: "Central Lab", zh: "中心实验室", cat: "医学与药物警戒", ex: "Sample shipment logs to the central lab were reviewed for cold-chain compliance." },
    { id: "v100", term: "Medical Monitor", sub: "MM", zh: "医学监查员（医生背景）", cat: "医学与药物警戒", ex: "Protocol eligibility questions were escalated to the Medical Monitor." },

    // 5. 稽查发现与CAPA (22)
    { id: "v101", term: "Audit Finding / Observation", sub: "/ˈfaɪndɪŋ/", zh: "稽查发现 / 观察项", cat: "稽查发现与CAPA", ex: "Three major findings and two minor observations were noted in the report." },
    { id: "v102", term: "Critical Finding", sub: "/ˈkrɪtɪkəl/", zh: "严重发现（危及受试者安全或数据）", cat: "稽查发现与CAPA", ex: "A critical finding requires immediate escalation to senior management." },
    { id: "v103", term: "Major / Minor Finding", sub: "/ˈmeɪdʒər / ˈmaɪnər/", zh: "主要发现 / 次要发现", cat: "稽查发现与CAPA", ex: "The audit team classified the missing signatures as a minor finding." },
    { id: "v104", term: "CAPA", sub: "Corrective & Preventive", zh: "纠正和预防措施", cat: "稽查发现与CAPA", ex: "Please submit your CAPA plan within 30 calendar days of receiving the report." },
    { id: "v105", term: "Root Cause Analysis", sub: "RCA", zh: "根本原因分析", cat: "稽查发现与CAPA", ex: "The proposed CAPA does not adequately address the underlying root cause." },
    { id: "v106", term: "Immediate Containment", sub: "Correction", zh: "立即遏制措施 / 纠正", cat: "稽查发现与CAPA", ex: "Immediate containment was taken to quarantine affected study supplies." },
    { id: "v107", term: "Effectiveness Check", sub: "EC", zh: "CAPA 有效性验证", cat: "稽查发现与CAPA", ex: "An effectiveness check will be performed 90 days after implementation." },
    { id: "v108", term: "Closure Evidence", sub: "Objective Evidence", zh: "CAPA 关闭证据", cat: "稽查发现与CAPA", ex: "Please upload objective closure evidence before we can close the CAPA." },
    { id: "v109", term: "Escalation", sub: "/ˌeskəˈleɪʃən/", zh: "问题升级汇报", cat: "稽查发现与CAPA", ex: "Repeated overdue CAPAs will trigger our quality escalation process." },
    { id: "v110", term: "Non-Compliance", sub: "/ˌnɒnkəmˈplaɪəns/", zh: "不合规 / 违背规范", cat: "稽查发现与CAPA", ex: "Persistent non-compliance at the site may lead to site termination." },
    { id: "v111", term: "Serious Breach", sub: "EU/UK GCP Term", zh: "严重违背（需上报药监局）", cat: "稽查发现与CAPA", ex: "QA evaluated whether the systematic consent error constituted a serious breach." },
    { id: "v112", term: "Remediation", sub: "/rɪˌmiːdiˈeɪʃən/", zh: "整改 / 补救措施", cat: "稽查发现与CAPA", ex: "The CRO has initiated a comprehensive TMF remediation project." },
    { id: "v113", term: "Systemic Issue", sub: "/sɪˈstemɪk/", zh: "系统性问题（非偶发）", cat: "稽查发现与CAPA", ex: "Similar errors across four sites indicate a systemic issue in training." },
    { id: "v114", term: "Recurrence", sub: "/rɪˈkʌrəns/", zh: "再次发生", cat: "稽查发现与CAPA", ex: "Preventive actions are designed to eliminate the risk of recurrence." },
    { id: "v115", term: "Impact Assessment", sub: "Risk Assessment", zh: "影响评估", cat: "稽查发现与CAPA", ex: "A documented impact assessment is required for every major deviation." },
    { id: "v116", term: "Overdue CAPA", sub: "/ˌəʊvəˈdjuː/", zh: "逾期未闭环的 CAPA", cat: "稽查发现与CAPA", ex: "We review all overdue CAPAs during our monthly quality governance meeting." },
    { id: "v117", term: "Extension Request", sub: "With Justification", zh: "延期申请（需附理由）", cat: "稽查发现与CAPA", ex: "Any CAPA extension request must be approved by QA prior to the due date." },
    { id: "v118", term: "Trend Analysis", sub: "/trend/", zh: "趋势分析（跨项目质量趋势）", cat: "稽查发现与CAPA", ex: "Quarterly trend analysis helps identify recurring audit observations." },
    { id: "v119", term: "Quality Issue / Event", sub: "QI / QE", zh: "质量事件", cat: "稽查发现与CAPA", ex: "A Quality Event was opened to investigate the unblinding incident." },
    { id: "v120", term: "Preventive Control", sub: "/kənˈtrəʊl/", zh: "预防性控制手段（如系统校验/清单）", cat: "稽查发现与CAPA", ex: "Adding an automated EDC edit check serves as a strong preventive control." },
    { id: "v121", term: "Recommendation", sub: "Improvement Opportunity", zh: "改进建议（非合规缺陷）", cat: "稽查发现与CAPA", ex: "Unlike findings, recommendations do not mandate a formal CAPA." },
    { id: "v122", term: "Audit Report Issuance", sub: "/ˈɪʃuəns/", zh: "稽查报告签发", cat: "稽查发现与CAPA", ex: "CAPA responses are due 30 days from audit report issuance." },

    // 6. 邮件与会议高频词 (20)
    { id: "v123", term: "Align on", sub: "/əˈlaɪn ɒn/", zh: "就……达成一致", cat: "邮件与会议高频词", ex: "I would like to schedule a brief call to align on the Q4 audit schedule." },
    { id: "v124", term: "Walk through", sub: "/wɔːk θruː/", zh: "逐项过一遍 / 详细讲解", cat: "邮件与会议高频词", ex: "Let's walk through the audit agenda item by item." },
    { id: "v125", term: "Follow up on", sub: "/ˈfɒləʊ ʌp/", zh: "跟进某事", cat: "邮件与会议高频词", ex: "I am writing to follow up on the overdue CAPA responses." },
    { id: "v126", term: "Substantiate", sub: "/səbˈstænʃieɪt/", zh: "提供证据证实", cat: "邮件与会议高频词", ex: "Could you provide documentation to substantiate the training completion?" },
    { id: "v127", term: "Reconcile", sub: "/ˈrekənsaɪl/", zh: "核对一致（如数据与源文件核对）", cat: "邮件与会议高频词", ex: "The SAE database needs to be reconciled with the clinical database." },
    { id: "v128", term: "Mitigate", sub: "/ˈmɪtɪɡeɪt/", zh: "降低 / 缓解（风险）", cat: "邮件与会议高频词", ex: "What controls are in place to mitigate the risk of recurrence?" },
    { id: "v129", term: "Tentative", sub: "/ˈtentətɪv/", zh: "暂定的（常用于排期）", cat: "邮件与会议高频词", ex: "Here are our tentative dates for the investigator site audit." },
    { id: "v130", term: "Expedite", sub: "/ˈekspədaɪt/", zh: "加急处理", cat: "邮件与会议高频词", ex: "Could you please expedite the review of this critical finding?" },
    { id: "v131", term: "Discrepancy", sub: "/dɪˈskrepənsi/", zh: "差异 / 不一致", cat: "邮件与会议高频词", ex: "We noticed a date discrepancy between the ICF and the medical chart." },
    { id: "v132", term: "Action Item", sub: "/ˈækʃən ˈaɪtəm/", zh: "待办事项", cat: "邮件与会议高频词", ex: "Let's recap the key action items and owners before we wrap up." },
    { id: "v133", term: "Clarify", sub: "/ˈklærəfaɪ/", zh: "澄清 / 说明清楚", cat: "邮件与会议高频词", ex: "Could you please clarify the reporting timeline for this deviation?" },
    { id: "v134", term: "Flag (an issue)", sub: "/flæɡ/", zh: "标出 / 提前预警某个风险", cat: "邮件与会议高频词", ex: "Please flag any potential blockers during our weekly readiness call." },
    { id: "v135", term: "Turnaround Time", sub: "TAT", zh: "周转时间 / 响应耗时", cat: "邮件与会议高频词", ex: "Thank you for the quick turnaround on our pre-audit document request." },
    { id: "v136", term: "On the same page", sub: "Idiom", zh: "达成共识 / 理解一致", cat: "邮件与会议高频词", ex: "Just to make sure we're on the same page, the opening meeting starts at 9 AM." },
    { id: "v137", term: "Loop in", sub: "CC / Include", zh: "拉入讨论 / 抄送某人", cat: "邮件与会议高频词", ex: "I'm looping in our Lead Auditor so she stays updated on the schedule." },
    { id: "v138", term: "Wrap up", sub: "Summarize", zh: "结束会议 / 收尾总结", cat: "邮件与会议高频词", ex: "To wrap up, I will circulate the meeting minutes by tomorrow noon." },
    { id: "v139", term: "Circulate", sub: "/ˈsɜːkjəleɪt/", zh: "传阅 / 群发给大家", cat: "邮件与会议高频词", ex: "Please circulate the revised agenda to all site interviewees." },
    { id: "v140", term: "Pending", sub: "/ˈpendɪŋ/", zh: "待处理的 / 尚未完成的", cat: "邮件与会议高频词", ex: "There are still two pending queries in the CAPA tracker." },
    { id: "v141", term: "Prior to", sub: "Formal for Before", zh: "在……之前（正式书面）", cat: "邮件与会议高频词", ex: "IRB approval must be documented prior to any study-specific procedure." },
    { id: "v142", term: "In accordance with", sub: "Formal Phrase", zh: "依照 / 符合（法规或 SOP）", cat: "邮件与会议高频词", ex: "The audit was performed in accordance with ICH-GCP guidelines." },

    // 7. 出差与日常社交 (18)
    { id: "v143", term: "Put a face to the name", sub: "Small Talk", zh: "见到真人（把名字和人对上号）", cat: "出差与日常社交", ex: "It's wonderful to finally put a face to the name after all our emails!" },
    { id: "v144", term: "Jet lag", sub: "/ˈdʒet læɡ/", zh: "时差反应", cat: "出差与日常社交", ex: "I'm still adjusting to the jet lag after the long-haul flight." },
    { id: "v145", term: "Itinerary", sub: "/aɪˈtɪnərəri/", zh: "行程单（航班/酒店）", cat: "出差与日常社交", ex: "I will share my travel itinerary once the flight is ticketed." },
    { id: "v146", term: "Expense Report / Receipt", sub: "Reimbursement", zh: "报销单 / 发票收据", cat: "出差与日常社交", ex: "Could I please get an itemized receipt for my company expense report?" },
    { id: "v147", term: "Hospitality", sub: "/ˌhɒspɪˈtæləti/", zh: "热情款待 / 接待", cat: "出差与日常社交", ex: "Thank you for your warm hospitality during our on-site audit." },
    { id: "v148", term: "Dietary Restriction", sub: "Allergy", zh: "饮食禁忌 / 过敏", cat: "出差与日常社交", ex: "Do you have any dietary restrictions before we order working lunch?" },
    { id: "v149", term: "Authentic", sub: "/ɔːˈθentɪk/", zh: "地道的 / 正宗的（菜肴/体验）", cat: "出差与日常社交", ex: "I'd love to try some authentic local cuisine while I'm in town." },
    { id: "v150", term: "Split the bill", sub: "Go Dutch", zh: "分开买单 / AA 制", cat: "出差与日常社交", ex: "Excuse me, could we split the bill by two?" },
    { id: "v151", term: "Catch up", sub: "/kætʃ ʌp/", zh: "叙旧 / 聊聊近况", cat: "出差与日常社交", ex: "It was great catching up with you over coffee during the break." },
    { id: "v152", term: "Commute", sub: "/kəˈmjuːt/", zh: "通勤", cat: "出差与日常社交", ex: "How long is your daily commute to the hospital?" },
    { id: "v153", term: "Time difference", sub: "Time zone", zh: "时差", cat: "出差与日常社交", ex: "Apologies for the late message with the 12-hour time difference." },
    { id: "v154", term: "Coffee break / Refreshments", sub: "Tea break", zh: "茶歇 / 茶点", cat: "出差与日常社交", ex: "Let's take a quick 15-minute coffee break before the next interview." },
    { id: "v155", term: "Layover / Connecting flight", sub: "Travel", zh: "转机停留 / 联程航班", cat: "出差与日常社交", ex: "I have a two-hour layover in Frankfurt before flying to Boston." },
    { id: "v156", term: "Check-in / Check-out", sub: "Hotel & Airport", zh: "办理入住/值机 · 退房", cat: "出差与日常社交", ex: "Is it possible to request a late check-out on Thursday?" },
    { id: "v157", term: "Safe travels", sub: "Farewell", zh: "旅途平安 / 一路顺风", cat: "出差与日常社交", ex: "Thank you for visiting our site—safe travels back home!" },
    { id: "v158", term: "Touch base", sub: "Informal", zh: "简单联系 / 碰个头", cat: "出差与日常社交", ex: "Let's touch base next Monday once you're back from vacation." },
    { id: "v159", term: "Out of office", sub: "OOO", zh: "不在办公室 / 休假中", cat: "出差与日常社交", ex: "I will be out of office next week with limited access to email." },
    { id: "v160", term: "No rush", sub: "Polite Phrase", zh: "不着急（跨时区体谅对方）", cat: "出差与日常社交", ex: "No rush to reply tonight—whenever you're back online tomorrow is fine." }
  ],

  templates: [
    {
      id: "t1", cat: "检查与稽查计划", title: "发送年度/项目稽查计划草案并征求意见",
      tip: "结论先行 + 清晰列出范围与时间窗 + 给出明确反馈截止日期与时区。",
      subject: "Draft [Year / Study ID] Clinical Audit Plan – Request for Review & Alignment",
      body: `Hi [Name / Team],

I hope this email finds you well.

As part of our QA oversight for [Study ID / Program Name], please find attached the draft [Annual / Study-Specific] Audit Plan for your review.

Key highlights of the proposed plan:
- Planned Audits: [e.g., 2 Investigator Site Audits, 1 CRO Oversight Audit, 1 eTMF Review]
- Target Timeline: [e.g., Q2 – Q3 2026]
- Selection Criteria: Based on enrollment volume, protocol deviation trends, and risk assessment.

Could you please review the proposed scope and timeline and share any comments or potential scheduling conflicts by [Date, Time Zone, e.g., Friday, May 15 at 5:00 PM CST]?

If needed, I would be happy to set up a brief 30-minute call next week to align on the details.

Best regards,
[Your Name]
Clinical Quality Assurance`
    },
    {
      id: "t2", cat: "检查与稽查计划", title: "发出正式稽查通知函 & 协商排期（Audit Notification）",
      tip: "给 2 个备选日期（Tentative Dates）能大幅减少来回邮件次数。",
      subject: "Audit Notification & Tentative Dates: [Study ID] – [Site / Vendor Name]",
      body: `Dear [PI / Site Coordinator / Vendor PM],

We are writing to inform you that a routine [On-site / Remote / Hybrid] GCP Audit has been planned for [Study ID] at [Site / Vendor Name].

Proposed Audit Details:
- Tentative Dates: [Option 1: Date A–B] or [Option 2: Date C–D]
- Audit Team: [Lead Auditor Name] (Lead Auditor), [Co-Auditor Name] (Co-Auditor)
- Audit Scope: Informed Consent process, Source Data Verification (SDV), IP accountability, Regulatory Binder/ISF, and Protocol compliance.

Could you please confirm your availability for either of the proposed date options by [Date]? Once confirmed, we will share the detailed Audit Agenda and Pre-Audit Document Request list.

Thank you in advance for your cooperation and support.

Kind regards,
[Your Name]`
    },
    {
      id: "t3", cat: "检查与稽查计划", title: "发送稽查日程表 & 协调后勤（Audit Agenda & Logistics）",
      tip: "提前锁定 eTMF/EDC 只读权限和关键访谈人（PI/CRC/药师）档期。",
      subject: "Confirmed Audit Agenda & Logistics – [Study ID] ([Dates])",
      body: `Hi [Name],

Thank you for confirming the audit dates. Please find attached the Audit Agenda for our upcoming [On-site / Remote] audit on [Dates].

To ensure a smooth audit, could you please assist with the following logistics prior to [Date]:
1. System Access: Read-only access to [eTMF / EDC / EMR] for the audit team.
2. Pre-Audit Documents: Upload the current Delegation Log, Training Logs, and Site SOP list to [Portal/Folder Link].
3. Key Interviews: Please confirm the availability of the [PI / Study Coordinator / Pharmacist] for the scheduled interview slots.

Please let me know if any timing adjustments are needed on the agenda—we are happy to be flexible around patient visits.

Best regards,
[Your Name]`
    },
    {
      id: "t4", cat: "稽查报告与CAPA", title: "发送稽查报告并要求提交 CAPA",
      tip: "先感谢对方配合，再简洁汇总发现项数量与 CAPA 截止日。",
      subject: "Audit Report Issued – [Study ID] [Site/Vendor Name] (CAPA Due: [Date])",
      body: `Dear [Name],

Thank you and your team for the cooperation and hospitality during the recent GCP audit conducted on [Dates].

Attached please find the formal Audit Report for your review. In summary, the audit identified [X] Major and [Y] Minor findings.

Next Steps:
- Please review the observations and submit your Root Cause Analysis (RCA) and CAPA Plan (including responsible owners and target completion dates) using the attached CAPA tracker.
- Target Submission Due Date: [Date, e.g., within 30 calendar days].

Should you have any questions or wish to clarify any specific finding, please feel free to reach out—we can arrange a brief walkthrough call.

Best regards,
[Your Name]`
    },
    {
      id: "t5", cat: "稽查报告与CAPA", title: "礼貌退回/要求深化不够充分的 CAPA（高频难点）",
      tip: "三明治沟通法：先肯定按时提交，再逐条客观指出 RCA/预防措施缺口，最后提供短会协助。",
      subject: "Feedback on Proposed CAPA Plan – [Study ID] Finding #[X]",
      body: `Hi [Name],

Thank you for submitting the CAPA plan on time. We have reviewed the proposed actions and appreciate your team's prompt effort.

Most items look acceptable; however, we have a few comments on Finding #[X] before we can approve and close the plan:
- Root Cause: The current statement focuses mainly on "human error." Could you dig deeper to identify any systemic or process gaps (e.g., lack of a verification checklist or unclear SOP step)?
- Preventive Action: Retraining alone may not be sufficient to prevent recurrence. Could you consider adding a preventive control, such as a periodic QC check?
- Target Timeline: Could we aim for an earlier completion date for the corrective action given the impact on data integrity?

Please share the revised CAPA tracker by [Date]. Happy to jump on a quick 15-minute call if it helps clarify our expectations.

Best regards,
[Your Name]`
    },
    {
      id: "t6", cat: "稽查报告与CAPA", title: "礼貌催促逾期 CAPA / 温和升级（Gentle Reminder）",
      tip: "给对方留台阶（询问是否遇到卡点或需要带理由的延期），同时守住 QA 记录底线。",
      subject: "Gentle Reminder: Overdue CAPA Response / Evidence – [Study ID]",
      body: `Hi [Name],

I hope your week is going well.

I am writing to gently follow up on the [CAPA plan / CAPA closure evidence] for [Study ID – Finding #X], which was due on [Original Date].

As we need to keep our QA tracker current for upcoming [milestone / inspection readiness], could you please provide an update on the status and let us know when we can expect the submission?

If you are facing any blockers or need a brief extension with justification, please let me know by [Date] so we can document it accordingly.

Thank you for your attention to this matter.

Best regards,
[Your Name]`
    },
    {
      id: "t7", cat: "跨国协作与核查", title: "询问重大方案偏离（Protocol Deviation）与影响评估",
      tip: "用编号列出 3 个核心合规问题（伦理上报、影响评估、预防措施），方便对方逐条回复。",
      subject: "QA Inquiry: Major Protocol Deviation – [Study ID] Subject [XXX]",
      body: `Hi [CRA / Study Manager Name],

During our routine [eTMF / PD log] review for [Study ID], we noted a major protocol deviation regarding [briefly describe, e.g., missed primary endpoint assessment / informed consent version].

Could you please clarify the following points?
1. Has this deviation been reported to the IRB/IEC in accordance with local requirements?
2. Has an impact assessment on subject safety and data integrity been documented?
3. What actions have been taken to prevent similar deviations across other subjects?

Appreciate your quick update by [Date].

Best regards,
[Your Name]`
    },
    {
      id: "t8", cat: "跨国协作与核查", title: "协调药政核查准备计划（Inspection Readiness Plan）",
      tip: "明确未来两周的 Top 3 优先事项（eTMF QC / Storyboard / 模拟问答）。",
      subject: "[FDA / EMA] Inspection Readiness Plan & Mock Interview Schedule – [Study ID]",
      body: `Dear Team,

In preparation for the upcoming [FDA BIMO / EMA GCP] inspection for [Study ID], please find attached our Inspection Readiness Plan and key preparation milestones.

Immediate Priorities (Next 2 Weeks):
- eTMF QC: Complete final completeness check and resolve open queries by [Date].
- Storyboard & Key Metrics: Finalize study overview slides and major PD summary by [Date].
- Mock Q&A Sessions: We will schedule two 45-minute mock inspection sessions for key SMEs (Subject Matter Experts). Calendar invites will follow shortly.

Please review your assigned action items in the tracker and flag any potential risks during our weekly readiness call.

Best regards,
[Your Name]`
    }
  ],

  aiPrompts: [
    {
      id: "p1", tag: "检查计划沟通", title: "场景 1：稽查计划与日程排期冲突演练（5 分钟）",
      desc: "适合直接粘贴到豆包/ChatGPT 语音模式，演练与国外 CRO 沟通 Site Audit Plan 与日程调整。",
      prompt: `请你扮演一位欧美跨国 CRO 的项目经理（Study Manager），我是一名来自申办方的药物临床试验 QA（Clinical QA，非 GMP 生产 QA）。
现在我们正在开一个 5 分钟的简短英文语音会，目的是对齐下个季度的 Site Audit Plan（研究中心稽查计划）和 Audit Agenda（日程）。
请遵循以下规则：
1. 你用自然、稍微放慢一点的职场英文跟我对话，每次只说 2-3 句话，方便我接话。
2. 过程中请自然地提出 1 个小冲突（比如 PI 那天有门诊，需要调整访谈时间，或希望把现场稽查改成混合模式）。
3. 如果我表达卡壳或用词不够地道，先继续自然回应，等我说“结束复盘”后，再用中文帮我纠正 3 个最值得改进的表达和词汇。
现在请你先打招呼并开场。`
    },
    {
      id: "p2", tag: "CAPA 博弈", title: "场景 2：Audit Finding & CAPA 温和博弈演练",
      desc: "练习礼貌地挑战“human error + retraining”这类敷衍型 CAPA，引导对方挖出根本原因。",
      prompt: `请你扮演一家国外临床试验研究中心的 Study Coordinator（研究协调员），我是 Clinical QA。
我们刚发出了 Site Audit Report，你提交的 CAPA 计划里把“受试者未签最新版 ICF”的根因简单写成了“human error（人为失误）”，措施只写了“retraining（重新培训）”。
现在请你用英文跟我开一个 5 分钟的沟通会，试着为你的 CAPA 辩解，但态度礼貌。我需要用礼貌但专业的 GCP 英文引导你挖出深层原因并补充预防措施。
规则：每次你说 2 句话左右，语速适中；等我说“结束复盘”后，用中文点评我的表达，给我更地道的替换句。现在开始！`
    },
    {
      id: "p3", tag: "药政核查", title: "场景 3：FDA / EMA 药政核查官模拟问答",
      desc: "针对 eTMF、Protocol Deviation、CAPA 闭环进行 4 轮模拟核查提问，训练“绝不瞎猜”的核查应答习惯。",
      prompt: `请你扮演一位专业但严谨的 FDA BIMO 核查官（Inspector），我是申办方的 Clinical QA。
请针对临床试验的 eTMF 管理、Protocol Deviation 追踪、或者 CAPA 闭环流程，向我提 4 个典型的核查问题（一次只问 1 个，等我回答完再追问或换下一个）。
我的英语在六级以下一点，请用清晰标准的英文提问。每次我回答后，先继续扮演核查官，等全部 4 题结束我说“点评”时，从“GCP 核查应答技巧”和“英文表达地道度”两个维度给我中文建议。请开始第一题。`
    },
    {
      id: "p4", tag: "日常与差旅", title: "场景 4：海外出差茶歇 Small Talk（轻松破冰）",
      desc: "下班很累但想保持开口手感时用！5 分钟轻松聊航班、美食、时差、周末安排。",
      prompt: `请你扮演我在国外出差时刚见面的欧美同事（CRA 或 QA 同行），我们在会议前的茶歇时间边喝咖啡边聊 5 分钟日常话题（如航班、时差、当地美食、周末计划、工作之余的爱好）。
请用简单、轻松、日常的英语聊天，每次不超过 2 句话，帮我练出轻松开口的感觉。最后如果我说“总结”，请列出 5 个刚才对话中我可以用得上的地道口语短语。现在请打招呼吧！`
    }
  ],

  podcasts: [
    { level: "Level 1 · 基础脱敏", title: "BBC Learning English – 6 Minute English / English at Work", desc: "每集仅 6 分钟，职场开会/邮件/礼貌沟通全覆盖，语速清晰，早通勤听一集无压力。", url: "https://www.bbc.co.uk/learningenglish/" },
    { level: "Level 1 · 日常社交", title: "All Ears English Podcast", desc: "两位美式女主播聊地道日常沟通、Small Talk 与职场礼貌表达，氛围轻松。", url: "https://www.allearsenglish.com/" },
    { level: "Level 2 · 临床行业", title: "The Clinical Trial Podcast", desc: "专注临床试验行业，采访 CRA、QA、Sponsor、PI，覆盖稽查、TMF、项目协作等真实话题。", url: "https://www.theclinicaltrialpodcast.com/" },
    { level: "Level 2 · 行业标准", title: "ACRP Clinical Research Resources", desc: "临床研究专业协会（ACRP）音频与访谈，大量高频 GCP、Audit、Site Management 真实表达。", url: "https://acrpnet.org/" }
  ]
};
