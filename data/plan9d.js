window.REVIEW_DATA = window.REVIEW_DATA || {};

window.REVIEW_DATA.PLAN_9D = [
  {
    day: 1,
    date: "2026-12-07",
    title: "概念打底 + 电路物理建模（RC / RLC / 混联 RLC）",
    tag: "主攻第 1–2 章",
    summary: "今天先把基本概念摸透，再拿下 4 道电路建模大题（尤其是期末提纲第 2 页配图的混联 RLC）。",
    tasks: [
      { id: "D1-1", text: "看 B 站 P2–P8 + P15（1.5x 倍速约 1.5 小时，打通概念与电路建模方法）", linkTab: "bilibili", targetP: 2 },
      { id: "D1-2", text: "闭卷手推 P01（RC）、P02（RLC 串联）微分方程与传递函数", linkTab: "problems", targetProblem: "P01" },
      { id: "D1-3", text: "重点突破 P03（教材 2.3 RC 并联）与 P04（补充 A 混联 RLC，必会复阻抗分压）", linkTab: "problems", targetProblem: "P04" }
    ]
  },
  {
    day: 2,
    date: "2026-12-08",
    title: "方框图等效化简 + 梅森增益公式（跳过考研困难版）",
    tag: "主攻第 2 章化简",
    summary: "把取样点移动、正反馈符号与梅森回路余因子练到不丢负号、不漏回路。",
    tasks: [
      { id: "D2-1", text: "看 B 站 P9–P11 + P13（跳过 P12/P14 困难版，约 55 分钟）", linkTab: "bilibili", targetP: 9 },
      { id: "D2-2", text: "精做 P05（Ex03 梅森）与 P06（Ex04 含正反馈多回路），两法结果互相验算", linkTab: "problems", targetProblem: "P05" },
      { id: "D2-3", text: "啃下 P07（教材 2.12，5 回路防漏）与 P08（E2.5 汽车制动双输出耦合）", linkTab: "problems", targetProblem: "P07" }
    ]
  },
  {
    day: 3,
    date: "2026-12-09",
    title: "劳斯稳定判据 + 典型二阶系统动态性能指标",
    tag: "主攻第 3 章（上）",
    summary: "牢记二阶系统 4 个核心指标公式与 2%/5% 调节时间区别，搞定作业 2 前两题。",
    tasks: [
      { id: "D3-1", text: "看 B 站 P16、P18、P21–P23（跳过 P17 复杂手算反变换，约 1.2 小时）", linkTab: "bilibili", targetP: 18 },
      { id: "D3-2", text: "完成 P09（作业 2 题 1：0<K<8）及提纲例 s³+10s²+2s+30=0 符号变化检验", linkTab: "problems", targetProblem: "P09" },
      { id: "D3-3", text: "完成 P10（作业 2 题 2：测速内反馈求 K₁, K₂, P.O., Tₛ）与提纲例 G=4/[s(s+1)]", linkTab: "problems", targetProblem: "P10" }
    ]
  },
  {
    day: 4,
    date: "2026-12-10",
    title: "稳态误差分析 + ISEC 36 组核心词第一轮",
    tag: "主攻第 3 章（下）",
    summary: "养成“先劳斯判稳、再看型别、后算 Kp/Kv/Ka”习惯，认清 r(t)=t² 的 2 倍陷阱。",
    tasks: [
      { id: "D4-1", text: "看 B 站 P24–P25（稳态误差一般方法与静态误差系数法，约 35 分钟）", linkTab: "bilibili", targetP: 24 },
      { id: "D4-2", text: "完成 P11（作业 2 题 3）与 P12（作业 2 题 4：先劳斯判稳 + t² 系数区分）", linkTab: "problems", targetProblem: "P12" },
      { id: "D4-3", text: "在「36词闪卡」刷完第一轮英中对照（重点标出难拼词如 Routh-Hurwitz）", linkTab: "vocab" }
    ]
  },
  {
    day: 5,
    date: "2026-12-11",
    title: "频域基础 + Bode 图绘制与由图反求传函",
    tag: "主攻第 5 章 Bode",
    summary: "第 4 章根轨迹跳过省 2 小时！今天集中拿下 Bode 图正画与反推两道高频大题。",
    tasks: [
      { id: "D5-1", text: "看 B 站 P32、P36、P37、P38（跳过 P26–P31 根轨迹，约 1.5 小时）", linkTab: "bilibili", targetP: 36 },
      { id: "D5-2", text: "在纸上手绘 P13（作业 3 题 1 Bode 图：40 dB、拐点 1 & 100、−90° 中心点）", linkTab: "problems", targetProblem: "P13" },
      { id: "D5-3", text: "练透 P14（作业 3 题 2：由 Bode 渐近线反求 12.5/[s(1+0.5s)]）", linkTab: "problems", targetProblem: "P14" }
    ]
  },
  {
    day: 6,
    date: "2026-12-12",
    title: "Nyquist 曲线与判稳 + 稳定裕度（γ, h）几何意义",
    tag: "主攻第 5 章 Nyquist",
    summary: "练熟尾 1 型改写、起点/终点/虚轴交点求解以及 Z = P + N 完整书写格式。",
    tasks: [
      { id: "D6-1", text: "看 B 站 P33、P35（常规 Nyquist 图与判据应用，跳过 P34 特殊情形，约 45 分钟）", linkTab: "bilibili", targetP: 33 },
      { id: "D6-2", text: "闭卷完成 P15（作业 3 题 3：起点 1.25、过虚轴 −j0.393、Z=P+N=0）", linkTab: "problems", targetProblem: "P15" },
      { id: "D6-3", text: "复核考纲模块 1 & 6 中的稳定裕度公式 γ、h 与勘误点（ωc vs ωn）", linkTab: "syllabus" }
    ]
  },
  {
    day: 7,
    date: "2026-12-13",
    title: "★ 最后 2 节课新课件增量吸收 + 第 6 章概念防盲 ★",
    tag: "增量同步日",
    summary: "把最后两节课的新课件发给我更新到本站！若第 6 章不考计算则 30 分钟过一遍 PID/超前滞后概念防盲即可。",
    tasks: [
      { id: "D7-1", text: "把群里新发的最后 2 节课课件发给 AI，更新新增例题/重点到本复习站", linkTab: "syllabus" },
      { id: "D7-2", text: "阅读「考纲与公式」底部第 6 章校正概念防盲折页（P/I/D、超前、滞后、综合法）", linkTab: "syllabus" },
      { id: "D7-3", text: "二刷前 6 天标记在「错题/未掌握」列表里的全部题目", linkTab: "problems" }
    ]
  },
  {
    day: 8,
    date: "2026-12-14",
    title: "全英文题干限时模考（90 分钟二刷 15 道原题）",
    tag: "实战模考",
    summary: "不看中文翻译也不展开解答，直接读英文原题干限时演练，模拟 ISEC 考场节奏。",
    tasks: [
      { id: "D8-1", text: "遮住步骤解析，按模块从 P01 刷到 P15，重点看自己是否读得懂英文题干指令", linkTab: "problems" },
      { id: "D8-2", text: "用「36 词拼写自测模式」过关核心英文词拼写（Routh-Hurwitz, Mason's gain formula, overshoot 等）", linkTab: "vocab" }
    ]
  },
  {
    day: 9,
    date: "2026-12-15",
    title: "考前最后 24 小时：公式速览 + 概念判断清零",
    tag: "考前定心",
    summary: "不再啃偏题难题，只看错题本、提纲第 1 页 8 条填空判断要点、所有适用条件与易错红线。",
    tasks: [
      { id: "D9-1", text: "通读「考纲与公式」6 大模块的物理本质、适用条件与避坑红线", linkTab: "syllabus" },
      { id: "D9-2", text: "清零「36 词闪卡」中仍未掌握的词条，确认单位与符号（rad/s, %, s, dB, °）", linkTab: "vocab" },
      { id: "D9-3", text: "备好直尺、半对数绘图手感、科学计算器（弧度制与角度制切换留意！）早点休息", linkTab: "plan" }
    ]
  }
];
