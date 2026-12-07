window.REVIEW_DATA = window.REVIEW_DATA || {};

window.REVIEW_DATA.PROBLEMS = [
  {
    id: "P01",
    code: "Ex 01",
    module: "建模",
    source: "12/01 习题课 P3–P4",
    priority: "高频基础",
    titleZh: "一阶 RC 串联无源网络建模",
    promptEn: "Given input u_i(t) and output u_o(t), obtain the transfer function of the RC circuit under zero initial conditions.",
    promptZh: "已知如图所示一阶 RC 电路，输入为电压 u_i(t)，输出为电容两端电压 u_o(t)，求系统的微分方程与传递函数。",
    diagramId: "p01_rc",
    hint: "先对输入回路列写 KVL 电压方程，结合电容元件电流关系 i = C du_o/dt 消去电流 i，最后在零初始条件下做拉氏变换。",
    steps: [
      "① 列写物理方程：由 KVL 得 u_i(t) = R i(t) + u_o(t)；电容伏安关系 i(t) = C (du_o/dt)。",
      "② 消去中间变量 i(t)：代入得一阶常系数微分方程 RC (du_o/dt) + u_o(t) = u_i(t)。",
      "③ 零初始条件下拉普拉斯变换：(RCs + 1) U_o(s) = U_i(s)。"
    ],
    finalAnswer: "G(s) = U_o(s) / U_i(s) = 1 / (RCs + 1)",
    pitfalls: "传递函数分母最高次为 s^1（一阶惯性环节）；务必标明“零初始条件”，且不要误把电流 i 当成输出。",
    relatedBilibili: [7, 8, 15]
  },
  {
    id: "P02",
    code: "Ex 02",
    module: "建模",
    source: "12/01 习题课 P5–P6",
    priority: "高频必会",
    titleZh: "二阶 RLC 串联电路建模",
    promptEn: "Obtain the differential equation and transfer function of the series RLC circuit. List the main modeling steps.",
    promptZh: "求图示 RLC 串联电路（元件 R₁, L, C，输出取电容电压 u_o(t)）的微分方程与传递函数，并列出主要建模步骤。",
    diagramId: "p02_rlc",
    hint: "比 Ex01 多了一个储能元件电感 L，KVL 中增加 L(di/dt) 项，同样用 i = C du_o/dt 消去 i。",
    steps: [
      "① 列写 KVL 与电容关系：u_i(t) = R₁ i(t) + L (di/dt) + u_o(t)，且 i(t) = C (du_o/dt)。",
      "② 消去电流 i(t)：di/dt = C (d²u_o/dt²)，代入得 LC (d²u_o/dt²) + R₁C (du_o/dt) + u_o(t) = u_i(t)。",
      "③ 零初始条件拉氏变换：(LC s² + R₁C s + 1) U_o(s) = U_i(s)。"
    ],
    finalAnswer: "G(s) = U_o(s) / U_i(s) = 1 / (LC s² + R₁C s + 1)",
    pitfalls: "两个独立储能元件（L 和 C）对应二阶微分方程（分母最高次 s²）；若用复阻抗分压法 G(s) = (1/sC) / (R₁ + sL + 1/sC) 也能立即互验。",
    relatedBilibili: [7, 15]
  },
  {
    id: "P03",
    code: "教材 2.3",
    module: "建模",
    source: "12/01 习题课 P7–P8",
    priority: "高频必会",
    titleZh: "RC 并联网络（超前滤波型）支路电流法建模",
    promptEn: "Derive the differential equation and determine the transfer function U_o(s)/U_i(s) for the parallel RC network.",
    promptZh: "如图由 R₁ 与 C 并联后串联下拉电阻 R₂ 构成的无源网络，推导出输入 u_i(t) 与输出 u_o(t) 的微分方程及传递函数。",
    diagramId: "p03_rc_parallel",
    hint: "注意电容 C 两端电压是 u_i − u_o（而非 u_o）！设 R₁ 支路电流 i₁、C 支路电流 i₂、R₂ 支路电流 i，列写 KCL 与各支路电压关系。",
    steps: [
      "① 列写四个基本方程（零初始电容电压）：i₁ + i₂ = i；i₁R₁ = (1/C)∫i₂ dt（即 C(du_c/dt)=i₂）；iR₂ = u_o；i₁R₁ + u_o = u_i。",
      "② 消去中间电流变量：由 u_c = u_i - u_o，得 i₁ = (u_i - u_o)/R₁，i₂ = C d(u_i - u_o)/dt，代入 (i₁+i₂)R₂ = u_o 并整理。",
      "③ 整理微分方程：C(du_o/dt) + (1/R₁ + 1/R₂) u_o = u_i/R₁ + C(du_i/dt)。",
      "④ 零初始拉氏变换（或复阻抗分压 Z₁ = R₁∥(1/sC) = R₁/(R₁Cs+1)，U_o/U_i = R₂/(Z₁+R₂)）：化简得结果。"
    ],
    finalAnswer: "G(s) = U_o(s) / U_i(s) = (R₁R₂Cs + R₂) / (R₁R₂Cs + R₁ + R₂)",
    pitfalls: "极易错把电容电压当成 u_o；同时注意微分方程右边带有输入导数项 C(du_i/dt)，对应传递函数分子出现零点。",
    relatedBilibili: [15]
  },
  {
    id: "P04",
    code: "补充 A",
    module: "建模",
    source: "★期末提纲 P2 原图 + 习题课 P10–P11",
    priority: "重中之重",
    titleZh: "混联 RLC 电路复阻抗分压建模",
    promptEn: "Obtain the transfer function U_o(s)/U_i(s) for the series-parallel RLC circuit (R₁ and C in series, followed by L in parallel with R₂).",
    promptZh: "如图所示混联 RLC 电路（R₁ 与 C 串联后，输出端并联 L 与 R₂），求传递函数 U_o(s)/U_i(s)。（注：该电路原图直接出现在期末复习提纲第 2 页！）",
    diagramId: "p04_rlc_mixed",
    hint: "把右边并联的电感 L 和电阻 R₂ 先合成为等效复阻抗 Zₚ，再用复阻抗串联分压一步求传递函数，最后上下同乘消去分母里的分数！",
    steps: [
      "① 求并联支路等效复阻抗 Zₚ：L 与 R₂ 并联，Zₚ = (R₂ · sL) / (R₂ + sL)。",
      "② 列写串联总阻抗与分压公式：左半支路串联阻抗 Z₁ = R₁ + 1/(sC)，故 G(s) = Zₚ / [R₁ + 1/(sC) + Zₚ]。",
      "③ 代入并上下同乘 sC(R₂ + sL) 化简：分子为 R₂ L C s²；分母 = (R₁sC + 1)(R₂ + sL) + R₂ L C s² = LC(R₁+R₂)s² + (R₁R₂C + L)s + R₂。"
    ],
    finalAnswer: "G(s) = (R₂ L C s²) / [LC(R₁ + R₂)s² + (R₁R₂C + L)s + R₂]",
    pitfalls: "二阶分母且原点有两个零点（分子含 s²，这是高通滤波特性）；通分展开时千万别漏掉 (R₁sC+1)(R₂+sL) 交叉项中的 R₁R₂Cs 和 Ls！",
    relatedBilibili: [15]
  },
  {
    id: "P05",
    code: "Ex 03",
    module: "化简",
    source: "12/01 习题课 P12–P16",
    priority: "高频必会",
    titleZh: "含前馈与双负反馈系统的梅森增益公式",
    promptEn: "Draw the signal-flow graph and obtain C(s)/R(s) using Mason's gain formula.",
    promptZh: "将如图所示控制系统方框图转化为信号流图，并应用梅森增益公式求闭环传递函数 C(s)/R(s)。",
    diagramId: "p05_mason",
    hint: "前馈 G₃ 绕过 G₁ 后以正号汇入 G₂ 前，H₁、H₂ 均为负反馈。先数从 R(s) 到 C(s) 有几条不重复节点的前向通路，再列出所有带负号的独立回路。",
    steps: [
      "① 绘制信号流图：把每个求和点/分支点设为节点，前向支路分别标 G₁, G₂, G₃，反馈支路标 −H₁, −H₂。",
      "② 识别前向通路（2 条）：P₁ = G₁G₂（经主通道）；P₂ = G₃G₂（经前馈通道 G₃ 绕过 G₁）。",
      "③ 识别独立回路（2 个）：L₁ = −G₂H₁（内反馈回路）；L₂ = −G₁G₂H₂（外反馈回路）。两回路有公共节点（相接触），无互不接触回路。",
      "④ 计算特征式与余因子：Δ = 1 − (L₁ + L₂) = 1 + G₂H₁ + G₁G₂H₂；两条前向通路均接触全部回路，故 Δ₁ = 1，Δ₂ = 1。",
      "⑤ 代入梅森公式：C(s)/R(s) = (P₁Δ₁ + P₂Δ₂) / Δ。"
    ],
    finalAnswer: "C(s)/R(s) = (G₁G₂ + G₃G₂) / (1 + G₁G₂H₂ + G₂H₁)",
    pitfalls: "最常见错误：① 忘记负反馈支路的负号导致分母减号写错；② 误以为 L₁ 和 L₂ 不接触而额外加上 L₁L₂ 乘积项。",
    relatedBilibili: [9, 10, 11]
  },
  {
    id: "P06",
    code: "Ex 04",
    module: "化简",
    source: "12/01 习题课 P17–P20",
    priority: "高频必会",
    titleZh: "含交叉回路与正反馈的多回路方框图化简",
    promptEn: "Determine the transfer function Y(s)/R(s) for the multi-loop control system with crossing feedback paths.",
    promptZh: "利用方框图等效变换规则化简如图所示多回路系统（含跨接 H₂ 负反馈与 H₁ 正反馈），求闭环传递函数 Y(s)/R(s)。",
    diagramId: "p06_block_cross",
    hint: "H₂ 的取样点在 G₃ 和 G₄ 之间，与 H₁ 交叉！把 H₂ 的取样点向后移动跨过 G₄ 到输出端，即可先消掉内侧的 H₁ 正反馈环。",
    steps: [
      "① 移动取样点：将 H₂ 的引出点向后越过 G₄ 移至 Y(s) 处，为保持信号不变，支路改为 H₂ / G₄。",
      "② 化简最内侧正反馈回路（注意相加点为“+”）：G_inner = G₃G₄ / (1 − G₃G₄H₁)。",
      "③ 化简中间负反馈回路（前向 G₂ · G_inner，反馈 H₂/G₄）：G_mid = (G₂G₃G₄) / (1 − G₃G₄H₁ + G₂G₃H₂)。",
      "④ 化简最外侧负反馈回路（前向 G₁ · G_mid，反馈 H₃）：可用梅森公式验算 Δ=1−G₃G₄H₁+G₂G₃H₂+G₁G₂G₃G₄H₃，完全一致！"
    ],
    finalAnswer: "Y(s)/R(s) = (G₁G₂G₃G₄) / (1 − G₃G₄H₁ + G₂G₃H₂ + G₁G₂G₃G₄H₃)",
    pitfalls: "看清 H₁ 进入比较点处标的是“+”号（正反馈，分母是 1 − GH），其余 H₂、H₃ 标的是“−”号；取样点后移跨越 G₄ 是除以 G₄，别乘反了。",
    relatedBilibili: [10, 11, 13]
  },
  {
    id: "P07",
    code: "教材 2.12",
    module: "化简",
    source: "12/01 习题课 P21–P24",
    priority: "核心掌握",
    titleZh: "含前馈与三反馈的复杂流图梅森求解",
    promptEn: "Simplify the block diagram (with feedforward G₄ and three negative feedback paths H₁, H₂, 1) and obtain C(s)/R(s).",
    promptZh: "化简教材 2.12 所示含前馈支路 G₄ 及三条负反馈（H₁, H₂, 单位负反馈 1）的复杂方框图，用信号流图与梅森公式求 C(s)/R(s)。",
    diagramId: "p07_2_12",
    hint: "这种多层交叉带前馈的图直接用方框图化简极容易漏项，强烈建议转信号流图数清 2 条前向通路和 5 个反馈回路！",
    steps: [
      "① 转化为信号流图：标记关键节点 x（G₂ 前）、y（G₂ 后）；前馈 G₄ 从 x 出发以正号加到 G₃ 之后；三条负反馈增益分别为 −H₁, −H₂, −1。",
      "② 找前向通路（2 条）：P₁ = G₁G₂G₃；P₂ = G₁G₄（绕过 G₂G₃）。",
      "③ 找全部独立回路（共 5 个，不要漏掉通过前馈 G₄ 形成的回路！）：L₁ = −G₁G₂H₁，L₂ = −G₁G₂G₃，L₃ = −G₂G₃H₂，L₄ = −G₄H₂，L₅ = −G₁G₄。",
      "④ 判断互不接触与余因子：这 5 个回路全部共享节点 x（或共用部分支路），不存在两两互不接触回路；两条前向通路都经过节点 x，故 Δ₁ = Δ₂ = 1。"
    ],
    finalAnswer: "C(s)/R(s) = (G₁G₂G₃ + G₁G₄) / (1 + G₁G₂H₁ + G₁G₂G₃ + G₂G₃H₂ + G₄H₂ + G₁G₄)",
    pitfalls: "最容易漏掉前馈 G₄ 参与构成的另外两个回路 L₄ = −G₄H₂ 和 L₅ = −G₁G₄！数回路时务必分别沿 P₁ 和 P₂ 两条前向路径把每条反馈逐一配对检查。",
    relatedBilibili: [10, 11]
  },
  {
    id: "P08",
    code: "教材 E2.5",
    module: "化简",
    source: "12/01 习题课 P25–P27",
    priority: "核心掌握",
    titleZh: "汽车制动控制双输出耦合系统传递函数",
    promptEn: "Given desired response R(s) and front/rear braking forces F₁(s), F₂(s), find F₁(s)/R(s) and F₂(s)/R(s).",
    promptZh: "教材 E2.5 汽车前后轮制动双输出控制系统：已知期望输入 R(s)，前轮制动力 F₁(s)、后轮制动力 F₂(s)，分别求 F₁(s)/R(s) 和 F₂(s)/R(s)。",
    diagramId: "p08_braking",
    hint: "两个输出共用同一个误差信号 e！求 F₁(s)/R(s) 时，把另一路 F₂ 支路（G₀ → G₂ → H₂）看作 G₀ 外侧的局部负反馈先化简掉！",
    steps: [
      "① 求 F₁(s)/R(s) 时重排框图：误差点满足 E = R − H₁F₁ − H₂F₂，其中后轮支路 F₂ = G₀G₂ E，可等价为先让 G₀ 与支路 G₂H₂ 构成内侧负反馈。",
      "② 化简内侧负反馈：G_eq = G₀ / (1 + G₀G₂H₂)。",
      "③ 化简外侧负反馈（前向 G_eq G₁，反馈 H₁）：F₁(s)/R(s) = (G_eq G₁)/(1 + G_eq G₁ H₁) = G₀G₁ / (1 + G₀G₁H₁ + G₀G₂H₂)。",
      "④ 对称性求 F₂(s)/R(s)：交换下标 1 和 2，即得 F₂(s)/R(s) = G₀G₂ / (1 + G₀G₁H₁ + G₀G₂H₂)。"
    ],
    finalAnswer: "F₁/R = G₀G₁ / (1 + G₀G₁H₁ + G₀G₂H₂)，F₂/R = G₀G₂ / (1 + G₀G₁H₁ + G₀G₂H₂)",
    pitfalls: "不能忽略未求的那一路输出（因为它的反馈信号 H₂F₂ 仍然回到总比较点影响误差 e！）；用梅森公式看也非常清楚：分母是整个耦合网络的双回路 Δ。",
    relatedBilibili: [10, 13]
  },
  {
    id: "P09",
    code: "作业 2 T1 / Ex 05",
    module: "时域",
    source: "★作业 2 第 1 题 + 习题课 P28–P29",
    priority: "重中之重",
    titleZh: "劳斯稳定判据求稳定参数 K 范围",
    promptEn: "A system has a characteristic polynomial: q(s) = s³ + 2s² + 4s + K. Please find the range of K for a stable system.",
    promptZh: "已知某系统特征多项式为 q(s) = s³ + 2s² + 4s + K，试利用劳斯判据求系统渐近稳定时参数 K 的取值范围。（附复习提纲例：s³+10s²+2s+30=0）",
    diagramId: null,
    hint: "对三阶特征方程 s³ + a₂s² + a₁s + a₀ = 0，写出 s³, s², s¹, s⁰ 四行劳斯表，要求第一列全部元素严格大于 0。",
    steps: [
      "① 构造劳斯阵列（Routh array）：s³ 行：[1, 4]；s² 行：[2, K]。",
      "② 计算 s¹ 行：b₁ = (2×4 − 1×K)/2 = (8 − K)/2，第二项为 0。",
      "③ 计算 s⁰ 行：c₁ = [((8−K)/2)×K − 2×0] / ((8−K)/2) = K。",
      "④ 列首列全正不等式组：1 > 0，2 > 0，(8 − K)/2 > 0 ⇒ K < 8，且 K > 0。取交集得 0 < K < 8。",
      "【补充 · 提纲 P2 例 s³+10s²+2s+30=0】劳斯表首列为 1, 10, (20−30)/10 = −1, 30；符号变化两次（+10→−1→+30），故不稳定且有 2 个右半平面极点。"
    ],
    finalAnswer: "0 < K < 8（补充提纲例：不稳定，2 个 RHP 极点）",
    pitfalls: "不能只看原多项式系数全正（只能得出 K > 0），三阶系统必须满足交叉乘积不等式 a₂a₁ > a₃a₀ 即 8 > K。",
    relatedBilibili: [18]
  },
  {
    id: "P10",
    code: "作业 2 T2 / Ex 06",
    module: "时域",
    source: "★作业 2 第 2 题 + 习题课 P30–P33",
    priority: "重中之重",
    titleZh: "带测速内反馈二阶系统参数整定与动态性能",
    promptEn: "The block diagram of a control system is shown. If we want to obtain ω_n = 4 rad/s and ζ = 0.8, please: (1) Determine K₁ and K₂. (2) Calculate the overshoot P.O. and the settling time T_s (use a 5% criterion).",
    promptZh: "如图所示带速度负反馈 K₂s 的二阶系统，要求闭环 ωₙ = 4 rad/s、ζ = 0.8：(1) 求参数 K₁ 和 K₂；(2) 计算超调量 P.O. 与调节时间 Tₛ（按 5% 误差准则）。（附提纲 P3 例 G(s)=4/[s(s+1)]）",
    diagramId: "p10_2nd_order",
    hint: "先化简内环 K₁/[s(s+2)] 与反馈 K₂s，再关闭外层单位负反馈，把闭环传递函数写成 ωₙ²/(s²+2ζωₙs+ωₙ²) 做系数比较。",
    steps: [
      "① 化简内环：G_inner(s) = [K₁ / (s(s+2))] / [1 + K₁K₂s / (s(s+2))] = K₁ / [s(s + 2 + K₁K₂)]。",
      "② 闭合外环单位负反馈：Φ(s) = G_inner / (1 + G_inner) = K₁ / [s² + (2 + K₁K₂)s + K₁]。",
      "③ 系数匹配求 K₁, K₂：对比标准二阶分母 s² + 2ζωₙs + ωₙ²，得 K₁ = ωₙ² = 4² = 16；2 + K₁K₂ = 2ζωₙ = 2×0.8×4 = 6.4 ⇒ K₂ = (6.4 − 2)/16 = 0.275。",
      "④ 计算动态性能：P.O. = exp(−π×0.8 / √(1−0.8²)) × 100% = exp(−4π/3) × 100% ≈ 1.52%；5% 准则 Tₛ ≈ 3 / (ζωₙ) = 3 / 3.2 = 0.9375 s ≈ 0.94 s（若按 2% 准则则为 4/3.2 = 1.25 s）。",
      "【补充 · 提纲 P3 例 G(s)=4/[s(s+1)]】Φ(s)=4/(s²+s+4) ⇒ ωₙ=2, ζ=0.25, P.O.=exp(−π×0.25/√0.9375)×100%≈44.43%, Tₛ(5%)=6 s, Tₛ(2%)=8 s。"
    ],
    finalAnswer: "(1) K₁ = 16，K₂ = 0.275；(2) P.O. ≈ 1.52%，Tₛ(5%) ≈ 0.94 s",
    pitfalls: "看清题干是 5% 准则（用 3/ζωₙ）还是 2% 准则（用 4/ζωₙ）；分母先化为首 1 多项式再比较系数。",
    relatedBilibili: [21, 22, 23]
  },
  {
    id: "P11",
    code: "作业 2 T3",
    module: "时域",
    source: "★作业 2 第 3 题",
    priority: "高频必会",
    titleZh: "1 型系统在三类典型输入下的稳态误差",
    promptEn: "The open-loop transfer function of a unity feedback control system is G(s) = 10 / [s(s+4)]. Please calculate the steady state error with the input as the step, ramp and acceleration, respectively.",
    promptZh: "某单位负反馈控制系统开环传递函数为 G(s) = 10 / [s(s+4)]，分别计算在阶跃输入、斜坡输入和加速度输入下的稳态误差。",
    diagramId: null,
    hint: "先确认闭环特征方程 s²+4s+10=0 稳定，再识别积分环节个数 ν=1（1 型系统），套用静态误差系数 Kₚ, Kᵥ, Kₐ。",
    steps: [
      "① 闭环稳定性检查：1 + G(s) = 0 ⇒ s² + 4s + 10 = 0，二阶系数全正，闭环渐近稳定。",
      "② 判断系统型别：开环传函在 s = 0 处有 1 个极点，属于 1 型系统（Type 1）。",
      "③ 求静态误差系数：Kₚ = lim(s→0) 10/[s(s+4)] = ∞；Kᵥ = lim(s→0) s·G(s) = 10/4 = 2.5；Kₐ = lim(s→0) s²·G(s) = 0。",
      "④ 计算各典型输入稳态误差：单位阶跃 1(t)：e_ss = 1/(1+Kₚ) = 0；单位斜坡 t：e_ss = 1/Kᵥ = 1/2.5 = 0.4；标准单位加速度 t²/2：e_ss = 1/Kₐ = ∞。"
    ],
    finalAnswer: "阶跃：0；斜坡：0.4；加速度：∞",
    pitfalls: "养成“先判稳、再定型、后套公式”的三步习惯，稳态误差大题绝对不丢分。",
    relatedBilibili: [24, 25]
  },
  {
    id: "P12",
    code: "作业 2 T4 / Ex 07",
    module: "时域",
    source: "★作业 2 第 4 题 + 习题课 P34–P38",
    priority: "重中之重",
    titleZh: "三阶单位反馈稳态误差（含 r(t)=t² 系数陷阱）",
    promptEn: "For the system with unity feedback, determine the steady state error for the inputs 1(t), t, t² when G(s) = 50 / [s(s+2)(s+25)].",
    promptZh: "如图所示单位负反馈系统，已知开环传递函数 G(s) = 50 / [s(s+2)(s+25)]，求输入分别为 1(t)、t、t² 时的稳态误差。",
    diagramId: "p12_unity_fb",
    hint: "三阶系统必须先列劳斯表验算闭环稳定性！同时注意第三个输入是 t²（R(s) = 2/s³），而非标准单位加速度 t²/2（R(s) = 1/s³）。",
    steps: [
      "① 闭环稳定性验证：1 + G(s) = 0 ⇒ s³ + 27s² + 50s + 50 = 0。劳斯表首列为 1，27，(27×50−50)/27 = 1300/27 > 0，50 > 0，全正故闭环渐近稳定。",
      "② 判断系统型别与静态误差系数：s=0 处 1 个极点 ⇒ 1 型系统（Type 1）。Kₚ = ∞；Kᵥ = lim(s→0) sG(s) = 50/(2×25) = 1；Kₐ = 0。",
      "③ 分别求稳态误差：",
      "  • 阶跃 1(t) [R(s)=1/s]：e_ss = 1/(1+Kₚ) = 0；",
      "  • 斜坡 t [R(s)=1/s²]：e_ss = 1/Kᵥ = 1/1 = 1；",
      "  • 抛物线 t² [R(s)=2/s³]：因 Kₐ = 0，e_ss = lim(s→0) s·(2/s³)/(1+G(s)) = 2/Kₐ → ∞（发散）。"
    ],
    finalAnswer: "1(t)：0；t：1；t²：∞",
    pitfalls: "重要提醒：标准单位抛物线是 t²/2（对应 1/Kₐ），若考试变成 2 型系统且输入给 t²，则 e_ss = 2/Kₐ（因为 L[t²] = 2/s³），千万别直接抄 1/Kₐ！",
    relatedBilibili: [24, 25]
  },
  {
    id: "P13",
    code: "作业 3 T1 / Ex 08",
    module: "频域",
    source: "★作业 3 第 1 题 + 习题课 P39–P41",
    priority: "重中之重",
    titleZh: "已知开环传函绘制 Bode 图（幅频 + 相频）",
    promptEn: "Sketch the Bode plots of the following transfer function: G(s) = 100 / [(1+s)(1+0.01s)].",
    promptZh: "绘制开环传递函数 G(s) = 100 / [(1 + s)(1 + 0.01s)] 的对数频率特性曲线（Bode 图，含对数幅频曲线与相频曲线）。",
    diagramId: "p13_bode",
    hint: "传递函数已是尾 1 标准型，增益 K = 100（20 lg 100 = 40 dB），无积分环节，两个一阶惯性环节转折频率分别为 ω₁ = 1 rad/s 和 ω₂ = 100 rad/s。",
    steps: [
      "① 分解标准环节：K = 100（对应低频段高度 20 lg 100 = 40 dB）；惯性环节 1/(s+1) 转折频率 ω₁ = 1 rad/s；惯性环节 1/(0.01s+1) 转折频率 ω₂ = 100 rad/s。",
      "② 绘幅频渐近线：",
      "  • ω < 1 rad/s：0 dB/dec 水平线，高度 40 dB；",
      "  • 1 < ω < 100 rad/s：斜率变为 −20 dB/dec，过 ω = 10 时为 20 dB，恰好在 ω = 100 处降至 0 dB；",
      "  • ω > 100 rad/s：斜率再减 20 变为 −40 dB/dec。",
      "③ 绘相频曲线：φ(ω) = −arctan(ω) − arctan(0.01ω)。低频趋 0°；ω = 1 时约 −45.6°；中间对称点 ω = √(1×100) = 10 rad/s 时严格为 −90°；ω = 100 时约 −134.4°；高频趋于 −180°。"
    ],
    finalAnswer: "低频增益 40 dB，转折频率 1 & 100 rad/s，斜率 0 → −20 → −40 dB/dec，相位 0° → −90°(ω=10) → −180°",
    pitfalls: "转折频率 ω₂ = 100 rad/s 刚好也是渐近线与 0 dB 线交点，但精确曲线在 ω=100 处实际约为 −3 dB（因此真实截止频率 ωc 略小于 100），不能混淆概念。",
    relatedBilibili: [32, 36]
  },
  {
    id: "P14",
    code: "作业 3 T2 / Ex 09",
    module: "频域",
    source: "★作业 3 第 2 题 + 习题课 P42–P44",
    priority: "重中之重",
    titleZh: "由 Bode 对数幅频渐近线反求最小相位传函",
    promptEn: "The asymptotes of the open-loop logarithmic amplitude frequency characteristics of a minimum phase system are shown. Please determine the open-loop transfer function.",
    promptZh: "已知某最小相位系统的开环对数幅频渐近线如图所示（低频斜率 −20 dB/dec，在 ω=2 处折为 −40 dB/dec，并在 ω=5 处穿过 0 dB 线），求系统的开环传递函数。",
    diagramId: "p14_inv_bode",
    hint: "三步法：① 由低频斜率定积分环节个数 ν；② 由每个拐点斜率变化定典型环节及时间常数 T=1/ω转折；③ 利用渐近线过 0 dB 的交点 ω=5 反算开环增益 K！",
    steps: [
      "① 识别低频段斜率：低频斜率为 −20 dB/dec ⇒ 含 1 个积分环节 1/s（系统为 1 型）。",
      "② 识别转折点与环节：在 ω₁ = 2 rad/s 处，斜率由 −20 变为 −40 dB/dec（变化量 −20 dB/dec）⇒ 存在 1 个一阶惯性环节 1/(Ts+1)，其中 T = 1/2 = 0.5 s。",
      "③ 写出结构待定式：G(s) = K / [s(0.5s + 1)]（因最小相位系统无右半平面零极点）。",
      "④ 利用 0 dB 渐近线交点求 K：渐近线在 ω=2 之前按 K/ω 衰减，在 ω=2 之后按 K/(ω·0.5ω) = 2K/ω² 衰减；在 ω = 5 处等于 1（0 dB），即 K / [5 × (0.5×5)] = 1 ⇒ K = 5 × 2.5 = 12.5。（注：习题课同时指出若题目给的是精确交越频率而非渐近线，则 K = 5√(1+2.5²) ≈ 13.46，本题原图是渐近线故以 12.5 为标准答案）。"
    ],
    finalAnswer: "G(s) = 12.5 / [s(1 + 0.5s)] = 25 / [s(s + 2)]",
    pitfalls: "求 K 时务必看清 0 dB 交点 ω=5 是在转折频率 ω=2 的左边还是右边！在右边时高频渐近线必须乘上 (ω / ω₁) 也就是 (0.5ω)，不能直接按 K/ω = 1 误算成 K=5。",
    relatedBilibili: [37]
  },
  {
    id: "P15",
    code: "作业 3 T3 / Ex 10",
    module: "频域",
    source: "★作业 3 第 3 题 + 习题课 P45–P47",
    priority: "重中之重",
    titleZh: "绘制 Nyquist 曲线并用奈氏判据判定闭环稳定性",
    promptEn: "The open-loop transfer function of a system is G(s) = 10 / [(s+1)(s+8)]. Please plot its Nyquist curve and determine the closed-loop stability.",
    promptZh: "已知单位负反馈系统开环传递函数 G(s) = 10 / [(s + 1)(s + 8)]，试绘制其奈奎斯特（Nyquist）曲线，并应用奈氏稳定判据判断闭环系统的稳定性。",
    diagramId: "p15_nyquist",
    hint: "先把传函化为尾 1 型求出起点 (1.25, 0)，分析 ω→0 和 ω→∞ 的幅值与相角极限，并求解虚轴交点 Re[G(jω)] = 0，最后用 Z = P + N 判稳。",
    steps: [
      "① 化为尾 1 标准型与频率特性：G(s) = 1.25 / [(s + 1)(0.125s + 1)]，G(jω) = 1.25 / [(1 + jω)(1 + j0.125ω)] = 10 / [(8 − ω²) + j9ω]。",
      "② 分析关键点与趋势：",
      "  • ω = 0 起点：|G(j0)| = 1.25，∠G(j0) = 0° ⇒ 实轴 (1.25, 0)；",
      "  • 穿过负虚轴：令实部 8 − ω² = 0 ⇒ ω = √8 ≈ 2.828 rad/s，此时 G(j√8) = −j 10/(9√8) ≈ −j0.393；",
      "  • ω → ∞ 终点：|G(j∞)| → 0，∠G(j∞) → −180°（沿负实轴方向从第三象限趋近原点）；",
      "  • ω < 0 负频率段：与 ω ≥ 0 段关于实轴共轭对称。",
      "③ 应用奈奎斯特稳定判据：开环极点 s = −1, −8 均在左半平面 ⇒ P = 0；完整奈氏曲线未包围临界点 (−1, j0) ⇒ N = 0。",
      "④ 结论：Z = P + N = 0，闭环系统无右半 s 平面极点，故闭环系统渐近稳定。"
    ],
    finalAnswer: "起点 (1.25, 0)，过虚轴 (0, −j0.393)，不包围 (−1, j0)，P=0, N=0 ⇒ Z=0，闭环稳定",
    pitfalls: "Nyquist 判据判断的是**闭环**稳定性，不能说“因为开环极点都在左半平面所以闭环一定稳定”（虽然本题刚好也稳定，但必须写出 N=0 与 Z=P+N=0 的判据过程！）。",
    relatedBilibili: [33, 35]
  }
];
