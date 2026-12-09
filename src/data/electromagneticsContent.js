/**
 * 電磁気工学（Electromagnetics）専用のリッチ学習コンテンツ
 * 参照元：電磁気工学ノート.pdf (P.1〜P.16), 電磁気工学演習問題.pdf (#09, #11)
 * ※ 今後追加される最終回ノートもこのファイルに追記するだけで反映可能
 */

export const ELECTROMAGNETICS_CONTENT = {
  notice:
    '授業ノート（P.1〜16）および演習問題（#09・#11）をもとに構成しています。ノート左上に「◎」が付いている定期試験の重要箇所と、論述対策（①単極誘導・②スイッチ付き回路）を重点的にまとめています。',

  // ◎ 定期試験 必出ポイント（ノート左上 ◎ の3大テーマ）
  examHighlights: [
    {
      tag: '◎ 試験必出 1（ノート P.3）',
      title: '① 単極誘導 & ② スイッチ付き回路の論述',
      targetAnchor: '#essay-drills',
      summary:
        '「なぜ誘導電流が発生しないのか（またはなぜ $\\phi_{em} = -d\\Phi/dt$ で説明できないのか）」を、誘導電場 $\\nabla \\times \\boldsymbol{E} = -\\partial \\boldsymbol{B}/\\partial t$ とローレンツ力 $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ の2軸で論理的に説明する問題。',
      keyFormula: '$$\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B}), \\quad \\nabla \\times \\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}}{\\partial t}$$',
    },
    {
      tag: '◎ 試験必出 2（ノート P.15 / 例題1）',
      title: '変位電流と円形コンデンサ極板内外の磁場 $B(r,t)$',
      targetAnchor: '#unit-displacement',
      summary:
        '半径 $R$ の円形極板コンデンサに電流 $I(t)$ が流れるとき、変位電流密度 $i_d = I / (\\pi R^2)$ からアンペール・マクスウェルの法則で極板内（$r < R$）と極板外（$r \\ge R$）の磁束密度を場合分けして導出する問題。',
      keyFormula: '$$B(r,t) = \\begin{cases} \\dfrac{\\mu_0 r}{2\\pi R^2} I(t) & (r < R) \\\\[8pt] \\dfrac{\\mu_0 I(t)}{2\\pi r} & (r \\ge R) \\end{cases}$$',
    },
    {
      tag: '◎ 試験必出 3（ノート P.16）',
      title: 'マクスウェルの方程式（全4式：積分形・微分形）',
      targetAnchor: '#maxwell-table',
      summary:
        '電磁気学の集大成となる4つの基本方程式を「積分形」と「微分形」の両方で正確に書けること。特にガウスの法則の $\\rho\\,[\\text{C/m}^3]$、ファラデーの負号、アンペール・マクスウェルの変位電流項 $\\varepsilon_0 \\mu_0 \\partial\\boldsymbol{E}/\\partial t$ に注意。',
      keyFormula: '$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{i} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}$$',
    },
  ],

  // 論述テスト完全対策：①単極誘導 & ②スイッチ付き回路
  essayDrills: [
    {
      id: 'switch-circuit',
      badge: '◎ 論述対策 ②（ノート P.3 右）',
      title: '② スイッチ付き回路：なぜ誘導電流が発生しないのか？',
      situation:
        '左端に電圧計 $V$、下辺に時間変化しない一様静磁場 $\\boldsymbol{B}$（紙面手前向き $\\odot$）の「磁場印加ゾーン」がある。スイッチ $S_1 \\to S_2 \\to S_3 \\to S_4 \\to S_5$ を順に切り替え（$S_1$ 開・$S_2$ 閉 → $S_2$ 開・$S_3$ 閉 → …）ていくと、閉回路の面積と囲む磁束 $\\Phi$ が増えているように見えるが、誘導電流（起電力）は発生しない。',
      svg: `
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="スイッチ付き回路と磁場印加ゾーンの模式図">
          <defs>
            <pattern id="bpGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
            <linearGradient id="zoneFill1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(229,200,142,0.16)" />
              <stop offset="100%" stop-color="rgba(244,114,182,0.12)" />
            </linearGradient>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGrid1)" />
          <!-- Top & Bottom Rails -->
          <line x1="66" y1="54" x2="386" y2="54" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="168" x2="386" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="54" x2="66" y2="92" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="130" x2="66" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <!-- Voltmeter -->
          <circle cx="66" cy="111" r="19" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="66" y="116" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="600">V</text>
          <!-- Static Magnetic Field Zone -->
          <rect x="130" y="144" width="270" height="44" rx="7" fill="url(#zoneFill1)" stroke="#e5c88e" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="265" y="206" text-anchor="middle" fill="#f5e3bc" font-size="11">磁場印加ゾーン（静磁場 B：∂B/∂t = 0 → rot E = 0）</text>
          <!-- B field out-of-page dot -->
          <circle cx="422" cy="166" r="8" fill="none" stroke="#e5c88e" stroke-width="1.3" />
          <circle cx="422" cy="166" r="2.2" fill="#e5c88e" />
          <text x="437" y="171" fill="#f5e3bc" font-size="13" font-weight="600">B</text>
          <!-- Sequential Switch Arrow -->
          <path d="M 145 24 L 380 24" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="3 2" />
          <polygon points="384,24 377,20 377,28" fill="#7dd3fc" />
          <text x="265" y="16" text-anchor="middle" fill="#bae6fd" font-size="10.5">順に切替（導線自体は移動せず v = 0）</text>
          <!-- 5 Schematic Switches -->
          <g stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round">
            <line x1="154" y1="54" x2="154" y2="74" /><circle cx="154" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="154" y1="74" x2="165" y2="93" stroke="#e5c88e" />
            <circle cx="154" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="154" y1="96" x2="154" y2="168" />

            <line x1="212" y1="54" x2="212" y2="74" /><circle cx="212" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="212" y1="74" x2="223" y2="93" stroke="#e5c88e" />
            <circle cx="212" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="212" y1="96" x2="212" y2="168" />

            <line x1="270" y1="54" x2="270" y2="74" /><circle cx="270" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="270" y1="74" x2="281" y2="93" stroke="#e5c88e" />
            <circle cx="270" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="270" y1="96" x2="270" y2="168" />

            <line x1="328" y1="54" x2="328" y2="74" /><circle cx="328" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="328" y1="74" x2="339" y2="93" stroke="#e5c88e" />
            <circle cx="328" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="328" y1="96" x2="328" y2="168" />

            <line x1="386" y1="54" x2="386" y2="74" /><circle cx="386" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="386" y1="74" x2="397" y2="93" stroke="#e5c88e" />
            <circle cx="386" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="386" y1="96" x2="386" y2="168" />
          </g>
          <g fill="#bae6fd" font-size="11" text-anchor="middle" font-weight="500">
            <text x="154" y="42">S₁</text>
            <text x="212" y="42">S₂</text>
            <text x="270" y="42">S₃</text>
            <text x="328" y="42">S₄</text>
            <text x="386" y="42">S₅</text>
          </g>
        </svg>
      `,
      logicSteps: [
        {
          step: '論理ステップ 1：起電力が生じる物理的原因を2つ挙げる',
          detail:
            '導体中の電荷 $q$ を動かして誘導電流を生じさせる力は、ローレンツ力の式 $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ より、①「磁場の時間変化による誘導電場 $\\boldsymbol{E}$」か、②「磁場中を導体が物理的に運動することによるローレンツ力 $q(\\boldsymbol{v} \\times \\boldsymbol{B})$」のいずれかである。',
        },
        {
          step: '論理ステップ 2：誘導電場 E がゼロであることを示す',
          detail:
            '印加されている磁場 $\\boldsymbol{B}$ は時間変化しない静磁場なので $\\dfrac{\\partial \\boldsymbol{B}}{\\partial t} = \\boldsymbol{0}$。ファラデーの法則の微分形 $\\nabla \\times \\boldsymbol{E} = -\\dfrac{\\partial \\boldsymbol{B}}{\\partial t} = \\boldsymbol{0}$ より、回路に沿って電荷を駆動する誘導電場は発生しない。',
        },
        {
          step: '論理ステップ 3：導体の運動によるローレンツ力がゼロであることを示す',
          detail:
            'スイッチ $S_1 \\to S_5$ を順に切り替えているだけで、導線（および導線内の自由電子）そのものは磁場中を物理的に移動していない（$\\boldsymbol{v} = \\boldsymbol{0}$）。したがって $q(\\boldsymbol{v} \\times \\boldsymbol{B}) = \\boldsymbol{0}$ となり、ローレンツ力も働かない。',
        },
        {
          step: '論理ステップ 4：なぜ公式 φ_em = -dΦ/dt が適用できないか結論づける',
          detail:
            '以上より $\\boldsymbol{F} = \\boldsymbol{0}$ のため誘導電流は発生しない。$\\phi_{em} = -d\\Phi/dt$ は「同一の導体閉回路が連続的に変形・移動する場合」または「磁場が時間変化する場合」に成り立つ式であり、スイッチ切替のように**物理的に別の導線へ乗り換えるだけの場合には見かけの磁束変化に適用できない**。',
        },
      ],
      modelAnswer:
        '電荷を動かす力は $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ である。本回路では、(1) 磁場が時間変化しないため $\\text{rot}\\,\\boldsymbol{E} = -\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ で誘導電場が生じず、(2) スイッチ切替のみで導線自体は運動していないため $\\boldsymbol{v} = \\boldsymbol{0}$ でローレンツ力も働かない。よって $\\boldsymbol{F} = \\boldsymbol{0}$ となり誘導電流は発生しない。',
    },
    {
      id: 'homopolar-induction',
      badge: '◎ 論述対策 ①（ノート P.3 左）',
      title: '① 単極誘導（ファラデーの円盤）：公式 $-d\\Phi/dt$ が使えない理由と電流発生の仕組み',
      situation:
        '静止した棒磁石（N極が上）の上で、金属円盤が速度 $\\boldsymbol{v}$（角速度 $\\omega$）で回転している。円盤の中心軸と外周縁にブラシ（接点）をあてて検流計 $G$ を接続する。磁場も回路の幾何学的形状も時間変化していない（$d\\Phi/dt = 0$ に見える）が、この装置では**ローレンツ力によって誘導電流が発生する**（一方で、もし導体と磁場の相対運動による $\\boldsymbol{v}\\times\\boldsymbol{B}$ の線積分がゼロになる条件では発生しない）。',
      svg: `
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="単極誘導（回転する金属円盤と静止した磁石）の模式図">
          <defs>
            <pattern id="bpGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
            <linearGradient id="diskGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(186,230,253,0.28)" />
              <stop offset="100%" stop-color="rgba(125,211,252,0.07)" />
            </linearGradient>
            <linearGradient id="magN" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(229,200,142,0.34)" />
              <stop offset="100%" stop-color="rgba(229,200,142,0.14)" />
            </linearGradient>
            <linearGradient id="magS" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(125,211,252,0.26)" />
              <stop offset="100%" stop-color="rgba(96,165,250,0.12)" />
            </linearGradient>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGrid2)" />
          <!-- External Circuit & Galvanometer -->
          <path d="M 190 98 L 190 36 L 348 36 L 348 106 L 272 106" fill="none" stroke="#e2e8f0" stroke-width="1.8" />
          <circle cx="272" cy="36" r="17" fill="#080e1c" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="272" y="41" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">G</text>
          <!-- Faraday Metallic Disk -->
          <path d="M 108 102 L 108 115 A 82 24 0 0 0 272 115 L 272 102" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" stroke-width="1.5" />
          <ellipse cx="190" cy="102" rx="82" ry="24" fill="url(#diskGrad)" stroke="#bae6fd" stroke-width="1.8" />
          <!-- Radial Lorentz Force Vector F = q(v x B) -->
          <line x1="194" y1="102" x2="262" y2="105" stroke="#e5c88e" stroke-width="1.8" />
          <polygon points="266,105 258,101 258,109" fill="#e5c88e" />
          <text x="228" y="95" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">F = q(v×B)</text>
          <!-- Disk rotation arrow -->
          <path d="M 142 112 A 50 14 0 0 0 236 112" fill="none" stroke="#7dd3fc" stroke-width="1.6" />
          <polygon points="238,111 230,107 232,116" fill="#7dd3fc" />
          <text x="292" y="124" fill="#bae6fd" font-size="11">金属円盤が v で回転</text>
          <!-- Brushes -->
          <circle cx="190" cy="100" r="3.8" fill="#e5c88e" />
          <circle cx="272" cy="106" r="3.8" fill="#e5c88e" />
          <!-- Stationary Cylindrical Magnet -->
          <rect x="166" y="144" width="48" height="30" rx="2" fill="url(#magN)" stroke="#e5c88e" stroke-width="1.4" />
          <text x="190" y="164" text-anchor="middle" fill="#f5e3bc" font-size="13" font-weight="600">N</text>
          <rect x="166" y="174" width="48" height="28" rx="2" fill="url(#magS)" stroke="#7dd3fc" stroke-width="1.4" />
          <text x="190" y="193" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="600">S</text>
          <!-- Magnetic flux lines -->
          <line x1="146" y1="142" x2="146" y2="62" stroke="rgba(226,232,240,0.55)" stroke-width="1.3" stroke-dasharray="4 3" />
          <polygon points="146,57 142,65 150,65" fill="#cbd5e1" />
          <text x="130" y="68" fill="#e2e8f0" font-size="12" font-weight="600">B</text>
          <text x="230" y="175" fill="#f5e3bc" font-size="11">← 磁石は静止（∂B/∂t = 0）</text>
        </svg>
      `,
      logicSteps: [
        {
          step: '論理ステップ 1：なぜ φ_em = -dΦ/dt が直接使えないか（ノート：×）',
          detail:
            '磁石は静止しているため磁束密度 $\\boldsymbol{B}$ は時間変化しない（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）。また、円盤と外部導線がつくる幾何学的な領域も一定のため、見かけ上 $\\Phi = \\text{const}$ となり $-d\\Phi/dt = 0$ になってしまう。',
        },
        {
          step: '論理ステップ 2：正しくは「ローレンツ力の問題」として解く',
          detail:
            '金属円盤自体が磁場 $\\boldsymbol{B}$ の中を速度 $\\boldsymbol{v}$ で回転しているため、円盤内の自由電子（電荷 $q = -e$）にはローレンツ力 $\\boldsymbol{F} = q(\\boldsymbol{v} \\times \\boldsymbol{B})$ が**半径方向（中心⇔外周）**に働く。これが起電力 $\\phi_{em} = \\int_0^a (\\boldsymbol{v} \\times \\boldsymbol{B}) \\cdot d\\boldsymbol{l} = \\frac{1}{2}\\omega B a^2$ を生み、外部の静止導線・検流計 $G$ を通って電流が流れる。',
        },
        {
          step: '論理ステップ 3：逆に「誘導電流が発生しない条件」を問われたら？',
          detail:
            '① **円盤が静止し、軸対称な磁石だけを軸まわりに回転させた場合**：磁石の回転によっても空間の磁場 $\\boldsymbol{B}$ は時間変化せず（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）、円盤内の電荷も静止（$\\boldsymbol{v}=\\boldsymbol{0}$）なので、$\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B}) = \\boldsymbol{0}$ となり**誘導電流は発生しない**。<br/>② **外部の導線・検流計ごと円盤と一体で回転させた場合**：外部導線にも同じ大きさで逆向きのローレンツ力による起電力が生じ、閉回路一周の線積分 $\\oint (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l} = 0$ となって打ち消し合うため**誘導電流は発生しない**。',
        },
      ],
      modelAnswer:
        '単極誘導は $-d\\Phi/dt$ ではなくローレンツ力 $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ で説明する。円盤のみ回転すると円盤内の電荷に $q(\\boldsymbol{v}\\times\\boldsymbol{B})$ が働き電流が流れる。一方、円盤静止・磁石のみ回転時は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ $\\boldsymbol{v} = \\boldsymbol{0}$ で $\\boldsymbol{F} = \\boldsymbol{0}$ となり、外部回路ごと一体回転時も起電力が打ち消し合うため誘導電流は発生しない。',
    },
  ],

  // ◎ マクスウェルの方程式 4式対照表（ノート P.16）
  maxwellEquations: [
    {
      num: '①',
      name: 'ガウスの法則（電場）',
      integral: '$$\\int_S \\boldsymbol{E} \\cdot \\boldsymbol{n}\\,dS = \\frac{q}{\\varepsilon_0} = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$',
      differential: '$$\\nabla \\cdot \\boldsymbol{E} = \\frac{\\rho}{\\varepsilon_0}$$',
      meaning: '電荷 $\\rho\\,[\\text{C/m}^3]$ が電場の湧き出し口になる。',
    },
    {
      num: '②',
      name: 'ガウスの法則（磁場）',
      integral: '$$\\int_S \\boldsymbol{B} \\cdot \\boldsymbol{n}\\,dS = 0$$',
      differential: '$$\\nabla \\cdot \\boldsymbol{B} = 0$$',
      meaning: '単磁荷（N極だけ・S極だけ）は存在せず、磁力線は必ず閉じる。',
    },
    {
      num: '③',
      name: 'ファラデーの電磁誘導の法則',
      integral: '$$\\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l} = -\\frac{d\\Phi_B}{dt} = -\\frac{\\partial}{\\partial t}\\int_S \\boldsymbol{B} \\cdot \\boldsymbol{n}\\,dS$$',
      differential: '$$\\nabla \\times \\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}}{\\partial t}$$',
      meaning: '磁束密度の時間変化が、その変化を妨げる向き（負号）の渦電場をつくる。',
    },
    {
      num: '④',
      name: 'アンペール・マクスウェルの法則',
      integral: '$$\\oint_C \\boldsymbol{B} \\cdot d\\boldsymbol{l} = \\mu_0 \\int_S \\left(\\boldsymbol{i} + \\varepsilon_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}\\right) \\cdot \\boldsymbol{n}\\,dS$$',
      differential: '$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{i} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}$$',
      meaning: '伝導電流 $\\boldsymbol{i}$ だけでなく、電場の時間変化（変位電流）も磁場をつくる。',
    },
  ],

  // 単元別・授業ノート詳細解説（ノート P.1〜P.16）
  units: [
    {
      id: 'unit-induction',
      chapter: 'CHAPTER 01（ノート P.1〜P.5）',
      category: 'explanation',
      title: '電磁誘導の法則・レンツの法則・回転コイル',
      summary:
        '磁束の定義、ファラデーの法則（積分形・微分形）、ストークスの定理、回転する円形コイルの2通りの解法（ファラデー vs ローレンツ力）を整理。',
      blocks: [
        {
          heading: '1. 磁束とファラデーの電磁誘導の法則',
          body: '回路を縁とする面 $S$ を貫く磁束（Magnetic flux）は $\\Phi(t) = \\int_S \\boldsymbol{B}(\\boldsymbol{r}, t) \\cdot \\boldsymbol{n}(\\boldsymbol{r})\\,dS$ で定義される。磁束が時間変化すると誘導起電力 $\\phi_{em} = -\\dfrac{d\\Phi}{dt}$ が生じる。負号は**レンツの法則**（磁場の変化を妨げる向きに誘導電流・起電力が生じる）を表す。',
          formula: '$$\\phi_{em} = -\\frac{d\\Phi}{dt} = \\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l}$$',
        },
        {
          heading: '2. ストークスの定理による微分形の導出（ノート P.2）',
          body: '左辺の線積分にストークスの定理 $\\oint_C \\boldsymbol{E}\\cdot d\\boldsymbol{l} = \\int_S (\\text{rot}\\,\\boldsymbol{E})\\cdot \\boldsymbol{n}\\,dS$ を適用し、右辺とまとめると $\\int_S \\left(\\text{rot}\\,\\boldsymbol{E} + \\dfrac{\\partial \\boldsymbol{B}}{\\partial t}\\right)\\cdot \\boldsymbol{n}\\,dS = 0$。これが任意の面 $S$ で成り立つため、微分形が得られる。',
          formula: '$$\\text{rot}\\,\\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}(\\boldsymbol{r}, t)}{\\partial t}$$',
        },
        {
          heading: '3. 回転円形コイルの起電力：2通りの導出（P.143 例題1 / ノート P.4〜5）',
          body: '一様磁場 $\\boldsymbol{B}=(0,0,B)$ 中で半径 $a$ の円形コイルを $x$ 軸まわりに角速度 $\\omega$（$\\theta = \\omega t$）で回転させる。<br/>・**方法1（ファラデーの法則）**：$\\Phi(t) = \\pi a^2 B \\cos\\omega t \\implies \\phi_{em} = -\\dfrac{d\\Phi}{dt} = \\pi a^2 B \\omega \\sin\\omega t$。<br/>・**方法2（ローレンツ力）**：コイル上の微小部分（角度 $\\varphi$）の速度 $\\boldsymbol{v} = (0, -v\\sin\\omega t, v\\cos\\omega t)$（$v = a\\omega\\sin\\varphi$）より $\\boldsymbol{v}\\times\\boldsymbol{B} = (-vB\\sin\\omega t, 0, 0)$。微小線素 $d\\boldsymbol{l}=(-dl\\sin\\varphi, \\dots)$ と内積をとり一周積分すると $\\phi_{em} = \\int_0^{2\\pi} a\\omega B \\sin^2\\varphi \\sin\\omega t \\cdot a\\,d\\varphi = \\pi a^2 B \\omega \\sin\\omega t$ となり完全に一致！',
        },
      ],
    },
    {
      id: 'unit-inductance',
      chapter: 'CHAPTER 02（ノート P.6〜P.8）',
      category: 'explanation',
      title: '自己・相互インダクタンス、RL過渡現象、静磁場エネルギー',
      summary:
        'ソレノイドの自己インダクタンス、RL回路の時定数、相互インダクタンスの相反定理、磁気エネルギー密度の導出。',
      blocks: [
        {
          heading: '1. 自己インダクタンスとソレノイド（ノート P.7）',
          body: '巻数 $N$、電流 $I$、磁束 $\\Phi$ のとき自己インダクタンスは $L = \\dfrac{N\\Phi}{I}\\,[\\text{H}]$。長さ $l$、断面積 $S$、単位長さあたりの巻数 $n$ のソレノイドでは内部磁束密度 $B = \\mu_0 n I$（$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$）より、全巻数 $nl$ を掛けて $L = \\mu_0 n^2 S l$。',
          formula: '$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -L\\frac{dI(t)}{dt}, \\qquad L = \\mu_0 n^2 S l$$',
        },
        {
          heading: '2. RL回路の過渡現象と時定数（ノート P.7〜8）',
          body: '起電力 $\\phi$ の電源・抵抗 $R$・コイル $L$ の直列回路。<br/>・**SW OFF→ON**（$I(0)=0$）：$RI + L\\dfrac{dI}{dt} = \\phi$ を解くと $I(t) = \\dfrac{\\phi}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right)$。時定数 $\\tau = \\dfrac{L}{R}$。<br/>・**SW ON→OFF**（十分時間後 $I(0)=\\phi/R$）：$\\dfrac{dI}{dt} + \\dfrac{R}{L}I = 0$ より $I(t) = \\dfrac{\\phi}{R} e^{-\\frac{R}{L}t}$。',
        },
        {
          heading: '3. 相互インダクタンスと静磁場のエネルギー（ノート P.6, 8）',
          body: 'コイル1の電流 $I_1$ がコイル2（巻数 $N_2$）に鎖交磁束 $\\Phi_{21}$ をつくるとき $M_{21} = \\dfrac{N_2 \\Phi_{21}}{I_1}$。常に相反定理 **$M_{12} = M_{21} \\equiv M$** が成り立つ。またコイルが蓄える仕事 $W = L\\int_0^t I\\dfrac{dI}{dt}dt = \\dfrac{1}{2}LI^2$ より、体積 $V=Sl$ あたりの磁気エネルギー密度が求まる。',
          formula: '$$U_m = \\frac{1}{2}LI^2 = \\frac{1}{2\\mu_0}B^2 V \\implies u_m = \\frac{1}{2\\mu_0}B^2$$',
        },
      ],
    },
    {
      id: 'unit-oscillation',
      chapter: 'CHAPTER 03（ノート P.9〜P.13）',
      category: 'explanation',
      title: '変圧器・うず電流・LC電磁振動・RLC減衰振動',
      summary:
        '変圧器の巻数比、うず電流と表皮効果、LC振動のエネルギー保存とRLC減衰振動の減衰項。',
      blocks: [
        {
          heading: '1. 変圧器の原理とうず電流・表皮効果（ノート P.9〜10）',
          body: '変圧器の3つの役割は「①電圧変換・②インピーダンス変換・③直流絶縁」。鉄心中の共通磁束 $\\Phi_m$ が時間変化するため $\\dfrac{e_1}{e_2} = \\dfrac{v_1}{v_2} = \\dfrac{N_1}{N_2}$。<br/>また導体板に変化磁場を加えると**うず電流**が生じ、ジュール熱による損失（うず電流損）の原因となる一方、電磁ブレーキや誘導電動機に応用される。高周波電流が導線表面付近に集中する現象を**表皮効果**（内部でうず電流が元電流と打ち消し合う）という。',
        },
        {
          heading: '2. LC回路の電磁振動（ノート P.11〜12）',
          body: '抵抗のない理想LC回路では静電エネルギー $U_E = \\dfrac{q^2}{2C}$ と磁気エネルギー $U_B = \\dfrac{1}{2}Li^2$ の総和 $U = U_E + U_B$ が一定（$\\dfrac{dU}{dt}=0$）。微分方程式 $L\\dfrac{d^2 q}{dt^2} + \\dfrac{q}{C} = 0$ より、角振動数 $\\omega = \\dfrac{1}{\\sqrt{LC}}$ で永久に単振動する。',
          formula: '$$q(t) = Q\\cos(\\omega t + \\phi), \\qquad \\omega = \\frac{1}{\\sqrt{LC}}$$',
        },
        {
          heading: '3. RLC回路の減衰振動（ノート P.13）',
          body: '抵抗 $R$ によるジュール熱消費 $\\dfrac{dU}{dt} = -i^2 R$ を加えると $L\\dfrac{d^2 q}{dt^2} + R\\dfrac{dq}{dt} + \\dfrac{1}{C}q = 0$。振幅が指数関数 $\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)$ で減衰しながら振動する（※演習問題#11 問7に直結！）。',
          formula: '$$q(t) = Q \\exp\\!\\left(-\\frac{R}{2L}t\\right)\\cos(\\omega\' t + \\phi), \\quad \\omega\' = \\sqrt{\\omega^2 - \\left(\\frac{R}{2L}\\right)^2}$$',
        },
      ],
    },
    {
      id: 'unit-displacement',
      chapter: 'CHAPTER 04（ノート P.13〜P.16 / ◎ 試験必出）',
      category: 'supplement',
      title: '◎ 変位電流とアンペール・マクスウェルの法則（P.179 例題1）',
      summary:
        'コンデンサ極板間でアンペールの法則が破綻する理由、変位電流の導入、そして◎印の円形コンデンサ極板内外の磁場導出。',
      blocks: [
        {
          heading: '1. なぜ「変位電流」が必要なのか？（ノート P.13〜14）',
          body: 'コンデンサを充電中の回路で、導線を囲む閉曲線 $C$ を張る2つの曲面 $S_1$（導線を貫く）と $S_2$（極板間を通る）を考える。$S_1$ では $\\int_{S_1}\\boldsymbol{i}\\cdot d\\boldsymbol{S} = I \\neq 0$ だが、$S_2$ には伝導電流が流れていないため $0$ となり、従来のアンペールの法則 $\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0 I$ が矛盾する（数学的にも $\\nabla\\cdot(\\nabla\\times\\boldsymbol{B}) = 0$ なのに $\\mu_0 \\nabla\\cdot\\boldsymbol{i} \\neq 0$ となる）。<br/>極板間の電場 $E = \\dfrac{Q}{\\varepsilon_0 S}$ より電束 $\\Phi_E = \\varepsilon_0 E S = Q$ の時間微分 $\\dfrac{d\\Phi_E}{dt} = \\varepsilon_0 S \\dfrac{dE}{dt} = I(t) = I_d$（**変位電流**）を導入することで矛盾が解消された。',
          formula: '$$\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0 (I + I_d) = \\mu_0 \\int_S \\left(\\boldsymbol{i} + \\varepsilon_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}\\right)\\cdot \\boldsymbol{n}\\,dS$$',
        },
        {
          heading: '2. ◎ 試験必出：円形コンデンサ極板内外の磁場（ノート P.15 / P.179 例題1）',
          body: '半径 $R$ の円形極板コンデンサに電流 $I(t)$ が流れるとき、極板間の変位電流密度は一様で $i_d = \\dfrac{I_d}{S} = \\varepsilon_0 \\dfrac{dE}{dt} = \\dfrac{I(t)}{\\pi R^2}$。<br/>中心軸から距離 $r$ の円周 $C$ にアンペール・マクスウェルの法則を適用する：<br/>・**極板内部（$r < R$）**：円内を通る変位電流は $i_d \\cdot \\pi r^2 = \\dfrac{I(t)}{\\pi R^2} \\pi r^2$。よって $2\\pi r B = \\mu_0 \\dfrac{I(t)}{\\pi R^2}\\pi r^2 \\implies B(r,t) = \\dfrac{\\mu_0 r}{2\\pi R^2}I(t)$。<br/>・**極板外部（$r \\ge R$）**：円内に極板全体（面積 $\\pi R^2$）が含まれるため $2\\pi r B = \\mu_0 I(t) \\implies B(r,t) = \\dfrac{\\mu_0 I(t)}{2\\pi r}$。',
          formula: '$$B(r,t) = \\begin{cases} \\dfrac{\\mu_0 r}{2\\pi R^2}I(t) & (r < R：r\\text{に比例}) \\\\[8pt] \\dfrac{\\mu_0 I(t)}{2\\pi r} & (r \\ge R：1/r\\text{に反比例}) \\end{cases}$$',
          svg: `
            <svg viewBox="0 0 640 220" class="diagram-svg" role="img" aria-label="円形コンデンサ極板内外のアンペール周回路と磁束密度B(r)のグラフ">
              <defs>
                <pattern id="bpGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="220" rx="10" fill="url(#bpGrid3)" />
              <!-- Left Panel: Plate Cross-Section / Plan View -->
              <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">極板間の変位電流と周回路 C</text>
              <circle cx="150" cy="116" r="54" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
              <!-- r < R Amperian loop -->
              <circle cx="150" cy="116" r="30" fill="none" stroke="#e5c88e" stroke-width="1.6" stroke-dasharray="4 3" />
              <!-- r >= R Amperian loop -->
              <circle cx="150" cy="116" r="78" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 3" />
              <!-- Radius arrows -->
              <line x1="150" y1="116" x2="204" y2="116" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="176" y="110" fill="#bae6fd" font-size="11">R</text>
              <line x1="150" y1="116" x2="128" y2="96" stroke="#e5c88e" stroke-width="1.2" />
              <text x="122" y="92" fill="#f5e3bc" font-size="10.5">r&lt;R</text>
              <text x="150" y="206" text-anchor="middle" fill="#94a3b8" font-size="10.5">r≧R の閉曲線は全変位電流 I_d = I(t) を囲む</text>

              <!-- Divider -->
              <line x1="305" y1="22" x2="305" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right Panel: B(r) vs r Plot -->
              <text x="475" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">距離 r と磁束密度 B(r) の変化</text>
              <!-- Axes -->
              <line x1="350" y1="176" x2="600" y2="176" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="604,176 597,172 597,180" fill="#cbd5e1" />
              <line x1="350" y1="176" x2="350" y2="48" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="350,44 346,51 354,51" fill="#cbd5e1" />
              <text x="610" y="180" fill="#e2e8f0" font-size="11.5">r</text>
              <text x="332" y="54" fill="#e2e8f0" font-size="11.5">B(r)</text>
              <!-- Peak dashed line at r = R -->
              <line x1="435" y1="68" x2="435" y2="176" stroke="rgba(229,200,142,0.45)" stroke-width="1.2" stroke-dasharray="4 3" />
              <text x="435" y="192" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">R</text>
              <!-- Linear inside (r < R) + 1/r decay outside (r >= R) -->
              <line x1="350" y1="176" x2="435" y2="68" stroke="#e5c88e" stroke-width="2.4" />
              <path d="M 435 68 Q 470 116 588 150" fill="none" stroke="#7dd3fc" stroke-width="2.4" />
              <circle cx="435" cy="68" r="4" fill="#f5e3bc" />
              <text x="444" y="64" fill="#f5e3bc" font-size="10.5">最大値 μ₀I / (2πR)</text>
              <text x="372" y="114" fill="#f5e3bc" font-size="10.5">∝ r</text>
              <text x="518" y="116" fill="#bae6fd" font-size="10.5">∝ 1/r</text>
            </svg>
          `,
        },
      ],
    },
  ],

  // 演習問題（#09 全6問・#11 全7問）完全解答
  exercises: [
    {
      set: '#09 演習問題（電磁誘導）',
      items: [
        {
          no: '問1',
          question: '巻数 $N$ のコイルに $\\Phi = \\Phi_0 \\sin \\omega t$ の変化磁束が鎖交するとき、コイル内に生ずる起電力を求めよ。',
          hint: 'ファラデーの電磁誘導の法則 $\\phi_{em} = -N \\dfrac{d\\Phi}{dt}$ をそのまま時間微分する。',
          solution: '$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -N\\frac{d}{dt}(\\Phi_0 \\sin\\omega t) = -N\\Phi_0 \\omega \\cos\\omega t$$',
        },
        {
          no: '問2',
          question:
            '一辺の長さ $l$、巻数 $N$ の正方形コイルがあり、その相隣る2辺を $x, y$ 軸とする。磁束密度 $B = a\\sin\\pi x \\cdot \\sin\\pi y \\cdot \\sin(2\\pi f t)$ の変化磁界が面に垂直な方向にあるとき、コイルに生ずる起電力を求めよ。',
          hint: 'まず正方形領域 $0 \\le x \\le l, 0 \\le y \\le l$ で二重積分して磁束 $\\Phi(t)$ を求め、その後 $-N\\dfrac{d\\Phi}{dt}$ を計算する（ノート P.2 参照）。',
          solution:
            '$$\\Phi(t) = \\int_0^l \\int_0^l a\\sin(\\pi x)\\sin(\\pi y)\\sin(2\\pi ft)\\,dx\\,dy = a\\left[\\frac{1-\\cos(\\pi l)}{\\pi}\\right]^2 \\sin(2\\pi ft)$$ $$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -\\frac{2Naf}{\\pi}(1 - \\cos\\pi l)^2 \\cos(2\\pi ft)$$',
        },
        {
          no: '問3',
          question: '2辺 $a, b$、巻数 $N$ の長方形コイルを、一様磁界 $H$（磁束密度 $B = \\mu_0 H$）の中で、磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させるとき、コイルに発生する起電力を求めよ。',
          hint: '時刻 $t$ でコイル法線と磁界のなす角を $\\theta = \\omega t$ とする。ノート P.3 の指示どおり $B$ で表すことも確認。',
          solution:
            '面積 $S = ab$ より鎖交磁束は $\\Phi(t) = B ab \\cos\\omega t = \\mu_0 H ab \\cos\\omega t$。$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = N B a b \\omega \\sin\\omega t = N\\mu_0 H a b \\omega \\sin\\omega t$$',
        },
        {
          no: '問4',
          question: '半径 $a$、長さ $l$、巻数 $N_1$ のソレノイドに電流 $I$ を流し、その中心で半径 $b$、巻数 $N_2$ の小コイルを角速度 $\\omega$ で回転させるとき、小コイルに発生する起電力を求めよ。',
          hint: 'ソレノイド内部の磁束密度は $B = \\mu_0 \\dfrac{N_1}{l} I$。小コイルの面積は $\\pi b^2$。',
          solution:
            '小コイルを貫く磁束は $\\Phi(t) = B(\\pi b^2)\\cos\\omega t = \\dfrac{\\mu_0 \\pi b^2 N_1 I}{l}\\cos\\omega t$。$$\\phi_{em} = -N_2\\frac{d\\Phi}{dt} = \\frac{\\mu_0 \\pi b^2 N_1 N_2 I \\omega}{l}\\sin\\omega t$$',
        },
        {
          no: '問5',
          question:
            '面積 $S$、巻数 $N$、抵抗 $R$ の長方形コイルを、磁束密度 $B$ の一様な磁界中で磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させる。(1) 磁界に垂直な位置から半回転する間に移動する電気量、(2) その間の電流の平均値、(3) 起電力の最大値を生ずる角度と最大値を求めよ。',
          hint: '移動電気量は $Q = \\int i\\,dt = \\dfrac{N|\\Delta\\Phi|}{R}$。半回転で磁束は $+BS \\to -BS$ と $2BS$ 変化する。',
          solution:
            '(1) $\\Phi$ が $BS$ から $-BS$ へ変化するので $Q = \\dfrac{N(BS - (-BS))}{R} = \\dfrac{2NBS}{R}$。<br/>(2) 半回転の時間は $t = \\dfrac{\\pi}{\\omega}$ なので、平均電流 $\\bar{I} = \\dfrac{Q}{\\pi/\\omega} = \\dfrac{2NBS\\omega}{\\pi R}$。<br/>(3) $\\phi_{em} = NBS\\omega\\sin\\theta$ より、最大値を生ずる角度は $\\theta = \\dfrac{\\pi}{2}$ (90°)（または $\\dfrac{3\\pi}{2}$：コイル面が磁界と平行のとき）、最大値は $\\phi_{em,\\max} = NBS\\omega$。',
        },
        {
          no: '問6',
          question: '長さ $l$、断面積 $S$、総巻数 $N$ のソレノイドに流れていた電流 $I_0$ を断つと、そのあとどれだけの電気量が移動するか。ただし回路の全抵抗を $R$ とする。',
          hint: '初期磁束 $\\Phi_0 = \\mu_0 \\dfrac{N}{l}I_0 S$ が $0$ になるまでの磁束変化を使う（$Q = \\dfrac{LI_0}{R}$ と同じ）。',
          solution:
            '$$Q = \\int_0^\\infty \\frac{N}{R}\\left(-\\frac{d\\Phi}{dt}\\right)dt = \\frac{N\\Phi_0}{R} = \\frac{\\mu_0 N^2 S I_0}{R l}$$',
        },
      ],
    },
    {
      set: '#11 演習問題（インダクタンス・磁気エネルギー・減衰振動）',
      items: [
        {
          no: '問1',
          question: '巻数 100 のコイルに電流 200 mA 流したとき、$5 \\times 10^{-3}\\,\\text{Wb}$ の磁束が生じた。自己インダクタンスを求めよ。',
          hint: '$L = \\dfrac{N\\Phi}{I}$ に単位を SI（A, Wb）に揃えて代入。',
          solution: '$$L = \\frac{100 \\times 5 \\times 10^{-3}}{0.2} = 2.5\\,\\text{H}$$',
        },
        {
          no: '問2',
          question: 'あるコイルに 1 ms の間に一様な割合で 500 mA 変化する電流を流したところ、50 V の誘導起電力が発生した。コイルの自己インダクタンスを求めよ。',
          hint: '$|V| = L\\left|\\dfrac{\\Delta I}{\\Delta t}\\right|$ を $L$ について解く。',
          solution: '$$L = \\frac{50}{0.5 / (1 \\times 10^{-3})} = \\frac{50}{500} = 0.1\\,\\text{H}\\;(100\\,\\text{mH})$$',
        },
        {
          no: '問3',
          question: '2つのコイル A, B がある。コイル A に 5 A の電流を流したとき、巻数 150 のコイル B と鎖交する磁束が $8 \\times 10^{-3}\\,\\text{Wb}$ だった。相互インダクタンスを求めよ。',
          hint: '$M = \\dfrac{N_B \\Phi_{BA}}{I_A}$ を計算する。',
          solution: '$$M = \\frac{150 \\times 8 \\times 10^{-3}}{5} = 0.24\\,\\text{H}\\;(240\\,\\text{mH})$$',
        },
        {
          no: '問4',
          question: '2本の半径 $a\\,(\\text{m})$ の無限長直線状導線を間隔 $d\\,(\\text{m})$ で平行に配置したときの相互インダクタンスを求めよ。平行導線には往復電流が流れ、$a \\ll d$ とする。',
          hint: '片方の無限長導線が距離 $r$ につくる磁束密度 $B = \\dfrac{\\mu_0 I}{2\\pi r}$ を $r = a$ から $d$ まで積分し、単位長さあたりの鎖交磁束を求める。',
          solution:
            '導線1の電流 $I$ により2導線間（単位長さあたり）を貫く磁束は $\\Phi = \\int_a^d \\dfrac{\\mu_0 I}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{d}{a}$。よって単位長さあたりの相互インダクタンスは $$M\' = \\frac{\\Phi}{I} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{d}{a}\\,[\\text{H/m}]$$（※往復2本の外部自己インダクタンス合計を考える場合はその2倍の $\\dfrac{\\mu_0}{\\pi}\\ln\\dfrac{d}{a}$ となる点も区別しておこう。）',
        },
        {
          no: '問5',
          question: '自己インダクタンス 1 H に 10 A の電流が流れているとき、インダクタンスに蓄えられるエネルギーはいくらか。',
          hint: '$U_m = \\dfrac{1}{2}LI^2$ に代入。',
          solution: '$$U_m = \\frac{1}{2} \\times 1 \\times 10^2 = 50\\,\\text{J}$$',
        },
        {
          no: '問6',
          question: '長さ 20 cm、断面積 $3\\,\\text{cm}^2$、比透磁率 3000 の環状フェライトコアに 1200 回のコイルを巻き、500 mA の電流を流したとき、フェライトコアに蓄えられるエネルギーを求めよ。',
          hint: '透磁率 $\\mu = \\mu_0 \\mu_r$ を使って $L = \\dfrac{\\mu N^2 S}{l}$ を求め、$U_m = \\dfrac{1}{2}LI^2$ を計算する。単位換算（$\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$）に注意！',
          solution:
            '$l=0.2\\,\\text{m}$、$S=3\\times 10^{-4}\\,\\text{m}^2$、$\\mu = 4\\pi\\times 10^{-7}\\times 3000 \\approx 3.77\\times 10^{-3}\\,\\text{H/m}$。$$L = \\frac{\\mu N^2 S}{l} = \\frac{3.77\\times 10^{-3} \\times 1200^2 \\times 3\\times 10^{-4}}{0.2} \\approx 8.14\\,\\text{H}$$ $$U_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\times 8.14 \\times 0.5^2 \\approx 1.02\\,\\text{J}$$',
        },
        {
          no: '問7',
          question: 'LCR直列回路がある。$L = 12\\,\\text{mH}$、$C = 1.6\\,\\mu\\text{F}$、$R = 1.5\\,\\Omega$ であり、初期状態でコンデンサに電荷 $Q$ が溜まっている。回路の電荷振動の振幅が初期値の 50% になるまでの時間を示しなさい。',
          hint: 'ノート P.13 の減衰振動の式 $q = Q\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)\\cos(\\omega\' t + \\phi)$ の振幅部分に着目する（$C$ の値は減衰時間には現れない）。',
          solution:
            '振幅の減衰項が $0.5$ になる条件より $$\\exp\\!\\left(-\\frac{R}{2L}t\\right) = \\frac{1}{2} \\implies \\frac{R}{2L}t = \\ln 2$$ $$t = \\frac{2L}{R}\\ln 2 = \\frac{2 \\times 12\\times 10^{-3}}{1.5} \\times 0.6931 \\approx 1.11 \\times 10^{-2}\\,\\text{s}\\;(11.1\\,\\text{ms})$$',
        },
      ],
    },
  ],
};
