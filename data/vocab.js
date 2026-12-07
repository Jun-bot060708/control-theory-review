window.REVIEW_DATA = window.REVIEW_DATA || {};

window.REVIEW_DATA.VOCAB = [
  // （一）基础概念类（10 词）
  { id: "V01", category: "基础概念类", zh: "开环系统", en: "open-loop system", note: "无反馈、直接响应输入，对扰动和参数变化敏感" },
  { id: "V02", category: "基础概念类", zh: "闭环系统", en: "closed-loop system", note: "将输出反馈回输入端进行比较，通过误差控制" },
  { id: "V03", category: "基础概念类", zh: "控制系统", en: "control system", note: "由控制器与被控对象等组成" },
  { id: "V04", category: "基础概念类", zh: "传递函数", en: "transfer function", note: "零初始条件下输出与输入拉氏变换之比" },
  { id: "V05", category: "基础概念类", zh: "拉普拉斯变换", en: "Laplace transform", note: "把时域微分方程变为复频域代数方程" },
  { id: "V06", category: "基础概念类", zh: "稳定性", en: "stability", note: "所有闭环极点实部均严格小于 0" },
  { id: "V07", category: "基础概念类", zh: "极点", en: "poles", note: "传递函数分母多项式为零的根，决定系统稳定性与模态" },
  { id: "V08", category: "基础概念类", zh: "零点", en: "zeros", note: "传递函数分子多项式为零的根，影响暂态响应幅值" },
  { id: "V09", category: "基础概念类", zh: "扰动", en: "disturbance", note: "导致输出偏离期望值的外部干扰信号" },
  { id: "V10", category: "基础概念类", zh: "系统参数", en: "system parameters", note: "如增益 K、时间常数 T、阻尼比 ζ 等" },

  // （二）响应特性类（5 词）
  { id: "V11", category: "响应特性类", zh: "暂态响应", en: "transient response", note: "输入启动后短期存在的响应（稳定系统会衰减至零）" },
  { id: "V12", category: "响应特性类", zh: "稳态响应", en: "steady-state response", note: "随时间推移长期持续存在的响应" },
  { id: "V13", category: "响应特性类", zh: "正弦输入", en: "sinusoidal input", note: "LTI 系统正弦输入对应同频稳态正弦输出" },
  { id: "V14", category: "响应特性类", zh: "阶跃输入", en: "step input", note: "1(t) ↔ 1/s，常用于测试动态指标与位置稳态误差" },
  { id: "V15", category: "响应特性类", zh: "斜坡输入", en: "ramp input", note: "t·1(t) ↔ 1/s²，对应静态速度误差系数 Kv" },

  // （三）稳定性判据类（5 词）
  { id: "V16", category: "稳定性判据类", zh: "劳斯-赫尔维茨判据", en: "Routh-Hurwitz criterion", note: "注意拼写 Routh-Hurwitz，由特征方程系数直接判稳" },
  { id: "V17", category: "稳定性判据类", zh: "劳斯阵列", en: "Routh array", note: "第一列符号变化次数 = 右半 s 平面极点数" },
  { id: "V18", category: "稳定性判据类", zh: "奈奎斯特判据", en: "Nyquist criterion", note: "P=0 时 ΓL 不包围关键点 (-1, j0) 即闭环稳定" },
  { id: "V19", category: "稳定性判据类", zh: "增益裕度（幅值裕度）", en: "gain margin", note: "h = 1 / |G(jωg)|（一般要求 h > 2）" },
  { id: "V20", category: "稳定性判据类", zh: "相角", en: "phase angle", note: "相角裕度 γ = 180° + ∠G(jωc)（一般要求 γ > 40°）" },

  // （四）系统性能与建模类（13 词，含第 6 页续表 3 词）
  { id: "V21", category: "系统性能与建模类", zh: "阻尼比", en: "damping ratio", note: "符号 ζ，二阶系统核心参数（0 < ζ < 1 为欠阻尼）" },
  { id: "V22", category: "系统性能与建模类", zh: "无阻尼自然频率", en: "natural frequency", note: "符号 ωₙ，二阶系统核心参数（注意与截止频率 ωc 区分）" },
  { id: "V23", category: "系统性能与建模类", zh: "超调量", en: "percent overshoot", note: "缩写 P.O.（σₚ%），拼写高频考点" },
  { id: "V24", category: "系统性能与建模类", zh: "调节时间", en: "settling time", note: "符号 Tₛ（区分 5% 准则 3/(ζωₙ) 与 2% 准则 4/(ζωₙ)）" },
  { id: "V25", category: "系统性能与建模类", zh: "稳态误差", en: "steady-state error", note: "符号 e_ss，先判稳再计算" },
  { id: "V26", category: "系统性能与建模类", zh: "方块图", en: "block diagram", note: "图形转换与等效化简基础" },
  { id: "V27", category: "系统性能与建模类", zh: "信号流图", en: "signal-flow graph", note: "节点表示变量、支路表示传输增益" },
  { id: "V28", category: "系统性能与建模类", zh: "梅森增益公式", en: "Mason's gain formula", note: "传递函数求解核心公式（注意撇号 s）" },
  { id: "V29", category: "系统性能与建模类", zh: "RLC 电路", en: "RLC circuit", note: "高频建模对象（含混联 RLC）" },
  { id: "V30", category: "系统性能与建模类", zh: "微分方程", en: "differential equation", note: "由 KVL/KCL 消去中间变量后得到" },
  { id: "V31", category: "系统性能与建模类", zh: "伯德图", en: "Bode plot", note: "注意 Bode 首字母大写，由幅频与相频两条图组成" },
  { id: "V32", category: "系统性能与建模类", zh: "幅频特性", en: "magnitude-frequency characteristic", note: "伯德图组成部分（纵轴单位 dB = 20 lg |G(jω)|）" },
  { id: "V33", category: "系统性能与建模类", zh: "相频特性", en: "phase-frequency characteristic", note: "伯德图组成部分（纵轴单位 °，各环节相角相加）" },

  // （五）数学与符号类（3 词）
  { id: "V34", category: "数学与符号类", zh: "特征方程", en: "characteristic equation", note: "1 + G(s)H(s) = 0，稳定性分析基础" },
  { id: "V35", category: "数学与符号类", zh: "线性定常系统", en: "linear time-invariant system", note: "缩写 LTI system" },
  { id: "V36", category: "数学与符号类", zh: "积分环节", en: "integral element", note: "传递函数 1/s，决定单位反馈系统型别" }
];
