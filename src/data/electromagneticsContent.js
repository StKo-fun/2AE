/**
 * 電磁気工学（Electromagnetics）専用のリッチ学習コンテンツ
 * 参照元：電磁気工学ノート.pdf (P.1〜P.18：新規◎追加版),
 *        電磁気工学テキスト.pdf (Lecture 9, 10, 12),
 *        電磁気工学演習問題.pdf (#09, #11),
 *        電磁気工学過去問.pdf (2025年度・2024年度 期末テスト：担当 生野)
 */

export const ELECTROMAGNETICS_CONTENT = {
  notice:
    '授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09/#11）に加え、**2025年度・2024年度の期末テスト過去問（生野先生）**を完全統合しました。2年連続の出題構成・0点/減点トラップ対策・全問途中式つき解説・直前12問セルフチェックで満点を狙える構成です。',

  examFocusTocLabel: '◎ 過去問×ノート 6大必出',
  examFocusKicker: 'EXAM PRIORITY — 2024 & 2025 PAST EXAMS × NOTE ◎',
  examFocusHeading: '◎ 期末試験 6大必出テーマ（過去問2年分×ノート◎）',

  essayTocLabel: '◎ 論述・導出ドリル（全4題）',
  essayKicker: 'LOGICAL EXPLANATION & DERIVATION DRILL',
  essayHeading: '◎ 論述・導出セルフチェック（単極誘導・スイッチ・波動方程式・同軸回路L）',

  maxwellTocLabel: '◎ マクスウェルの方程式',
  maxwellKicker: '◎ NOTE P.16 & 2024/2025 Q1 — MAXWELL’S EQUATIONS',
  maxwellHeading: '◎ マクスウェルの方程式（積分形 ⇔ 微分形）',
  maxwellMatterNote:
    '**過去問・採点ルール上の超重要点**：大問1(1)ではガウスの法則の積分形を「**体積積分 $\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**」で書くこと、大問1(3)では電流密度の記号にノート表記の $\\boldsymbol{i}$ ではなく **問題指定の $\\boldsymbol{j}$** を使うことが指定されています。<br/>**テキスト P.180 表12.2（$\\boldsymbol{D},\\boldsymbol{H}$ による表現）**：$\\nabla\\cdot\\boldsymbol{D}=\\rho$（$(1)^\\prime$）、$\\nabla\\cdot\\boldsymbol{B}=0$（$(2)^\\prime$）、$\\nabla\\times\\boldsymbol{E}+\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}=\\boldsymbol{0}$（$(3)^\\prime$）、$\\nabla\\times\\boldsymbol{H}-\\dfrac{\\partial\\boldsymbol{D}}{\\partial t}=\\boldsymbol{j}$（$(4)^\\prime$）。アインシュタインの**特殊相対性理論のもとでも完全に成り立つ**基礎方程式です（テキスト P.182）。',

  unitsTocLabel: '単元別ノート＆テキスト解説',
  unitsKicker: 'LECTURE NOTES P.1 – P.18 & TEXTBOOK CH.9, 10, 12',
  unitsHeading: '単元別・授業ノート＆テキスト詳細解説',

  exercisesTocLabel: '過去問2年分＆演習全解答',
  exercisesHeading: '過去問（2025・2024）＆ 配布・テキスト演習 完全解答',

  quizTocLabel: '直前チェック4択（12問）',

  // ◎ 定期試験 6大必出テーマ（過去問2年分×ノート◎：3×2グリッド）
  examHighlights: [
    {
      tag: '必出 1（2024・2025 大問1 / ノート P.16）',
      title: 'マクスウェル方程式4式（体積積分・$\\boldsymbol{j}$表記厳守）',
      targetAnchor: '#maxwell-table',
      summary:
        '2年連続で大問1の(1)〜(4)にそのまま出題。ガウス電場は体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、アンペール・マクスウェルは問題文指定の電流密度 $\\boldsymbol{j}$ を使い、ベクトルと内積・外積を厳密に書き分ける。',
      keyFormula: '$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}, \\quad \\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$',
    },
    {
      tag: '必出 2（2024・2025 大問1(5) / ノート P.17 新◎）',
      title: '真空中の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）と光速 $2.998\\times 10^8\\,\\text{m/s}$',
      targetAnchor: '#drill-em-wave-derivation',
      summary:
        '「途中式が重要・波動方程式のみは0点」と明記される最頻出問題。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$ から $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を導き、有効数字4桁の光速 $v = 2.998\\times 10^8\\,\\text{m/s}$ を求める。',
      keyFormula: '$$\\nabla^2 \\boldsymbol{E} = \\varepsilon_0 \\mu_0 \\frac{\\partial^2 \\boldsymbol{E}}{\\partial t^2}, \\quad v = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$$',
    },
    {
      tag: '必出 3（2024・2025 大問3【2年連続】）',
      title: '同軸往復回路（$a,b,c$）の自己インダクタンス $L$',
      targetAnchor: '#drill-coaxial-inductance',
      summary:
        '差がつく最頻出計算。2024は磁気エネルギー法（4領域、単位長さ）、2025は異種透磁率 $\\mu_1,\\mu_0,\\mu_2$・部分鎖交磁束法（内円柱 $r^2/a^2$、外円筒 $(c^2-r^2)/(c^2-b^2)$）で $\\Phi_1,\\Phi_2,\\Phi_3$ と $L$ を導出。',
      keyFormula: '$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$',
    },
    {
      tag: '必出 4（2024・2025 大問4 / ノート P.15 ◎）',
      title: '交流コンデンサの変位電流・磁場 $B(r)$ と太陽光・レーザ計算',
      targetAnchor: '#past-2025',
      summary:
        '$V(t)=V_0\\sin\\omega t$ 印加コンデンサの変位電流と $r \\lt R$ の $B(r)$ は2年連続で同型出題。さらに太陽光放射強度・集光レーザ光（直径 $\\to$ 半径の半減ミスに注意）・銅/石英の変位電流比を SI 単位付きで正確に算出する。',
      keyFormula: '$$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t, \\quad \\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$$',
    },
    {
      tag: '必出 5（2025 大問2(2) / ノート P.3 ◎）',
      title: '単極誘導（$\\phi_{em}=\\frac{1}{2}B\\omega a^2$）とスイッチ回路論述',
      targetAnchor: '#essay-drills',
      summary:
        '回転する半径 $a$ の導体円板に生じる起電力計算（2025大問2(2)・9.4問4）と、「なぜ $-d\\Phi/dt$ を使えずローレンツ力 $\\boldsymbol{F}=q(\\boldsymbol{E}+\\boldsymbol{v}\\times\\boldsymbol{B})$ で解くか」を論述する問題。',
      keyFormula: '$$\\phi_{em} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2, \\quad \\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B})$$',
    },
    {
      tag: '必出 6（2024 大問2 / 2025 大問2(1)・3(1)）',
      title: 'ビオ・サバールの法則（軸上・双極子近似）とコイルのトルク',
      targetAnchor: '#past-2024',
      summary:
        '円形コイルが軸上点 P に作る磁場 $B = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}$（2025大問3(1)）や $xz$ 平面遠方点の成分導出（2024大問2）、正三角形コイルの各辺の力と $y$ 軸まわりモーメント $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（2025大問2(1)）。',
      keyFormula: '$$B_{\\text{axis}} = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}, \\quad N_{\\triangle} = \\frac{\\sqrt{3}}{4}Ia^2 B$$',
    },
  ],

  // 過去問2年分分析＆0点・減点回避ルール
  examStrategy: {
    tocLabel: '過去問分析＆減点回避',
    kicker: 'PAST EXAM STRATEGY — 2024 & 2025 SCORING GUARD',
    heading: '過去問2年分（2025・2024）分析 ＆ 0点・減点回避5大ルール',
    rules: [
      {
        badge: '0点回避 ①',
        severity: 'danger',
        title: '誤解を招くベクトル表記 → 0点',
        detail:
          '2025大問1で赤枠警告「誤解を招くベクトル表記→0点」。$\\boldsymbol{E},\\boldsymbol{B},\\boldsymbol{j},d\\boldsymbol{l},\\boldsymbol{n}$ には必ず上矢印 $\\vec{E}$ や太字を用い、内積 $\\cdot$ と外積 $\\times$ を省略せず明確に区別して書く。',
      },
      {
        badge: '採点仕様 ②',
        severity: 'warn',
        title: '積分形は「体積積分」＆ 電流密度 $\\boldsymbol{j}$ 指定',
        detail:
          'ガウス電場の積分形は必ず **$\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**（$q/\\varepsilon_0$ で止めない）。アンペール・マクスウェルは問題文指定の **$\\boldsymbol{j}$** を使い、積分形も $\\mu_0\\int_S (\\boldsymbol{j} + \\varepsilon_0\\partial\\boldsymbol{E}/\\partial t)\\cdot\\boldsymbol{n}\\,dS$ と書く。',
      },
      {
        badge: '0点回避 ③',
        severity: 'danger',
        title: '波動方程式のみ記述 → 0点（途中式必須）',
        detail:
          '2025大問1(5)で「波動方程式のみ書いている場合は0点」、全大問で「途中式を書くこと（無い場合は減点）」。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ と $\\operatorname{div}\\boldsymbol{E}=0,\\operatorname{div}\\boldsymbol{B}=0$ の適用過程を $\\boldsymbol{E},\\boldsymbol{B}$ 両方で書く。',
      },
      {
        badge: '暗記必須 ④',
        severity: 'warn',
        title: '定数 $\\varepsilon_0, \\mu_0$ と光速 4桁 $2.998\\times 10^8\\,\\text{m/s}$',
        detail:
          '2025年度では大問1(5)から $\\varepsilon_0, \\mu_0$ の数値が省略された。**$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$**、**$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$**、有効数字4桁の **$v = 2.998\\times 10^8\\,\\text{m/s}$** を確実に暗記する。',
      },
      {
        badge: '減点回避 ⑤',
        severity: 'warn',
        title: '「※単位が無いと減点」＆ 直径/実効値の罠',
        detail:
          '数値解には必ず `[V/m]`, `[T]`, `[m/s]`, `[H/m]` 等の単位を明記。特に直径 $200\\,\\mu\\text{m}$ や $10\\,\\mu\\text{m}$ は断面積計算で**半径 $d/2$** に直す点と、太陽光の**実効値/最大振幅**の両関係を意識する。',
      },
    ],
    trendTable: {
      headers: ['大問', '2024年度（2024/12/23 生野）', '2025年度（2025/12/22 生野）', '高得点を取るための対策ポイント'],
      rows: [
        [
          '**大問 1**',
          'マクスウェル4式（積分・微分、$\\boldsymbol{j}$ 指定、体積積分）＋ 真空の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）＋ 光速4桁（$\\varepsilon_0,\\mu_0$ 記載あり）',
          'マクスウェル4式（同左・ベクトル表記厳守注意）＋ 真空の波動方程式（途中式なし0点、**$\\varepsilon_0,\\mu_0$ 省略で4桁暗記必須**）',
          '**2年連続100%同型出題の確実な得点源**。表記・体積積分・$\\boldsymbol{j}$・途中式・$2.998\\times 10^8\\,\\text{m/s}$ を完璧に再現できるようにする',
        ],
        [
          '**大問 2**',
          '微小円形コイルが $xz$ 平面上の点 P に作る磁場のビオ・サバール導出（$(1)\\sim(6)$ 座標・$d\\boldsymbol{s}\\times\\boldsymbol{R}$・近似展開 $B_x, B_z$）',
          '(1) 一様磁場中の正三角形コイルの各辺の力と $y$ 軸まわり力のモーメント $N$ ／ (2) 回転導体円板（単極誘導）の起電力 $\\phi_{em}$',
          'ビオ・サバールの外積計算と多項近似 $(1+x)^n\\approx 1+nx$、さらに $d\\boldsymbol{F}=Id\\boldsymbol{l}\\times\\boldsymbol{B}$ による力のモーメントと単極誘導 $\\frac{1}{2}B\\omega a^2$ を押さえる',
        ],
        [
          '**大問 3**',
          '同軸往復回路（$a,b,c$・一様 $\\mu_0$）の磁気エネルギー法：4領域の $B(r), U_m$ と単位長さあたり自己インダクタンス $L$',
          '(1) 円形コイル1の軸上点 P の磁束密度 $B$（ビオ・サバール） ／ (2) 同軸往復回路（$\\mu_1,\\mu_0,\\mu_2$）の部分鎖交磁束 $\\Phi_1,\\Phi_2,\\Phi_3$ と長さ $l$ あたり $L$',
          '**最大の勝負所**。内円柱 $0 \\lt r \\lt a$ の鎖交比 $(r/a)^2 \\to \\mu_1 l/(8\\pi)$ と外円筒 $b \\lt r \\lt c$ の鎖交比 $(c^2-r^2)/(c^2-b^2)$ の両積分を暗算レベルで導出可能にする',
        ],
        [
          '**大問 4**',
          '(1)(2) 銅・石英の変位電流比（1桁）／ (3) 交流円形コンデンサ ／ (4) 太陽光 $20\\,\\text{kcal/min/m}^2$（2桁）／ (5) $10\\,\\mu\\text{m}$ 光ビーム $E, B$（2桁）',
          '(1) 交流円形コンデンサ ／ (2) 地表太陽光 $1000\\,\\text{W/m}^2$ の $E, B$ ／ (3) 太陽光励起レーザ（面積 $5\\,\\text{m}^2, 18\\%, 200\\,\\mu\\text{m}$）の $E, B$',
          '交流コンデンサの $B(r)$ と $\\overline{S}=\\varepsilon_0 c E_{\\text{rms}}^2=\\frac{1}{2}\\varepsilon_0 c E_0^2$・$B=E/c$ はテキスト 12.7＋応用。直径の半径換算と**SI単位の明記**で満点',
        ],
      ],
    },
  },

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
            '$z$ と $t$ のみに依存する平面波成分では $\\dfrac{\\partial^2 E_x}{\\partial z^2} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2 E_x}{\\partial t^2}$。これを一般的な1次元波動方程式 $\\dfrac{\\partial^2 F(z,t)}{\\partial z^2} - \\dfrac{1}{v^2}\\dfrac{\\partial^2 F(z,t)}{\\partial t^2} = 0$（過去問表記：$\\nabla^2 u = \\dfrac{1}{v^2}\\dfrac{\\partial^2 u}{\\partial t^2}$）と比較すると $\\dfrac{1}{v^2} = \\varepsilon_0\\mu_0$ となる。よって $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ を代入して **$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$**（有効数字4桁）となり光速 $c$ と一致する。',
        },
      ],
      modelAnswer:
        '真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）では①$\\nabla\\cdot\\boldsymbol{E}=0$、②$\\nabla\\cdot\\boldsymbol{B}=0$、③$\\nabla\\times\\boldsymbol{E}=-\\partial\\boldsymbol{B}/\\partial t$、④$\\nabla\\times\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial\\boldsymbol{E}/\\partial t$ が成り立つ。③の両辺の $\\operatorname{rot}$ をとり④と①を用いると $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E})-\\nabla^2\\boldsymbol{E} = -\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2 \\implies \\nabla^2\\boldsymbol{E}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2$。同様に④と②・③から $\\nabla^2\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{B}/\\partial t^2$ を得る。一般波動方程式 $\\nabla^2 u = (1/v^2)\\partial^2 u/\\partial t^2$ と比較し $v = 1/\\sqrt{\\varepsilon_0\\mu_0} = 1/\\sqrt{8.854\\times 10^{-12}\\times 1.257\\times 10^{-6}} = 2.998\\times 10^8\\,\\text{m/s}$。',
    },
    {
      id: 'coaxial-inductance',
      badge: '◎ 導出対策 ④【過去問2年連続】（2024・2025 大問3）',
      title: '④ 同軸往復回路（半径 $a, b, c$）の自己インダクタンス完全導出',
      situation:
        '半径 $a$ の内円柱導体と、内半径 $b$・外半径 $c$ の外円筒導体を同軸に配置して電流 $I$ の往復回路をつくる。2024年度（透磁率一様 $\\mu_0$・**磁気エネルギー法**）と2025年度（内 $\\mu_1$・間隙 $\\mu_0$・外 $\\mu_2$・**部分鎖交磁束法**）の2大パターンを完全に攻略する。',
      svg: `
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="同軸往復回路(半径a,b,c・透磁率μ1,μ0,μ2)と部分鎖交磁束・磁気エネルギー領域図">
          <defs>
            <pattern id="bpGridCoax" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGridCoax)" />
          <text x="240" y="22" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">同軸往復回路の断面と3領域（a &lt; b &lt; c）</text>

          <!-- Concentric circles (center at 142, 122) -->
          <circle cx="142" cy="122" r="82" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.6" />
          <circle cx="142" cy="122" r="58" fill="#030712" stroke="#7dd3fc" stroke-width="1.5" />
          <circle cx="142" cy="122" r="58" fill="rgba(125,211,252,0.07)" />
          <circle cx="142" cy="122" r="28" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.6" />

          <!-- Radii lines -->
          <line x1="142" y1="122" x2="170" y2="122" stroke="#e5c88e" stroke-width="1.4" />
          <text x="156" y="116" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">a</text>
          <line x1="142" y1="122" x2="183" y2="81" stroke="#7dd3fc" stroke-width="1.4" />
          <text x="169" y="96" fill="#bae6fd" font-size="10.5" font-weight="600">b</text>
          <line x1="142" y1="122" x2="142" y2="40" stroke="#99f6e4" stroke-width="1.4" />
          <text x="133" y="57" fill="#ccfbf1" font-size="10.5" font-weight="600">c</text>

          <text x="142" y="140" text-anchor="middle" fill="#f5e3bc" font-size="10">μ₁ (+I)</text>
          <text x="142" y="167" text-anchor="middle" fill="#bae6fd" font-size="10">μ₀</text>
          <text x="142" y="196" text-anchor="middle" fill="#ccfbf1" font-size="10">μ₂ (-I)</text>

          <line x1="242" y1="36" x2="242" y2="210" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Summary formulas right side -->
          <text x="360" y="54" text-anchor="middle" fill="#f5e3bc" font-size="10.8" font-weight="600">① 0 &lt; r &lt; a（内円柱・一様電流）</text>
          <text x="360" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.8">B₁ = μ₁Ir/(2πa²)、鎖交割合 r²/a²</text>
          <text x="360" y="88" text-anchor="middle" fill="#fde68a" font-size="10">→ Φ₁ = μ₁Il / (8π)</text>

          <text x="360" y="114" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">② a &lt; r &lt; b（導体間隙・全電流鎖交）</text>
          <text x="360" y="132" text-anchor="middle" fill="#cbd5e1" font-size="9.8">B₂ = μ₀I/(2πr)、鎖交割合 1</text>
          <text x="360" y="148" text-anchor="middle" fill="#7dd3fc" font-size="10">→ Φ₂ = (μ₀Il / 2π) ln(b/a)</text>

          <text x="360" y="174" text-anchor="middle" fill="#ccfbf1" font-size="10.8" font-weight="600">③ b &lt; r &lt; c（外円筒・逆電流混在）</text>
          <text x="360" y="192" text-anchor="middle" fill="#cbd5e1" font-size="9.6">I_in(r) = I(c²-r²)/(c²-b²)、r &gt; c は B=0</text>
          <text x="360" y="210" text-anchor="middle" fill="#86efac" font-size="9.5">重み (c²-r²)/(c²-b²) を掛けて積分！</text>
        </svg>
      `,
      logicSteps: [
        {
          step: '論理ステップ 1：アンペールの法則で各領域の I(r) と B(r) を求める',
          detail:
            '半径 $r$ の同心円内の正味電流 $I(r)$ を求める（一様電流密度）：<br/>① $0 \\lt r \\lt a$：$I(r) = I\\dfrac{r^2}{a^2} \\implies B_1(r) = \\dfrac{\\mu_1 I r}{2\\pi a^2}$<br/>② $a \\lt r \\lt b$：$I(r) = I \\implies B_2(r) = \\dfrac{\\mu_0 I}{2\\pi r}$<br/>③ $b \\lt r \\lt c$：戻りの面積比 $\\dfrac{r^2-b^2}{c^2-b^2}$ を引き $I(r) = I\\left(1 - \\dfrac{r^2-b^2}{c^2-b^2}\\right) = I\\dfrac{c^2-r^2}{c^2-b^2} \\implies B_3(r) = \\dfrac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$<br/>④ $r>c$：$+I$ と $-I$ が相殺し **$I(r)=0,\\; B_4(r)=0$**。',
        },
        {
          step: '論理ステップ 2：内円柱内部（0 < r < a）が μ₁Il/(8π) になる理由（超重要）',
          detail:
            '・**部分鎖交磁束法（2025型）**：半径 $r$ の磁束 $B_1(r)l\\,dr$ は内側部分の電流 $I\\frac{r^2}{a^2}$ としか鎖交しないため、鎖交数重み **$\\dfrac{r^2}{a^2}$** を掛けて積分：$\\Phi_1 = \\int_0^a \\dfrac{r^2}{a^2} B_1(r) l\\,dr = \\dfrac{\\mu_1 I l}{2\\pi a^4}\\int_0^a r^3 dr = \\dfrac{\\mu_1 I l}{8\\pi}$。<br/>・**磁気エネルギー法（2024型）**：長さ $l$ あたりの $U_1 = \\int_0^a \\dfrac{B_1^2}{2\\mu_1}(2\\pi r l\\,dr) = \\dfrac{\\mu_1 I^2 l}{16\\pi} = \\dfrac{1}{2}L_1 I^2 \\implies L_1 = \\dfrac{\\mu_1 l}{8\\pi}$ で完全一致！',
        },
        {
          step: '論理ステップ 3：外円筒内部（b < r < c）の積分の実行',
          detail:
            '半径 $r$ にある磁束 $B_3(r) l\\,dr$ が鎖交する正味電流割合も **$\\dfrac{I(r)}{I} = \\dfrac{c^2-r^2}{c^2-b^2}$** である（磁気エネルギーでも $B_3^2$ に $(c^2-r^2)^2$ が現れ同形）。よって $\\Phi_3 = \\int_b^c \\dfrac{c^2-r^2}{c^2-b^2} B_3(r) l\\,dr = \\dfrac{\\mu_2 I l}{2\\pi(c^2-b^2)^2}\\int_b^c \\dfrac{(c^2-r^2)^2}{r}\\,dr$。<br/>被積分関数を展開 $\\dfrac{c^4}{r} - 2c^2 r + r^3$ して積分すると $\\left[c^4\\ln r - c^2 r^2 + \\dfrac{r^4}{4}\\right]_b^c = c^4\\ln\\dfrac{c}{b} - \\dfrac{(c^2-b^2)(3c^2-b^2)}{4}$ となる。',
        },
        {
          step: '論理ステップ 4：全領域の和から自己インダクタンス L をまとめる',
          detail:
            '3領域の鎖交磁束（または磁気エネルギー $U_{\\text{all}} = U_1+U_2+U_3 = \\frac{1}{2}LI^2$）を合計して $I$ で割ると（長さ $l=1$ とすれば単位長さあたり）、$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$',
        },
      ],
      modelAnswer:
        'アンペールの法則より $B_1=\\frac{\\mu_1 I r}{2\\pi a^2}$、$B_2=\\frac{\\mu_0 I}{2\\pi r}$、$B_3=\\frac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$B_4=0$。部分鎖交磁束重み（$0 \\lt r \\lt a$ で $r^2/a^2$、$b \\lt r \\lt c$ で $(c^2-r^2)/(c^2-b^2)$）またはエネルギー積分 $U=\\int \\frac{B^2}{2\\mu}dV = \\frac{1}{2}LI^2$ より、$\\Phi_1 = \\frac{\\mu_1 I l}{8\\pi}$、$\\Phi_2 = \\frac{\\mu_0 I l}{2\\pi}\\ln\\frac{b}{a}$、$\\Phi_3 = \\frac{\\mu_2 I l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b}-\\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$。よって $L = \\frac{\\Phi_1+\\Phi_2+\\Phi_3}{I}$ となる。',
    },
  ],

  // ◎ マクスウェルの方程式 4式対照表（ノート P.16 / 2024・2025 過去問仕様）
  maxwellEquations: [
    {
      num: '①',
      name: 'ガウスの法則（電場）',
      integral: '$$\\int_S \\boldsymbol{E} \\cdot \\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$',
      differential: '$$\\nabla \\cdot \\boldsymbol{E} = \\frac{\\rho}{\\varepsilon_0}$$',
      meaning: '電荷 $\\rho\\,[\\text{C/m}^3]$ が電場の湧き出し口。**過去問では積分形の電荷を必ず体積積分で書く指定あり**。',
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
      integral: '$$\\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l} = -\\frac{d}{dt}\\int_S \\boldsymbol{B} \\cdot \\boldsymbol{n}\\,dS$$',
      differential: '$$\\nabla \\times \\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}}{\\partial t}$$',
      meaning: '磁束密度の時間変化が、その変化を妨げる向き（負号）の渦電場をつくる。',
    },
    {
      num: '④',
      name: 'マクスウェル・アンペールの法則',
      integral: '$$\\oint_C \\boldsymbol{B} \\cdot d\\boldsymbol{l} = \\mu_0 \\int_S \\left(\\boldsymbol{j} + \\varepsilon_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}\\right) \\cdot \\boldsymbol{n}\\,dS$$',
      differential: '$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}$$',
      meaning: '伝導電流密度（**過去問では $\\boldsymbol{j}$ を使用**）と変位電流が渦磁場をつくる。',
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
          body: '半径 $R$ の円形極板コンデンサに電流 $I(t)$ が流れるとき、極板間の変位電流密度は一様で $i_d = \\dfrac{I_d}{S} = \\varepsilon_0 \\dfrac{dE}{dt} = \\dfrac{I(t)}{\\pi R^2}$。<br/>中心軸から距離 $r$ の円周 $C$ にアンペール・マクスウェルの法則を適用する：<br/>・**極板内部（$r \\lt R$）**：円内を通る変位電流は $i_d \\cdot \\pi r^2 = \\dfrac{I(t)}{\\pi R^2} \\pi r^2$。よって $2\\pi r B = \\mu_0 \\dfrac{I(t)}{\\pi R^2}\\pi r^2 \\implies B(r,t) = \\dfrac{\\mu_0 r}{2\\pi R^2}I(t)$。<br/>・**極板外部（$r \\ge R$）**：円内に極板全体（面積 $\\pi R^2$）が含まれるため $2\\pi r B = \\mu_0 I(t) \\implies B(r,t) = \\dfrac{\\mu_0 I(t)}{2\\pi r}$。',
          formula: '$$B(r,t) = \\begin{cases} \\dfrac{\\mu_0 r}{2\\pi R^2}I(t) & (r \\lt R\\text{：}r\\text{に比例}) \\\\[8pt] \\dfrac{\\mu_0 I(t)}{2\\pi r} & (r \\ge R\\text{：}1/r\\text{に反比例}) \\end{cases}$$',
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

  // 演習問題（過去問2年分 ＋ 配布 #09・#11 ＋ テキスト第9・10・12章 章末演習問題）完全解答
  exercises: [
    {
      id: 'past-2025',
      set: '★ 2025年度 期末テスト 過去問（2025/12/22 1限 担当：生野・全4大問）',
      items: [
        {
          no: '2025 大問1',
          badge: '0点注意：誤解を招くベクトル表記不可／途中式必須',
          question:
            '(1) ガウスの法則（電場）を $\\boldsymbol{E},\\varepsilon_0,\\rho$ を用いて積分形（**電荷は体積積分**）と微分形で記述せよ。<br/>(2) ガウスの法則（磁場）を $\\boldsymbol{B}$ を用いて積分形と微分形で記述せよ。<br/>(3) マクスウェル・アンペールの法則を $\\boldsymbol{E},\\boldsymbol{B},\\varepsilon_0,\\mu_0$ と**電流密度 $\\boldsymbol{j}$** を用いて積分形（面積積分）と微分形で記述せよ。<br/>(4) ファラデーの法則を $\\boldsymbol{E},\\boldsymbol{B}$ を用いて積分形と微分形で記述せよ。<br/>(5) 電荷と電流が無い真空中において $\\boldsymbol{E},\\boldsymbol{B}$ が波動方程式を満たすことを示し、波動の速度を有効数字4桁で求めよ（一般波動方程式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ 使用可。**途中式なしは0点**）。',
          hint: '2024と異なり(5)に $\\varepsilon_0, \\mu_0$ が書かれていない。$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$、そして $v = 2.998\\times 10^8\\,\\text{m/s}$ を暗記して途中式付きで書くこと。',
          solution:
            '(1) 積分形：$\\displaystyle\\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、微分形：$\\nabla\\cdot\\boldsymbol{E} = \\dfrac{\\rho}{\\varepsilon_0}$<br/>(2) 積分形：$\\displaystyle\\int_S \\boldsymbol{B}\\cdot\\boldsymbol{n}\\,dS = 0$、微分形：$\\nabla\\cdot\\boldsymbol{B} = 0$<br/>(3) 積分形：$\\displaystyle\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0\\int_S \\left(\\boldsymbol{j} + \\varepsilon_0\\frac{\\partial\\boldsymbol{E}}{\\partial t}\\right)\\cdot\\boldsymbol{n}\\,dS$、微分形：$\\nabla\\times\\boldsymbol{B} = \\mu_0\\boldsymbol{j} + \\varepsilon_0\\mu_0\\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$<br/>(4) 積分形：$\\displaystyle\\oint_C \\boldsymbol{E}\\cdot d\\boldsymbol{l} = -\\dfrac{d}{dt}\\int_S \\boldsymbol{B}\\cdot\\boldsymbol{n}\\,dS$、微分形：$\\nabla\\times\\boldsymbol{E} = -\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$<br/>(5) 真空中では $\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$ より $\\nabla\\cdot\\boldsymbol{E}=0$、$\\nabla\\cdot\\boldsymbol{B}=0$、$\\nabla\\times\\boldsymbol{E}=-\\partial_t\\boldsymbol{B}$、$\\nabla\\times\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E} = -\\partial_t(\\operatorname{rot}\\boldsymbol{B}) = -\\varepsilon_0\\mu_0\\partial_t^2\\boldsymbol{E}$ と $\\operatorname{div}\\boldsymbol{E}=0$ より $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$。同様に $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{B}) - \\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t(\\operatorname{rot}\\boldsymbol{E}) = -\\varepsilon_0\\mu_0\\partial_t^2\\boldsymbol{B}$ と $\\operatorname{div}\\boldsymbol{B}=0$ より $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$。一般式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$ と比較して $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = \\dfrac{1}{\\sqrt{8.854\\times 10^{-12}\\times 1.257\\times 10^{-6}}} = \\mathbf{2.998\\times 10^8\\,\\text{m/s}}$。',
        },
        {
          no: '2025 大問2',
          badge: '※途中式必須・正三角形コイルのトルク＆単極誘導',
          question:
            '(1) 図1のような一辺 $a$ の正三角形コイル ABC（$BC$ が $x$ 軸上にあり中点 $O$ が原点・電流 $I$ は $B\\to C\\to A\\to B$ 向き）に一様な磁場 $\\boldsymbol{B}=(B,0,0)$ を加えるとき、各辺にかかる力と、$y$ 軸のまわりの力のモーメント $N$ を求めよ。<br/>(2) 一様な磁場 $B$ に平行な中心軸の周りに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。',
          svg: `
            <svg viewBox="0 0 460 190" class="diagram-svg" role="img" aria-label="2025大問2(1) x軸底辺の正三角形コイルABCとx軸方向の一様磁場B">
              <defs>
                <pattern id="bpPast25Fig1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="460" height="190" rx="10" fill="url(#bpPast25Fig1)" />
              <line x1="60" y1="150" x2="310" y2="150" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="315,150 308,146 308,154" fill="#94a3b8" />
              <text x="322" y="154" fill="#cbd5e1" font-size="11">x</text>
              <line x1="185" y1="175" x2="185" y2="20" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="185,15 181,22 189,22" fill="#94a3b8" />
              <text x="193" y="25" fill="#cbd5e1" font-size="11">y</text>

              <polygon points="185,46 125,150 245,150" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="2" />
              <text x="174" y="42" fill="#f8fafc" font-size="11.5" font-weight="600">A</text>
              <text x="114" y="166" fill="#f8fafc" font-size="11.5" font-weight="600">B</text>
              <text x="249" y="166" fill="#f8fafc" font-size="11.5" font-weight="600">C</text>
              <text x="173" y="166" fill="#94a3b8" font-size="11">O</text>

              <!-- Current arrow BC rightwards, CA up-left, AB down-left -->
              <polygon points="196,150 189,146 189,154" fill="#99f6e4" />
              <polygon points="212,93 219,96 213,102" fill="#99f6e4" />
              <polygon points="154,100 154,92 161,96" fill="#99f6e4" />
              <text x="185" y="114" text-anchor="middle" fill="#ccfbf1" font-size="10.5">電流 I (一辺 a)</text>

              <!-- Uniform B arrow -->
              <line x1="275" y1="86" x2="365" y2="86" stroke="#e5c88e" stroke-width="2" />
              <polygon points="370,86 362,82 362,90" fill="#e5c88e" />
              <text x="320" y="76" text-anchor="middle" fill="#f5e3bc" font-size="12" font-weight="600">B = (B, 0, 0)</text>
              <text x="366" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10">F_CA: 奥向き(-z)</text>
              <text x="366" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10">F_AB: 手前向き(+z)</text>
            </svg>
          `,
          hint: '(1) 磁場と電流が直交するのは $y$ 軸方向成分のみ（各辺 $\\boldsymbol{F}=I\\boldsymbol{l}\\times\\boldsymbol{B}$）。辺 CA・AB 上で力の中心（中点）の腕の長さ $|x|$ は $a/4$ になる（または積分 $\\int r\\times d\\boldsymbol{F}$ で直接導出）。(2) 導体円板の半径 $r$ 位置の線速度は $v=\\omega r$。',
          solution:
            '(1) 各辺の変位ベクトルと $\\boldsymbol{F}=I\\boldsymbol{l}\\times\\boldsymbol{B}$（$\\boldsymbol{B}=(B,0,0)$）を計算する：<br/>・辺 $BC$：$\\boldsymbol{l}_{BC}=(a,0,0) \\implies \\boldsymbol{F}_{BC} = I(a,0,0)\\times(B,0,0) = \\mathbf{0}$。<br/>・辺 $CA$：$\\boldsymbol{l}_{CA}=(-\\frac{a}{2},\\frac{\\sqrt{3}}{2}a,0) \\implies \\boldsymbol{F}_{CA} = I\\boldsymbol{l}_{CA}\\times\\boldsymbol{B} = \\mathbf{\\left(0,\\,0,\\,-\\frac{\\sqrt{3}}{2}IaB\\right)}$（大きさ $\\frac{\\sqrt{3}}{2}IaB$、$-z$ 向き）。<br/>・辺 $AB$：$\\boldsymbol{l}_{AB}=(-\\frac{a}{2},-\\frac{\\sqrt{3}}{2}a,0) \\implies \\boldsymbol{F}_{AB} = I\\boldsymbol{l}_{AB}\\times\\boldsymbol{B} = \\mathbf{\\left(0,\\,0,\\,+\\frac{\\sqrt{3}}{2}IaB\\right)}$（大きさ $\\frac{\\sqrt{3}}{2}IaB$、$+z$ 向き）。<br/>・**$y$ 軸まわりの力のモーメント**：各辺とも一様な力なので、作用点は各辺の中点（$x_{CA}=+a/4,\\; x_{AB}=-a/4$）とみなせる。よって $\\boldsymbol{N} = \\boldsymbol{r}_{CA}\\times\\boldsymbol{F}_{CA} + \\boldsymbol{r}_{AB}\\times\\boldsymbol{F}_{AB}$ の $y$ 成分は $$N = (-x_{CA} F_{CA,z}) + (-x_{AB} F_{AB,z}) = \\frac{a}{4}\\left(\\frac{\\sqrt{3}}{2}IaB\\right) + \\frac{a}{4}\\left(\\frac{\\sqrt{3}}{2}IaB\\right) = \\mathbf{\\frac{\\sqrt{3}}{4} I a^2 B}\\;(+y\\text{ 方向})$$（※公式 $N = I S B$ に三角形面積 $S = \\frac{\\sqrt{3}}{4}a^2$ を入れた結果とも一致！）<br/>(2) 中心から距離 $r$ の自由電子に働くローレンツ力より電位差を $0$ から $a$ まで積分して $$\\phi_{em} = \\int_0^a (v B)\\,dr = \\int_0^a (\\omega r B)\\,dr = \\mathbf{\\frac{1}{2} B \\omega a^2}$$',
        },
        {
          no: '2025 大問3',
          badge: '※途中式必須・軸上磁場＆異種透磁率の同軸自己インダクタンス',
          question:
            '(1) 図2のように電流 $I$ が流れる円形コイル1（半径 $a$、巻数 $N_1$）と円形コイル2（半径 $b\\ll a$、巻数 $N_2$）がある。ビオ・サバールの法則を用い、コイル1が中心軸（$z$ 軸）上の距離 $r$ の点 P に作る磁束密度 $B$（スカラー）を求めよ。<br/>(2) 図3のように半径 $a$ の内円柱状導体（透磁率 $\\mu_1$）を、内半径 $b$・外半径 $c$ の外円筒状導体（透磁率 $\\mu_2$、間隙透磁率 $\\mu_0$）の内部に同軸に入れ、電流 $I$ を流す往復回路とした。①内円柱内部の鎖交磁束 $\\Phi_1$、②内円柱と外部導体の間の鎖交磁束 $\\Phi_2$、③外部導体内部の鎖交磁束 $\\Phi_3$、④長さ $l$ あたりの自己インダクタンス $L$ を求めよ。',
          svg: `
            <svg viewBox="0 0 600 185" class="diagram-svg" role="img" aria-label="2025大問3 図2の同軸2コイルと図3の異種透磁率同軸往復回路">
              <defs>
                <pattern id="bpPast25Fig2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="600" height="185" rx="10" fill="url(#bpPast25Fig2)" />
              <text x="145" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">図2：円形コイル1の軸上点Pの磁束密度</text>
              <line x1="145" y1="158" x2="145" y2="30" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="145,25 141,32 149,32" fill="#94a3b8" />
              <text x="155" y="34" fill="#cbd5e1" font-size="10.5">z</text>
              <ellipse cx="145" cy="140" rx="68" ry="18" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
              <line x1="145" y1="140" x2="213" y2="140" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="180" y="135" fill="#bae6fd" font-size="10">a (N₁, I)</text>
              <line x1="213" y1="140" x2="145" y2="68" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="4 3" />
              <circle cx="145" cy="68" r="3.5" fill="#e5c88e" />
              <text x="154" y="68" fill="#f5e3bc" font-size="10.5" font-weight="600">P (軸上距離 r)</text>
              <ellipse cx="145" cy="68" rx="18" ry="7" transform="rotate(-22 145 68)" fill="none" stroke="#99f6e4" stroke-width="1.3" />
              <text x="86" y="70" fill="#ccfbf1" font-size="9.5">コイル2(b,N₂)</text>

              <line x1="295" y1="18" x2="295" y2="168" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="448" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">図3：異種透磁率の同軸往復回路 (長さ l)</text>
              <circle cx="400" cy="102" r="58" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.5" />
              <circle cx="400" cy="102" r="40" fill="#030712" stroke="#7dd3fc" stroke-width="1.4" />
              <circle cx="400" cy="102" r="19" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.5" />
              <text x="400" y="106" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₁ (a)</text>
              <text x="429" y="106" text-anchor="middle" fill="#bae6fd" font-size="9.5">μ₀ (b)</text>
              <text x="449" y="106" text-anchor="middle" fill="#ccfbf1" font-size="9.5">μ₂ (c)</text>
              <text x="466" y="74" fill="#fde68a" font-size="9.8">部分鎖交割合：</text>
              <text x="466" y="90" fill="#cbd5e1" font-size="9.4">0&lt;r&lt;a → r²/a²</text>
              <text x="466" y="106" fill="#cbd5e1" font-size="9.4">b&lt;r&lt;c → (c²-r²)/(c²-b²)</text>
              <text x="466" y="128" fill="#86efac" font-size="9.5">L = (Φ₁+Φ₂+Φ₃)/I</text>
            </svg>
          `,
          hint: '(1) コイル上の微小線素 $d\\boldsymbol{s}$ から点 P までの距離は $\\sqrt{a^2+r^2}$。$z$ 軸方向成分 $\\sin\\alpha = \\frac{a}{\\sqrt{a^2+r^2}}$ だけが生き残り他は対称性で消える。(2) ①と③は「電流の一部しか鎖交しない」ため、必ず半径 $r$ 内の正味電流割合を掛けて積分すること！',
          solution:
            '(1) ビオ・サバールの法則 $d\\boldsymbol{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{d\\boldsymbol{s}\\times\\boldsymbol{R}}{R^3}$（$R=\\sqrt{a^2+r^2}$、$d\\boldsymbol{s}\\perp\\boldsymbol{R}$）より $z$ 成分は $dB_z = \\dfrac{\\mu_0 I}{4\\pi(a^2+r^2)}\\dfrac{a}{\\sqrt{a^2+r^2}}ds$。全周積分（$2\\pi a$）と巻数 $N_1$ 倍より $$B = \\mathbf{\\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}}$$（※参考：コイル2との相互インダクタンスを求める問題が出たら $M = \\frac{N_2 B \\pi b^2 \\cos\\theta}{I}$ となる）。<br/>(2) 長さ $l$ について各領域の磁場と部分鎖交磁束を求める：<br/>・① **$0 \\lt r \\lt a$**：$B_1=\\dfrac{\\mu_1 I r}{2\\pi a^2}$、鎖交割合 $\\dfrac{r^2}{a^2}$ より $$\\Phi_1 = \\int_0^a \\frac{r^2}{a^2}\\cdot\\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\mathbf{\\frac{\\mu_1 I l}{8\\pi}}$$<br/>・② **$a \\lt r \\lt b$**：$B_2=\\dfrac{\\mu_0 I}{2\\pi r}$、全電流 $I$ と鎖交するので $$\\Phi_2 = \\int_a^b \\frac{\\mu_0 I}{2\\pi r} l\\,dr = \\mathbf{\\frac{\\mu_0 I l}{2\\pi}\\ln\\frac{b}{a}}$$<br/>・③ **$b \\lt r \\lt c$**：円内の正味電流割合 $\\dfrac{I(r)}{I}=\\dfrac{c^2-r^2}{c^2-b^2}$、$B_3 = \\dfrac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$ より鎖交割合も $\\dfrac{c^2-r^2}{c^2-b^2}$ を掛けて $$\\Phi_3 = \\int_b^c \\frac{c^2-r^2}{c^2-b^2} B_3 l\\,dr = \\frac{\\mu_2 I l}{2\\pi(c^2-b^2)^2}\\int_b^c \\left(\\frac{c^4}{r}-2c^2 r + r^3\\right)dr = \\mathbf{\\frac{\\mu_2 I l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]}$$<br/>・④ 長さ $l$ あたりの自己インダクタンス $L = \\dfrac{\\Phi_1+\\Phi_2+\\Phi_3}{I}$ より $$L = \\mathbf{\\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]}$$',
        },
        {
          no: '2025 大問4',
          badge: '※途中式＆単位必須・交流コンデンサ＆太陽光励起レーザ',
          question:
            '(1) 半径 $R$ の円形導体板2枚を間隔 $d$ で向かい合わせた平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。極板間の変位電流 $I$ の大きさと、中心から $r\\,(\\lt R)$ の距離における磁束密度の大きさ $B(r)$ を求めよ。<br/>(2) 地表における太陽光放射強度は $1000\\,\\text{W/m}^2$ である。地表での太陽光の電場・磁場の大きさを求めよ（$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m},\\; c = 3.000\\times 10^8\\,\\text{m/s}$）。<br/>(3) 上記太陽光を地表付近で面積 $5\\,\\text{m}^2$ のレンズで集光し、入射光の $18\\%$ が単一波長レーザ光になった。このレーザ光を直径 $200\\,\\mu\\text{m}$ の平行ビームにしたとき、ビームの電場・磁場の大きさを求めよ。',
          hint: '(2)(3) は $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ と $B = E/c$ を使う（採点基準により実効値・最大振幅の両方を明記すると盤石）。(3) は直径 $200\\,\\mu\\text{m} \\implies$ 半径 $r_b = 100\\,\\mu\\text{m} = 1.0\\times 10^{-4}\\,\\text{m}$ の半減ミスに要注意！',
          solution:
            '(1) $E(t)=\\dfrac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。<br/>・変位電流：$I_d(t) = \\pi R^2 i_d = \\mathbf{\\dfrac{\\varepsilon_0 \\pi R^2 \\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$（大きさ $|I_d|$）。<br/>・磁束密度（$r \\lt R$）：$2\\pi r B = \\mu_0 (\\pi r^2 i_d) \\implies B(r,t) = \\mathbf{\\dfrac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$（大きさ）。<br/>(2) $\\overline{S}=1000\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 3.000\\times 10^8 = 2.656\\times 10^{-3}\\,\\text{S}$。<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{1000}{2.656\\times 10^{-3}}} \\approx \\mathbf{613.6\\,\\text{V/m}}$（$6.14\\times 10^2\\,\\text{V/m}$）、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx \\mathbf{2.05\\times 10^{-6}\\,\\text{T}}$（$H_{\\text{rms}} = B_{\\text{rms}}/\\mu_0 \\approx 1.63\\,\\text{A/m}$）。<br/>・**最大振幅**（参考併記）：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx \\mathbf{868\\,\\text{V/m}}$、$B_0 = \\dfrac{E_0}{c} \\approx \\mathbf{2.89\\times 10^{-6}\\,\\text{T}}$。<br/>(3) レーザ全パワー $P = 1000\\,\\text{W/m}^2 \\times 5\\,\\text{m}^2 \\times 0.18 = 900\\,\\text{W}$。ビーム半径 $r_b = 100\\,\\mu\\text{m} = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi (1.0\\times 10^{-4})^2 = \\pi\\times 10^{-8}\\,\\text{m}^2$、よって強度 $\\overline{S}_{\\text{laser}} = \\dfrac{900}{\\pi\\times 10^{-8}} \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$。<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{2.865\\times 10^{10}}{2.656\\times 10^{-3}}} \\approx \\mathbf{3.28\\times 10^6\\,\\text{V/m}}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx \\mathbf{1.09\\times 10^{-2}\\,\\text{T}}$（$H_{\\text{rms}} \\approx 8.70\\times 10^3\\,\\text{A/m}$）。<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx \\mathbf{4.64\\times 10^6\\,\\text{V/m}}$、$B_0 \\approx \\mathbf{1.55\\times 10^{-2}\\,\\text{T}}$。',
        },
      ],
    },
    {
      id: 'past-2024',
      set: '★ 2024年度 期末テスト 過去問（2024/12/23 1限 担当：生野・全4大問）',
      items: [
        {
          no: '2024 大問1',
          badge: '2025と完全同型・有効数字4桁 2.998×10⁸ m/s',
          question:
            'マクスウェル方程式4式（ガウス電場・磁場、マクスウェル・アンペール［$\\boldsymbol{j}$ 使用］、ファラデー）を積分形・微分形で記述し、(5) 真空中の波動方程式を導いて波動の速度を有効数字4桁で求めよ（$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m},\\; \\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$、一般波動方程式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$）。',
          hint: '2025年度 大問1と問題構成は同一。ベクトル表記・体積積分・$\\boldsymbol{j}$・途中式・有効数字4桁をそのまま完成させる。',
          solution:
            '導出過程・4式は 2025年度 大問1 および上掲「導出対策 ③」と同一。$$v = \\frac{1}{\\sqrt{8.854\\times 10^{-12} \\times 1.257\\times 10^{-6}}} = \\frac{1}{\\sqrt{1.11295\\times 10^{-17}}} \\approx \\mathbf{2.998\\times 10^8\\,\\text{m/s}}$$',
        },
        {
          no: '2024 大問2',
          badge: 'ビオ・サバールの法則：微小円形コイルの磁気双極子磁場',
          question:
            '半径 $a$ の微小円形コイル（$xy$ 平面・中心 $O$・電流 $I$）から $xz$ 平面上の点 $P(x,0,z)$（原点距離 $r=\\sqrt{x^2+z^2}$）に生ずる磁場 $\\boldsymbol{B}$ を求める。<br/>(1) 点 $Q$ の座標を $a,\\theta$ で表せ。<br/>(2) 線素 $d\\boldsymbol{s}$ を $a,\\theta$（と $d\\theta$）を用いてベクトル表記せよ。<br/>(3) 点 $Q$ から点 $P$ へのベクトルを $\\boldsymbol{R}$ とし、$|\\boldsymbol{R}|$ を $a,x,z,\\theta$ で表せ。<br/>(4) 外積 $d\\boldsymbol{s}\\times\\boldsymbol{R}$ を $a,x,z,\\theta$ を用いて記述せよ。<br/>(5) $B_x = \\dfrac{\\mu_0 I a^2}{4r^3}\\times\\square$ の $\\square$ を求めよ（$a^2/r^2\\approx 0,\\; (1+u)^n\\approx 1+nu$）。<br/>(6) $B_z = \\dfrac{\\mu_0 I a^2}{4r^3}\\times\\square$ の $\\square$ を求めよ。',
          svg: `
            <svg viewBox="0 0 480 185" class="diagram-svg" role="img" aria-label="2024大問2 微小円形コイル上の電流素片Ids(点Q)とxz平面上の点Pの座標図">
              <defs>
                <pattern id="bpPast24Fig2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="480" height="185" rx="10" fill="url(#bpPast24Fig2)" />
              <text x="125" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">xz 平面断面 (y = 0)</text>
              <line x1="36" y1="148" x2="215" y2="148" stroke="#94a3b8" stroke-width="1.2" />
              <text x="220" y="152" fill="#cbd5e1" font-size="10.5">x</text>
              <line x1="90" y1="168" x2="90" y2="28" stroke="#94a3b8" stroke-width="1.2" />
              <text x="97" y="34" fill="#cbd5e1" font-size="10.5">z</text>
              <line x1="60" y1="148" x2="120" y2="148" stroke="#7dd3fc" stroke-width="3" />
              <text x="106" y="162" fill="#bae6fd" font-size="9.5">a</text>
              <line x1="90" y1="148" x2="180" y2="54" stroke="#e5c88e" stroke-width="1.6" />
              <circle cx="180" cy="54" r="3.5" fill="#e5c88e" />
              <text x="188" y="54" fill="#f5e3bc" font-size="10.5" font-weight="600">P(x, 0, z)</text>
              <line x1="180" y1="54" x2="180" y2="148" stroke="rgba(226,232,240,0.4)" stroke-dasharray="3 3" />
              <text x="180" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5">x</text>
              <text x="130" y="96" fill="#f5e3bc" font-size="10">r</text>

              <line x1="248" y1="18" x2="248" y2="168" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="364" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">xy 平面（コイル上面図）</text>
              <line x1="274" y1="106" x2="454" y2="106" stroke="#94a3b8" stroke-width="1.1" />
              <text x="458" y="110" fill="#cbd5e1" font-size="10">x</text>
              <line x1="364" y1="168" x2="364" y2="34" stroke="#94a3b8" stroke-width="1.1" />
              <text x="372" y="42" fill="#cbd5e1" font-size="10">y</text>
              <circle cx="364" cy="106" r="46" fill="rgba(125,211,252,0.1)" stroke="#7dd3fc" stroke-width="1.8" />
              <circle cx="397" cy="74" r="3.5" fill="#e5c88e" />
              <line x1="364" y1="106" x2="397" y2="74" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="3 2" />
              <line x1="397" y1="74" x2="375" y2="52" stroke="#99f6e4" stroke-width="1.8" />
              <polygon points="372,49 380,51 374,57" fill="#99f6e4" />
              <text x="406" y="72" fill="#f5e3bc" font-size="10">Q</text>
              <text x="387" y="48" fill="#ccfbf1" font-size="9.5">Ids</text>
              <text x="386" y="100" fill="#f5e3bc" font-size="9.5">θ</text>
            </svg>
          `,
          hint: '$|\\boldsymbol{R}|^{-3} = (r^2 + a^2 - 2ax\\cos\\theta)^{-3/2} \\approx r^{-3}\\left(1 - \\dfrac{2ax\\cos\\theta}{r^2}\\right)^{-3/2} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$ に展開し、$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta = 0$、$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = \\pi$ を使う。',
          solution:
            '(1) $Q = \\mathbf{(a\\cos\\theta,\\; a\\sin\\theta,\\; 0)}$<br/>(2) $Q$ を $\\theta$ で微分して $d\\boldsymbol{s} = \\mathbf{(-a\\sin\\theta,\\; a\\cos\\theta,\\; 0)\\,d\\theta}$<br/>(3) $\\boldsymbol{R} = P - Q = (x-a\\cos\\theta,\\; -a\\sin\\theta,\\; z)$ より $|\\boldsymbol{R}| = \\sqrt{(x-a\\cos\\theta)^2 + a^2\\sin^2\\theta + z^2} = \\mathbf{\\sqrt{x^2 + z^2 + a^2 - 2ax\\cos\\theta}}$<br/>(4) 外積を計算すると $d\\boldsymbol{s}\\times\\boldsymbol{R} = \\mathbf{(a z\\cos\\theta,\\; a z\\sin\\theta,\\; a^2 - a x\\cos\\theta)\\,d\\theta}$<br/>(5) $r^2=x^2+z^2$ とおくと $\\dfrac{1}{|\\boldsymbol{R}|^3} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$。ビオ・サバール式へ代入すると $$B_x = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} a z\\cos\\theta\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I}{4\\pi r^3}\\cdot\\frac{3a^2 x z}{r^2}\\pi = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\frac{3xz}{r^2}}$$ よって $\\square = \\mathbf{\\dfrac{3xz}{r^2}}$。<br/>(6) 同様に $z$ 成分を積分すると $$B_z = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} (a^2 - ax\\cos\\theta)\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I a^2}{4\\pi r^3}\\left(2\\pi - \\frac{3\\pi x^2}{r^2}\\right) = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\left(2 - \\frac{3x^2}{r^2}\\right)}$$ よって $\\square = \\mathbf{2 - \\dfrac{3x^2}{r^2}}$（$=\\dfrac{3z^2}{r^2}-1 = \\dfrac{2z^2-x^2}{r^2}$ も同値で正解）。',
        },
        {
          no: '2024 大問3',
          badge: '磁気エネルギー法：同軸往復回路（一様透磁率 μ₀）',
          question:
            '半径 $a$ の円柱状導体を内径 $b$・外径 $c$ の円筒状導体の内部に同軸挿入し、電流 $I$ の往復回路とした（導体透磁率 $\\mu_0$）。単位長さあたりの自己インダクタンス $L$ を磁気エネルギー $U = \\iiint_V \\frac{1}{2\\mu_0}B^2 dV$ から求めるため、(1) $a>r>0$、(2) $b>r>a$、(3) $c>r>b$ の各領域の $B(r)$ と単位長さあたりの磁気エネルギー $U_m$、(4) $r>c$ の $B(r), I(r)$、(5) 自己インダクタンス $L$ を求めよ。',
          hint: '円環体積素 $dV = 2\\pi r \\cdot 1 \\cdot dr$ を各領域で積分し、全エネルギー $U_{\\text{all}} = U_1 + U_2 + U_3 = \\frac{1}{2}LI^2$ から $L$ を出す。',
          solution:
            '(1) **$0 \\lt r \\lt a$**：$B(r)=\\dfrac{\\mu_0 I r}{2\\pi a^2}$、$$U_1 = \\int_0^a \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I r}{2\\pi a^2}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{16\\pi}\\,[\\text{J/m}]}$$<br/>(2) **$a \\lt r \\lt b$**：$B(r)=\\dfrac{\\mu_0 I}{2\\pi r}$、$$U_2 = \\int_a^b \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I}{2\\pi r}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\ln\\frac{b}{a}\\,[\\text{J/m}]}$$<br/>(3) **$b \\lt r \\lt c$**：$B(r)=\\dfrac{\\mu_0 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$$U_3 = \\int_b^c \\frac{\\mu_0 I^2(c^2-r^2)^2}{4\\pi r(c^2-b^2)^2}\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{J/m}]}$$<br/>(4) **$r>c$**：往路 $+I$ と復路 $-I$ が打ち消し合うため **$I(r) = 0\\,[\\text{A}],\\; B(r) = 0\\,[\\text{T}]$**。<br/>(5) $U_{\\text{all}} = U_1+U_2+U_3 = \\dfrac{1}{2}LI^2$ より、単位長さあたりの自己インダクタンスは $$L = \\frac{2U_{\\text{all}}}{I^2} = \\mathbf{\\frac{\\mu_0}{2\\pi}\\left[\\frac{1}{4} + \\ln\\frac{b}{a} + \\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{H/m}]}$$',
        },
        {
          no: '2024 大問4',
          badge: '※単位が無いと減点・変位電流比/コンデンサ/太陽光/光ビーム',
          question:
            '(1)(2) 銅（$\\sigma_{\\text{Cu}}=6\\times 10^7\\,\\text{S/m}$）および石英（$\\sigma_{\\text{SiO}_2}=10^{-15}\\,\\text{S/m}$）に振動数 $50\\,\\text{Hz}$ の振動電場を印加したときの変位電流と伝導電流の比を有効数字1桁で求めよ。<br/>(3) 半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t)=V_0\\sin\\omega t$ をかけたときの変位電流 $I$ と $r \\lt R$ の $B(r)$。<br/>(4) 地表太陽光毎分 $20\\,\\text{kcal/m}^2$ の電場（有効数字2桁）。<br/>(5) 毎秒 $1.0\\,\\text{J}$・直径 $10\\,\\mu\\text{m}$ 光ビームの電場・磁場（有効数字2桁）。',
          hint: '(1)(2) $\\omega = 2\\pi\\times 50 = 100\\pi\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega / \\sigma$ を有効数字1桁へ四捨五入。(4)(5) テキスト 12.7 問4・問5と同数値！**単位の書き忘れ厳禁**。',
          solution:
            '(1) 銅：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{Cu}}} = \\dfrac{8.854\\times 10^{-12}\\times 100\\pi}{6\\times 10^7} \\approx 4.64\\times 10^{-17} \\to \\mathbf{5\\times 10^{-17}}$（無次元・比）。<br/>(2) 石英：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{SiO}_2}} = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.78\\times 10^6 \\to \\mathbf{3\\times 10^6}$（無次元・比）。<br/>(3) $I(t) = \\mathbf{\\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$、$B(r,t) = \\mathbf{\\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$。<br/>(4) $\\overline{S} = \\dfrac{20\\times 10^3\\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 2.998\\times 10^8 \\approx 2.654\\times 10^{-3}\\,\\text{S}$ より実効値 $E_{\\text{rms}} \\approx \\mathbf{7.2\\times 10^2\\,\\text{V/m}}$（$\\varepsilon_0=8.8\\times 10^{-12}$ 使用なら $7.3\\times 10^2\\,\\text{V/m}$）、最大振幅 $E_0 \\approx \\mathbf{1.0\\times 10^3\\,\\text{V/m}}$。<br/>(5) 半径 $5.0\\,\\mu\\text{m} = 5.0\\times 10^{-6}\\,\\text{m}$ より $A=\\pi(5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$、$\\overline{S} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。実効値 $E_{\\text{rms}} \\approx \\mathbf{2.2\\times 10^6\\,\\text{V/m}},\\; B_{\\text{rms}} \\approx \\mathbf{7.3\\times 10^{-3}\\,\\text{T}}$（最大振幅 $E_0 \\approx \\mathbf{3.1\\times 10^6\\,\\text{V/m}},\\; B_0 \\approx \\mathbf{1.0\\times 10^{-2}\\,\\text{T}}$）。',
        },
      ],
    },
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
            '[問3] 半径 $a$ と $b$（$a \\lt b$）の同軸円筒導体に互いに逆向きの電流 $I$ を流すとき、長さ $l$ あたりの自己インダクタンス $L$ を求めよ。<br/>[問5] 2つのコイルの自己インダクタンス $L_1, L_2$ と相互インダクタンス $M$ の間に $L_1 L_2 \\ge M^2$ が成り立つことを示し、等号が成り立つ条件を述べよ。',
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
            '半径 $R$ の円形導体板を間隔 $d$ で向かい合わせたコンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。コンデンサ極板間の変位電流 $I_d$ と中心から $r\\,(\\lt R)$ の距離での磁場の強さ $B(r)$（および $H(r)$）を求めよ。',
          hint: '極板間の一様電場は $E(t) = \\dfrac{V(t)}{d}$。変位電流密度 $i_d = \\varepsilon_0 \\dfrac{dE}{dt}$ から全変位電流 $I_d = \\pi R^2 i_d$ と $r \\lt R$ のアンペール・マクスウェルの法則を適用。',
          solution:
            '電場 $E(t) = \\dfrac{V_0}{d}\\sin\\omega t$ より変位電流密度は $i_d(t) = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。よって極板間の全変位電流は $$I_d(t) = \\pi R^2 i_d(t) = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$$ 半径 $r \\lt R$ の円周では $2\\pi r B(r,t) = \\mu_0 (\\pi r^2 i_d)$ より $$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t \\qquad \\left(H(r,t) = \\frac{B}{\\mu_0} = \\frac{\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\right)$$',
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
            '一様な電場 $E$ と一様な電流密度 $i$ が流れている半径 $R$ の導線内のエネルギーの流れを考える。(1) 中心から $r\\,(\\lt R)$ の場所での磁場 $B(r)$、(2) その点でのポインティング・ベクトルの向きと大きさ、(3) 半径 $r$・単位長さの円筒表面から単位時間に入り込むエネルギーの総量 $W(r)$、(4) (3)の結果を $r$ で微分し、それが薄肉円筒表面で消費されるジュール熱であることを確かめよ。',
          hint: '導線の軸方向に $\\boldsymbol{E},\\,\\boldsymbol{i}$ をとると、右ねじの法則で周方向に $\\boldsymbol{B}$ が生じ、$\\boldsymbol{S} = (\\boldsymbol{E}\\times\\boldsymbol{B})/\\mu_0$ は円筒外側から中心軸へ向かう。',
          solution:
            '(1) 半径 $r$ 内を流れる電流は $\\pi r^2 i$ なので、アンペールの法則 $2\\pi r B(r) = \\mu_0 \\pi r^2 i \\implies B(r) = \\dfrac{1}{2}\\mu_0 i r$。<br/>(2) $\\boldsymbol{E}$ は軸方向、$\\boldsymbol{B}$ は周方向で直交するため、$\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の**向きは導線の側面から中心軸へ向かう半径方向内向き**、大きさは $S(r) = \\dfrac{E B(r)}{\\mu_0} = \\dfrac{1}{2} E i r$。<br/>(3) 半径 $r$・単位長さの円筒側面面積は $2\\pi r \\cdot 1$ であり $\\boldsymbol{S}$ は面に垂直に流入するので、流入エネルギー総量は $W(r) = 2\\pi r S(r) = \\pi r^2 E i$。<br/>(4) $W(r)$ を $r$ で微分すると $\\dfrac{dW}{dr} = 2\\pi r E i$。半径 $r$〜$r+dr$・単位長さの薄い円筒殻の体積は $dV = 2\\pi r\\,dr$ であり、そこで単位時間あたりに消費されるジュール熱 $(\\boldsymbol{E}\\cdot\\boldsymbol{i})dV = 2\\pi r E i\\,dr$ の単位半径幅あたりと完全に一致する。',
        },
      ],
    },
  ],

  // 本番直前・失点防止4択セルフチェック（過去問2年分×ノート◎から厳選・全12問）
  quiz: {
    kicker: 'PRE-EXAM 4-CHOICE CHECK — AVOID ZERO & DEDUCTION TRAPS',
    heading: '本番直前・失点防止 4択セルフチェック（過去問×ノート 全12問）',
    lead: '2024・2025年度過去問で「0点」や「減点」に直結した引っかかりポイントと、頻出計算の公式チェック12問です。試験直前の最終確認として全問正解を目指しましょう。',
    items: [
      // --- Category 1: maxwell-wave (Q01 - Q04) ---
      {
        id: 'em-q01',
        no: 'Q01',
        category: 'maxwell-wave',
        categoryLabel: 'マクスウェル・波動方程式',
        lecture: '2024/2025 大問1',
        tag: '採点仕様',
        question: '生野先生の過去問大問1(1)〜(4)でマクスウェル方程式4式を解答する際の条件として**正しいもの**はどれか。',
        options: [
          'ガウスの法則（電場）の積分形は「電荷 $q$ の体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$」、マクスウェル・アンペールの法則の電流密度は「$\\boldsymbol{j}$」を用いて記述する。',
          'ガウスの法則（電場）の積分形は $\\frac{q}{\\varepsilon_0}$ のみで簡潔に書き、電流密度には「$\\boldsymbol{i}$」を用いるよう指定されている。',
          '内積（$\\cdot$）と外積（$\\times$）を書き分ける必要はなく、スカラーとベクトルの記号を統一して矢印なしで書けばよい。',
          'ファラデーの法則の微分形は静磁場と同じ $\\nabla\\times\\boldsymbol{E} = \\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$（正符号）として記述する。',
        ],
        answer: 0,
        explanation:
          '2024・2025年とも大問1(1)で「積分形の電荷は体積積分を用いて記述すること」、(3)で「電流密度 $\\boldsymbol{j}$」が指定され、さらに2025年では「**誤解を招くベクトル表記 → 0点**」と明記されています。ファラデーの法則は負号 $-\\partial\\boldsymbol{B}/\\partial t$ が不可欠です。',
      },
      {
        id: 'em-q02',
        no: 'Q02',
        category: 'maxwell-wave',
        categoryLabel: 'マクスウェル・波動方程式',
        lecture: 'ノート P.17 ◎',
        tag: '0点回避',
        question: '2025年度 大問1(5)（ノート P.17 新規◎）の真空中波動方程式の導出について、**正しい記述**はどれか。',
        options: [
          '最終結果 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ と $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ を暗記して書いておけば途中式なしでも満点となる。',
          '$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に真空中の $\\operatorname{div}\\boldsymbol{E}=0$ と $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$ を代入して途中式を示す必要があり、波動方程式のみでは 0点となる。',
          '真空中でも電荷密度 $\\rho \\neq 0$ の項を残したまま $\\nabla(\\rho/\\varepsilon_0)$ を含む形で波動方程式を導くのが正解である。',
          '電場 $\\boldsymbol{E}$ の波動方程式だけを導出しておけば、磁場 $\\boldsymbol{B}$ については導出も式記述も不要である。',
        ],
        answer: 1,
        explanation:
          '2025年度大問1(5)には「【注意】**途中式が重要．波動方程式のみ書いている場合は0点**」と明記されています。真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）の4式からベクトル恒等式を使って $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を丁寧に導く必要があります。',
      },
      {
        id: 'em-q03',
        no: 'Q03',
        category: 'maxwell-wave',
        categoryLabel: 'マクスウェル・波動方程式',
        lecture: '2024/2025 大問1(5)',
        tag: '定数暗記',
        question: '真空中の誘電率 $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、透磁率 $\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ から求まる波動速度 $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$（有効数字4桁）として**正しいもの**はどれか。',
        options: [
          '$2.990 \\times 10^8\\,\\text{m/s}$',
          '$3.000 \\times 10^8\\,\\text{m/s}$',
          '$2.998 \\times 10^8\\,\\text{m/s}$',
          '$2.996 \\times 10^8\\,\\text{m/s}$',
        ],
        answer: 2,
        explanation:
          '$8.854\\times 10^{-12}\\times 1.257\\times 10^{-6} \\approx 1.1129478\\times 10^{-17}$ の平方根の逆数は $2.9975\\dots \\times 10^8$ となり、有効数字4桁に丸めると **$2.998 \\times 10^8\\,\\text{m/s}$** です（精密値 $2.9979\\times 10^8$ を4桁に丸めても同じ $2.998\\times 10^8\\,\\text{m/s}$）。2025年度では定数が与えられなかったため定数ごと暗記しておきましょう。',
      },
      {
        id: 'em-q04',
        no: 'Q04',
        category: 'maxwell-wave',
        categoryLabel: 'マクスウェル・波動方程式',
        lecture: 'テキスト 12.3–12.6',
        tag: '概念区別',
        question: 'マクスウェル方程式（$(\\boldsymbol{D},\\boldsymbol{H})$ 表現含む）と真空中の電磁波の性質に関する記述として**誤っているもの**はどれか。',
        options: [
          '$\\boldsymbol{D}=\\varepsilon_0\\boldsymbol{E},\\; \\boldsymbol{H}=\\boldsymbol{B}/\\mu_0$ を用いると $(4)^\\prime$ 式は $\\nabla\\times\\boldsymbol{H} - \\dfrac{\\partial\\boldsymbol{D}}{\\partial t} = \\boldsymbol{j}$ と表せる。',
          '真空中の平面電磁波では $\\nabla\\cdot\\boldsymbol{E}=0$ より $\\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$ が従い、電場・磁場・進行方向が互いに直交する横波となる。',
          '正弦平面波 $E_x = E_0\\sin(kz-\\omega t),\\; B_y = \\frac{E_0}{c}\\sin(kz-\\omega t)$ では $E_0 = c B_0$ が成り立つ。',
          'マクスウェル方程式はニュートンの運動方程式と同じく非相対論的近似式であり、特殊相対性理論のもとでは成り立たない。',
        ],
        answer: 3,
        explanation:
          'テキスト P.182 に明記されている通り、ニュートン力学が低速近似であったのに対し、**マクスウェル方程式は特殊相対性理論のもとでも完全に正しい基礎方程式**です（アインシュタインはマクスウェル方程式を洞察して特殊相対性理論を導いた）。',
      },

      // --- Category 2: coaxial-induction (Q05 - Q08) ---
      {
        id: 'em-q05',
        no: 'Q05',
        category: 'coaxial-induction',
        categoryLabel: '同軸回路・電磁誘導',
        lecture: '2024/2025 大問3',
        tag: '超頻出計算',
        question: '半径 $a$・透磁率 $\\mu_1$・長さ $l$ の一様電流 $I$ が流れる円柱状内部導体（$0 \\lt r \\lt a$）において、電流の鎖交割合 $r^2/a^2$ を考慮した**内部鎖交磁束 $\\Phi_1$** として**正しいもの**はどれか。',
        options: [
          '$\\Phi_1 = \\dfrac{\\mu_1 I l}{8\\pi}$',
          '$\\Phi_1 = \\dfrac{\\mu_1 I l}{4\\pi}$',
          '$\\Phi_1 = \\dfrac{\\mu_1 I l}{2\\pi}$',
          '$\\Phi_1 = \\dfrac{\\mu_1 I l}{16\\pi}$',
        ],
        answer: 0,
        explanation:
          '内部磁束密度 $B_1(r) = \\frac{\\mu_1 I r}{2\\pi a^2}$ に、鎖交する内側電流の割合 $r^2/a^2$ を掛けて積分すると $\\Phi_1 = \\int_0^a \\frac{r^2}{a^2} \\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\frac{\\mu_1 I l}{8\\pi}$ です（割合を掛け忘れると $\\frac{\\mu_1 I l}{4\\pi}$ になってしまいます。なお $\\frac{\\mu_1 I^2 l}{16\\pi}$ は磁気エネルギー $U_1$ で $U_1=\\frac{1}{2}L_1 I^2$ から同じく $L_1=\\frac{\\mu_1 l}{8\\pi}$ となります）。',
      },
      {
        id: 'em-q06',
        no: 'Q06',
        category: 'coaxial-induction',
        categoryLabel: '同軸回路・電磁誘導',
        lecture: '2024/2025 大問3',
        tag: '同軸回路',
        question: '同軸往復回路（内半径 $a$ に $+I$、外円筒 $b \\lt r \\lt c$ に均一な戻り電流 $-I$）において、外円筒導体内部（$b \\lt r \\lt c$）の半径 $r$ の円周が囲む正味電流 $I(r)$、および最外部（$r > c$）の磁束密度 $B(r)$ の組み合わせとして**正しいもの**はどれか。',
        options: [
          '$b \\lt r \\lt c$: $I(r) = I\\dfrac{r^2-b^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$',
          '$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = 0$',
          '$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$',
          '$b \\lt r \\lt c$: $I(r) = I$、$r>c$: $B(r) = 0$',
        ],
        answer: 1,
        explanation:
          '$b \\lt r \\lt c$ では中心の $+I$ から外円筒の内側部分 $-I\\frac{r^2-b^2}{c^2-b^2}$ を差し引くため正味電流は $I(r) = I\\frac{c^2-r^2}{c^2-b^2}$ となります（$r=b$ で $I$、$r=c$ で $0$ になる検算が有効）。$r>c$ では往路と復路が完全相殺し $B(r)=0$ です。',
      },
      {
        id: 'em-q07',
        no: 'Q07',
        category: 'coaxial-induction',
        categoryLabel: '同軸回路・電磁誘導',
        lecture: '2025 大問2(1)',
        tag: 'トルク計算',
        question: '2025年度 大問2(1) のように、一辺 $a$ の正三角形コイル（底辺が $x$ 軸、反時計回り電流 $I$）に一様磁場 $\\boldsymbol{B}=(B,0,0)$ を加えたとき、各辺の力の状況と $y$ 軸まわりの力のモーメント $N$ の組み合わせとして**正しいもの**はどれか。',
        options: [
          '3辺すべてに大きさ $IaB$ の力が働き、$N = \\dfrac{\\sqrt{3}}{2} I a^2 B$',
          '底辺 BC の力は最大値 $IaB$ となり、他の2辺の力はゼロで $N = \\dfrac{1}{2} I a^2 B$',
          '底辺 BC の力は $\\mathbf{0}$、辺 CA と AB には大きさ $\\dfrac{\\sqrt{3}}{2}IaB$ の逆向き（$\\mp z$ 向き）の力が働き、$N = \\dfrac{\\sqrt{3}}{4} I a^2 B$',
          '底辺 BC の力は $\\mathbf{0}$、辺 CA と AB の力は同じ向き（$+z$ 向き）に揃うため $N = 0$',
        ],
        answer: 2,
        explanation:
          '電流と磁場 $\\boldsymbol{B}=(B,0,0)$ が平行な底辺 BC は $\\boldsymbol{F}_{BC}=\\boldsymbol{0}$。斜辺 CA・AB は高さ成分 $\\pm\\frac{\\sqrt{3}}{2}a$ が寄与して $\\boldsymbol{F}_{CA}=(0,0,-\\frac{\\sqrt{3}}{2}IaB)$、$\\boldsymbol{F}_{AB}=(0,0,+\\frac{\\sqrt{3}}{2}IaB)$ となり、作用点 $|x|=a/4$ との積の和で $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（$=I S B$）になります。',
      },
      {
        id: 'em-q08',
        no: 'Q08',
        category: 'coaxial-induction',
        categoryLabel: '同軸回路・電磁誘導',
        lecture: '2025 大問2(2) / P.3 ◎',
        tag: '単極誘導・論述',
        question: '単極誘導（一様磁場 $B$ に平行な中心軸まわりに角速度 $\\omega$ で回転する半径 $a$ の導体円板）およびスイッチ付き回路に関する記述として**正しいもの**はどれか。',
        options: [
          '導体円板の半径 $a$ と外周間に発生する起電力は $\\phi_{em} = B\\omega a^2$ である。',
          'スイッチ付き回路では閉回路の見かけの面積が増えるため、$-d\\Phi/dt \\neq 0$ により必ず誘導電流が発生する。',
          '単極誘導円板の中心と外周を導線で結んで**回路ごと一体で回転**させると、外部導線のローレンツ力と相殺せず起電力は2倍になる。',
          '単極誘導は $\\phi_{em}=\\int_0^a \\omega r B\\,dr = \\dfrac{1}{2}B\\omega a^2$ とローレンツ力で求められ、スイッチ付き回路は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ導線速度 $\\boldsymbol{v}=\\boldsymbol{0}$ のため誘導電流は流れない。',
        ],
        answer: 3,
        explanation:
          '回転導体円板の起電力は $\\int_0^a \\omega r B\\,dr = \\frac{1}{2}B\\omega a^2$（2025大問2(2)）。外部回路ごと一体回転させると一周線積分が $0$ で打ち消し合います。またスイッチ付き回路は $\\partial_t\\boldsymbol{B}=\\boldsymbol{0}$ かつ導線自体が静止（$\\boldsymbol{v}=\\boldsymbol{0}$）のため $\\boldsymbol{F}=\\boldsymbol{0}$ で誘導電流は発生しません。',
      },

      // --- Category 3: wave-poynting (Q09 - Q12) ---
      {
        id: 'em-q09',
        no: 'Q09',
        category: 'wave-poynting',
        categoryLabel: '変位電流・ポインティング',
        lecture: '2024/2025 大問4',
        tag: 'コンデンサ磁場',
        question: '半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけたとき、極板間の全変位電流 $I_d(t)$ と中心軸から距離 $r\\,(\\lt R)$ の磁束密度 $B(r,t)$ として**正しいもの**はどれか。',
        options: [
          '$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$',
          '$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2 V_0}{d}\\sin\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 R^2}{2 d r}\\cos\\omega t$',
          '$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2\\pi d}\\cos\\omega t$',
          '$I_d(t) = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r^2}{2d}\\sin\\omega t$',
        ],
        answer: 0,
        explanation:
          '$E=\\frac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\frac{dE}{dt} = \\frac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。全面積 $\\pi R^2$ を掛けて $I_d = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$。また $r \\lt R$ では $2\\pi r B = \\mu_0(\\pi r^2 i_d)$ より $\\pi$ が約分されて $B(r,t) = \\frac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$ となります（2024・2025 大問4 で2年連続出題）。',
      },
      {
        id: 'em-q10',
        no: 'Q10',
        category: 'wave-poynting',
        categoryLabel: '変位電流・ポインティング',
        lecture: '2024 大問4(1)(2)',
        tag: '単位・オーダー',
        question: '周波数 $50\\,\\text{Hz}$ の交流電場を加えたとき、銅（$\\sigma = 6\\times 10^7\\,\\text{S/m}$）と石英ガラス（$\\sigma = 10^{-15}\\,\\text{S/m}$）における「変位電流と伝導電流の比 $|i_d / i|$」（有効数字1桁）の組み合わせとして**正しいもの**はどれか。',
        options: [
          '銅：$5\\times 10^{-17}$、石英：$3\\times 10^{-6}$',
          '銅：$5\\times 10^{-17}$、石英：$3\\times 10^6$',
          '銅：$5\\times 10^{16}$、石英：$3\\times 10^{-6}$',
          '銅：$2\\times 10^7$、石英：$3\\times 10^{-15}$',
        ],
        answer: 1,
        explanation:
          '$\\left|\\frac{i_d}{i}\\right| = \\frac{\\varepsilon_0\\omega}{\\sigma}$ に $\\omega = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$ を代入すると、銅では $\\frac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 5\\times 10^{-17}$、絶縁体の石英では $\\frac{2.78\\times 10^{-9}}{10^{-15}} \\approx 3\\times 10^6$ となります。',
      },
      {
        id: 'em-q11',
        no: 'Q11',
        category: 'wave-poynting',
        categoryLabel: '変位電流・ポインティング',
        lecture: '2025 大問4(2)(3)',
        tag: 'レーザ集光計算',
        question: '面積 $5\\,\\text{m}^2$ で太陽光（$1000\\,\\text{W/m}^2$）を集光し、変換効率 $18\\%$ の単一波長レーザ光（直径 $200\\,\\mu\\text{m}$ の平行ビーム）を得たとき（2025 大問4(3)）、このビームの放射強度 $\\overline{S}$ と電場・磁場の強さ（実効値）の計算手順として**正しいもの**はどれか。',
        options: [
          '$\\overline{S} = 1000\\times 0.18 = 180\\,\\text{W/m}^2$ だけを用いて $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)}$ を計算する。',
          'レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径**としてそのまま $200\\times 10^{-6}\\,\\text{m}$ を代入し $A = 4\\pi\\times 10^{-8}\\,\\text{m}^2$ とする。',
          'レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径** $r_b = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi\\times 10^{-8}\\,\\text{m}^2$ として $\\overline{S} = P/A \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$ から $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)} \\approx 3.28\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = E_{\\text{rms}}/c \\approx 1.09\\times 10^{-2}\\,\\text{T}$ を得る。',
          '磁束密度は $B = c E$（光速を掛ける）で求め、単位は書かなくても減点されない。',
        ],
        answer: 2,
        explanation:
          'よくある致命的ミスは「直径 $200\\,\\mu\\text{m}$ をそのまま半径 $r$ にして断面積が4倍になる」「$B = c E$ と掛けてしまう（正しくは $B = E/c$）」「単位を書き忘れる（過去問に『単位が無いと減点します』と明記）」の3つです。正しくは $P=900\\,\\text{W}$、$r_b=1.0\\times 10^{-4}\\,\\text{m}$ です。',
      },
      {
        id: 'em-q12',
        no: 'Q12',
        category: 'wave-poynting',
        categoryLabel: '変位電流・ポインティング',
        lecture: 'テキスト 12.5–12.7',
        tag: '電磁波・偏光',
        question: 'テキスト第12章（ポインティングベクトル・偏光板・球面波/平面波）に関する記述として**誤っているもの**はどれか。',
        options: [
          'ジュール熱が発生しない空間領域では、エネルギー保存則 $\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$（連続の方程式 $\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$）が成り立つ。',
          '右に進む電磁波と同じ向きに電場 $\\boldsymbol{E}$ を保ったまま「左に進む電磁波」を作るには、$\\boldsymbol{S}=\\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きが逆になるよう磁場 $\\boldsymbol{B}$ の向きをすべて反転させる必要がある。',
          '直線偏光の透過強度 $U_e = U_0\\cos^2\\theta$ より、偏りのない自然光を偏光板に通すと、エネルギー（光の強度）は $U_0 / 2$ と半分になる。',
          '電流 $I$ が流れる円柱導線の内部では、ポインティング・ベクトル $\\boldsymbol{S}$ は導線の中心軸から外側へ向かって放射状に**流出**している。',
        ],
        answer: 3,
        explanation:
          'テキスト 12.7 問6 の通り、一様電場 $\\boldsymbol{E}$ が軸方向・磁場 $\\boldsymbol{B}$ が周方向である円柱導線では、$\\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ は導線の側面から中心軸へ向かって**半径方向内向き（流入）**になり、内部でジュール熱として消費されます（ノート P.18 と対比して整理しておきましょう）。',
      },
    ],
  },
};
