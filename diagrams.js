window.REVIEW_DIAGRAMS = (function () {
  "use strict";

  const DEFS = `
    <defs>
      <marker id="arrow-main" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-stroke)" />
      </marker>
      <marker id="arrow-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
      </marker>
      <marker id="arrow-teal" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--teal)" />
      </marker>
      <marker id="arrow-warn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--warn)" />
      </marker>
    </defs>`;

  function wrapSvg(viewBox, title, body) {
    return `<svg class="diagram-svg" role="img" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title>${DEFS}${body}</svg>`;
  }

  function resistorH(x, y, label, labelDy = -16) {
    return `
      <rect x="${x}" y="${y - 9}" width="48" height="18" rx="2" class="svg-comp" />
      <text x="${x + 24}" y="${y + labelDy}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function resistorV(x, y, label, labelDx = -22) {
    return `
      <rect x="${x - 9}" y="${y}" width="18" height="46" rx="2" class="svg-comp" />
      <text x="${x + labelDx}" y="${y + 27}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function capacitorV(x, y, label, labelDx = 22) {
    return `
      <line x1="${x}" y1="${y}" x2="${x}" y2="${y + 18}" class="svg-wire" />
      <line x1="${x - 14}" y1="${y + 18}" x2="${x + 14}" y2="${y + 18}" class="svg-wire-thick" />
      <line x1="${x - 14}" y1="${y + 27}" x2="${x + 14}" y2="${y + 27}" class="svg-wire-thick" />
      <line x1="${x}" y1="${y + 27}" x2="${x}" y2="${y + 46}" class="svg-wire" />
      <text x="${x + labelDx}" y="${y + 27}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function capacitorH(x, y, label, labelDy = -18) {
    return `
      <line x1="${x}" y1="${y}" x2="${x + 16}" y2="${y}" class="svg-wire" />
      <line x1="${x + 16}" y1="${y - 14}" x2="${x + 16}" y2="${y + 14}" class="svg-wire-thick" />
      <line x1="${x + 25}" y1="${y - 14}" x2="${x + 25}" y2="${y + 14}" class="svg-wire-thick" />
      <line x1="${x + 25}" y1="${y}" x2="${x + 42}" y2="${y}" class="svg-wire" />
      <text x="${x + 20}" y="${y + labelDy}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function inductorH(x, y, label, labelDy = -16) {
    return `
      <path d="M ${x} ${y} a 7 7 0 0 1 14 0 a 7 7 0 0 1 14 0 a 7 7 0 0 1 14 0 a 7 7 0 0 1 14 0" fill="none" class="svg-wire-thick" />
      <text x="${x + 28}" y="${y + labelDy}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function inductorV(x, y, label, labelDx = -22) {
    return `
      <path d="M ${x} ${y} a 7 7 0 0 1 0 14 a 7 7 0 0 1 0 14 a 7 7 0 0 1 0 14 a 7 7 0 0 1 0 14" fill="none" class="svg-wire-thick" />
      <text x="${x + labelDx}" y="${y + 32}" text-anchor="middle" class="svg-label">${label}</text>`;
  }

  function terminalPorts(lx, rx, ty, by, uInLabel, uOutLabel) {
    return `
      <circle cx="${lx}" cy="${ty}" r="3.5" class="svg-port" />
      <circle cx="${lx}" cy="${by}" r="3.5" class="svg-port" />
      <circle cx="${rx}" cy="${ty}" r="3.5" class="svg-port" />
      <circle cx="${rx}" cy="${by}" r="3.5" class="svg-port" />
      <text x="${lx - 14}" y="${ty + 4}" text-anchor="middle" class="svg-sign">+</text>
      <text x="${lx - 14}" y="${by + 4}" text-anchor="middle" class="svg-sign">−</text>
      <text x="${lx - 28}" y="${(ty + by) / 2 + 5}" text-anchor="middle" class="svg-label-italic">${uInLabel}</text>
      <text x="${rx + 14}" y="${ty + 4}" text-anchor="middle" class="svg-sign">+</text>
      <text x="${rx + 14}" y="${by + 4}" text-anchor="middle" class="svg-sign">−</text>
      <text x="${rx + 30}" y="${(ty + by) / 2 + 5}" text-anchor="middle" class="svg-label-italic">${uOutLabel}</text>`;
  }

  function sumCircle(x, y) {
    return `<circle cx="${x}" cy="${y}" r="13" class="svg-sum" /><text x="${x}" y="${y + 5}" text-anchor="middle" class="svg-label">+</text>`;
  }

  function blockBox(x, y, w, h, textHtml) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="svg-block" />${textHtml}`;
  }

  // ---- 1. P01 RC ----
  function p01_rc() {
    const body = `
      <line x1="70" y1="65" x2="140" y2="65" class="svg-wire" />
      <line x1="92" y1="53" x2="128" y2="53" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-accent)" />
      <text x="110" y="45" text-anchor="middle" class="svg-label-accent">i</text>
      ${resistorH(140, 65, "R")}
      <line x1="188" y1="65" x2="360" y2="65" class="svg-wire" />
      <circle cx="275" cy="65" r="3" class="svg-dot" />
      <line x1="275" y1="65" x2="275" y2="85" class="svg-wire" />
      ${capacitorV(275, 85, "C", 24)}
      <line x1="275" y1="131" x2="275" y2="155" class="svg-wire" />
      <circle cx="275" cy="155" r="3" class="svg-dot" />
      <line x1="70" y1="155" x2="360" y2="155" class="svg-wire" />
      ${terminalPorts(70, 360, 65, 155, "uᵢ(t)", "uₒ(t)")}`;
    return wrapSvg("0 0 430 200", "Ex 01 一阶 RC 串联电路图", body);
  }

  // ---- 2. P02 RLC Series ----
  function p02_rlc() {
    const body = `
      <line x1="70" y1="65" x2="115" y2="65" class="svg-wire" />
      <line x1="82" y1="53" x2="110" y2="53" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-accent)" />
      <text x="96" y="45" text-anchor="middle" class="svg-label-accent">i</text>
      ${resistorH(115, 65, "R₁")}
      <line x1="163" y1="65" x2="190" y2="65" class="svg-wire" />
      ${inductorH(190, 65, "L")}
      <line x1="246" y1="65" x2="375" y2="65" class="svg-wire" />
      <circle cx="295" cy="65" r="3" class="svg-dot" />
      <line x1="295" y1="65" x2="295" y2="85" class="svg-wire" />
      ${capacitorV(295, 85, "C", 24)}
      <line x1="295" y1="131" x2="295" y2="155" class="svg-wire" />
      <circle cx="295" cy="155" r="3" class="svg-dot" />
      <line x1="70" y1="155" x2="375" y2="155" class="svg-wire" />
      ${terminalPorts(70, 375, 65, 155, "uᵢ(t)", "uₒ(t)")}`;
    return wrapSvg("0 0 445 200", "Ex 02 二阶 RLC 串联电路图", body);
  }

  // ---- 3. P03 RC Parallel ----
  function p03_rc_parallel() {
    const body = `
      <line x1="70" y1="85" x2="115" y2="85" class="svg-wire" />
      <circle cx="115" cy="85" r="3" class="svg-dot" />
      <polyline points="115,85 115,52 150,52" fill="none" class="svg-wire" />
      ${resistorH(150, 52, "R₁", -14)}
      <polyline points="198,52 232,52 232,85" fill="none" class="svg-wire" />
      <polyline points="115,85 115,118 152,118" fill="none" class="svg-wire" />
      ${capacitorH(152, 118, "C", 24)}
      <polyline points="194,118 232,118 232,85" fill="none" class="svg-wire" />
      <circle cx="232" cy="85" r="3" class="svg-dot" />
      <line x1="232" y1="85" x2="370" y2="85" class="svg-wire" />
      <circle cx="305" cy="85" r="3" class="svg-dot" />
      <line x1="305" y1="85" x2="305" y2="105" class="svg-wire" />
      ${resistorV(305, 105, "R₂", -24)}
      <line x1="305" y1="151" x2="305" y2="175" class="svg-wire" />
      <circle cx="305" cy="175" r="3" class="svg-dot" />
      <line x1="70" y1="175" x2="370" y2="175" class="svg-wire" />
      <text x="128" y="45" class="svg-label-accent">i₁→</text>
      <text x="128" y="112" class="svg-label-accent">i₂→</text>
      <text x="262" y="77" class="svg-label-accent">i→</text>
      ${terminalPorts(70, 370, 85, 175, "uᵢ(t)", "uₒ(t)")}`;
    return wrapSvg("0 0 440 215", "教材 2.3 RC 并联电路图", body);
  }

  // ---- 4. P04 Mixed RLC ----
  function p04_rlc_mixed() {
    const body = `
      <line x1="65" y1="65" x2="105" y2="65" class="svg-wire" />
      ${resistorH(105, 65, "R₁")}
      <line x1="153" y1="65" x2="175" y2="65" class="svg-wire" />
      ${capacitorH(175, 65, "C")}
      <line x1="217" y1="65" x2="395" y2="65" class="svg-wire" />
      <circle cx="275" cy="65" r="3" class="svg-dot" />
      <line x1="275" y1="65" x2="275" y2="88" class="svg-wire" />
      ${inductorV(275, 88, "L", -20)}
      <line x1="275" y1="144" x2="275" y2="168" class="svg-wire" />
      <circle cx="275" cy="168" r="3" class="svg-dot" />
      <circle cx="340" cy="65" r="3" class="svg-dot" />
      <line x1="340" y1="65" x2="340" y2="92" class="svg-wire" />
      ${resistorV(340, 92, "R₂", -22)}
      <line x1="340" y1="138" x2="340" y2="168" class="svg-wire" />
      <circle cx="340" cy="168" r="3" class="svg-dot" />
      <line x1="65" y1="168" x2="395" y2="168" class="svg-wire" />
      ${terminalPorts(65, 395, 65, 168, "uᵢ(t)", "uₒ(t)")}`;
    return wrapSvg("0 0 460 205", "补充 A 混联 RLC 电路图", body);
  }

  // ---- 5. P05 Mason (Block + SFG) ----
  function p05_mason() {
    const body = `
      <!-- Left: Block Diagram -->
      <text x="155" y="24" text-anchor="middle" class="svg-sub">① 原始方框图</text>
      <line x1="18" y1="100" x2="55" y2="100" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="26" y="88" class="svg-label-italic">R(s)</text>
      <circle cx="42" cy="100" r="2.8" class="svg-dot" />
      ${sumCircle(70, 100)}
      <line x1="83" y1="100" x2="110" y2="100" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(112, 82, 46, 36, `<text x="135" y="105" text-anchor="middle" class="svg-label-italic">G₁</text>`)}
      <line x1="158" y1="100" x2="188" y2="100" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(203, 100)}
      <line x1="216" y1="100" x2="242" y2="100" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(244, 82, 46, 36, `<text x="267" y="105" text-anchor="middle" class="svg-label-italic">G₂</text>`)}
      <line x1="290" y1="100" x2="345" y2="100" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="334" y="88" class="svg-label-italic">C(s)</text>
      <!-- Feedforward G3 -->
      <polyline points="42,100 42,48 112,48" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(114, 31, 44, 34, `<text x="136" y="53" text-anchor="middle" class="svg-label-italic">G₃</text>`)}
      <polyline points="158,48 203,48 203,85" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="214" y="76" class="svg-sign">+</text>
      <!-- Feedback H1 -->
      <circle cx="312" cy="100" r="2.8" class="svg-dot" />
      <polyline points="312,100 312,150 282,150" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(234, 134, 46, 32, `<text x="257" y="155" text-anchor="middle" class="svg-label-italic">H₁</text>`)}
      <polyline points="234,150 203,150 203,115" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="191" y="128" class="svg-sign">−</text>
      <!-- Feedback H2 -->
      <polyline points="312,150 312,192 212,192" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(164, 176, 46, 32, `<text x="187" y="197" text-anchor="middle" class="svg-label-italic">H₂</text>`)}
      <polyline points="164,192 70,192 70,115" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="58" y="128" class="svg-sign">−</text>

      <!-- Divider -->
      <line x1="368" y1="20" x2="368" y2="215" stroke="var(--border)" stroke-dasharray="4 4" />

      <!-- Right: Signal-Flow Graph -->
      <text x="520" y="24" text-anchor="middle" class="svg-sub">② 等效信号流图</text>
      <circle cx="395" cy="105" r="4" class="svg-node" /><text x="395" y="125" text-anchor="middle" class="svg-label-italic">R</text>
      <circle cx="445" cy="105" r="4" class="svg-node" />
      <circle cx="515" cy="105" r="4" class="svg-node" />
      <circle cx="585" cy="105" r="4" class="svg-node" />
      <circle cx="645" cy="105" r="4" class="svg-node" /><text x="645" y="125" text-anchor="middle" class="svg-label-italic">C</text>

      <line x1="399" y1="105" x2="440" y2="105" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="420" y="96" text-anchor="middle" class="svg-label-accent">1</text>
      <line x1="449" y1="105" x2="510" y2="105" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="480" y="96" text-anchor="middle" class="svg-label-accent">G₁</text>
      <line x1="519" y1="105" x2="580" y2="105" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="550" y="96" text-anchor="middle" class="svg-label-accent">G₂</text>
      <line x1="589" y1="105" x2="640" y2="105" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="615" y="96" text-anchor="middle" class="svg-label-accent">1</text>

      <!-- SFG G3 -->
      <path d="M 397 101 Q 455 38 513 101" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arrow-teal)" />
      <text x="455" y="60" text-anchor="middle" class="svg-label-teal">G₃</text>
      <!-- SFG -H1 -->
      <path d="M 583 109 Q 550 155 517 109" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      <text x="550" y="148" text-anchor="middle" class="svg-label-warn">−H₁</text>
      <!-- SFG -H2 -->
      <path d="M 584 110 Q 515 205 446 110" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      <text x="515" y="185" text-anchor="middle" class="svg-label-warn">−H₂</text>`;
    return wrapSvg("0 0 675 225", "Ex 03 方框图与等效信号流图", body);
  }

  // ---- 6. P06 Multi-loop Block Diagram ----
  function p06_block_cross() {
    const body = `
      <line x1="25" y1="115" x2="65" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="38" y="102" class="svg-label-italic">R(s)</text>
      ${sumCircle(80, 115)}
      <line x1="93" y1="115" x2="116" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(118, 97, 46, 36, `<text x="141" y="120" text-anchor="middle" class="svg-label-italic">G₁</text>`)}
      <line x1="164" y1="115" x2="188" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(203, 115)}
      <line x1="216" y1="115" x2="238" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(240, 97, 46, 36, `<text x="263" y="120" text-anchor="middle" class="svg-label-italic">G₂</text>`)}
      <line x1="286" y1="115" x2="310" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(325, 115)}
      <line x1="338" y1="115" x2="362" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(364, 97, 46, 36, `<text x="387" y="120" text-anchor="middle" class="svg-label-italic">G₃</text>`)}
      <line x1="410" y1="115" x2="452" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(454, 97, 46, 36, `<text x="477" y="120" text-anchor="middle" class="svg-label-italic">G₄</text>`)}
      <line x1="500" y1="115" x2="575" y2="115" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="558" y="102" class="svg-label-italic">Y(s)</text>

      <!-- H2 top negative -->
      <circle cx="432" cy="115" r="3" class="svg-dot" />
      <polyline points="432,115 432,48 352,48" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(304, 31, 46, 34, `<text x="327" y="53" text-anchor="middle" class="svg-label-italic">H₂</text>`)}
      <polyline points="304,48 203,48 203,100" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="190" y="88" class="svg-sign">−</text>

      <!-- H1 middle positive -->
      <circle cx="534" cy="115" r="3" class="svg-dot" />
      <polyline points="534,115 534,172 454,172" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      ${blockBox(406, 155, 46, 34, `<text x="429" y="177" text-anchor="middle" class="svg-label-warn">H₁</text>`)}
      <polyline points="406,172 325,172 325,130" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      <text x="311" y="146" class="svg-label-warn">+</text>

      <!-- H3 bottom negative -->
      <polyline points="534,172 534,222 332,222" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(284, 205, 46, 34, `<text x="307" y="227" text-anchor="middle" class="svg-label-italic">H₃</text>`)}
      <polyline points="284,222 80,222 80,130" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="67" y="146" class="svg-sign">−</text>`;
    return wrapSvg("0 0 600 255", "Ex 04 含正反馈的多回路方框图", body);
  }

  // ---- 7. P07 教材 2.12 ----
  function p07_2_12() {
    const body = `
      <line x1="20" y1="112" x2="54" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="32" y="99" class="svg-label-italic">R(s)</text>
      ${sumCircle(69, 112)}
      <line x1="82" y1="112" x2="106" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(121, 112)}
      <line x1="134" y1="112" x2="156" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(158, 94, 46, 36, `<text x="181" y="117" text-anchor="middle" class="svg-label-italic">G₁</text>`)}
      <line x1="204" y1="112" x2="226" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(241, 112)}
      <line x1="254" y1="112" x2="288" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      <circle cx="272" cy="112" r="3" class="svg-dot" /><text x="272" y="102" text-anchor="middle" class="svg-label-accent">x</text>
      ${blockBox(290, 94, 46, 36, `<text x="313" y="117" text-anchor="middle" class="svg-label-italic">G₂</text>`)}
      <line x1="336" y1="112" x2="374" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      <circle cx="355" cy="112" r="3" class="svg-dot" /><text x="355" y="102" text-anchor="middle" class="svg-label-accent">y</text>
      ${blockBox(376, 94, 46, 36, `<text x="399" y="117" text-anchor="middle" class="svg-label-italic">G₃</text>`)}
      <line x1="422" y1="112" x2="452" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(467, 112)}
      <line x1="480" y1="112" x2="545" y2="112" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="530" y="99" class="svg-label-italic">C(s)</text>

      <!-- Feedforward G4 -->
      <polyline points="272,112 272,46 346,46" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      ${blockBox(348, 29, 46, 34, `<text x="371" y="51" text-anchor="middle" class="svg-label-accent">G₄</text>`)}
      <polyline points="394,46 467,46 467,97" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="478" y="88" class="svg-label-accent">+</text>

      <!-- H1 from y to 2nd sum -->
      <polyline points="355,112 355,192 262,192" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arrow-teal)" />
      ${blockBox(214, 175, 46, 34, `<text x="237" y="197" text-anchor="middle" class="svg-label-teal">H₁</text>`)}
      <polyline points="214,192 121,192 121,127" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arrow-teal)" />
      <text x="109" y="140" class="svg-label-teal">−</text>

      <!-- H2 from C to 3rd sum -->
      <circle cx="504" cy="112" r="3" class="svg-dot" />
      <polyline points="504,112 504,158 408,158" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      ${blockBox(360, 141, 46, 34, `<text x="383" y="163" text-anchor="middle" class="svg-label-warn">H₂</text>`)}
      <polyline points="360,158 241,158 241,127" fill="none" stroke="var(--warn)" stroke-width="2" marker-end="url(#arrow-warn)" />
      <text x="228" y="140" class="svg-label-warn">−</text>

      <!-- Unity feedback -1 -->
      <polyline points="504,158 504,234 69,234 69,127" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="56" y="140" class="svg-sign">−</text>`;
    return wrapSvg("0 0 568 252", "教材 2.12 含前馈与三反馈方框图", body);
  }

  // ---- 8. P08 Braking ----
  function p08_braking() {
    const body = `
      <line x1="40" y1="125" x2="86" y2="125" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="56" y="112" class="svg-label-italic">R(s)</text>
      ${sumCircle(101, 125)}
      <line x1="114" y1="125" x2="152" y2="125" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="132" y="114" class="svg-label-italic">e</text>
      ${blockBox(154, 107, 50, 36, `<text x="179" y="130" text-anchor="middle" class="svg-label-italic">G₀</text>`)}
      <line x1="204" y1="125" x2="245" y2="125" class="svg-wire" />
      <circle cx="245" cy="125" r="3" class="svg-dot" />
      <!-- Upper branch F1 -->
      <polyline points="245,125 245,82 288,82" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      ${blockBox(290, 64, 52, 36, `<text x="316" y="87" text-anchor="middle" class="svg-label-accent">G₁</text>`)}
      <line x1="342" y1="82" x2="435" y2="82" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrow-accent)" />
      <text x="415" y="70" class="svg-label-accent">F₁(s)</text>
      <circle cx="385" cy="82" r="3" fill="var(--accent)" />
      <polyline points="385,82 385,34 290,34" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-accent)" />
      ${blockBox(236, 17, 52, 34, `<text x="262" y="39" text-anchor="middle" class="svg-label-accent">H₁</text>`)}
      <polyline points="236,34 101,34 101,110" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-accent)" />
      <text x="114" y="98" class="svg-label-accent">−</text>
      <!-- Lower branch F2 -->
      <polyline points="245,125 245,168 288,168" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arrow-teal)" />
      ${blockBox(290, 150, 52, 36, `<text x="316" y="173" text-anchor="middle" class="svg-label-teal">G₂</text>`)}
      <line x1="342" y1="168" x2="435" y2="168" stroke="var(--teal)" stroke-width="2" marker-end="url(#arrow-teal)" />
      <text x="415" y="156" class="svg-label-teal">F₂(s)</text>
      <circle cx="385" cy="168" r="3" fill="var(--teal)" />
      <polyline points="385,168 385,216 290,216" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arrow-teal)" />
      ${blockBox(236, 199, 52, 34, `<text x="262" y="221" text-anchor="middle" class="svg-label-teal">H₂</text>`)}
      <polyline points="236,216 101,216 101,140" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arrow-teal)" />
      <text x="114" y="156" class="svg-label-teal">−</text>`;
    return wrapSvg("0 0 470 250", "教材 E2.5 汽车制动双输出控制系统框图", body);
  }

  // ---- 10. P10 2nd order block + exact step response ----
  function stepCurvePath(zeta, wn, x0, y0, w, h, tMax, yMax) {
    const pts = [];
    const phi = Math.acos(zeta);
    const wd = wn * Math.sqrt(1 - zeta * zeta);
    const denom = Math.sqrt(1 - zeta * zeta);
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * tMax;
      const y = 1 - (Math.exp(-zeta * wn * t) / denom) * Math.sin(wd * t + phi);
      const px = x0 + (t / tMax) * w;
      const py = y0 + h - (y / yMax) * h;
      pts.push(`${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function p10_2nd_order() {
    const x0 = 400, y0 = 36, cw = 250, ch = 154, tMax = 3.0, yMax = 1.5;
    const yOne = y0 + ch - (1.0 / yMax) * ch;
    const yBandTop = y0 + ch - (1.05 / yMax) * ch;
    const yBandBot = y0 + ch - (0.95 / yMax) * ch;

    const c03 = stepCurvePath(0.3, 4, x0, y0, cw, ch, tMax, yMax);
    const c05 = stepCurvePath(0.5, 4, x0, y0, cw, ch, tMax, yMax);
    const c08 = stepCurvePath(0.8, 4, x0, y0, cw, ch, tMax, yMax);

    const body = `
      <!-- Left: Block diagram -->
      <text x="175" y="22" text-anchor="middle" class="svg-sub">① 测速反馈二阶系统框图</text>
      <line x1="15" y1="88" x2="45" y2="88" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="26" y="76" class="svg-label-italic">R(s)</text>
      ${sumCircle(60, 88)}
      <line x1="73" y1="88" x2="96" y2="88" class="svg-wire" marker-end="url(#arrow-main)" />
      ${sumCircle(111, 88)}
      <line x1="124" y1="88" x2="146" y2="88" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(148, 70, 44, 36, `<text x="170" y="93" text-anchor="middle" class="svg-label-italic">K₁</text>`)}
      <line x1="192" y1="88" x2="216" y2="88" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(218, 66, 68, 44, `
        <text x="252" y="83" text-anchor="middle" class="svg-small">1</text>
        <line x1="227" y1="89" x2="277" y2="89" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="252" y="103" text-anchor="middle" class="svg-small">s(s+2)</text>`)}
      <line x1="286" y1="88" x2="342" y2="88" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="330" y="76" class="svg-label-italic">C(s)</text>
      <circle cx="308" cy="88" r="3" class="svg-dot" />
      <polyline points="308,88 308,144 238,144" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(182, 127, 54, 34, `<text x="209" y="149" text-anchor="middle" class="svg-label-italic">K₂s</text>`)}
      <polyline points="182,144 111,144 111,103" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="99" y="116" class="svg-sign">−</text>
      <polyline points="308,144 308,186 60,186 60,103" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="48" y="116" class="svg-sign">−</text>

      <!-- Divider -->
      <line x1="358" y1="18" x2="358" y2="215" stroke="var(--border)" stroke-dasharray="4 4" />

      <!-- Right: Unit-step response -->
      <text x="525" y="22" text-anchor="middle" class="svg-sub">② 单位阶跃响应 (ωₙ=4 rad/s)</text>
      <rect x="${x0}" y="${yBandTop.toFixed(1)}" width="${cw}" height="${(yBandBot - yBandTop).toFixed(1)}" fill="var(--teal)" opacity="0.16" />
      <line x1="${x0}" y1="${yOne.toFixed(1)}" x2="${x0 + cw}" y2="${yOne.toFixed(1)}" stroke="var(--muted)" stroke-dasharray="4 3" />
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + ch}" class="svg-axis" />
      <line x1="${x0}" y1="${y0 + ch}" x2="${x0 + cw}" y2="${y0 + ch}" class="svg-axis" />
      <path d="${c03}" fill="none" stroke="var(--warn)" stroke-width="1.8" />
      <path d="${c05}" fill="none" stroke="var(--accent)" stroke-width="1.8" />
      <path d="${c08}" fill="none" stroke="var(--teal)" stroke-width="2.4" />
      <text x="${x0 - 6}" y="${yOne.toFixed(1)}" text-anchor="end" class="svg-tick">1.0</text>
      <text x="${x0 - 6}" y="${y0 + ch + 4}" text-anchor="end" class="svg-tick">0</text>
      <text x="${x0 + cw / 3}" y="${y0 + ch + 14}" text-anchor="middle" class="svg-tick">1s</text>
      <text x="${x0 + (2 * cw) / 3}" y="${y0 + ch + 14}" text-anchor="middle" class="svg-tick">2s</text>
      <text x="${x0 + cw}" y="${y0 + ch + 14}" text-anchor="middle" class="svg-tick">3s</text>
      <text x="${x0 + cw - 4}" y="${y0 + 14}" text-anchor="end" class="svg-tick" fill="var(--warn)">ζ=0.3</text>
      <text x="${x0 + cw - 4}" y="${y0 + 28}" text-anchor="end" class="svg-tick" fill="var(--accent)">ζ=0.5</text>
      <text x="${x0 + cw - 4}" y="${y0 + 42}" text-anchor="end" class="svg-tick" fill="var(--teal)">ζ=0.8 (1.52%, Tₛ=0.94s)</text>`;
    return wrapSvg("0 0 675 225", "Ex 06 测速内反馈框图及二阶系统阶跃响应曲线", body);
  }

  // ---- 12. P12 Unity Feedback ----
  function p12_unity_fb() {
    const body = `
      <line x1="40" y1="62" x2="95" y2="62" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="56" y="50" class="svg-label-italic">R(s)</text>
      ${sumCircle(110, 62)}
      <line x1="123" y1="62" x2="164" y2="62" class="svg-wire" marker-end="url(#arrow-main)" />
      ${blockBox(166, 36, 152, 52, `
        <text x="242" y="55" text-anchor="middle" class="svg-label">50</text>
        <line x1="184" y1="62" x2="300" y2="62" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="242" y="79" text-anchor="middle" class="svg-small">s(s+2)(s+25)</text>`)}
      <line x1="318" y1="62" x2="405" y2="62" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="385" y="50" class="svg-label-italic">Y(s)</text>
      <circle cx="352" cy="62" r="3" class="svg-dot" />
      <polyline points="352,62 352,118 110,118 110,77" fill="none" class="svg-wire" marker-end="url(#arrow-main)" />
      <text x="97" y="92" class="svg-sign">−</text>`;
    return wrapSvg("0 0 440 142", "作业 2 第 4 题单位负反馈系统框图", body);
  }

  // ---- 13. P13 Bode Plot G(s)=100/[(1+s)(1+0.01s)] ----
  function p13_bode() {
    const x0 = 64, w = 510;
    const xMap = (wVal) => x0 + ((Math.log10(wVal) - (-2)) / 6) * w; // 10^-2 to 10^4

    // Magnitude panel: y from 18 to 150 (range +50 dB to -90 dB)
    const my0 = 18, mh = 132;
    const yMag = (db) => my0 + ((50 - db) / 140) * mh;
    const magExactPts = [];
    for (let i = 0; i <= 160; i++) {
      const logw = -2 + (i / 160) * 6;
      const om = Math.pow(10, logw);
      const db = 40 - 10 * Math.log10(1 + om * om) - 10 * Math.log10(1 + (0.01 * om) * (0.01 * om));
      magExactPts.push(`${i === 0 ? "M" : "L"}${xMap(om).toFixed(1)},${yMag(db).toFixed(1)}`);
    }
    const magAsym = `M ${xMap(0.01).toFixed(1)},${yMag(40).toFixed(1)} L ${xMap(1).toFixed(1)},${yMag(40).toFixed(1)} L ${xMap(100).toFixed(1)},${yMag(0).toFixed(1)} L ${xMap(10000).toFixed(1)},${yMag(-80).toFixed(1)}`;

    // Phase panel: y from 184 to 306 (0 deg to -180 deg)
    const py0 = 184, ph = 114;
    const yPh = (deg) => py0 + ((-deg) / 180) * ph;
    const phExactPts = [];
    for (let i = 0; i <= 160; i++) {
      const logw = -2 + (i / 160) * 6;
      const om = Math.pow(10, logw);
      const deg = -(Math.atan(om) + Math.atan(0.01 * om)) * (180 / Math.PI);
      phExactPts.push(`${i === 0 ? "M" : "L"}${xMap(om).toFixed(1)},${yPh(deg).toFixed(1)}`);
    }
    const phAsym = `M ${xMap(0.01).toFixed(1)},${yPh(0).toFixed(1)} L ${xMap(0.1).toFixed(1)},${yPh(0).toFixed(1)} L ${xMap(1000).toFixed(1)},${yPh(-180).toFixed(1)} L ${xMap(10000).toFixed(1)},${yPh(-180).toFixed(1)}`;

    let grid = "";
    [-2, -1, 0, 1, 2, 3, 4].forEach((exp) => {
      const gx = xMap(Math.pow(10, exp)).toFixed(1);
      grid += `<line x1="${gx}" y1="${my0}" x2="${gx}" y2="${my0 + mh}" class="svg-grid" />`;
      grid += `<line x1="${gx}" y1="${py0}" x2="${gx}" y2="${py0 + ph}" class="svg-grid" />`;
      grid += `<text x="${gx}" y="${py0 + ph + 16}" text-anchor="middle" class="svg-tick">10^${exp}</text>`;
    });

    const body = `
      ${grid}
      <!-- Mag axes -->
      <line x1="${x0}" y1="${yMag(0).toFixed(1)}" x2="${x0 + w}" y2="${yMag(0).toFixed(1)}" class="svg-axis" />
      <line x1="${x0}" y1="${my0}" x2="${x0}" y2="${my0 + mh}" class="svg-axis" />
      <text x="${x0 - 8}" y="${yMag(40).toFixed(1)}" text-anchor="end" class="svg-tick">40 dB</text>
      <text x="${x0 - 8}" y="${yMag(0).toFixed(1)}" text-anchor="end" class="svg-tick">0 dB</text>
      <text x="${x0 - 8}" y="${yMag(-40).toFixed(1)}" text-anchor="end" class="svg-tick">−40</text>
      <text x="${x0 - 8}" y="${yMag(-80).toFixed(1)}" text-anchor="end" class="svg-tick">−80</text>
      <line x1="${xMap(1).toFixed(1)}" y1="${my0}" x2="${xMap(1).toFixed(1)}" y2="${py0 + ph}" stroke="var(--teal)" stroke-dasharray="3 3" opacity="0.7" />
      <line x1="${xMap(100).toFixed(1)}" y1="${my0}" x2="${xMap(100).toFixed(1)}" y2="${py0 + ph}" stroke="var(--teal)" stroke-dasharray="3 3" opacity="0.7" />
      <path d="${magExactPts.join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.2" />
      <path d="${magAsym}" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="6 4" />
      <text x="${xMap(0.08).toFixed(1)}" y="${yMag(45).toFixed(1)}" class="svg-tick" fill="var(--warn)">0 dB/dec</text>
      <text x="${xMap(8).toFixed(1)}" y="${yMag(30).toFixed(1)}" class="svg-tick" fill="var(--warn)">−20 dB/dec</text>
      <text x="${xMap(350).toFixed(1)}" y="${yMag(-30).toFixed(1)}" class="svg-tick" fill="var(--warn)">−40 dB/dec</text>
      <circle cx="${xMap(1).toFixed(1)}" cy="${yMag(40).toFixed(1)}" r="3.5" fill="var(--teal)" />
      <circle cx="${xMap(100).toFixed(1)}" cy="${yMag(0).toFixed(1)}" r="3.5" fill="var(--teal)" />
      <text x="${xMap(1).toFixed(1)}" y="${my0 + 10}" text-anchor="middle" class="svg-tick" fill="var(--teal)">ω₁=1</text>
      <text x="${xMap(100).toFixed(1)}" y="${my0 + 10}" text-anchor="middle" class="svg-tick" fill="var(--teal)">ω₂=100</text>

      <!-- Phase axes -->
      <line x1="${x0}" y1="${py0}" x2="${x0 + w}" y2="${py0}" class="svg-axis" />
      <line x1="${x0}" y1="${py0}" x2="${x0}" y2="${py0 + ph}" class="svg-axis" />
      <line x1="${x0}" y1="${yPh(-90).toFixed(1)}" x2="${x0 + w}" y2="${yPh(-90).toFixed(1)}" class="svg-grid" />
      <text x="${x0 - 8}" y="${yPh(0).toFixed(1) + 4}" text-anchor="end" class="svg-tick">0°</text>
      <text x="${x0 - 8}" y="${yPh(-90).toFixed(1) + 4}" text-anchor="end" class="svg-tick">−90°</text>
      <text x="${x0 - 8}" y="${yPh(-180).toFixed(1) + 4}" text-anchor="end" class="svg-tick">−180°</text>
      <path d="${phExactPts.join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.2" />
      <path d="${phAsym}" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="6 4" />
      <circle cx="${xMap(10).toFixed(1)}" cy="${yPh(-90).toFixed(1)}" r="3.5" fill="var(--accent)" />
      <text x="${xMap(10).toFixed(1) + 8}" y="${yPh(-90).toFixed(1) - 6}" class="svg-tick">ω=10, −90°</text>
      <text x="${x0 + w / 2}" y="${py0 + ph + 32}" text-anchor="middle" class="svg-tick">角频率 ω (rad/s) · 实线=精确曲线，虚线=渐近线</text>`;
    return wrapSvg("0 0 610 342", "Ex 08 G(s)=100/[(1+s)(1+0.01s)] 的 Bode 图", body);
  }

  // ---- 14. P14 Inverse Bode ----
  function p14_inv_bode() {
    const x0 = 64, y0 = 26, w = 440, h = 165;
    const xMap = (om) => x0 + ((Math.log10(om) - (-1)) / 3) * w; // 0.1 to 100
    const yMap = (db) => y0 + ((50 - db) / 110) * h; // +50 to -60 dB
    // L(w)=12.5/(w*max(1, 0.5w)) -> at 0.1: 20lg(125)=41.94 dB; at 2: 20lg(6.25)=15.92 dB; at 5: 0 dB; at 100: -52.04 dB
    const p1 = `${xMap(0.1).toFixed(1)},${yMap(41.94).toFixed(1)}`;
    const p2 = `${xMap(2).toFixed(1)},${yMap(15.92).toFixed(1)}`;
    const p3 = `${xMap(5).toFixed(1)},${yMap(0).toFixed(1)}`;
    const p4 = `${xMap(100).toFixed(1)},${yMap(-52.04).toFixed(1)}`;

    let grid = "";
    [-1, 0, 1, 2].forEach((exp) => {
      const gx = xMap(Math.pow(10, exp)).toFixed(1);
      grid += `<line x1="${gx}" y1="${y0}" x2="${gx}" y2="${y0 + h}" class="svg-grid" />`;
      grid += `<text x="${gx}" y="${y0 + h + 16}" text-anchor="middle" class="svg-tick">10^${exp}</text>`;
    });

    const body = `
      ${grid}
      <line x1="${x0}" y1="${yMap(0).toFixed(1)}" x2="${x0 + w}" y2="${yMap(0).toFixed(1)}" class="svg-axis" />
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}" class="svg-axis" />
      <text x="${x0 - 8}" y="${yMap(40).toFixed(1)}" text-anchor="end" class="svg-tick">40 dB</text>
      <text x="${x0 - 8}" y="${yMap(20).toFixed(1)}" text-anchor="end" class="svg-tick">20</text>
      <text x="${x0 - 8}" y="${yMap(0).toFixed(1)}" text-anchor="end" class="svg-tick">0 dB</text>
      <text x="${x0 - 8}" y="${yMap(-40).toFixed(1)}" text-anchor="end" class="svg-tick">−40</text>
      <polyline points="${p1} ${p2} ${p4}" fill="none" stroke="var(--accent)" stroke-width="2.8" />
      <line x1="${xMap(2).toFixed(1)}" y1="${y0}" x2="${xMap(2).toFixed(1)}" y2="${y0 + h}" stroke="var(--muted)" stroke-dasharray="3 3" />
      <circle cx="${xMap(2).toFixed(1)}" cy="${yMap(15.92).toFixed(1)}" r="4.5" fill="var(--warn)" />
      <circle cx="${xMap(5).toFixed(1)}" cy="${yMap(0).toFixed(1)}" r="4.5" fill="var(--teal)" />
      <text x="${xMap(0.42).toFixed(1)}" y="${yMap(33).toFixed(1)}" class="svg-label-accent">−20 dB/dec</text>
      <text x="${xMap(2).toFixed(1) - 10}" y="${yMap(15.92).toFixed(1) + 18}" text-anchor="end" class="svg-label-warn">ω₁ = 2 rad/s</text>
      <text x="${xMap(5).toFixed(1) + 8}" y="${yMap(0).toFixed(1) - 10}" class="svg-label-teal">0 dB 交点 ω = 5 rad/s</text>
      <text x="${xMap(18).toFixed(1)}" y="${yMap(-20).toFixed(1)}" class="svg-label-accent">−40 dB/dec</text>
      <text x="${x0 + w / 2}" y="${y0 + h + 32}" text-anchor="middle" class="svg-tick">角频率 ω (rad/s) · 对数幅频渐近线</text>`;
    return wrapSvg("0 0 540 232", "Ex 09 由 Bode 渐近线反求传递函数原图", body);
  }

  // ---- 15. P15 Nyquist G(s)=10/[(s+1)(s+8)] ----
  function p15_nyquist() {
    // Re in [-1.25, 1.45], Im in [-0.8, 0.8]
    const x0 = 56, y0 = 24, w = 480, h = 230;
    const xMap = (re) => x0 + ((re - (-1.25)) / 2.7) * w;
    const yMap = (im) => y0 + ((0.8 - im) / 1.6) * h;

    const posPts = [];
    const negPts = [];
    for (let i = 0; i <= 220; i++) {
      const om = i === 0 ? 0 : Math.pow(10, -2 + (i / 220) * 4.2);
      const reD = 8 - om * om;
      const imD = 9 * om;
      const denom = reD * reD + imD * imD;
      const re = (10 * reD) / denom;
      const im = (-10 * imD) / denom;
      posPts.push(`${i === 0 ? "M" : "L"}${xMap(re).toFixed(1)},${yMap(im).toFixed(1)}`);
      negPts.push(`${i === 0 ? "M" : "L"}${xMap(re).toFixed(1)},${yMap(-im).toFixed(1)}`);
    }

    const body = `
      <line x1="${x0}" y1="${yMap(0).toFixed(1)}" x2="${x0 + w}" y2="${yMap(0).toFixed(1)}" class="svg-axis" />
      <line x1="${xMap(0).toFixed(1)}" y1="${y0}" x2="${xMap(0).toFixed(1)}" y2="${y0 + h}" class="svg-axis" />
      <path d="${posPts.join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2.6" />
      <path d="${negPts.join(" ")}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4" />
      <!-- Critical point (-1, j0) -->
      <circle cx="${xMap(-1).toFixed(1)}" cy="${yMap(0).toFixed(1)}" r="4.5" fill="var(--warn)" />
      <text x="${xMap(-1).toFixed(1)}" y="${yMap(0).toFixed(1) - 12}" text-anchor="middle" class="svg-label-warn">(−1, j0)</text>
      <!-- Start point (1.25, 0) -->
      <circle cx="${xMap(1.25).toFixed(1)}" cy="${yMap(0).toFixed(1)}" r="4" fill="var(--teal)" />
      <text x="${xMap(1.25).toFixed(1) - 4}" y="${yMap(0).toFixed(1) - 12}" text-anchor="end" class="svg-label-teal">ω=0: (1.25, 0)</text>
      <!-- Imag crossing (0, -0.393) -->
      <circle cx="${xMap(0).toFixed(1)}" cy="${yMap(-0.3928).toFixed(1)}" r="4" fill="var(--accent)" />
      <text x="${xMap(0).toFixed(1) - 8}" y="${yMap(-0.3928).toFixed(1) + 16}" text-anchor="end" class="svg-tick">−j0.393 (ω=√8)</text>
      <!-- Origin -->
      <circle cx="${xMap(0).toFixed(1)}" cy="${yMap(0).toFixed(1)}" r="3.5" class="svg-dot" />
      <text x="${xMap(-0.18).toFixed(1)}" y="${yMap(0.16).toFixed(1)}" text-anchor="end" class="svg-tick">ω→∞ 趋原点 (∠−180°)</text>
      <!-- Legend -->
      <text x="${x0 + 10}" y="${y0 + 14}" class="svg-tick" fill="var(--accent)">实线: ω ≥ 0 ｜ 虚线: ω &lt; 0</text>
      <text x="${x0 + w - 4}" y="${yMap(0).toFixed(1) + 14}" text-anchor="end" class="svg-tick">Re G(jω)</text>
      <text x="${xMap(0).toFixed(1) + 8}" y="${y0 + 12}" class="svg-tick">Im G(jω)</text>`;
    return wrapSvg("0 0 560 272", "Ex 10 G(s)=10/[(s+1)(s+8)] 的完整 Nyquist 曲线", body);
  }

  // ---- Syllabus Diagram: Phase/Gain Margin ----
  function margin() {
    const body = `
      <line x1="60" y1="70" x2="430" y2="70" class="svg-axis" />
      <line x1="60" y1="20" x2="60" y2="120" class="svg-axis" />
      <path d="M 70 30 L 170 50 L 390 112" fill="none" stroke="var(--accent)" stroke-width="2.4" />
      <line x1="242" y1="70" x2="242" y2="195" stroke="var(--teal)" stroke-dasharray="4 3" />
      <line x1="335" y1="70" x2="335" y2="195" stroke="var(--warn)" stroke-dasharray="4 3" />
      <circle cx="242" cy="70" r="4" fill="var(--teal)" />
      <circle cx="335" cy="96" r="4" fill="var(--warn)" />
      <text x="52" y="74" text-anchor="end" class="svg-tick">0 dB</text>
      <text x="242" y="60" text-anchor="middle" class="svg-label-teal">ωc (|G|=1)</text>
      <text x="335" y="60" text-anchor="middle" class="svg-label-warn">ωg (∠−180°)</text>
      <line x1="335" y1="70" x2="335" y2="96" stroke="var(--warn)" stroke-width="2" />
      <text x="344" y="88" class="svg-label-warn">20 lg h</text>
      <!-- Phase -->
      <line x1="60" y1="195" x2="430" y2="195" class="svg-axis" />
      <line x1="60" y1="132" x2="60" y2="210" class="svg-axis" />
      <text x="52" y="199" text-anchor="end" class="svg-tick">−180°</text>
      <path d="M 70 144 Q 210 156 335 195 T 415 210" fill="none" stroke="var(--accent)" stroke-width="2.4" />
      <line x1="242" y1="168" x2="242" y2="195" stroke="var(--teal)" stroke-width="2.4" />
      <text x="234" y="185" text-anchor="end" class="svg-label-teal">γ &gt; 0</text>`;
    return wrapSvg("0 0 470 225", "截止频率 ωc、相角裕度 γ 与幅值裕度 h 示意", body);
  }

  // ---- Syllabus Diagram: 2nd order s-plane poles ----
  function step2nd() {
    const body = `
      <line x1="40" y1="115" x2="320" y2="115" class="svg-axis" />
      <line x1="260" y1="20" x2="260" y2="210" class="svg-axis" />
      <line x1="260" y1="115" x2="150" y2="45" stroke="var(--accent)" stroke-width="2" />
      <line x1="260" y1="115" x2="150" y2="185" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3" />
      <line x1="150" y1="45" x2="150" y2="115" stroke="var(--muted)" stroke-dasharray="3 3" />
      <text x="150" y="49" text-anchor="middle" class="svg-label-warn">✕</text>
      <text x="150" y="190" text-anchor="middle" class="svg-label-warn">✕</text>
      <text x="150" y="132" text-anchor="middle" class="svg-tick">−ζωₙ</text>
      <text x="270" y="50" class="svg-tick">jωd = jωₙ√(1−ζ²)</text>
      <text x="218" y="106" class="svg-label-teal">φ = arccos ζ</text>
      <text x="196" y="68" class="svg-label-accent">ωₙ</text>
      <text x="315" y="108" text-anchor="end" class="svg-tick">Re(s)</text>
      <text x="268" y="26" class="svg-tick">Im(s)</text>`;
    return wrapSvg("0 0 360 220", "欠阻尼二阶系统 s 平面极点几何关系", body);
  }

  const MAP = {
    p01_rc,
    p02_rlc,
    p03_rc_parallel,
    p04_rlc_mixed,
    p05_mason,
    p06_block_cross,
    p07_2_12,
    p08_braking,
    p10_2nd_order,
    p12_unity_fb,
    p13_bode,
    p14_inv_bode,
    p15_nyquist,
    margin,
    step2nd
  };

  function render(id) {
    const fn = MAP[id];
    return fn ? fn() : "";
  }

  return { render, ids: Object.keys(MAP) };
})();
