# 自动控制原理 · 期末冲刺复习站（2026-12-16 考纲版）

面向 24 电气 ISEC《自动控制原理》期末复习的纯前端双端自适应互动站点（支持离线单文件 `control_exam_review_offline.html`）。

## 核心内容
- **9 天冲刺计划**（12/07–12/15 每日打卡，12/16 考试；预留最后 2 节课增量更新位）
- **考纲与公式速查**（6 大必考模块、明确跳过第 4 章根轨迹、提纲 $\omega_c/\omega_n$ 勘误提示、第 6 章校正概念防盲）
- **15 道群文件原题库**（英中对照题干、全矢量 SVG 电路/框图/Bode/Nyquist 图解、分步推导与避坑红线）
- **B 站 39P 精确匹配**（按「必看 / 选看 / 跳过」分类标注，直达对应分 P）
- **36 组核心中英词汇闪卡与拼写自测**（支持 JSON 进度跨设备导入导出）

## 后续新课件增量更新方式
收到最后 2 节课新课件后，只需更新 `data/meta.js`（`upcomingSlots`）、`data/problems.js`（追加 `P16+`）或 `data/syllabus.js`，然后运行：
```powershell
python scripts/verify_math.py
python scripts/build_offline.py
python scripts/verify_site.py
```
再推送到 `main` 分支即可自动更新线上页面。
