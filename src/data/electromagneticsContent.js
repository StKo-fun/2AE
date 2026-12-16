/**
 * 電磁気工学（Electromagnetics）専用のリッチ学習コンテンツ
 * 参照元：電磁気工学ノート.pdf (P.1〜P.18：新規◎追加版),
 *        電磁気工学テキスト.pdf (Lecture 9, 10, 12),
 *        電磁気工学演習問題.pdf (#09, #11)
 */

export const ELECTROMAGNETICS_CONTENT = {
  notice:
    '授業ノート全18ページ（P.1〜P.18：新規◎追加分を含む）およびテキスト第9・10・12章、配布演習問題（#09・#11）をもとに構成しています。ノート P.17 で明示された期末試験範囲「第9・10・12章の例題・演習問題」と、ノート左上の「◎」必出4大テーマを完全網羅しています。',

  examFocusTocLabel: '◎ 試験必出 4大テーマ',
  examFocusKicker: 'EXAM PRIORITY — ◎ MARKED IN NOTES & SCOPE: CH.9, 10, 12',
  examFocusHeading: '◎ 期末試験 必出4大ポイント（ノート ◎ 箇所）',

  essayTocLabel: '◎ 論述・導出対策（単極誘導・波動方程式）',
  essayKicker: 'LOGICAL EXPLANATION & DERIVATION DRILL',
  essayHeading: '◎ 論述・導出テスト対策：単極誘導・スイッチ回路・電磁波の波動方程式',

  maxwellTocLabel: '◎ マクスウェルの方程式',
  maxwellKicker: '◎ NOTE P.16 & TEXT P.180 — MAXWELL’S EQUATIONS',
  maxwellHeading: '◎ マクスウェルの方程式（積分形 ⇔ 微分形）',
  maxwellMatterNote:
    '**テキスト P.180 表12.2（$\\boldsymbol{D},\\boldsymbol{H}$ による表現）**：$\\nabla\\cdot\\boldsymbol{D}=\\rho$（$(1)^\\prime$）、$\\nabla\\cdot\\boldsymbol{B}=0$（$(2)^\\prime$）、$\\nabla\\times\\boldsymbol{E}+\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}=\\boldsymbol{0}$（$(3)^\\prime$）、$\\nabla\\times\\boldsymbol{H}-\\dfrac{\\partial\\boldsymbol{D}}{\\partial t}=\\boldsymbol{i}$（$(4)^\\prime$）。アインシュタインの**特殊相対性理論のもとでも完全に成り立つ**基礎方程式です（テキスト P.182）。',

  unitsTocLabel: '単元別ノート＆テキスト解説',
  unitsKicker: 'LECTURE NOTES P.1 – P.18 & TEXTBOOK CH.9, 10, 12',
  unitsHeading: '単元別・授業ノート＆テキスト詳細解説',

  exercisesTocLabel: '演習問題（#09・#11・テキスト章末）',
  exercisesHeading: '演習問題（#09・#11 ＆ テキスト9・10・12章）完全解答と解説',

  // ◎ 定期試験 必出ポイント（ノート左上 ◎ の4大テーマ：2×2グリッド）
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
      tag: '◎ 試験必出 2（ノート P.15 / P.179 例題1）',
      title: '変位電流と円形コンデンサ極板内外の磁場 $B(r,t)$',
      targetAnchor: '#unit-displacement',
      summary:
        '半径 $R$ の円形極板コンデンサに電流 $I(t)$ が流れるとき、変位電流密度 $i_d = I / (\\pi R^2)$ からアンペール・マクスウェルの法則で極板内（$r < R$）と極板外（$r \\ge R$）の磁束密度を場合分けして導出する問題。',
      keyFormula: '$$B(r,t) = \\begin{cases} \\dfrac{\\mu_0 r}{2\\pi R^2} I(t) & (r < R) \\\\[8pt] \\dfrac{\\mu_0 I(t)}{2\\pi r} & (r \\ge R) \\end{cases}$$',
    },
    {
      tag: '◎ 試験必出 3（ノート P.16 / P.180 表12.2）',
      title: 'マクスウェルの方程式（全4式：積分形・微分形）',
      targetAnchor: '#maxwell-table',
      summary:
        '電磁気学の集大成となる4つの基本方程式を「積分形」と「微分形」の両方で正確に書けること。特にガウスの法則の $\\rho\\,[\\text{C/m}^3]$、ファラデーの負号、アンペール・マクスウェルの変位電流項 $\\varepsilon_0 \\mu_0 \\partial\\boldsymbol{E}/\\partial t$ に注意。',
      keyFormula: '$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{i} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}$$',
    },
    {
      tag: '◎ 試験必出 4【新規】（ノート P.17 / P.182–191）',
      title: '電磁波の波動方程式と伝播速度 $v = 1/\\sqrt{\\varepsilon_0\\mu_0}$ の導出',
      targetAnchor: '#drill-em-wave-derivation',
      summary:
        '真空中（$\\rho=0,\\,\\boldsymbol{i}=\\boldsymbol{0}$）のマクスウェル方程式から $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ を用いて $\\boldsymbol{E},\\,\\boldsymbol{B}$ の波動方程式を導き、一般波動方程式との比較から光速 $v = 1/\\sqrt{\\varepsilon_0\\mu_0}$ を導出する問題。',
      keyFormula: '$$\\nabla^2 \\boldsymbol{E} = \\varepsilon_0 \\mu_0 \\frac{\\partial^2 \\boldsymbol{E}}{\\partial t^2}, \\quad v = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}$$',
    },
  ],

  // ◎ 論述・導出テスト完全対策：①単極誘導 ②スイッチ付き回路 ③波動方程式導出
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
          <line x1="66" y1="54" x2="386" y2="54" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="168" x2="386" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="54" x2="66" y2="92" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="130" x2="66" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <circle cx="66" cy="111" r="19" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="66" y="116" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="600">V</text>
          <rect x="130" y="144" width="270" height="44" rx="7" fill="url(#zoneFill1)" stroke="#e5c88e" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="265" y="206" text-anchor="middle" fill="#f5e3bc" font-size="11">磁場印加ゾーン（静磁場 B：∂B/∂t = 0 → rot E = 0）</text>
          <circle cx="422" cy="166" r="8" fill="none" stroke="#e5c88e" stroke-width="1.3" />
          <circle cx="422" cy="166" r="2.2" fill="#e5c88e" />
          <text x="437" y="171" fill="#f5e3bc" font-size="13" font-weight="600">B</text>
          <path d="M 145 24 L 380 24" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="3 2" />
          <polygon points="384,24 377,20 377,28" fill="#7dd3fc" />
          <text x="265" y="16" text-anchor="middle" fill="#bae6fd" font-size="10.5">順に切替（導線自体は移動せず v = 0）</text>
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
        '電荷を動かす力は $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ である。本回路では、(1) 磁場が時間変化しないため $\\operatorname{rot}\\boldsymbol{E} = -\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ で誘導電場が生じず、(2) スイッチ切替のみで導線自体は運動していないため $\\boldsymbol{v} = \\boldsymbol{0}$ でローレンツ力も働かない。よって $\\boldsymbol{F} = \\boldsymbol{0}$ となり誘導電流は発生しない。',
    },
    {
      id: 'homopolar-induction',
      badge: '◎ 論述対策 ①（ノート P.3 左）',
      title: '① 単極誘導（ファラデーの円盤）：なぜ電流が流れるのか？',
      situation:
        '静止した棒磁石（N極が上）の上で、金属円盤が速度 $\\boldsymbol{v}$（角速度 $\\omega$）で回転している。円盤の中心軸と外周縁にブラシ（接点）をあてて検流計 $G$ を接続する。磁場も回路の幾何学的形状も時間変化していない（$d\\Phi/dt = 0$ に見える）が、この装置では**ローレンツ力によって誘導電流が発生する**（一方で、導線と磁場の条件によっては発生しない場合もある）。',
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
          <path d="M 190 98 L 190 36 L 348 36 L 348 106 L 272 106" fill="none" stroke="#e2e8f0" stroke-width="1.8" />
          <circle cx="272" cy="36" r="17" fill="#080e1c" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="272" y="41" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">G</text>
          <path d="M 108 102 L 108 115 A 82 24 0 0 0 272 115 L 272 102" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" stroke-width="1.5" />
          <ellipse cx="190" cy="102" rx="82" ry="24" fill="url(#diskGrad)" stroke="#bae6fd" stroke-width="1.8" />
          <line x1="194" y1="102" x2="262" y2="105" stroke="#e5c88e" stroke-width="1.8" />
          <polygon points="266,105 258,101 258,109" fill="#e5c88e" />
          <text x="228" y="95" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">F = q(v×B)</text>
          <path d="M 142 112 A 50 14 0 0 0 236 112" fill="none" stroke="#7dd3fc" stroke-width="1.6" />
          <polygon points="238,111 230,107 232,116" fill="#7dd3fc" />
          <text x="292" y="124" fill="#bae6fd" font-size="11">金属円盤が v で回転</text>
          <circle cx="190" cy="100" r="3.8" fill="#e5c88e" />
          <circle cx="272" cy="106" r="3.8" fill="#e5c88e" />
          <rect x="166" y="144" width="48" height="30" rx="2" fill="url(#magN)" stroke="#e5c88e" stroke-width="1.4" />
          <text x="190" y="164" text-anchor="middle" fill="#f5e3bc" font-size="13" font-weight="600">N</text>
          <rect x="166" y="174" width="48" height="28" rx="2" fill="url(#magS)" stroke="#7dd3fc" stroke-width="1.4" />
          <text x="190" y="193" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="600">S</text>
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
    {
      id: 'em-wave-derivation',
      badge: '◎ 導出対策 ③【新規追加】（ノート P.17 / テキスト 12.4・12.6節）',
      title: '③ 真空中のマクスウェル方程式からの電磁波の波動方程式と光速の導出',
      situation:
        '電荷も電流もない真空中（$\\rho = 0,\\; \\boldsymbol{i} = \\boldsymbol{0}$）におけるマクスウェルの方程式4式を出発点として、電場 $\\boldsymbol{E}$ と磁束密度 $\\boldsymbol{B}$ が満たす波動方程式をそれぞれ導出し、一般的な1次元波動方程式との比較から電磁波の伝播速度 $v$ を求める。',
      svg: `
        <svg viewBox="0 0 480 235" class="diagram-svg" role="img" aria-label="真空中をz方向へ直交しながら伝播する電磁波EとBの模式図">
          <defs>
            <pattern id="bpGridWave" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="235" rx="10" fill="url(#bpGridWave)" />
          <!-- 3D oblique axes centered at (96, 134): x upward, y down-left, z right -->
          <line x1="96" y1="134" x2="96" y2="28" stroke="#cbd5e1" stroke-width="1.4" />
          <polygon points="96,22 92,30 100,30" fill="#cbd5e1" />
          <text x="105" y="34" fill="#f8fafc" font-size="12" font-weight="600">x (E)</text>

          <line x1="96" y1="134" x2="40" y2="196" stroke="#cbd5e1" stroke-width="1.4" />
          <polygon points="36,200 45,196 39,190" fill="#cbd5e1" />
          <text x="26" y="206" fill="#f8fafc" font-size="12" font-weight="600">y (B)</text>

          <line x1="96" y1="134" x2="438" y2="134" stroke="#cbd5e1" stroke-width="1.6" />
          <polygon points="444,134 436,130 436,138" fill="#cbd5e1" />
          <text x="450" y="138" fill="#f8fafc" font-size="12" font-weight="600">z</text>

          <!-- E-wave envelope (x-z plane, cyan) -->
          <path d="M 96 134 C 132 42, 168 42, 204 134 C 240 226, 276 226, 312 134 C 348 42, 384 42, 420 134" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" stroke-width="2" />
          <!-- E vertical field vectors -->
          <g stroke="#7dd3fc" stroke-width="1.3">
            <line x1="126" y1="134" x2="126" y2="79" />
            <line x1="150" y1="134" x2="150" y2="65" />
            <line x1="174" y1="134" x2="174" y2="79" />
            <line x1="234" y1="134" x2="234" y2="189" />
            <line x1="258" y1="134" x2="258" y2="203" />
            <line x1="282" y1="134" x2="282" y2="189" />
            <line x1="342" y1="134" x2="342" y2="79" />
            <line x1="366" y1="134" x2="366" y2="65" />
            <line x1="390" y1="134" x2="390" y2="79" />
          </g>
          <text x="150" y="53" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600">E</text>

          <!-- B-wave envelope (y-z oblique plane, gold) -->
          <path d="M 96 134 C 122 178, 152 178, 204 134 C 230 90, 260 90, 312 134 C 338 178, 368 178, 420 134" fill="rgba(229,200,142,0.12)" stroke="#e5c88e" stroke-width="2" />
          <g stroke="#e5c88e" stroke-width="1.3">
            <line x1="126" y1="134" x2="112" y2="162" />
            <line x1="150" y1="134" x2="132" y2="167" />
            <line x1="174" y1="134" x2="160" y2="162" />
            <line x1="234" y1="134" x2="248" y2="106" />
            <line x1="258" y1="134" x2="276" y2="101" />
            <line x1="282" y1="134" x2="296" y2="106" />
            <line x1="342" y1="134" x2="328" y2="162" />
            <line x1="366" y1="134" x2="348" y2="167" />
          </g>
          <text x="132" y="184" text-anchor="middle" fill="#f5e3bc" font-size="12" font-weight="600">B</text>

          <!-- Coupled curl annotations -->
          <path d="M 204 118 A 14 14 0 1 1 192 126" fill="none" stroke="#99f6e4" stroke-width="1.3" />
          <polygon points="190,122 197,125 191,130" fill="#99f6e4" />
          <text x="355" y="196" text-anchor="middle" fill="#ccfbf1" font-size="10.2">rot E = -∂B/∂t と rot B = ε₀μ₀ ∂E/∂t</text>
          <text x="355" y="213" text-anchor="middle" fill="#f5e3bc" font-size="10.2">が連鎖して速度 v = 1/√(ε₀μ₀) で z 方向へ伝播</text>
        </svg>
      `,
      logicSteps: [
        {
          step: '論理ステップ 1：真空中（ρ = 0, i = 0）のマクスウェル方程式4式を立てる',
          detail:
            '電荷密度 $\\rho = 0$、電流密度 $\\boldsymbol{i} = \\boldsymbol{0}$ とおくと、4つの基礎方程式は次のようになる。<br/>① $\\operatorname{div}\\boldsymbol{E} = 0$、② $\\operatorname{div}\\boldsymbol{B} = 0$、③ $\\operatorname{rot}\\boldsymbol{E} = -\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$、④ $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$。',
        },
        {
          step: '論理ステップ 2：電場 E の波動方程式を導出する（ノート P.17 上段右）',
          detail:
            '③式の両辺の $\\operatorname{rot}$ をとり、空間微分と時間微分の順序交換と ④式を代入すると、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = -\\dfrac{\\partial}{\\partial t}(\\operatorname{rot}\\boldsymbol{B}) = -\\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$。<br/>ここでベクトル解析の恒等式 $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に ①式 $\\operatorname{div}\\boldsymbol{E}=0$ を代入すると左辺は $-\\nabla^2\\boldsymbol{E}$ になる。したがって波動方程式 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ が得られる。',
        },
        {
          step: '論理ステップ 3：磁束密度 B の波動方程式を導出する（ノート P.17 中段）',
          detail:
            '同様に ④式の両辺の $\\operatorname{rot}$ をとり ③式を代入すると、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\varepsilon_0\\mu_0\\dfrac{\\partial}{\\partial t}(\\operatorname{rot}\\boldsymbol{E}) = -\\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$。<br/>恒等式 $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{B}) - \\nabla^2\\boldsymbol{B}$ と ②式 $\\operatorname{div}\\boldsymbol{B}=0$ より、同じく $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ が得られる。',
        },
        {
          step: '論理ステップ 4：一般波動方程式との比較から電磁波の速度 v（光速）を求める',
          detail:
            '$z$ と $t$ のみに依存する平面波成分では $\\dfrac{\\partial^2 E_x}{\\partial z^2} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2 E_x}{\\partial t^2}$。これを一般的な1次元波動方程式 $\\dfrac{\\partial^2 F(z,t)}{\\partial z^2} - \\dfrac{1}{v^2}\\dfrac{\\partial^2 F(z,t)}{\\partial t^2} = 0$ と比較すると $\\dfrac{1}{v^2} = \\varepsilon_0\\mu_0$ となる。よって伝播速度は **$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 2.9979\\times 10^8\\,\\text{m/s}$** となり、実験で知られる光の速さ $c$ と完全に一致する（マクスウェルによる「光＝電磁波」の予言）。',
        },
      ],
      modelAnswer:
        '真空中（$\\rho=0,\\,\\boldsymbol{i}=\\boldsymbol{0}$）では①$\\nabla\\cdot\\boldsymbol{E}=0$、②$\\nabla\\cdot\\boldsymbol{B}=0$、③$\\nabla\\times\\boldsymbol{E}=-\\partial\\boldsymbol{B}/\\partial t$、④$\\nabla\\times\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial\\boldsymbol{E}/\\partial t$ が成り立つ。③の両辺の $\\nabla\\times$ をとり④と①を用いると $\\nabla(\\nabla\\cdot\\boldsymbol{E})-\\nabla^2\\boldsymbol{E}=-\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2 \\implies \\nabla^2\\boldsymbol{E}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2$ を得る。同様に④と②・③から $\\nabla^2\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{B}/\\partial t^2$ が得られる。一般の波動方程式 $\\partial^2 F/\\partial z^2 - (1/v^2)\\partial^2 F/\\partial t^2 = 0$ と比較して伝播速度 $v = 1/\\sqrt{\\varepsilon_0\\mu_0} \\approx 3.0\\times 10^8\\,\\text{m/s}$（光速 $c$）が求まる。',
    },
  ],

  // ◎ マクスウェルの方程式 4式対照表（ノート P.16 / テキスト P.180）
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

  // 単元別・授業ノート＆テキスト詳細解説（全5章：ノート P.1〜P.18 ＋ テキスト第9・10・12章）
  units: [
    {
      id: 'unit-induction',
      chapter: 'CHAPTER 01（ノート P.1〜P.5 / テキスト Lecture 9）',
      category: 'explanation',
      title: '電磁誘導の法則・レンツの法則・運動回路と回転コイル',
      summary:
        '磁束の定義、ファラデーの法則（積分形・微分形）、ストークスの定理、運動する回路の掃過面積からのローレンツ力導出、回転円形コイルの2通りの解法を整理。',
      blocks: [
        {
          heading: '1. 磁束とファラデーの電磁誘導の法則（ノート P.1 / テキスト 9.1節）',
          body: '回路を縁とする面 $S$ を貫く磁束（Magnetic flux）は $\\Phi(t) = \\int_S \\boldsymbol{B}(\\boldsymbol{r}, t) \\cdot \\boldsymbol{n}(\\boldsymbol{r})\\,dS\\,[\\text{Wb}]$（$1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2$）で定義される。磁束が時間変化すると誘導起電力 $\\phi_{em} = -\\dfrac{d\\Phi}{dt}$ が生じる。負号は**レンツの法則**（磁場の変化を妨げる向きに誘導電流・起電力が生じる）を表す。<br/>※ノート P.3 の注意点：演習問題などで磁界の強さ $H$ が与えられた場合も、真空中では **$B = \\mu_0 H$** に変換して扱えるようにしておくこと。',
          formula: '$$\\phi_{em} = -\\frac{d\\Phi}{dt} = \\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l}$$',
        },
        {
          heading: '2. ストークスの定理による微分形と静磁場の対比（ノート P.2 / テキスト P.145–146）',
          body: '左辺の線積分にストークスの定理 $\\oint_C \\boldsymbol{E}\\cdot d\\boldsymbol{l} = \\int_S (\\operatorname{rot}\\boldsymbol{E})\\cdot \\boldsymbol{n}\\,dS$ を適用し、右辺とまとめると $\\int_S \\left(\\operatorname{rot}\\boldsymbol{E} + \\dfrac{\\partial \\boldsymbol{B}}{\\partial t}\\right)\\cdot \\boldsymbol{n}\\,dS = 0$。これが任意の面 $S$ で成り立つため、微分形が得られる。<br/>一方、磁場が時間変化しない**静磁場**（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）では $\\nabla\\times\\boldsymbol{E} = \\boldsymbol{0}$（**渦なしの電場**）に戻る（テキスト P.146）。',
          formula: '$$\\nabla \\times \\boldsymbol{E} = \\operatorname{rot}\\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}(\\boldsymbol{r}, t)}{\\partial t}$$',
        },
        {
          heading: '3. 運動する回路とローレンツ力、回転円形コイルの2通りの導出（P.141–144 / ノート P.4〜5）',
          body: '時間変化しない静磁場中を回路が速度 $\\boldsymbol{v}$ で動くとき、微小時間 $\\Delta t$ に線素 $d\\boldsymbol{l}$ が掃く面積素は $d\\boldsymbol{S}_3 = (\\boldsymbol{v}\\Delta t)\\times d\\boldsymbol{l}$ となる。ガウスの法則 $\\nabla\\cdot\\boldsymbol{B}=0$ より閉面の全磁束がゼロであることから $\\Delta\\Phi = -\\Delta t \\oint_C (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l}$ となり、運動による起電力 $\\phi_{em} = \\oint_C (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l}$ が得られる（テキスト P.141–142）。<br/>**例題（P.143 回転円形コイル）**：一様磁場 $\\boldsymbol{B}=(0,0,B)$ 中で半径 $a$ の円形コイルを $x$ 軸まわりに角速度 $\\omega$（$\\theta = \\omega t$）で回転させる。<br/>・**方法1（ファラデーの法則）**：$\\Phi(t) = \\pi a^2 B \\cos\\omega t \\implies \\phi_{em} = -\\dfrac{d\\Phi}{dt} = \\pi a^2 B \\omega \\sin\\omega t$。<br/>・**方法2（ローレンツ力）**：角度 $\\varphi$ の微小部分の速度 $\\boldsymbol{v} = (0, -v\\sin\\omega t, v\\cos\\omega t)$（$v = a\\omega\\sin\\varphi$）より $\\boldsymbol{v}\\times\\boldsymbol{B} = (-vB\\sin\\omega t, 0, 0)$。線素 $d\\boldsymbol{l}=(-dl\\sin\\varphi, \\dots)$ との内積を一周積分すると $\\phi_{em} = \\int_0^{2\\pi} a\\omega B \\sin^2\\varphi \\sin\\omega t \\cdot a\\,d\\varphi = \\pi a^2 B \\omega \\sin\\omega t$ となり完全に一致！',
        },
      ],
    },
    {
      id: 'unit-inductance',
      chapter: 'CHAPTER 02（ノート P.6〜P.8 / テキスト Lecture 10）',
      category: 'explanation',
      title: '自己・相互インダクタンス、RL過渡現象、静磁場エネルギー',
      summary:
        'ソレノイドの自己インダクタンス、RL回路の時定数、相互インダクタンスの相反定理と代表例題（同軸ソレノイド・同心円形コイル）、結合不等式、磁気エネルギー密度を整理。',
      blocks: [
        {
          heading: '1. 自己インダクタンスとソレノイド（ノート P.7 / テキスト 10.1節）',
          body: '巻数 $N$、電流 $I$、磁束 $\\Phi$ のとき自己インダクタンスは $L = \\dfrac{N\\Phi}{I}\\,[\\text{H}]$（$1\\,\\text{H}=1\\,\\text{T}\\cdot\\text{m}^2/\\text{A}=1\\,\\text{V}\\cdot\\text{s}/\\text{A}$）。長さ $l$、断面積 $S$、単位長さあたりの巻数 $n$ のソレノイドでは内部磁束密度 $B = \\mu_0 n I$（$\\mu_0 = 4\\pi\\times 10^{-7} \\approx 1.257\\times 10^{-6}\\,\\text{H/m}$）より、全巻数 $N=nl$ を掛けて $L = \\mu_0 n^2 S l$。すなわちコイルの長さと断面積に比例し、**単位長さあたりの巻数の2乗に比例**する。',
          formula: '$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -L\\frac{dI(t)}{dt}, \\qquad L = \\mu_0 n^2 S l$$',
        },
        {
          heading: '2. RL回路の過渡現象と時定数（ノート P.7〜8 / テキスト P.151–153）',
          body: '起電力 $\\phi$ の電源・抵抗 $R$・コイル $L$ の直列回路。<br/>・**SW OFF→ON**（$I(0)=0$）：$RI + L\\dfrac{dI}{dt} = \\phi$ を解くと $I(t) = \\dfrac{\\phi}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right)$。時定数（緩和時間）$\\tau = \\dfrac{L}{R}$ で定常値 $\\phi/R$ の $1 - 1/e \\approx 63.2\\%$ に達する。<br/>・**SW ON→OFF**（十分時間後 $I(0)=\\phi/R$）：$\\dfrac{dI}{dt} + \\dfrac{R}{L}I = 0$ より $I(t) = \\dfrac{\\phi}{R} e^{-\\frac{R}{L}t}$。',
        },
        {
          heading: '3. 相互インダクタンス・重要例題（同軸ソレノイド・同心円形コイル）と磁気エネルギー（ノート P.6, 8 / P.154–162）',
          body: 'コイル1の電流 $I_1$ がコイル2（巻数 $N_2$）に鎖交磁束 $\\Phi_{21}$ をつくるとき $M_{21} = \\dfrac{N_2 \\Phi_{21}}{I_1}$。常に相反定理 **$M_{12} = M_{21} \\equiv M$** が成り立ち、結合の条件 **$L_1 L_2 \\ge M^2$**（漏れ磁束がゼロのとき等号）を満たす。<br/>・**例題1（ノート P.6 / P.154）：同軸二重ソレノイド**（内側半径 $R_1$・巻数 $N_1$、外側巻数 $N_2$・長さ $l_2$）：外側ソレノイド内部の磁場 $B_2 = \\mu_0 I_2 n_2$ より $N_1\\Phi_{12} = N_1\\pi R_1^2 \\mu_0 I_2 n_2 \\implies M = \\dfrac{\\mu_0 N_1 N_2 \\pi R_1^2}{l_2}$。<br/>・**例題2・3（ノート P.6 / P.155–156）：同一平面上の大小円形コイル（$R_1 \\gg R_2$）**：大コイル中心の磁場 $B_1 = \\dfrac{\\mu_0 I_1 N_1}{2R_1}$ が小コイル面（面積 $\\pi R_2^2$）を一様に貫くので $M = \\dfrac{\\mu_0}{2}\\pi N_1 N_2 \\dfrac{R_2^2}{R_1}$。<br/>・**静磁場エネルギー密度（ノート P.6, 8 / P.159–160）**：コンデンサの静電エネルギー密度 $u_e = \\dfrac{1}{2}\\varepsilon_0 E^2$ に対応し、コイルの磁気エネルギー $U_m = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2\\mu_0}B^2 V$ より単位体積あたりのエネルギー密度が求まる。',
          formula: '$$U_m = \\frac{1}{2}LI^2 = \\frac{1}{2\\mu_0}B^2 V \\implies u_m = \\frac{1}{2\\mu_0}B^2 \\qquad \\left(L_1 L_2 \\ge M^2\\right)$$',
        },
      ],
    },
    {
      id: 'unit-oscillation',
      chapter: 'CHAPTER 03（ノート P.9〜P.13）',
      category: 'explanation',
      title: '変圧器・うず電流・LC電磁振動・RLC減衰振動',
      summary:
        '変圧器の巻数比（例題4含む）、うず電流と表皮効果、LC振動のエネルギー保存とRLC減衰振動の減衰項を整理。',
      blocks: [
        {
          heading: '1. 変圧器の原理とうず電流・表皮効果（ノート P.9〜10 / テキスト P.160 例題4）',
          body: '変圧器の3つの役割は「①電圧変換・②インピーダンス変換・③直流絶縁」。鉄心中の共通磁束が時間変化し、1次起電力 $\\phi_1 = L_1 \\dfrac{dI_1}{dt}$・2次起電力 $\\phi_2 = -M \\dfrac{dI_1}{dt}$ より $\\phi_2 = -\\dfrac{M}{L_1}\\phi_1 = -\\dfrac{n_2}{n_1}\\phi_1$、巻数比として $\\dfrac{e_1}{e_2} = \\dfrac{v_1}{v_2} = \\dfrac{N_1}{N_2}$ が成り立つ（理想変圧器では $I_1/I_2 = N_2/N_1$）。<br/>また導体板に変化磁場を加えると**うず電流**が生じ、ジュール熱による損失（うず電流損）の原因となる一方、電磁ブレーキ（電車のブレーキ等）や誘導電動機に応用される。高周波電流が導線表面付近に集中する現象を**表皮効果**（内部でうず電流が元の電流と打ち消し合う）という。',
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
      chapter: 'CHAPTER 04（ノート P.13〜P.16 / テキスト 12.1〜12.3節 / ◎ 試験必出）',
      category: 'supplement',
      defaultOpen: true,
      title: '◎ 変位電流とアンペール・マクスウェルの法則（P.179 例題1）',
      summary:
        'コンデンサ極板間でアンペールの法則が破綻する理由、変位電流の導入、導体内の変位電流と伝導電流の比、そして◎印の円形コンデンサ極板内外の磁場導出。',
      blocks: [
        {
          heading: '1. なぜ「変位電流」が必要なのか？（ノート P.13〜14 / テキスト 12.2節）',
          body: 'コンデンサを充電中の回路で、導線を囲む閉曲線 $C$ を張る2つの曲面 $S_1$（導線を貫く）と $S_2$（極板間を通る）を考える。$S_1$ では $\\int_{S_1}\\boldsymbol{i}\\cdot d\\boldsymbol{S} = I \\neq 0$ だが、$S_2$ には伝導電流が流れていないため $0$ となり、従来のアンペールの法則 $\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0 I$ が矛盾する（数学的にも $\\nabla\\cdot(\\nabla\\times\\boldsymbol{B}) = 0$ なのに $\\mu_0 \\nabla\\cdot\\boldsymbol{i} \\neq 0$ となる）。<br/>極板間の電場 $E = \\dfrac{Q}{\\varepsilon_0 S}$ より電束 $\\Phi_E = \\varepsilon_0 E S = Q$ の時間微分 $\\dfrac{d\\Phi_E}{dt} = \\varepsilon_0 S \\dfrac{dE}{dt} = I(t) = I_d$（**変位電流**、変位電流密度 $\\boldsymbol{i}_d = \\varepsilon_0 \\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$）を導入することで、全電流 $\\boldsymbol{i}+\\varepsilon_0\\partial\\boldsymbol{E}/\\partial t$ の発散がゼロとなり矛盾が解消された。',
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
              <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">極板間の変位電流と周回路 C</text>
              <circle cx="150" cy="116" r="54" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
              <circle cx="150" cy="116" r="30" fill="none" stroke="#e5c88e" stroke-width="1.6" stroke-dasharray="4 3" />
              <circle cx="150" cy="116" r="78" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 3" />
              <line x1="150" y1="116" x2="204" y2="116" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="176" y="110" fill="#bae6fd" font-size="11">R</text>
              <line x1="150" y1="116" x2="128" y2="96" stroke="#e5c88e" stroke-width="1.2" />
              <text x="122" y="92" fill="#f5e3bc" font-size="10.5">r&lt;R</text>
              <text x="150" y="206" text-anchor="middle" fill="#94a3b8" font-size="10.5">r≧R の閉曲線は全変位電流 I_d = I(t) を囲む</text>

              <line x1="305" y1="22" x2="305" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="475" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">距離 r と磁束密度 B(r) の変化</text>
              <line x1="350" y1="176" x2="600" y2="176" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="604,176 597,172 597,180" fill="#cbd5e1" />
              <line x1="350" y1="176" x2="350" y2="48" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="350,44 346,51 354,51" fill="#cbd5e1" />
              <text x="610" y="180" fill="#e2e8f0" font-size="11.5">r</text>
              <text x="332" y="54" fill="#e2e8f0" font-size="11.5">B(r)</text>
              <line x1="435" y1="68" x2="435" y2="176" stroke="rgba(229,200,142,0.45)" stroke-width="1.2" stroke-dasharray="4 3" />
              <text x="435" y="192" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">R</text>
              <line x1="350" y1="176" x2="435" y2="68" stroke="#e5c88e" stroke-width="2.4" />
              <path d="M 435 68 Q 470 116 588 150" fill="none" stroke="#7dd3fc" stroke-width="2.4" />
              <circle cx="435" cy="68" r="4" fill="#f5e3bc" />
              <text x="444" y="64" fill="#f5e3bc" font-size="10.5">最大値 μ₀I / (2πR)</text>
              <text x="372" y="114" fill="#f5e3bc" font-size="10.5">∝ r</text>
              <text x="518" y="116" fill="#bae6fd" font-size="10.5">∝ 1/r</text>
            </svg>
          `,
        },
        {
          heading: '3. 導体内の変位電流と伝導電流の比（テキスト P.180）',
          body: '電気抵抗率 $\\rho$（電気伝導度 $\\sigma = 1/\\rho$）の導体内部に振動電場 $\\boldsymbol{E}(t) = \\boldsymbol{E}_0\\sin\\omega t$ がかかると、伝導電流密度は $\\boldsymbol{i}(t) = \\dfrac{\\boldsymbol{E}}{\\rho} = \\sigma\\boldsymbol{E}$、変位電流密度は $\\boldsymbol{i}_d = \\varepsilon_0\\dfrac{d\\boldsymbol{E}}{dt} = \\varepsilon_0\\omega\\boldsymbol{E}_0\\cos\\omega t$ となる。振幅の比は $\\left|\\dfrac{\\boldsymbol{i}_d}{\\boldsymbol{i}}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ で与えられ、一般の導体（$\\rho \\sim 10^{-8}\\,\\Omega\\cdot\\text{m}$、$\\varepsilon_0 \\sim 10^{-11}\\,\\text{F/m}$）では $|\\boldsymbol{i}_d/\\boldsymbol{i}| \\sim 10^{-19}\\omega$ となって通常の交流（$\\omega \\sim 10^2\\,\\text{s}^{-1}$）では極めて小さいが、絶縁体（ガラス等）や電磁波の伝播には不可欠な項である（※12.7節 問1に直結）。',
          formula: '$$\\left|\\frac{\\boldsymbol{i}_d}{\\boldsymbol{i}}\\right| = \\varepsilon_0\\omega\\rho = \\frac{\\varepsilon_0\\omega}{\\sigma}$$',
        },
      ],
    },
    {
      id: 'unit-em-waves',
      chapter: 'CHAPTER 05【新規】（ノート P.17〜P.18 / テキスト 12.4〜12.6節 / ◎ 試験必出）',
      category: 'supplement',
      defaultOpen: true,
      title: '◎ 電磁波の波動方程式・ポインティングベクトル・偏光',
      summary:
        '新規◎の真空中における波動方程式と光速導出、進行波・後退波、正弦平面波の振幅比 E₀ = cB₀、横波性と電磁波スペクトル、偏光板、そしてノート P.18 の電磁場エネルギーとポインティング・ベクトル・連続の方程式を完全整理。',
      blocks: [
        {
          heading: '1. ◎ 真空中の電磁波の波動方程式と進行波・後退波（ノート P.17 / テキスト 12.4節）',
          body: '電荷も電流もない真空中（$\\rho=0,\\,\\boldsymbol{i}=\\boldsymbol{0}$）のマクスウェル方程式から導かれる波動方程式 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$、$\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ は、1次元（$z, t$ のみ依存）では $\\dfrac{\\partial^2 F}{\\partial z^2} - \\dfrac{1}{v^2}\\dfrac{\\partial^2 F}{\\partial t^2} = 0$（$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 2.9979\\times 10^8\\,\\text{m/s} = c$）と書ける。<br/>・**一般解（ダランベールの解）**：$F(z,t) = f(z - vt) + g(z + vt)$（**$f(z-vt)$ が $+z$ 方向の進行波**、**$g(z+vt)$ が $-z$ 方向の後退波**）。<br/>・**電場と磁束密度の関係**：$E_x(z,t) = f(z-vt) + g(z+vt)$ に対し、$\\dfrac{\\partial E_x}{\\partial z} + \\dfrac{\\partial B_y}{\\partial t} = 0$ 等から **$B_y(z,t) = \\dfrac{1}{v}f(z-vt) - \\dfrac{1}{v}g(z+vt)$** となる（進行波と同位相だが、逆向き後退波では $\\boldsymbol{B}$ の符号が反転する！）。<br/>・**正弦平面波と基本パラメータ**：$E_x(z,t) = E_0\\sin(kz - \\omega t)$、$B_y(z,t) = \\dfrac{E_0}{v}\\sin(kz - \\omega t)$（**$E_0 = v B_0 = c B_0$**）。ここで $\\omega = kv$（角振動数）、$\\nu = \\dfrac{\\omega}{2\\pi}$（振動数）、$\\lambda = \\dfrac{v}{\\nu}$（波長）、$k = \\dfrac{\\omega}{v} = \\dfrac{2\\pi}{\\lambda}$（角波数）、そして **$c = \\lambda\\nu$** が成り立つ。',
          formula: '$$E_x(z,t) = E_0\\sin(kz - \\omega t), \\quad B_y(z,t) = \\frac{E_0}{c}\\sin(kz - \\omega t), \\quad c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = \\lambda\\nu$$',
        },
        {
          heading: '2. 電磁波の横波性・電磁波スペクトル・偏光板と恒等式（テキスト P.187, P.191〜193）',
          body: '3次元平面波 $\\boldsymbol{E}(\\boldsymbol{r},t) = \\boldsymbol{E}_0\\sin(\\omega t - \\boldsymbol{k}\\cdot\\boldsymbol{r})$（波数ベクトル $\\boldsymbol{k}=(k_x,k_y,k_z)$、$\\omega = ck$）を真空のガウスの法則 $\\nabla\\cdot\\boldsymbol{E}=0$ に代入すると $-\\boldsymbol{k}\\cdot\\boldsymbol{E}_0\\cos(\\omega t - \\boldsymbol{k}\\cdot\\boldsymbol{r})=0 \\implies \\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$。同様に $\\boldsymbol{k}\\cdot\\boldsymbol{B}_0 = 0$ かつ $\\boldsymbol{E}\\perp\\boldsymbol{B}$ となるため、**電磁波は進行方向 $\\boldsymbol{k}$（$\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き）に垂直な面内にのみ成分をもつ「横波」**である（点光源からの球面波でも局所的に直交する）。<br/>・**偏光と偏光板（テキスト P.191–192）**：$y$ 軸方向のみ通す偏光板に $y$ 軸となす角 $\\theta$ の偏光が入射すると、通過振幅は $\\cos\\theta$ 倍となり透過エネルギーは **$U_e = U_0\\cos^2\\theta$** となる。偏りのない自然光を $0\\sim\\pi$ で平均すると $\\overline{U_e} = \\dfrac{U_0}{\\pi}\\int_0^\\pi \\frac{1+\\cos 2\\theta}{2}\\,d\\theta = \\dfrac{U_0}{2}$（**強度はちょうど半分**になる）。<br/>・**ベクトル恒等式（テキスト P.192 例題3）**：$\\nabla\\times(\\nabla\\times\\boldsymbol{A}) = \\nabla(\\nabla\\cdot\\boldsymbol{A}) - \\Delta\\boldsymbol{A}$ は $x$ 成分を $\\partial_y(\\partial_x A_y - \\partial_y A_x) - \\partial_z(\\partial_z A_x - \\partial_x A_z) = \\partial_x(\\partial_x A_x + \\partial_y A_y + \\partial_z A_z) - (\\partial_x^2+\\partial_y^2+\\partial_z^2)A_x$ と整理すれば即座に証明できる。',
          table: {
            headers: ['電磁波の分類（図12.5）', 'おおよその波長 λ [m]', 'おおよその周波数 ν [Hz]', '主な特徴・備考'],
            rows: [
              ['ラジオ波（AM・FM・TV）', '約 $3\\times 10^4 \\sim 3\\text{ m}$ 前後', '$10^4 \\sim 10^8\\text{ Hz}$', '放送電波。水平偏波ではアンテナも水平方向に配置'],
              ['マイクロ波（レーダー等）', '約 $3\\text{ m} \\sim 3\\times 10^{-4}\\text{ m}$', '$10^8 \\sim 10^{12}\\text{ Hz}$', 'レーダーや通信に利用'],
              ['赤外線', '約 $3\\times 10^{-4} \\sim 7\\times 10^{-7}\\text{ m}$', '$10^{12} \\sim 4\\times 10^{14}\\text{ Hz}$', '可視光線（赤）より長波長側'],
              ['**可視光線**', '**約 4000 Å 〜 7000 Å**（$1\\text{ Å}=10^{-10}\\text{ m}$）', '約 $4.3\\times 10^{14} \\sim 7.5\\times 10^{14}\\text{ Hz}$', '赤(7000 Å)・橙・黄・緑・青・藍・紫(4000 Å)'],
              ['紫外線・X線・$\\gamma$線', '紫外線 $\\sim 10^{-8}\\text{ m}$ ／ X線・$\\gamma$線 $\\sim 10^{-12}\\text{ m}$ 以下', '$10^{15} \\sim 10^{20}\\text{ Hz}$ 以上', '可視光線より短波長で高周波・高エネルギー'],
            ],
          },
        },
        {
          heading: '3. 電磁場のエネルギーとポインティング・ベクトル、連続の方程式（ノート P.18 / テキスト 12.5節）',
          body: '真空中の電磁場がもつ全エネルギーは $U_{em} = \\int_V \\left[\\dfrac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\dfrac{1}{2\\mu_0}\\boldsymbol{B}^2\\right]dV$（エネルギー密度 $u_{em} = \\dfrac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\dfrac{1}{2\\mu_0}\\boldsymbol{B}^2$）。<br/>また、**ポインティング・ベクトル** $\\boldsymbol{S}(\\boldsymbol{r},t) = \\dfrac{1}{\\mu_0}\\boldsymbol{E}(\\boldsymbol{r},t)\\times\\boldsymbol{B}(\\boldsymbol{r},t)\\,[\\text{W/m}^2]$ は**単位時間・単位面積あたりの流出エネルギー**を表す。<br/>・**導出手順（テキスト P.188）**：$(4)\\cdot\\boldsymbol{E} - (3)\\cdot\\boldsymbol{B}$ をつくり、ベクトル公式 $\\nabla\\cdot(\\boldsymbol{E}\\times\\boldsymbol{B}) = \\boldsymbol{B}\\cdot(\\nabla\\times\\boldsymbol{E}) - \\boldsymbol{E}\\cdot(\\nabla\\times\\boldsymbol{B})$ とガウスの発散定理を用いると、一般のエネルギー保存則 $-\\dfrac{dU_{em}}{dt} = \\int_V \\boldsymbol{E}\\cdot\\boldsymbol{i}\\,dV + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS$（内部ジュール熱発生量＋表面からの流出エネルギー）が得られる。<br/>・**ジュール熱が発生しない場合（ノート P.18）**：$\\boldsymbol{E}\\cdot\\boldsymbol{i} = 0$ より積分形 **$\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$**（微分形 **$\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$**：電磁場エネルギーの連続の方程式）が成り立つ。<br/>・**平面波での関係（テキスト P.189 例題2）**：$B_y = E_x/v$ と $v^2 = 1/(\\varepsilon_0\\mu_0)$ より電気エネルギー密度と磁気エネルギー密度が等しくなり、$u_{em} = \\varepsilon_0|\\boldsymbol{E}|^2$、**$S_z = \\varepsilon_0 v |\\boldsymbol{E}|^2 = v u_{em}$** となる（時間平均では $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$）。',
          formula: '$$U_{em} = \\int_V \\left(\\frac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\frac{1}{2\\mu_0}\\boldsymbol{B}^2\\right)dV, \\quad \\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}, \\quad \\frac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$$',
          svg: `
            <svg viewBox="0 0 640 215" class="diagram-svg" role="img" aria-label="空間領域Vからのポインティング・ベクトルSの流出と円柱導線へのエネルギー流入図">
              <defs>
                <pattern id="bpGridPoynting" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="215" rx="10" fill="url(#bpGridPoynting)" />

              <!-- Left: Energy Conservation in Volume V -->
              <text x="155" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">電磁場のエネルギー保存則（ノート P.18）</text>
              <path d="M 88 92 C 88 54, 198 48, 218 96 C 234 134, 198 168, 146 168 C 96 168, 72 134, 88 92 Z" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.6" />
              <text x="150" y="106" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">領域 V (エネルギー U_em)</text>
              <text x="150" y="124" text-anchor="middle" fill="#94a3b8" font-size="9.8">表面 S（外向き法線 n）</text>
              <!-- Outgoing Poynting vector S -->
              <line x1="210" y1="88" x2="258" y2="70" stroke="#e5c88e" stroke-width="2" />
              <polygon points="262,68 253,67 256,75" fill="#e5c88e" />
              <text x="272" y="66" fill="#f5e3bc" font-size="11" font-weight="600">S = (E×B)/μ₀</text>
              <line x1="205" y1="142" x2="246" y2="158" stroke="#e5c88e" stroke-width="1.5" stroke-dasharray="3 2" />
              <polygon points="250,160 244,153 241,160" fill="#e5c88e" />
              <text x="155" y="196" text-anchor="middle" fill="#f5e3bc" font-size="10">ジュール熱なし：dU_em/dt + ∫ S·n dS = 0</text>

              <line x1="316" y1="20" x2="316" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: Cylindrical Wire Energy Inflow (12.7 Q6) -->
              <text x="478" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">導線へのエネルギー流入（テキスト 12.7 問6）</text>
              <rect x="372" y="64" width="206" height="84" rx="4" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" stroke-width="1.4" />
              <ellipse cx="372" cy="106" rx="14" ry="42" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" stroke-width="1.4" />
              <ellipse cx="578" cy="106" rx="14" ry="42" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.4" />
              <!-- E and i rightwards -->
              <line x1="398" y1="100" x2="462" y2="100" stroke="#99f6e4" stroke-width="1.8" />
              <polygon points="467,100 459,96 459,104" fill="#99f6e4" />
              <text x="430" y="92" text-anchor="middle" fill="#ccfbf1" font-size="10.5" font-weight="600">E, i</text>
              <!-- Azimuthal B loop around axis -->
              <ellipse cx="508" cy="106" rx="8" ry="26" fill="none" stroke="#bae6fd" stroke-width="1.3" stroke-dasharray="3 2" />
              <text x="524" y="138" fill="#bae6fd" font-size="10">B(r)=μ₀ir/2</text>
              <!-- Inward Poynting vectors S from cylinder side -->
              <line x1="478" y1="42" x2="478" y2="74" stroke="#e5c88e" stroke-width="1.8" />
              <polygon points="478,78 474,70 482,70" fill="#e5c88e" />
              <line x1="478" y1="170" x2="478" y2="138" stroke="#e5c88e" stroke-width="1.8" />
              <polygon points="478,134 474,142 482,142" fill="#e5c88e" />
              <text x="530" y="53" fill="#f5e3bc" font-size="10.5" font-weight="600">S (半径内向き)</text>
              <text x="478" y="196" text-anchor="middle" fill="#cbd5e1" font-size="10">側面から S = Eir/2 が流入 → 内部でジュール熱に変換</text>
            </svg>
          `,
        },
      ],
    },
  ],

  // 演習問題（配布 #09・#11 ＋ テキスト第9・10・12章 章末演習問題）完全解答
  exercises: [
    {
      set: '#09 演習問題（電磁誘導：配布プリント 全6問）',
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
      set: '#11 演習問題（インダクタンス・磁気エネルギー・減衰振動：配布プリント 全7問）',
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
    {
      set: 'テキスト第9章・第10章 章末演習問題（9.4節・10.4節 代表問題）',
      items: [
        {
          no: '9.4 問1',
          question:
            '検流計（上から侵入する磁束が増えると $+$ に振れるとする）につないだコイルの上から、永久磁石棒の N 極を下向きにして次の(1)〜(4)のように動かすとき、検流計はどのように振れるか。(1) 途中まで差し込んで止める、(2) 上から落下させてコイルを通過させる、(3) 途中で止めて左右に動かす、(4) N極とS極を逆にして(2)のように落下させる。',
          hint: 'レンツの法則「コイルを貫く磁束の変化を妨げる向きに電流が流れる」と、速度（時間変化率 $|d\\Phi/dt|$）の大小に着目する。',
          solution:
            '(1) N極を差し込むと下向き磁束が増加し、妨げる向きに起電力が生じてまず $+$ に振れ、**静止すると $\\Delta\\Phi/\\Delta t = 0$ より $0$ に戻る**。<br/>(2) 落下進入時は $+$ に振れ、中心通過時に一瞬 $0$、抜ける際は下向き磁束が減少するため逆向き（$-$）に振れる。重力加速で通過時の方が速く、面積 $\\int i\\,dt = \\Delta\\Phi/R$ は等しいため、**後半の $-$ の方がピークが高く短い時間幅で振れる**。<br/>(3) 途中で止めて左右に揺らすと、軸対称からずれてコイルを貫く磁束がわずかに減・増するため、微小に振れる（完全に一様な軸方向のみ動く場合は振れない）。<br/>(4) 磁極を反転させると磁束変化の符号がすべて逆転するため、(2) とは逆に **最初に $-$、抜ける際に高く短い $+$** に振れる。',
        },
        {
          no: '9.4 問3',
          question:
            '一辺の長さ $l$ の正方形コイルを磁束密度 $B$ の一様磁場中で、磁場に垂直な軸のまわりに角速度 $\\omega$ で回転させる（法線 $\\boldsymbol{n}$ と $\\boldsymbol{B}$ の角 $\\theta=\\omega t$）。(1) 磁束 $\\Phi$、(2) 起電力 $\\phi_{em}$、(3) 抵抗 $R$ をつないだときの電流 $I$ と単位時間あたりジュール熱 $J$、(4) 力のモーメント $N$、(5) $0\\to\\theta$ まで回転させる仕事 $W$、(6) 仕事率 $dW/dt$ が $J$ に等しいことを確かめよ。',
          hint: 'トルク $N = I S B \\sin\\theta$ とし、外力が逆らってなす仕事は $W = \\int_0^\\theta N\\,d\\theta\'$。時間微分の連鎖律 $\\frac{dW}{dt} = N\\frac{d\\theta}{dt} = N\\omega$ を使う。',
          solution:
            '(1) $\\Phi = B l^2 \\cos\\theta = B l^2 \\cos\\omega t$。<br/>(2) $\\phi_{em} = -\\dfrac{d\\Phi}{dt} = B l^2 \\omega \\sin\\omega t$。<br/>(3) $I = \\dfrac{B l^2 \\omega}{R}\\sin\\omega t$、単位時間あたりジュール熱（消費電力）$J = I^2 R = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t$。<br/>(4) $N = I (l^2) B \\sin\\theta = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta$。<br/>(5) 等角速度 $\\omega$ で回転させるとき $W = \\int_0^\\theta \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta\'\\,d\\theta\' = \\dfrac{B^2 l^4 \\omega}{R}\\left(\\dfrac{\\theta}{2} - \\dfrac{\\sin 2\\theta}{4}\\right)$。<br/>(6) 仕事率 $\\dfrac{dW}{dt} = N\\dfrac{d\\theta}{dt} = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2(\\omega t)\\cdot\\omega = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t = J$ となり完全に一致！',
        },
        {
          no: '9.4 問4',
          question: '一様な磁場 $B$ に平行な中心軸のまわりに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。',
          hint: '単極誘導の計算問題。中心から半径 $r$ の位置の微小線素 $dr$ の速度は $v = \\omega r$。',
          solution:
            '半径方向に沿って自由電子にローレンツ力が働くため、中心から外周まで線積分すると $$\\phi_{em} = \\int_0^a (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{r} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2$$',
        },
        {
          no: '9.4 問5',
          question:
            '磁束密度 $B$ の水平方向磁場中で長さ $l$ の導線の先におもりをつけ、$B$ に垂直な平面内で単振動させる。(1) 角速度 $d\\theta/dt$ のとき支点から距離 $r$ の微小部分 $dr$ に生じる起電力の大きさ $d\\phi_{em}$、(2) 導線全体の起電力 $\\phi_{em}$、(3) 抵抗 $R$ を直列接続し振れ角が $0$ から $\\alpha$ まで振れる間に流れる電荷量 $Q$ を求めよ。',
          hint: '半径 $r$ の位置の速さは $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$。$Q = \\int \\dfrac{\\phi_{em}}{R}dt = \\dfrac{1}{R}\\int_0^\\alpha \\dfrac{1}{2}B l^2 d\\theta$ として角度積分に帰着できる。',
          solution:
            '(1) $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$ と $\\boldsymbol{v}\\perp\\boldsymbol{B}$ より $d\\phi_{em} = B v\\,dr = B r \\left|\\dfrac{d\\theta}{dt}\\right| dr$。<br/>(2) $0$ から $l$ まで積分して $\\phi_{em} = \\int_0^l B r \\left|\\dfrac{d\\theta}{dt}\\right| dr = \\dfrac{1}{2} B l^2 \\left|\\dfrac{d\\theta}{dt}\\right|$。<br/>(3) $Q = \\int_0^t \\dfrac{\\phi_{em}}{R}dt = \\dfrac{B l^2}{2R}\\int_0^\\alpha d\\theta = \\dfrac{B l^2 \\alpha}{2R}$（または掃過扇形面積 $\\Delta S = \\frac{1}{2}l^2\\alpha$ より $Q = \\dfrac{B\\Delta S}{R}$）。',
        },
        {
          no: '9.4 問6',
          question:
            '半径 $a$、抵抗 $R$ の円形コイルの中心軸上で、中心 $O$ から距離 $x$ の点 $P$ に仮想的な点磁荷 $q_m$ があり、距離 $r$ の場所に生じる磁束密度が $\\boldsymbol{B}(\\boldsymbol{r}) = \\dfrac{q_m\\boldsymbol{r}}{4\\pi r^3}$ であるとする。(1) コイルを貫く磁束 $\\Phi$、(2) 点磁荷が点 $P$ から点 $O$ まで移動するときコイルに流れる全電荷量 $Q$ を求めよ。',
          hint: 'コイル面上の中心からの動径を $s$（$0 \\le s \\le a$）とし、$B_x = \\dfrac{q_m x}{4\\pi(x^2+s^2)^{3/2}}$ を円環素 $2\\pi s\\,ds$ で積分する。',
          solution:
            '(1) $r = \\sqrt{x^2+s^2}$、$\\cos\\theta = \\dfrac{x}{\\sqrt{x^2+s^2}}$ より $$\\Phi(x) = \\int_0^a \\frac{q_m x}{4\\pi (x^2+s^2)^{3/2}} \\cdot 2\\pi s\\,ds = \\frac{q_m x}{2}\\left[-\\frac{1}{\\sqrt{x^2+s^2}}\\right]_0^a = \\frac{q_m}{2}\\left(1 - \\frac{x}{\\sqrt{x^2+a^2}}\\right)$$<br/>(2) $x \\to 0^+$ で $\\Phi(0^+) = \\dfrac{q_m}{2}$ となるため、変化量 $\\Delta\\Phi = \\Phi(0^+) - \\Phi(x) = \\dfrac{q_m x}{2\\sqrt{x^2+a^2}}$。よって全電荷量は $$Q = \\frac{\\Delta\\Phi}{R} = \\frac{q_m x}{2R\\sqrt{x^2+a^2}}$$',
        },
        {
          no: '10.4 問2',
          question:
            '電流 $I$ が流れる無限長直線針金と一辺 $a$（抵抗値 $R$）の正方形回路が同じ平面上に最短距離 $d$ だけ離れて並んでいる。(1) 針金から $x$ 離れた点の磁場 $B(x)$、(2) 正方形回路を貫く磁束 $\\Phi$、(3) 相互インダクタンス $M$、(4) 直線電流が時間変化するとき正方形回路に流れる電流を求めよ。',
          hint: 'アンペールの法則より $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。これを $x = d$ から $d+a$ まで面積素 $a\\,dx$ で積分する。',
          solution:
            '(1) $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。<br/>(2) $\\Phi = \\int_d^{d+a} \\dfrac{\\mu_0 I}{2\\pi x}\\,a\\,dx = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(\\dfrac{d+a}{d}\\right) = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(3) $M = \\dfrac{\\Phi}{I} = \\dfrac{\\mu_0 a}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(4) 起電力 $\\phi_{em} = -M\\dfrac{dI}{dt}$ より、誘導電流の大きさは $|i| = \\dfrac{M}{R}\\left|\\dfrac{dI}{dt}\\right| = \\dfrac{\\mu_0 a}{2\\pi R}\\ln\\left(1 + \\dfrac{a}{d}\\right)\\left|\\dfrac{dI}{dt}\\right|$。',
        },
        {
          no: '10.4 問3 & 問5',
          question:
            '[問3] 半径 $a$ と $b$（$a<b$）の同軸円筒導体に互いに逆向きの電流 $I$ を流すとき、長さ $l$ あたりの自己インダクタンス $L$ を求めよ。<br/>[問5] 2つのコイルの自己インダクタンス $L_1, L_2$ と相互インダクタンス $M$ の間に $L_1 L_2 \\ge M^2$ が成り立つことを示し、等号が成り立つ条件を述べよ。',
          hint: '問3は $a \\le r \\le b$ の間の磁束を積分する。問5は2つのコイルの全磁気エネルギー $U_m = \\frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \\frac{1}{2}L_2 I_2^2 \\ge 0$ の平方完成（または判別式）を用いる。',
          solution:
            '[問3] 同軸間（$a \\le r \\le b$）の磁束密度はアンペールの法則より $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$（外側 $r>b$ では往復電流が打ち消し合い $B=0$）。よって長さ $l$ の断面を通る磁束は $\\Phi = \\int_a^b \\dfrac{\\mu_0 I}{2\\pi r} l\\,dr = \\dfrac{\\mu_0 l I}{2\\pi}\\ln\\dfrac{b}{a} \\implies L = \\dfrac{\\mu_0 l}{2\\pi}\\ln\\dfrac{b}{a}$。<br/>[問5] 任意の電流 $I_1, I_2$ に対して磁気エネルギーは負になり得ないため $U_m = \\dfrac{1}{2}L_1\\left(I_1 + \\dfrac{M}{L_1}I_2\\right)^2 + \\dfrac{1}{2}\\left(L_2 - \\dfrac{M^2}{L_1}\\right)I_2^2 \\ge 0$。これが常に成り立つ条件から $L_2 - \\dfrac{M^2}{L_1} \\ge 0 \\implies L_1 L_2 \\ge M^2$ が示される。**等号は「漏れ磁束がまったくなく、一方の磁束がすべて他方と鎖交する（完全結合・結合係数 $k=1$）とき」に成り立つ**。',
        },
      ],
    },
    {
      set: 'テキスト第12章 章末演習問題（12.7節 全6問：変位電流・電磁波・ポインティング）',
      items: [
        {
          no: '12.7 問1',
          question:
            '銅の電気伝導度を $\\sigma = 6\\times 10^7\\,\\Omega^{-1}\\text{m}^{-1}$、ガラスの電気伝導度を $\\sigma = 10^{-15}\\,\\Omega^{-1}\\text{m}^{-1}$ とする。振動数 $\\nu = 50\\,\\text{s}^{-1}$ の振動電場をかけたとき、変位電流と伝導電流の比を銅・ガラスそれぞれについて求めよ。',
          hint: 'テキスト P.180 (12.16)式 $\\left|\\dfrac{i_d}{i}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ を用いる（$\\omega = 2\\pi\\nu$、$\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\,\\text{F/m}$）。',
          solution:
            '角振動数 $\\omega = 2\\pi\\nu = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx (8.854\\times 10^{-12})\\times 314.2 \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$。<br/>・**銅**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 4.6\\times 10^{-17}$（伝導電流が圧倒的）。<br/>・**ガラス**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.8\\times 10^6$（絶縁体では変位電流が圧倒的）。',
        },
        {
          no: '12.7 問2',
          question:
            '半径 $R$ の円形導体板を間隔 $d$ で向かい合わせたコンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。コンデンサ極板間の変位電流 $I_d$ と中心から $r\\,(< R)$ の距離での磁場の強さ $B(r)$（および $H(r)$）を求めよ。',
          hint: '極板間の一様電場は $E(t) = \\dfrac{V(t)}{d}$。変位電流密度 $i_d = \\varepsilon_0 \\dfrac{dE}{dt}$ から全変位電流 $I_d = \\pi R^2 i_d$ と $r < R$ のアンペール・マクスウェルの法則を適用。',
          solution:
            '電場 $E(t) = \\dfrac{V_0}{d}\\sin\\omega t$ より変位電流密度は $i_d(t) = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。よって極板間の全変位電流は $$I_d(t) = \\pi R^2 i_d(t) = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$$ 半径 $r < R$ の円周では $2\\pi r B(r,t) = \\mu_0 (\\pi r^2 i_d)$ より $$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t \\qquad \\left(H(r,t) = \\frac{B}{\\mu_0} = \\frac{\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\right)$$',
        },
        {
          no: '12.7 問3',
          question: '右に進む電磁波の図に対し、電場 $\\boldsymbol{E}$ の向きが同じで「左に進む電磁波」の磁場 $\\boldsymbol{B}$ の向きはどのようになるか。その理由とともに述べよ。',
          hint: '電磁波の進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きに一致する（またはテキスト P.185 (12.57)式 $B_y = \\frac{1}{v}f(z-vt) - \\frac{1}{v}g(z+vt)$ における後退波の負号）。',
          solution:
            '**右に進む電磁波とはすべて逆向き**（$\\boldsymbol{E}$ が上向きの領域では紙面奥側ではなく**紙面手前向き**、$\\boldsymbol{E}$ が下向きの領域では**紙面奥向き**）になる。<br/>**理由**：電磁波のエネルギー進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き（$\\boldsymbol{E}$ から $\\boldsymbol{B}$ へ右ねじを回して進む向き）に一致するため、$\\boldsymbol{E}$ の向きを変えずに進行方向 $\\boldsymbol{S}$ を左向きへ反転させるには $\\boldsymbol{B}$ の向きを反転させる必要がある（波動方程式の解 $(12.57)$ 式の後退波 $g(z+vt)$ の負号にも対応）。',
        },
        {
          no: '12.7 問4',
          question:
            '地球は太陽から $1\\,\\text{m}^2$ 当たり毎分 $20\\,\\text{kcal}$ の放射熱を受けている。このとき地上での太陽光の電場の強さを求めよ。ただし光速 $c = 3.0\\times 10^8\\,\\text{m/s}$、真空中の誘電率 $\\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$ とする（$1\\,\\text{cal} \\approx 4.18\\,\\text{J}$）。',
          hint: '毎分 $20\\,\\text{kcal/m}^2$ を SI単位 $[\\text{W/m}^2] = [\\text{J}/(\\text{s}\\cdot\\text{m}^2)]$ に換算し、平面波のポインティング・ベクトル平均 $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ を用いる。',
          solution:
            'エネルギー流束密度（時間平均ポインティング・ベクトル）は $$\\overline{S} = \\frac{20 \\times 10^3 \\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$$ テキスト (12.81)式 $S = \\varepsilon_0 c E^2$ より $\\varepsilon_0 c = 8.8\\times 10^{-12}\\times 3.0\\times 10^8 = 2.64\\times 10^{-3}\\,\\text{S}$。よって<br/>・**実効値** $E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{1.395\\times 10^3}{2.64\\times 10^{-3}}} \\approx 7.3\\times 10^2\\,\\text{V/m}$<br/>・**最大振幅** $E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 1.0\\times 10^3\\,\\text{V/m}$',
        },
        {
          no: '12.7 問5',
          question: '毎秒 $1.0$ ジュールのエネルギーを出す光源から直径 $0.010\\,\\text{mm}$ の細い光のビームが出ている。この光の電場・磁場の強さ $E, B$ を有効数字2桁で求めよ（$c = 3.0\\times 10^8\\,\\text{m/s},\\; \\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$）。',
          hint: '半径 $r = 5.0\\times 10^{-6}\\,\\text{m}$ の断面積 $A = \\pi r^2$ で $1.0\\,\\text{W}$ を割って $\\overline{S}$ を求め、$E$ と $B = E/c$ を計算する。',
          solution:
            '断面積 $A = \\pi (5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$ より $\\overline{S} = \\dfrac{1.0}{7.854\\times 10^{-11}} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。$\\varepsilon_0 c = 2.64\\times 10^{-3}$ を用いて：<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} \\approx 2.2\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx 7.3\\times 10^{-3}\\,\\text{T}$<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 3.1\\times 10^6\\,\\text{V/m}$、$B_0 = \\dfrac{E_0}{c} \\approx 1.0\\times 10^{-2}\\,\\text{T}$',
        },
        {
          no: '12.7 問6',
          question:
            '一様な電場 $E$ と一様な電流密度 $i$ が流れている半径 $R$ の導線内のエネルギーの流れを考える。(1) 中心から $r\\,(< R)$ の場所での磁場 $B(r)$、(2) その点でのポインティング・ベクトルの向きと大きさ、(3) 半径 $r$・単位長さの円筒表面から単位時間に入り込むエネルギーの総量 $W(r)$、(4) (3)の結果を $r$ で微分し、それが薄肉円筒表面で消費されるジュール熱であることを確かめよ。',
          hint: '導線の軸方向に $\\boldsymbol{E},\\,\\boldsymbol{i}$ をとると、右ねじの法則で周方向に $\\boldsymbol{B}$ が生じ、$\\boldsymbol{S} = (\\boldsymbol{E}\\times\\boldsymbol{B})/\\mu_0$ は円筒外側から中心軸へ向かう。',
          solution:
            '(1) 半径 $r$ 内を流れる電流は $\\pi r^2 i$ なので、アンペールの法則 $2\\pi r B(r) = \\mu_0 \\pi r^2 i \\implies B(r) = \\dfrac{1}{2}\\mu_0 i r$。<br/>(2) $\\boldsymbol{E}$ は軸方向、$\\boldsymbol{B}$ は周方向で直交するため、$\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の**向きは導線の側面から中心軸へ向かう半径方向内向き**、大きさは $S(r) = \\dfrac{E B(r)}{\\mu_0} = \\dfrac{1}{2} E i r$。<br/>(3) 半径 $r$・単位長さの円筒側面面積は $2\\pi r \\cdot 1$ であり $\\boldsymbol{S}$ は面に垂直に流入するので、流入エネルギー総量は $W(r) = 2\\pi r S(r) = \\pi r^2 E i$。<br/>(4) $W(r)$ を $r$ で微分すると $\\dfrac{dW}{dr} = 2\\pi r E i$。半径 $r$〜$r+dr$・単位長さの薄い円筒殻の体積は $dV = 2\\pi r\\,dr$ であり、そこで単位時間あたりに消費されるジュール熱 $(\\boldsymbol{E}\\cdot\\boldsymbol{i})dV = 2\\pi r E i\\,dr$ の単位半径幅あたりと完全に一致する。',
        },
      ],
    },
  ],
};
