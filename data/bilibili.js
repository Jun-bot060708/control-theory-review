window.REVIEW_DATA = window.REVIEW_DATA || {};

window.REVIEW_DATA.BILIBILI = {
  upName: "控制考研阿祖",
  uid: "589801594",
  spaceUrl: "https://space.bilibili.com/589801594",
  seasonUrl: "https://space.bilibili.com/589801594/lists/8175392?type=season",
  mainVideoUrl: "https://www.bilibili.com/video/BV1x6qLYHEso/",
  mainVideoTitle: "《自动控制原理》期末速成课（39P · 10:35:14）",
  extraRefs: [
    {
      title: "合集·自动控制原理-复试面试课程（含第6章校正参考）",
      url: "https://space.bilibili.com/589801594/lists",
      note: "39P 主速成课止步于第 5 章频域分析；若最后 2 节课确认要考第 6 章校正，可看群内 6.5/PID HTML 与本合集对应第 6 章，无需刷 61h 胡寿松课后题。"
    }
  ],
  blindSpots: [
    "盲区 ① 英文审题与 36 组 ISEC 术语：B 站纯中文讲解，必须搭配本站「36 词闪卡」和「15 原题英文题干」复习。",
    "盲区 ② 混联 RLC（P04）与双输出框图 E2.5（P08）：阿祖 P15 电路建模仅 6 分钟，深度低于本校习题课 4 道建模大题，以习题课推导为准。",
    "盲区 ③ 作业 2/3 特有陷阱：稳态误差题中 r(t)=t²（系数 2）、Bode 图渐近线过 0 dB 与精确交越频率的区分，只在群文件习题课专门强调。"
  ],
  episodes: [
    { p: 1, chapter: "前言", title: "前言", duration: "04:43", tag: "optional", reason: "课程导学，可快速了解全书框架", problemRefs: [] },
    { p: 2, chapter: "第1章", title: "1.1 开环控制系统和闭环系统【必过60分！】", duration: "17:33", tag: "must", reason: "对应提纲模块①填空判断：开/闭环定义与优缺点", problemRefs: [] },
    { p: 3, chapter: "第1章", title: "1.2 自动控制系统的类型【必过60分！】", duration: "11:22", tag: "must", reason: "对应提纲模块①系统分类概念", problemRefs: [] },
    { p: 4, chapter: "第1章", title: "1.3 自动控制系统的术语和定义【必过60分！】", duration: "08:12", tag: "must", reason: "对应系统结构基本术语（需同步记忆英文词）", problemRefs: [] },
    { p: 5, chapter: "第1章", title: "1.4 自动控制系统的基本要求【必过60分！】", duration: "06:04", tag: "must", reason: "对应稳、准、快三大要求与暂态/稳态响应区分", problemRefs: [] },
    { p: 6, chapter: "第1章", title: "1.5 拉氏变换的定义及其性质【必过60分！】", duration: "10:01", tag: "must", reason: "对应模块②建模与模块⑤终值定理的数学基础", problemRefs: ["P01", "P02"] },

    { p: 7, chapter: "第2章", title: "2.1 两种数学模型及典型环节的传函【必过60分！】", duration: "18:22", tag: "must", reason: "对应微分方程与传递函数定义（核心填空+计算）", problemRefs: ["P01", "P02"] },
    { p: 8, chapter: "第2章", title: "2.2 典型环节的传函函数【必过60分！】", duration: "05:34", tag: "must", reason: "记住惯性、积分、比例环节写法，直接服务 Bode 图", problemRefs: ["P01", "P13"] },
    { p: 9, chapter: "第2章", title: "2.3 信号流图的绘制【必过60分！】", duration: "11:03", tag: "must", reason: "对应 P05/P07 方框图转信号流图", problemRefs: ["P05", "P07"] },
    { p: 10, chapter: "第2章", title: "2.4 求解系统的传递函数-梅森增益公式（基础版）【必过60分！】", duration: "14:46", tag: "must", reason: "必考！对应提纲梅森增益公式与习题课 P05", problemRefs: ["P05"] },
    { p: 11, chapter: "第2章", title: "2.5 求解系统的传递函数-梅森增益公式（进阶版）【提升75分！】", duration: "19:23", tag: "must", reason: "必考强化！覆盖前馈与多回路（对应 P06/P07）", problemRefs: ["P06", "P07"] },
    { p: 12, chapter: "第2章", title: "2.6 求解系统的传递函数-梅森增益公式（困难版）【冲击90分！】", duration: "13:15", tag: "skip", reason: "超复杂耦合考研难度，本校期末做到 P07 水平已足够", problemRefs: [] },
    { p: 13, chapter: "第2章", title: "2.7 求解系统的传递函数-结构图等效化简（基础版）【冲击90分！】", duration: "12:03", tag: "must", reason: "对应 P06/P08 取样点移动与方框图逐层化简", problemRefs: ["P06", "P08"] },
    { p: 14, chapter: "第2章", title: "2.7 求解系统的传递函数-结构图等效化简（困难版）【冲击90分！】", duration: "11:18", tag: "skip", reason: "难度过高且可用梅森公式替代，时间紧建议跳过", problemRefs: [] },
    { p: 15, chapter: "第2章", title: "2.8 电路系统的建模【冲击90分！】", duration: "06:47", tag: "must", reason: "必看但不够深！看完务必精做群文件 P01–P04（尤其 P04 混联 RLC）", problemRefs: ["P01", "P02", "P03", "P04"] },

    { p: 16, chapter: "第3章", title: "3.1 时域分析的基本概念及典型测试信号【必过60分！】", duration: "13:50", tag: "must", reason: "对应阶跃、斜坡、抛物线典型信号与拉氏变换", problemRefs: ["P11", "P12"] },
    { p: 17, chapter: "第3章", title: "3.2 时域响应的求解【提升75分！】", duration: "14:29", tag: "skip", reason: "复习提纲与习题课均未要求手算反变换求 c(t) 表达式", problemRefs: [] },
    { p: 18, chapter: "第3章", title: "3.3 稳定性分析-劳斯判据【必过60分！】", duration: "16:45", tag: "must", reason: "必考！对应作业 2 第 1 题 P09 与提纲例题", problemRefs: ["P09"] },
    { p: 19, chapter: "第3章", title: "3.4 稳定性分析-劳斯判据的特殊情况【提升75分！】", duration: "14:00", tag: "optional", reason: "全零行/首列零元属于提高防坑点，有余力再看", problemRefs: ["P09"] },
    { p: 20, chapter: "第3章", title: "3.5 稳定性分析-劳斯判据的应用【冲击90分！】", duration: "12:53", tag: "optional", reason: "主要练求参数稳定范围思路，基础好可直接做 P09", problemRefs: ["P09"] },
    { p: 21, chapter: "第3章", title: "3.6 一阶系统的动态性能分析【必过60分！】", duration: "11:46", tag: "must", reason: "了解一阶惯性调节时间与时间常数关系", problemRefs: [] },
    { p: 22, chapter: "第3章", title: "3.7 二阶系统的相关定义【必过60分！】", duration: "10:43", tag: "must", reason: "必考！阻尼比 ζ 与自然频率 ωₙ 的定义与标准型", problemRefs: ["P10"] },
    { p: 23, chapter: "第3章", title: "3.8 二阶欠阻尼系统的动态性能分析【必过60分！】", duration: "21:26", tag: "must", reason: "必考！对应 P10（P.O., Tₛ 2%/5%, tᵣ, tₚ 推导）", problemRefs: ["P10"] },
    { p: 24, chapter: "第3章", title: "3.9 稳态误差的求解方法—一般方法【提升75分！】", duration: "18:50", tag: "must", reason: "理解终值定理及适用条件（先检验闭环稳定！）", problemRefs: ["P11", "P12"] },
    { p: 25, chapter: "第3章", title: "3.10 稳态误差的求解方法—静态误差系数法【提升75分！】", duration: "14:50", tag: "must", reason: "必考！对应作业 2 题 3/4（P11, P12）及提纲表", problemRefs: ["P11", "P12"] },

    { p: 26, chapter: "第4章", title: "4.1 根轨迹的基本概念及其两个基本条件【必过60分！】", duration: "23:42", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },
    { p: 27, chapter: "第4章", title: "4.2 常规根轨迹的绘制（基础版）【必过60分！】", duration: "27:58", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },
    { p: 28, chapter: "第4章", title: "4.3 常规根轨迹的绘制（困难版）【提升75分】", duration: "15:53", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },
    { p: 29, chapter: "第4章", title: "4.4 广义根轨迹的绘制-参数根轨迹【提升75分！】", duration: "20:13", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },
    { p: 30, chapter: "第4章", title: "4.5 广义根轨迹的绘制-零度根轨迹【冲击90分！】", duration: "17:14", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },
    { p: 31, chapter: "第4章", title: "4.6 根轨迹分析系统性能【冲击90分！】", duration: "24:34", tag: "skip", reason: "第 4 章根轨迹本次期末不考，直接跳过！", problemRefs: [] },

    { p: 32, chapter: "第5章", title: "5.1 频率特性的定义及应用【必过60分！】", duration: "24:34", tag: "must", reason: "必考！LTI 系统对正弦输入响应特性（提纲第 1 页第 6 条）", problemRefs: ["P13", "P15"] },
    { p: 33, chapter: "第5章", title: "5.2 频率特性的图示方法-奈奎斯特曲线及其绘制方法【必过60分！】", duration: "21:55", tag: "must", reason: "必考！对应作业 3 题 3（P15 常规 0 型系统奈氏图）", problemRefs: ["P15"] },
    { p: 34, chapter: "第5章", title: "5.3 频率特性的图示方法-特殊的奈奎斯特曲线绘制【冲击90分！】", duration: "24:45", tag: "optional", reason: "含虚轴极点补半圆等，本校当前作业/习题均为 0 型不含积分", problemRefs: [] },
    { p: 35, chapter: "第5章", title: "5.4 奈奎斯特稳定性判据的应用【提升75分！】", duration: "23:28", tag: "must", reason: "必考！Z = P + N 计数与不包围 (-1, j0) 判稳", problemRefs: ["P15"] },
    { p: 36, chapter: "第5章", title: "5.5 频率特性的图示方法-伯德图及其绘制方法【必过60分！】", duration: "24:44", tag: "must", reason: "必考！对应作业 3 题 1（P13 幅频+相频绘制）", problemRefs: ["P13"] },
    { p: 37, chapter: "第5章", title: "5.6 从伯德图到系统的传递函数【冲击90分！】", duration: "20:13", tag: "must", reason: "必考！对应作业 3 题 2（P14 由 Bode 渐近线反求传函）", problemRefs: ["P14"] },
    { p: 38, chapter: "第5章", title: "5.7 稳定裕度的定义及其求取【提升75分！】", duration: "24:55", tag: "must", reason: "必考！提纲第 1/2 页专门强调相角裕度 γ、幅值裕度 h 与 ωc, ωg", problemRefs: [] },
    { p: 39, chapter: "第5章", title: "5.8 三频段理论分析系统性能【冲击90分！】", duration: "21:08", tag: "optional", reason: "仅在看第 6 章综合法概念时作辅助理解，非当前直接考点", problemRefs: [] }
  ]
};
