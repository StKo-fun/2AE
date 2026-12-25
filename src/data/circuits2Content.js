// 電気回路2（授業ノート全28ページ ＋ 電子システム工学演習 確認テスト1〜14・演習課題全32ページ）
// 試験形式（ノートP.27明記）：5章〜8章 各章から大問1つ（計4題、B4・4枚直接記入形式）

export const CIRCUITS_2_CONTENT = {
  notice:
    '手書き`授業ノート.pdf`（全28ページ）と採点済み`演習問題.pdf`（確認テスト1〜14・演習課題全32ページ）を完全統合した試験対策ページです。授業ノートP.27の試験予告**「5章〜8章の各章から大問1つ（計4題・B4 4枚直接記入形式）」**に完全対応し、採点済みテストでの減点箇所（周期方形波ラプラス変換・部分分数展開・ドット符号・初期値電源の向き）まで徹底補強しています。',

  examFocusTocLabel: '◎ 5〜8章 必出6テーマ',
  examFocusKicker: 'FINAL EXAM FORMAT — CHAPTERS 5 TO 8 (1 PROBLEM EACH)',
  examFocusHeading: '◎ 期末試験（5〜8章 各大問1題）必出6大テーマ',

  essayTocLabel: '大問別 再現ドリル（5問）',
  essayKicker: 'CHAPTER-BY-CHAPTER EXAM SOLUTION DRILLS',
  essayHeading: '◎ 5〜8章 大問再現ドリル（図解＋途中式ステップ）',

  unitsTocLabel: '5〜8章 体系解説',
  unitsKicker: 'LECTURE NOTES — CHAPTERS 5 TO 8',
  unitsHeading: '試験範囲（第5章〜第8章）重要公式・解法まとめ',

  quizTocLabel: '4択確認テスト（24問）',

  exercisesTocLabel: '確認テスト1〜14 厳選12題',
  exercisesKicker: 'GRADED CONFIRMATION TESTS (1–14) WORKED SOLUTIONS',
  exercisesHeading: '確認テスト1〜14 厳選問題 12題＋完全解答',

  examHighlights: [
    {
      tag: '大問1範囲｜5章・テスト1〜4',
      title: '磁気結合回路（ドット規則・T型等価）・理想変圧器・従属電源',
      summary:
        '相互インダクタンス $M$ の符号判定（ドット規則）、T型等価回路（$L_1-M,\\; L_2-M,\\; M$）、理想変圧器（$V_2=nV_1,\\; I_1=nI_2,\\; Z_{\\text{in}}=Z_L/n^2$）、従属電源と最大電力供給。',
      keyFormula: '$$V_1 = j\\omega L_1 I_1 \\pm j\\omega M I_2, \\qquad Z_{\\text{in}} = \\frac{Z_L}{n^2}, \\qquad k = \\frac{M}{\\sqrt{L_1 L_2}}$$',
      targetAnchor: '#drill-mutual-transformer',
    },
    {
      tag: '大問2範囲｜6章・テスト5〜7',
      title: '2端子対回路（Z・Y・F・h行列・縦続積・相反条件）',
      summary:
        'Z・Y・F・h の4行列の定義と電流向き（F行列のみ $I_2\'$ が流出！）。基本区間の縦続積 $F=F_1 F_2$、相反条件 $AD-BC=1$、負荷 $Z_L$ 接続時の $Z_{\\text{in}}$。',
      keyFormula: '$$\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ I_2\' \\end{bmatrix}, \\qquad AD - BC = 1, \\qquad Z_{\\text{in}} = \\frac{AZ_L + B}{CZ_L + D}$$',
      targetAnchor: '#drill-twoport',
    },
    {
      tag: '大問3範囲｜7章・テスト8〜10',
      title: '周波数特性（LPF/HPF・カットオフ $f_c$）＆ 1階過渡現象',
      summary:
        'カットオフ周波数 $f_c = 1/(2\\pi CR)$（$-3\\text{ dB}$・位相 $\\pm 45^\\circ$）、および微分方程式による1階RL/RC過渡応答（定常解＋過渡解 $Ae^{-t/\\tau}$、初期値連続性）。',
      keyFormula: '$$f_c = \\frac{1}{2\\pi CR}, \\qquad i(t) = i_\\infty + (i_0 - i_\\infty)e^{-t/\\tau} \\quad(\\tau = RC \\;\\text{or}\\; L/R)$$',
      targetAnchor: '#drill-transient-1st',
    },
    {
      tag: '大問4範囲｜8章・テスト11・12',
      title: 'ラプラス変換（周期方形波）・部分分数展開による逆変換',
      summary:
        '基本変換公式・微分法則・周期波形公式 $F(s)=F_0(s)/(1-e^{-Ts})$ と、部分分数展開（ヘビサイド法）による逆ラプラス変換。確認テスト11・12の減点ポイントを完全補強。',
      keyFormula: '$$\\mathcal{L}[f\'(t)] = sF(s) - f(0), \\qquad F_{\\text{square}}(s) = \\frac{E}{s(1 + e^{-Ts/2})}$$',
      targetAnchor: '#drill-laplace',
    },
    {
      tag: '大問4最頻出｜8章・テスト13・14',
      title: 's領域等価回路（初期値電源）＆ RLC直列3応答モード',
      summary:
        '初期値を含む $L, C$ をs領域等価回路へ変換して代数方程式で解く手順。RLC直列の過制動・臨界制動（$te^{-\\alpha t}$）・減衰振動（$e^{-\\alpha t}\\sin\\omega_d t$）とLC振動。',
      keyFormula: '$$V_L(s) = sL I(s) - L i_L(0), \\qquad V_C(s) = \\frac{1}{sC}I(s) + \\frac{v_C(0)}{s}$$',
      targetAnchor: '#drill-rlc-sdomain',
    },
    {
      tag: '減点回避｜確認テスト分析',
      title: '採点済みテストの典型ミス6選（符号・初期値・展開）',
      summary:
        '確認テスト1〜14で実際に失点しやすい「ドット符号」「F行列の $I_2\'$」「$i_C(+0)$ の不連続性」「初期値電源の極性」「周期方形波の約分」「部分分数展開の検算」を一覧化。',
      keyFormula: '$$1 - e^{-Ts} = (1 - e^{-Ts/2})(1 + e^{-Ts/2}), \\qquad \\left(\\frac{R}{2L}\\right)^2 \\gtreqless \\frac{1}{LC}$$',
      targetAnchor: '#exam-strategy',
    },
  ],

  examStrategy: {
    tocLabel: '減点回避の鉄則＆5〜8章出題マップ',
    kicker: 'SCORING RULES & CHAPTER 5–8 EXAM MAP',
    heading: '期末試験 減点回避の6鉄則＆5〜8章・確認テスト対応表',
    rules: [
      {
        severity: 'danger',
        badge: '鉄則1｜5章ドット',
        title: '相互インダクタンス $M$ の符号は「ドットへの流入・流出」で決まる',
        detail:
          '2つの電流 $I_1, I_2$ が**両方ともドット端子に流入（または両方流出）なら $+j\\omega M$**（和動結合）、**一方が流入・他方が流出なら $-j\\omega M$**（差動結合）。ループ方程式を立てる前に必ず各コイルのドットと電流矢印の向きを確認する。',
      },
      {
        severity: 'danger',
        badge: '鉄則2｜6章向き',
        title: 'F行列だけ出力電流 $I_2\'$ が「流出向き」（$I_2\' = -I_2$）',
        detail:
          'Z・Y・h行列は第2端子へ**流入する $I_2$** を使うが、縦続接続するF行列だけは次段への入力と一致させるため**流出する $I_2\' = -I_2$** を使う！また受動相反回路なら必ず **$AD - BC = 1$**、対称回路なら **$A = D$** を検算する。',
      },
      {
        severity: 'danger',
        badge: '鉄則3｜7章初期値',
        title: '連続なのは「$i_L$」と「$v_C$」だけ！$i_C$ や抵抗電流は瞬時に跳ぶ',
        detail:
          'スイッチ切替直前 $t=-0$（直流定常では **$L$ は短絡、$C$ は開放**）で求めた $i_L(-0),\\; v_C(-0)$ は $t=+0$ でも連続（$i_L(+0)=i_L(-0),\\; v_C(+0)=v_C(-0)$）。しかしコンデンサ電流 $i_C$ やインダクタ電圧 $v_L$ は不連続なのでそのまま引き継いではいけない（ノートP.27右例題）。',
      },
      {
        severity: 'danger',
        badge: '鉄則4｜8章極性',
        title: 's領域初期値電源の極性：$L$ は「逆向き $-Li_L(0)$」、$C$ は「同向き $+v_C(0)/s$」',
        detail:
          '電圧降下式 $V_L(s)=sLI(s)-Li_L(0)$ は電流方向に沿って電圧が**上昇（逆極性の電圧源）**、$V_C(s)=\\frac{1}{sC}I(s)+\\frac{v_C(0)}{s}$ は電圧が**降下（同極性の電圧源）**。符号を1つ間違えると過渡応答の全体が崩れるので、必ず定義式 $\\mathcal{L}[L di/dt] = sLI - Li(0)$ から毎回確認する！',
      },
      {
        severity: 'warn',
        badge: '鉄則5｜8章方形波',
        title: '周期方形波（半周期 $T/2$ オン）は $1-e^{-Ts}$ を因数分解して約分する',
        detail:
          '1周期分 $E_0(s)=\\frac{E}{s}(1-e^{-Ts/2})$ を $1-e^{-Ts}$ で割るとき、$1-e^{-Ts}=(1-e^{-Ts/2})(1+e^{-Ts/2})$ と因数分解すると分子が綺麗に約分されて **$\\dfrac{E}{s(1+e^{-Ts/2})}$** となる（確認テスト11問2）。',
      },
      {
        severity: 'warn',
        badge: '鉄則6｜8章逆変換',
        title: '部分分数展開はヘビサイド法＋通分検算で符号ミスゼロにする',
        detail:
          '確認テスト12問1(a)の $\\frac{2s}{(s-3)(s+5)} = \\frac{A}{s-3}+\\frac{B}{s+5}$ では、$A=\\frac{2\\cdot 3}{3+5}=\\frac{3}{4}$、$B=\\frac{2(-5)}{-5-3}=\\frac{5}{4}$。最後に分子を通分して $\\frac{3}{4}(s+5)+\\frac{5}{4}(s-3) = 2s + \\frac{15-15}{4} = 2s$ と5秒で検算する習慣をつける！',
      },
    ],
    trendTable: {
      headers: ['試験大問', '対応章・確認テスト', '中心テーマ・必須公式', '狙われやすい計算・減点ポイント'],
      rows: [
        [
          '**大問 1**',
          '第5章<br/>確認テスト 1〜4',
          '磁気結合（ドット規則・T型等価）・理想変圧器（$1:n$）・従属電源と最大電力供給',
          '相互インダクタンス $\\pm j\\omega M$ の符号、橋絡インダクタ $Y=\\frac{n^2}{R}+\\frac{(1-n)^2}{j\\omega L}$、従属電源を含むテブナン抵抗',
        ],
        [
          '**大問 2**',
          '第6章<br/>確認テスト 5〜7',
          '2端子対回路（Z・Y・F・h行列）、縦続接続 $F=F_1 F_2$、相反条件 $AD-BC=1$',
          'F行列の流出電流 $I_2\'$、内部節点消去（テスト5）、$Z \\leftrightarrow F$ 変換、負荷終端 $Z_{\\text{in}}$',
        ],
        [
          '**大問 3**',
          '第7章<br/>確認テスト 8〜10',
          '周波数特性（フーリエ級数・LPF/HPF・$f_c=\\frac{1}{2\\pi CR}$）＆ 1階過渡現象（微分方程式）',
          'カットオフの$-3\\text{ dB}$・位相$\\pm 45^\\circ$、並列 $L$・並列 $C$ の初期値連続性と時定数 $\\tau$',
        ],
        [
          '**大問 4**',
          '第8章<br/>確認テスト 11〜14',
          'ラプラス変換（周期方形波）・部分分数展開・s領域等価回路・RLC3応答モード・相互誘導s領域',
          '初期値電源の極性、RLC判別式 $(\\frac{R}{2L})^2 \\gtreqless \\frac{1}{LC}$、臨界制動 $te^{-\\alpha t}$、クラメルの公式',
        ],
      ],
    },
  },

  essayDrills: [
    {
      id: 'mutual-transformer',
      badge: '大問1対策｜5章・確認テスト1〜3',
      title: '磁気結合回路のドット規則・T型等価変換 ＆ 理想変圧器（橋絡インダクタ）',
      situation:
        '(1) 自己インダクタンス $L_1, L_2$、相互インダクタンス $M$ の磁気結合コイルの電圧電流方程式と、共通端子を持つときのT型等価回路を導け（確認テスト1〜3）。<br/>(2) 巻数比 $1:n$ の理想変圧器の1次側と2次側の間にインダクタ $L$ を橋絡し、2次側に抵抗 $R$ を接続したときの1次側入力アドミタンス $Y = I_1/V_1$ を求めよ（確認テスト3）。',
      svg: `<svg viewBox="0 0 560 235" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="磁気結合のT型等価回路と理想変圧器橋絡インダクタ">
  <rect x="0" y="0" width="560" height="235" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="142" y="24" text-anchor="middle" fill="#a5f3fc" font-size="12" font-weight="600" font-family="sans-serif">磁気結合のT型等価回路（和動結合）</text>

  <line x1="28" y1="86" x2="72" y2="86" stroke="#7dd3fc" stroke-width="1.8"/>
  <rect x="72" y="74" width="56" height="24" rx="4" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.5"/>
  <text x="100" y="90" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-family="monospace">L₁ − M</text>
  <line x1="128" y1="86" x2="156" y2="86" stroke="#7dd3fc" stroke-width="1.8"/>
  <rect x="156" y="74" width="56" height="24" rx="4" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.5"/>
  <text x="184" y="90" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-family="monospace">L₂ − M</text>
  <line x1="212" y1="86" x2="256" y2="86" stroke="#7dd3fc" stroke-width="1.8"/>

  <line x1="142" y1="86" x2="142" y2="114" stroke="#86efac" stroke-width="1.8"/>
  <rect x="122" y="114" width="40" height="32" rx="4" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.5"/>
  <text x="142" y="134" text-anchor="middle" fill="#86efac" font-size="11" font-family="monospace">M</text>
  <line x1="142" y1="146" x2="142" y2="174" stroke="#86efac" stroke-width="1.8"/>
  <line x1="28" y1="174" x2="256" y2="174" stroke="#64748b" stroke-width="1.6"/>
  <circle cx="142" cy="86" r="3.5" fill="#86efac"/>
  <text x="142" y="198" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">差動結合なら L₁+M, L₂+M, −M</text>
  <text x="142" y="216" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">結合係数 k = M / √(L₁L₂) &lt;= 1</text>

  <line x1="280" y1="18" x2="280" y2="222" stroke="#1e293b" stroke-width="1.4"/>

  <text x="420" y="24" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="600" font-family="sans-serif">理想変圧器 (1:n) ＋ 橋絡 L（テスト3）</text>
  <line x1="306" y1="100" x2="386" y2="100" stroke="#7dd3fc" stroke-width="1.6"/>
  <line x1="342" y1="100" x2="342" y2="62" stroke="#fcd34d" stroke-width="1.5"/>
  <rect x="386" y="50" width="68" height="24" rx="4" fill="#1c1910" stroke="#fcd34d" stroke-width="1.4"/>
  <text x="420" y="66" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-family="monospace">jωL</text>
  <line x1="342" y1="62" x2="386" y2="62" stroke="#fcd34d" stroke-width="1.5"/>
  <line x1="454" y1="62" x2="498" y2="62" stroke="#fcd34d" stroke-width="1.5"/>
  <line x1="498" y1="62" x2="498" y2="100" stroke="#fcd34d" stroke-width="1.5"/>

  <rect x="386" y="92" width="68" height="72" rx="6" fill="#0f172a" stroke="#a5f3fc" stroke-width="1.4"/>
  <text x="420" y="122" text-anchor="middle" fill="#a5f3fc" font-size="11.5" font-weight="600" font-family="monospace">1 : n</text>
  <text x="420" y="142" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">V₂=nV₁</text>
  <text x="420" y="155" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">I₁′=nI₂′</text>

  <line x1="454" y1="100" x2="526" y2="100" stroke="#f9a8d4" stroke-width="1.6"/>
  <rect x="514" y="114" width="24" height="36" rx="3" fill="#1f1218" stroke="#f9a8d4" stroke-width="1.4"/>
  <text x="526" y="136" text-anchor="middle" fill="#f9a8d4" font-size="10" font-family="monospace">R</text>
  <line x1="526" y1="100" x2="526" y2="114" stroke="#f9a8d4" stroke-width="1.6"/>
  <line x1="526" y1="150" x2="526" y2="174" stroke="#f9a8d4" stroke-width="1.6"/>
  <line x1="306" y1="174" x2="526" y2="174" stroke="#64748b" stroke-width="1.6"/>
  <text x="420" y="200" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="monospace">I_L = (V₁ − nV₁) / jωL</text>
  <text x="420" y="218" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="monospace">Y = n²/R + (1−n)² / (jωL)</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：ドット規則による方程式とT型等価の導出',
          detail:
            '両ドットへ流入する和動結合なら $V_1 = j\\omega L_1 I_1 + j\\omega M I_2 = j\\omega(L_1-M)I_1 + j\\omega M(I_1+I_2)$、$V_2 = j\\omega(L_2-M)I_2 + j\\omega M(I_1+I_2)$。よって直列枝 $L_1-M,\\; L_2-M$ と並列枝 $M$ のT型回路と完全等価になる。',
        },
        {
          step: 'Step 2：理想変圧器の電圧・電流比（$1:n$）',
          detail:
            '1次側電圧を $V_1$ とすると2次側電圧は $V_2 = n V_1$。変圧器本体へ流れ込む1次電流 $I_1\'$ と2次側へ流れ出す電流 $I_2\'$ は $I_1\' = n I_2\'$。',
        },
        {
          step: 'Step 3：橋絡インダクタ $L$ を流れる電流 $I_L$ を求める',
          detail:
            'インダクタ両端の電位差は $V_1 - V_2 = (1-n)V_1$ なので、$I_L = \\dfrac{(1-n)V_1}{j\\omega L}$。2次側節点のKCLより $I_2\' + I_L = \\dfrac{V_2}{R} = \\dfrac{nV_1}{R} \\implies I_2\' = \\dfrac{nV_1}{R} - I_L$。',
        },
        {
          step: 'Step 4：1次側入力電流 $I_1 = I_1\' + I_L$ からアドミタンス $Y$ を導出',
          detail:
            '$I_1 = n I_2\' + I_L = n\\left(\\frac{nV_1}{R} - I_L\\right) + I_L = \\frac{n^2}{R}V_1 + (1-n)I_L = \\left\\{\\frac{n^2}{R} + \\frac{(1-n)^2}{j\\omega L}\\right\\}V_1$。したがって **$Y = \\dfrac{n^2}{R} + \\dfrac{(1-n)^2}{j\\omega L}$**（$n=1$ なら $I_L=0$ で $Y=1/R$ になり検算OK！）。',
        },
      ],
      modelAnswer:
        '(1) 和動結合では $V_1 = j\\omega(L_1-M)I_1 + j\\omega M(I_1+I_2)$、$V_2 = j\\omega(L_2-M)I_2 + j\\omega M(I_1+I_2)$ と変形できるため、1次側直列に $L_1-M$、2次側直列に $L_2-M$、共通並列枝に $M$ を置いたT型等価回路となる（差動結合は $M \\to -M$）。<br/>(2) $V_2 = nV_1$ より橋絡インダクタ電流は $I_L = \\frac{(1-n)V_1}{j\\omega L}$。2次側KCLより変圧器2次電流は $I_2\' = \\frac{nV_1}{R} - I_L$、よって1次側入力電流は $I_1 = nI_2\' + I_L = \\frac{n^2}{R}V_1 + (1-n)I_L = \\left(\\frac{n^2}{R} + \\frac{(1-n)^2}{j\\omega L}\\right)V_1$。したがって入力アドミタンスは $Y = \\dfrac{n^2}{R} + \\dfrac{(1-n)^2}{j\\omega L}$。',
    },
    {
      id: 'twoport',
      badge: '大問2対策｜6章・確認テスト5〜7',
      title: '2端子対回路のF行列（T型縦続積）・相反条件・入力インピーダンス',
      situation:
        '直列インピーダンス $Z_1$、並列アドミタンス $Y_2$、直列インピーダンス $Z_3$ から成るT型2端子対回路について、(1) 3区間のF行列の積から全体のF行列を求め、(2) 相反条件 $AD-BC=1$ を確かめ、(3) 出力端に負荷 $Z_L$ を接続したときの入力インピーダンス $Z_{\\text{in}}$ の一般式を導け（確認テスト6・7）。',
      svg: `<svg viewBox="0 0 560 225" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="T型2端子対回路の縦続分解とF行列">
  <rect x="0" y="0" width="560" height="225" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#a5f3fc" font-size="12.5" font-weight="600" font-family="sans-serif">T型回路の縦続分解：F = F(Z₁) · F(Y₂) · F(Z₃)</text>

  <rect x="24" y="44" width="156" height="92" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="102" y="64" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="600" font-family="sans-serif">直列素子 Z₁</text>
  <text x="102" y="92" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ 1   Z₁ ]</text>
  <text x="102" y="112" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ 0    1 ]</text>

  <text x="192" y="96" text-anchor="middle" fill="#fcd34d" font-size="15" font-family="sans-serif">×</text>

  <rect x="204" y="44" width="152" height="92" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="280" y="64" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">並列素子 Y₂</text>
  <text x="280" y="92" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ 1    0 ]</text>
  <text x="280" y="112" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ Y₂   1 ]</text>

  <text x="368" y="96" text-anchor="middle" fill="#fcd34d" font-size="15" font-family="sans-serif">×</text>

  <rect x="380" y="44" width="156" height="92" rx="8" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="458" y="64" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="600" font-family="sans-serif">直列素子 Z₃</text>
  <text x="458" y="92" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ 1   Z₃ ]</text>
  <text x="458" y="112" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="monospace">[ 0    1 ]</text>

  <rect x="24" y="150" width="512" height="60" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="280" y="172" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="monospace">A = 1+Z₁Y₂,   B = Z₁+Z₃+Z₁Y₂Z₃,   C = Y₂,   D = 1+Y₂Z₃</text>
  <text x="280" y="194" text-anchor="middle" fill="#86efac" font-size="11" font-family="sans-serif">検算: det(F) = det(F₁)det(F₂)det(F₃) = 1 × 1 × 1 = 1（相反条件 AD−BC = 1！）</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：直列素子と並列素子の基本F行列を掛ける',
          detail:
            'まず前2つ：$F_1 F_2 = \\begin{bmatrix}1&Z_1\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&0\\\\Y_2&1\\end{bmatrix} = \\begin{bmatrix}1+Z_1Y_2 & Z_1\\\\Y_2 & 1\\end{bmatrix}$。',
        },
        {
          step: 'Step 2：さらに第3区間 $F_3$ を右から掛ける',
          detail:
            '$F = \\begin{bmatrix}1+Z_1Y_2 & Z_1\\\\Y_2 & 1\\end{bmatrix}\\begin{bmatrix}1&Z_3\\\\0&1\\end{bmatrix} = \\begin{bmatrix}1+Z_1Y_2 & Z_1+Z_3+Z_1Y_2Z_3\\\\Y_2 & 1+Y_2Z_3\\end{bmatrix}$。',
        },
        {
          step: 'Step 3：相反条件 $AD - BC = 1$ の確認',
          detail:
            '$AD - BC = (1+Z_1Y_2)(1+Y_2Z_3) - Y_2(Z_1+Z_3+Z_1Y_2Z_3) = (1+Z_1Y_2+Y_2Z_3+Z_1Y_2^2Z_3) - (Z_1Y_2+Y_2Z_3+Z_1Y_2^2Z_3) = \\mathbf{1}$。',
        },
        {
          step: 'Step 4：負荷 $Z_L$ 終端時の入力インピーダンス $Z_{\\text{in}}$',
          detail:
            '出力端で $V_2 = Z_L I_2\'$ を代入すると $V_1 = (AZ_L + B)I_2\'$、$I_1 = (CZ_L + D)I_2\'$。辺々割れば **$Z_{\\text{in}} = \\dfrac{V_1}{I_1} = \\dfrac{AZ_L + B}{CZ_L + D}$**。',
        },
      ],
      modelAnswer:
        '(1) 直列 $Z_1$・並列 $Y_2$・直列 $Z_3$ の縦続積より $F = \\begin{bmatrix} 1+Z_1Y_2 & Z_1+Z_3+Z_1Y_2Z_3 \\\\ Y_2 & 1+Y_2Z_3 \\end{bmatrix}$。<br/>(2) $AD - BC = (1+Z_1Y_2)(1+Y_2Z_3) - Y_2(Z_1+Z_3+Z_1Y_2Z_3) = 1$ となり相反条件を満たす（各基本行列の行列式が1なので積の行列式も1）。<br/>(3) $V_2 = Z_L I_2\'$ を $V_1 = AV_2+BI_2\',\\; I_1 = CV_2+DI_2\'$ に代入して比をとると $Z_{\\text{in}} = \\dfrac{AZ_L + B}{CZ_L + D}$。',
    },
    {
      id: 'transient-1st',
      badge: '大問3対策｜7章・確認テスト8〜10',
      title: '1階RL/RC過渡現象（微分方程式）＆ 並列インダクタ切替（テスト10）',
      situation:
        '確認テスト10問3：直流電源 $E$・抵抗 $R_1$・並列インダクタ $L_1$ が定常状態にあった後、$t=0$ でスイッチを切り替えて $L_1$ と直列に $L_2$・抵抗 $R_2$ の閉ループを作る（または $L_1$ 初期電流 $I_0 = E/R_1$ から $L_2, R_2$ へ切替）。切替直後の電流 $i(+0)$、時定数 $\\tau$、および $t \\ge 0$ の電流 $i(t)$ を求めよ。',
      svg: `<svg viewBox="0 0 560 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1階過渡現象の指数応答と時定数の図">
  <rect x="0" y="0" width="560" height="220" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#a5f3fc" font-size="12.5" font-weight="600" font-family="sans-serif">1階過渡現象の万能公式：y(t) = y_∞ + (y_0 − y_∞) e^(−t/τ)</text>

  <line x1="52" y1="180" x2="264" y2="180" stroke="#64748b" stroke-width="1.2"/>
  <line x1="52" y1="48" x2="52" y2="180" stroke="#64748b" stroke-width="1.2"/>
  <line x1="52" y1="68" x2="258" y2="68" stroke="#475569" stroke-dasharray="4 3"/>
  <path d="M 52 180 Q 82 95 140 76 T 256 69" fill="none" stroke="#4ade80" stroke-width="2.2"/>
  <line x1="104" y1="180" x2="104" y2="109" stroke="#fcd34d" stroke-dasharray="3 2"/>
  <circle cx="104" cy="109" r="3.5" fill="#fcd34d"/>
  <text x="104" y="196" text-anchor="middle" fill="#fcd34d" font-size="10" font-family="monospace">t = τ</text>
  <text x="46" y="72" text-anchor="end" fill="#86efac" font-size="9.5" font-family="monospace">y_∞</text>
  <text x="176" y="114" fill="#86efac" font-size="10" font-family="sans-serif">充電: 1 − e⁻¹ ≈ 63.2%</text>
  <text x="155" y="58" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="sans-serif">充電（RC: τ=RC, RL: τ=L/R）</text>

  <line x1="286" y1="44" x2="286" y2="200" stroke="#1e293b" stroke-width="1.4"/>

  <rect x="304" y="48" width="236" height="152" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="422" y="70" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">確認テスト10問3：磁束鎖交数保存</text>
  <text x="318" y="94" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">切替直前: L₁ に電流 I₀ = E/R₁</text>
  <text x="318" y="114" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">直列切替で総磁束 Φ = L₁I₀ が保存:</text>
  <text x="318" y="136" fill="#86efac" font-size="10.5" font-family="monospace">(L₁ + L₂) i(+0) = L₁ I₀</text>
  <text x="318" y="158" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="monospace">i(+0) = (L₁ / (L₁+L₂)) · (E/R₁)</text>
  <text x="318" y="182" fill="#7dd3fc" font-size="10.5" font-family="monospace">τ = (L₁ + L₂) / R₂</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：切替前 $t=-0$ の直流定常状態を求める',
          detail:
            '直流定常ではインダクタは短絡（$v_L=0$）なので、$L_1$ に流れる初期電流は $I_0 = E/R_1$、$L_2$ の初期電流は $0$。',
        },
        {
          step: 'Step 2：切替瞬間の磁束鎖交数保存則から $i(+0)$ を決定',
          detail:
            '2つのコイル $L_1, L_2$ が直列閉回路になった瞬間、総磁束鎖交数 $\\Psi = L_1 i_1 + L_2 i_2$ は不連続に変化できない。よって $(L_1+L_2)i(+0) = L_1 I_0 + L_2\\cdot 0 \\implies i(+0) = \\dfrac{L_1}{L_1+L_2}\\dfrac{E}{R_1}$。',
        },
        {
          step: 'Step 3：切替後 $t\\gt 0$ の微分方程式と時定数 $\\tau$',
          detail:
            'KVLより $(L_1+L_2)\\dfrac{di}{dt} + R_2 i = 0$。同次方程式の解は $i(t) = A e^{-\\frac{R_2}{L_1+L_2}t}$ であり、時定数は $\\tau = \\dfrac{L_1+L_2}{R_2}$。',
        },
        {
          step: 'Step 4：初期条件 $i(+0)$ を代入して完成',
          detail:
            '$t=0$ で $A = i(+0)$ なので **$i(t) = \\dfrac{L_1}{L_1+L_2}\\dfrac{E}{R_1} e^{-\\frac{R_2}{L_1+L_2}t}$**（なお $t\\to\\infty$ で $0$ へ減衰）。',
        },
      ],
      modelAnswer:
        '切替直前の直流定常状態では $L_1$ は短絡とみなせるため $i_1(-0) = E/R_1,\\; i_2(-0) = 0$。$t=0$ で $L_1, L_2, R_2$ の直列閉回路へ切り替わると、磁束鎖交数保存則 $(L_1+L_2)i(+0) = L_1 i_1(-0)$ より $i(+0) = \\dfrac{L_1}{L_1+L_2}\\dfrac{E}{R_1}$。$t \\gt 0$ の回路方程式は $(L_1+L_2)\\dfrac{di}{dt} + R_2 i = 0$ なので、時定数は $\\tau = \\dfrac{L_1+L_2}{R_2}$、電流は $i(t) = \\dfrac{L_1}{L_1+L_2}\\dfrac{E}{R_1}\\exp\\!\\left(-\\dfrac{R_2}{L_1+L_2}t\\right)$ となる。',
    },
    {
      id: 'laplace',
      badge: '大問4対策①｜8章・確認テスト11・12 減点補強',
      title: '周期方形波のラプラス変換 ＆ 部分分数展開による逆ラプラス変換',
      situation:
        '(1) 周期 $T$ で $0\\le t\\lt T/2$ が $E$、$T/2\\le t\\lt T$ が $0$ を繰り返す方形波 $e(t)$ のラプラス変換 $E(s)$ を求めよ（確認テスト11問2）。<br/>(2) $F(s) = \\dfrac{2s}{s^2 + 2s - 15}$ の逆ラプラス変換 $f(t)$ を求めよ（確認テスト12問1(a)）。',
      svg: `<svg viewBox="0 0 560 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="周期方形波のラプラス変換と部分分数展開の図">
  <rect x="0" y="0" width="560" height="220" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="140" y="24" text-anchor="middle" fill="#a5f3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(1) 周期方形波 e(t)（テスト11問2）</text>

  <line x1="34" y1="146" x2="254" y2="146" stroke="#64748b" stroke-width="1.2"/>
  <line x1="34" y1="54" x2="34" y2="146" stroke="#64748b" stroke-width="1.2"/>
  <polyline fill="none" stroke="#4ade80" stroke-width="2.2" points="34,146 34,74 84,74 84,146 134,146 134,74 184,74 184,146 234,146"/>
  <text x="26" y="78" text-anchor="end" fill="#86efac" font-size="10" font-family="monospace">E</text>
  <text x="84" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">T/2</text>
  <text x="134" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">T</text>
  <text x="184" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">3T/2</text>
  <text x="142" y="186" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-family="monospace">E₀(s) = (E/s)(1 − e^(−Ts/2))</text>
  <text x="142" y="204" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="600" font-family="monospace">E(s) = E / {s(1 + e^(−Ts/2))}</text>

  <line x1="276" y1="18" x2="276" y2="208" stroke="#1e293b" stroke-width="1.4"/>

  <text x="418" y="24" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="600" font-family="sans-serif">(2) 部分分数展開（テスト12問1(a)）</text>
  <rect x="296" y="44" width="244" height="158" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="418" y="68" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="monospace">2s / (s²+2s−15) = 2s / {(s−3)(s+5)}</text>
  <text x="312" y="96" fill="#7dd3fc" font-size="10.5" font-family="monospace">A = [2s/(s+5)]_{s=3}  = 6/8  = 3/4</text>
  <text x="312" y="118" fill="#7dd3fc" font-size="10.5" font-family="monospace">B = [2s/(s−3)]_{s=−5} = −10/−8 = 5/4</text>
  <line x1="312" y1="134" x2="524" y2="134" stroke="#334155"/>
  <text x="418" y="156" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="monospace">f(t) = (3/4)e^(3t) + (5/4)e^(−5t)</text>
  <text x="418" y="182" text-anchor="middle" fill="#fcd34d" font-size="10" font-family="sans-serif">検算: f(0) = 3/4 + 5/4 = 2 = lim sF(s) ✓</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：1周期分の波形 $e_0(t) = E\\{u(t) - u(t-T/2)\\}$ をラプラス変換',
          detail:
            '時間推移則 $\\mathcal{L}[u(t-a)] = \\frac{1}{s}e^{-as}$ より $E_0(s) = \\dfrac{E}{s}(1 - e^{-Ts/2})$。',
        },
        {
          step: 'Step 2：周期関数の公式 $E(s) = \\dfrac{E_0(s)}{1-e^{-Ts}}$ を因数分解して約分',
          detail:
            '分母は $1 - e^{-Ts} = (1 - e^{-Ts/2})(1 + e^{-Ts/2})$。共通因子 $(1-e^{-Ts/2})$ を約分すると **$E(s) = \\dfrac{E}{s(1 + e^{-Ts/2})}$**。',
        },
        {
          step: 'Step 3：分母を因数分解しヘビサイド法で係数を求める',
          detail:
            '$s^2 + 2s - 15 = (s-3)(s+5)$。$\\frac{2s}{(s-3)(s+5)} = \\frac{A}{s-3} + \\frac{B}{s+5}$ に対し、$A = \\left.\\frac{2s}{s+5}\\right|_{s=3} = \\frac{6}{8} = \\frac{3}{4}$、$B = \\left.\\frac{2s}{s-3}\\right|_{s=-5} = \\frac{-10}{-8} = \\frac{5}{4}$。',
        },
        {
          step: 'Step 4：逆ラプラス変換し初期値定理で5秒検算',
          detail:
            '$\\mathcal{L}^{-1}[\\frac{1}{s-a}] = e^{at}$ より **$f(t) = \\left(\\frac{3}{4}e^{3t} + \\frac{5}{4}e^{-5t}\\right)u(t)$**。初期値検算：$f(0) = \\frac{3}{4}+\\frac{5}{4} = 2$、一方 $\\lim_{s\\to\\infty} sF(s) = \\lim \\frac{2s^2}{s^2+2s-15} = 2$ で完全一致！',
        },
      ],
      modelAnswer:
        '(1) 1周期分の波形は $e_0(t) = E\\{u(t) - u(t-T/2)\\}$ より $E_0(s) = \\dfrac{E}{s}(1 - e^{-Ts/2})$。周期関数の公式より $E(s) = \\dfrac{E_0(s)}{1-e^{-Ts}} = \\dfrac{E(1-e^{-Ts/2})}{s(1-e^{-Ts/2})(1+e^{-Ts/2})} = \\dfrac{E}{s(1+e^{-Ts/2})}$。<br/>(2) $F(s) = \\dfrac{2s}{(s-3)(s+5)} = \\dfrac{3/4}{s-3} + \\dfrac{5/4}{s+5}$。逆ラプラス変換すると $f(t) = \\left(\\dfrac{3}{4}e^{3t} + \\dfrac{5}{4}e^{-5t}\\right)u(t)$。',
    },
    {
      id: 'rlc-sdomain',
      badge: '大問4対策②｜8章・確認テスト14・ノートP.25-26',
      title: 's領域等価回路とRLC直列回路の3応答モード（過制動・臨界制動・減衰振動）',
      situation:
        '初期エネルギー0（$i(+0)=0,\\; v_C(+0)=0$）のRLC直列回路に $t=0$ で直流電圧 $E$ を印加する。s領域で電流 $I(s)$ を求め、特性方程式の判別式 $(\\frac{R}{2L})^2 - \\frac{1}{LC}$ の符号に応じた3つの電流応答 $i(t)$ を導出せよ（ノートP.26・確認テスト14）。',
      svg: `<svg viewBox="0 0 560 235" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="s領域等価回路とRLC直列3応答モードの波形">
  <rect x="0" y="0" width="560" height="235" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="140" y="24" text-anchor="middle" fill="#a5f3fc" font-size="11.5" font-weight="600" font-family="sans-serif">s領域等価回路（初期値あり）</text>

  <rect x="20" y="42" width="242" height="82" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.2"/>
  <text x="34" y="62" fill="#7dd3fc" font-size="11" font-weight="600" font-family="sans-serif">インダクタ L（初期電流 i_L(0)）</text>
  <text x="34" y="84" fill="#e2e8f0" font-size="10.5" font-family="monospace">V(s) = sL·I(s) − L·i_L(0)</text>
  <text x="34" y="106" fill="#fda4af" font-size="10" font-family="sans-serif">→ sL と直列に逆向き電圧源 L·i_L(0)</text>

  <rect x="20" y="134" width="242" height="82" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="1.2"/>
  <text x="34" y="154" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">コンデンサ C（初期電圧 v_C(0)）</text>
  <text x="34" y="176" fill="#e2e8f0" font-size="10.5" font-family="monospace">V(s) = (1/sC)·I(s) + v_C(0)/s</text>
  <text x="34" y="198" fill="#86efac" font-size="10" font-family="sans-serif">→ 1/sC と直列に同向き電圧源 v_C(0)/s</text>

  <line x1="278" y1="18" x2="278" y2="220" stroke="#1e293b" stroke-width="1.4"/>

  <text x="418" y="24" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">RLC直列 i(t) の3モード（α = R/2L）</text>
  <line x1="302" y1="168" x2="540" y2="168" stroke="#64748b" stroke-width="1.2"/>
  <line x1="302" y1="46" x2="302" y2="210" stroke="#64748b" stroke-width="1.2"/>

  <path d="M 302 168 Q 332 62 368 168 T 432 190 T 490 158 T 536 168" fill="none" stroke="#fb7185" stroke-width="2"/>
  <path d="M 302 168 Q 332 96 368 134 T 536 167" fill="none" stroke="#4ade80" stroke-width="2.2"/>
  <path d="M 302 168 Q 350 124 410 148 T 536 166" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 3"/>

  <text x="462" y="64" fill="#fda4af" font-size="9.5" font-family="sans-serif">━ 減衰振動 (D &lt; 0)</text>
  <text x="462" y="80" fill="#86efac" font-size="9.5" font-family="sans-serif">━ 臨界制動 (D = 0)</text>
  <text x="462" y="96" fill="#7dd3fc" font-size="9.5" font-family="sans-serif">┄ 過制動 (D &gt; 0)</text>
  <text x="422" y="218" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">D = (R/2L)² − 1/(LC)</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：s領域のKVLから $I(s)$ を立てる',
          detail:
            '$(R + sL + \\frac{1}{sC})I(s) = \\frac{E}{s}$ より、両辺に $s/L$ を掛けて整理すると **$I(s) = \\dfrac{E/L}{s^2 + \\frac{R}{L}s + \\frac{1}{LC}}$**。$\\alpha = \\frac{R}{2L}$ と置く。',
        },
        {
          step: 'Step 2：過制動（$D = \\alpha^2 - \\frac{1}{LC} \\gt 0$）',
          detail:
            '$\\beta = \\sqrt{\\alpha^2 - 1/(LC)}$ と置くと2実根 $p_1 = -\\alpha+\\beta,\\; p_2 = -\\alpha-\\beta$。部分分数展開より $i(t) = \\dfrac{E}{2\\beta L}(e^{p_1 t} - e^{p_2 t}) = \\mathbf{\\dfrac{E}{\\beta L}e^{-\\alpha t}\\sinh(\\beta t)}$（非振動）。',
        },
        {
          step: 'Step 3：臨界制動（$D = 0$、すなわち $R = 2\\sqrt{L/C}$）',
          detail:
            '重根 $p_1=p_2=-\\alpha$ より $I(s) = \\dfrac{E/L}{(s+\\alpha)^2}$。公式 $\\mathcal{L}^{-1}[\\frac{1}{(s+\\alpha)^2}] = te^{-\\alpha t}$ より **$i(t) = \\dfrac{E}{L} t e^{-\\alpha t}$**。',
        },
        {
          step: 'Step 4：減衰振動（$D \\lt 0$、すなわち $R \\lt 2\\sqrt{L/C}$）',
          detail:
            '$\\omega_d = \\sqrt{\\frac{1}{LC} - \\alpha^2}$ と置くと $I(s) = \\dfrac{E/L}{(s+\\alpha)^2 + \\omega_d^2}$。公式 $\\mathcal{L}^{-1}[\\frac{\\omega_d}{(s+\\alpha)^2+\\omega_d^2}] = e^{-\\alpha t}\\sin(\\omega_d t)$ より **$i(t) = \\dfrac{E}{\\omega_d L} e^{-\\alpha t}\\sin(\\omega_d t)$**。',
        },
      ],
      modelAnswer:
        's領域で $(R+sL+\\frac{1}{sC})I(s) = \\frac{E}{s}$ より $I(s) = \\dfrac{E/L}{(s+\\alpha)^2 + (\\frac{1}{LC}-\\alpha^2)}$（$\\alpha=\\frac{R}{2L}$）。<br/>①過制動（$\\alpha^2 \\gt \\frac{1}{LC}$）：$\\beta = \\sqrt{\\alpha^2-\\frac{1}{LC}}$ として $i(t) = \\dfrac{E}{\\beta L}e^{-\\alpha t}\\sinh(\\beta t)$。<br/>②臨界制動（$\\alpha^2 = \\frac{1}{LC}$）：$I(s) = \\dfrac{E/L}{(s+\\alpha)^2}$ より $i(t) = \\dfrac{E}{L} t e^{-\\alpha t}$。<br/>③減衰振動（$\\alpha^2 \\lt \\frac{1}{LC}$）：$\\omega_d = \\sqrt{\\frac{1}{LC}-\\alpha^2}$ として $i(t) = \\dfrac{E}{\\omega_d L}e^{-\\alpha t}\\sin(\\omega_d t)$。',
    },
  ],

  units: [
    {
      id: 'unit-ch5',
      chapter: 'CHAPTER 05（大問1範囲）｜授業ノートP.1〜5・確認テスト1〜4',
      title: '磁気結合回路・理想変圧器・従属電源と最大電力供給',
      summary:
        '相互インダクタンス $M$ とドット規則、結合係数 $k$、T型等価回路、理想変圧器のインピーダンス変換、従属電源を含む節点解析とテブナン最大電力供給。',
      defaultOpen: true,
      blocks: [
        {
          heading: '5.1 磁気結合回路と理想変圧器（確認テスト1〜3）',
          body:
            '2つのコイルの結合度を表す結合係数は $k = \\dfrac{M}{\\sqrt{L_1 L_2}}$（$0\\le k\\le 1$）。理想変圧器（$k=1,\\; L_1,L_2\\to\\infty$、巻数比 $1:n$）では $V_2 = nV_1,\\; I_1 = nI_2$ が成り立ち、2次側負荷 $Z_L$ は1次側から見ると **$Z_{\\text{in}} = \\dfrac{Z_L}{n^2}$** に変換される（インピーダンス整合に利用）。',
        },
        {
          heading: '5.2 従属電源（CCCS/CCVS等）と最大電力供給（確認テスト4）',
          body:
            '従属電源（制御電源）は他の枝の電流・電圧に比例する電源。テブナン等価抵抗 $R_{\\text{th}}$ を求めるとき、**独立電源は殺す（電圧源短絡・電流源開放）が、従属電源は殺さずに残し**、端子に試験電源 $V_t$ を繋いで $R_{\\text{th}} = V_t/I_t$ で求める。負荷抵抗 $R_L$ での消費電力が最大となる条件は **$R_L = R_{\\text{th}}$**（複素負荷なら共役整合 $Z_L = Z_{\\text{th}}^*$）。',
        },
      ],
    },
    {
      id: 'unit-ch6',
      chapter: 'CHAPTER 06（大問2範囲）｜授業ノートP.6〜10・確認テスト5〜7',
      title: '2端子対回路（Z・Y・F・h行列、縦続接続、相互変換）',
      summary:
        '4種類の2端子対パラメータの定義・相反条件・対称条件・相互変換の完全一覧。',
      defaultOpen: false,
      blocks: [
        {
          heading: '6.1 4つの2端子対行列の定義・相反条件・対称条件',
          body:
            '試験で最も混同しやすいのが**F行列だけ出力電流 $I_2\' = -I_2$ が流出向き**である点。また接続法との相性は、直列接続＝$Z$の和、並列接続＝$Y$の和、縦続接続＝$F$の積！',
          table: {
            headers: ['行列', '定義式', '相反条件', '対称条件', '得意な接続'],
            rows: [
              ['**$Z$ 行列**', '$\\begin{bmatrix}V_1\\\\V_2\\end{bmatrix} = \\begin{bmatrix}Z_{11}&Z_{12}\\\\Z_{21}&Z_{22}\\end{bmatrix}\\begin{bmatrix}I_1\\\\I_2\\end{bmatrix}$', '$Z_{12} = Z_{21}$', '$Z_{11} = Z_{22}$', '直列接続（$Z_1+Z_2$）'],
              ['**$Y$ 行列**', '$\\begin{bmatrix}I_1\\\\I_2\\end{bmatrix} = \\begin{bmatrix}Y_{11}&Y_{12}\\\\Y_{21}&Y_{22}\\end{bmatrix}\\begin{bmatrix}V_1\\\\V_2\\end{bmatrix}$', '$Y_{12} = Y_{21}$', '$Y_{11} = Y_{22}$', '並列接続（$Y_1+Y_2$）'],
              ['**$F$ 行列**', '$\\begin{bmatrix}V_1\\\\I_1\\end{bmatrix} = \\begin{bmatrix}A&B\\\\C&D\\end{bmatrix}\\begin{bmatrix}V_2\\\\I_2\'\\end{bmatrix}$', '$AD - BC = 1$', '$A = D$', '縦続接続（$F_1 F_2$）'],
              ['**$h$ 行列**', '$\\begin{bmatrix}V_1\\\\I_2\\end{bmatrix} = \\begin{bmatrix}h_{11}&h_{12}\\\\h_{21}&h_{22}\\end{bmatrix}\\begin{bmatrix}I_1\\\\V_2\\end{bmatrix}$', '$h_{12} = -h_{21}$', '$\\det h = 1$', '直並列・トランジスタ'],
            ],
          },
        },
        {
          heading: '6.2 $Z \\leftrightarrow F$ 変換の要点',
          body:
            '$Z$ 行列から $F$ 行列へ：$A = Z_{11}/Z_{21},\\; B = \\det Z / Z_{21},\\; C = 1/Z_{21},\\; D = Z_{22}/Z_{21}$。逆に $F$ から $Z$ へ：$Z_{11} = A/C,\\; Z_{12} = \\det F / C,\\; Z_{21} = 1/C,\\; Z_{22} = D/C$（相反なら $Z_{12}=Z_{21}=1/C$）。',
        },
      ],
    },
    {
      id: 'unit-ch7',
      chapter: 'CHAPTER 07（大問3範囲）｜授業ノートP.11〜16・確認テスト8〜10',
      title: '回路の周波数特性（フィルタ・フーリエ級数）＆ 1階過渡現象',
      summary:
        'RCローパス/ハイパスフィルタの伝達関数・カットオフ周波数・デシベル表示、非正弦波の実効値、および微分方程式による1階過渡現象の解法。',
      defaultOpen: false,
      blocks: [
        {
          heading: '7.1 RCフィルタの周波数特性とカットオフ周波数（ノートP.11〜13）',
          body:
            'RCローパスフィルタ（LPF）の伝達関数は $H(j\\omega) = \\dfrac{1}{1 + j\\omega CR}$。利得 $|H(j\\omega)| = \\dfrac{1}{\\sqrt{1+(\\omega CR)^2}}$ が最大値の $1/\\sqrt{2}$（電力半分、$-3\\text{ dB}$）になる角周波数が **カットオフ角周波数 $\\omega_c = \\dfrac{1}{CR}$**（周波数 **$f_c = \\dfrac{1}{2\\pi CR}$**）であり、このとき位相は $-45^\\circ$。HPF（出力を $R$ 両端から取る）は $H(j\\omega) = \\dfrac{j\\omega CR}{1+j\\omega CR}$ で同じ $f_c$、位相は $+45^\\circ$。また周期波のフーリエ級数 $v(t) = a_0 + \\sum(a_n\\cos n\\omega t + b_n\\sin n\\omega t)$ の実効値は $V_{\\text{rms}} = \\sqrt{a_0^2 + \\frac{1}{2}\\sum(a_n^2+b_n^2)}$。',
        },
        {
          heading: '7.2 微分方程式による1階過渡現象（確認テスト8〜10）',
          body:
            '1階線形微分方程式 $\\tau \\dfrac{dy}{dt} + y = y_\\infty$ の一般解は定常解 $y_\\infty$ と過渡解 $Ae^{-t/\\tau}$ の和。初期条件 $y(+0) = y_0$ を代入すれば、すべての1階回路で共通の万能式 **$y(t) = y_\\infty + (y_0 - y_\\infty)e^{-t/\\tau}$** が得られる。$t = \\tau$ のとき変化量の $1-e^{-1} \\approx 63.2\\%$ に達する（放電時は $e^{-1} \\approx 36.8\\%$ に減衰）。',
        },
      ],
    },
    {
      id: 'unit-ch8',
      chapter: 'CHAPTER 08（大問4範囲）｜授業ノートP.17〜28・確認テスト11〜14',
      title: 'ラプラス変換・s領域等価回路・RLC過渡・交流過渡・相互誘導s領域',
      summary:
        '頻出ラプラス変換表、s領域等価回路による系統的解法（4ステップ）、LC振動・RLC3応答、交流電源RC過渡と無過渡条件、相互誘導のs領域変換。',
      defaultOpen: false,
      blocks: [
        {
          heading: '8.1 試験必須ラプラス変換ペア一覧',
          body:
            '確認テスト11〜14および授業ノートP.17〜28で繰り返し使う基本ペアを暗記しておく。',
          table: {
            headers: ['時間関数 $f(t)\\;(t\\ge 0)$', 'ラプラス変換 $F(s)$', '備考・用途'],
            rows: [
              ['$u(t)$（単位ステップ）', '$1/s$', '直流電源 $E u(t) \\leftrightarrow E/s$'],
              ['$e^{-at}$', '$\\dfrac{1}{s+a}$', '1階過渡・部分分数展開の基本'],
              ['$t e^{-at}$', '$\\dfrac{1}{(s+a)^2}$', 'RLC臨界制動の定番！'],
              ['$\\sin(\\omega t),\\; \\cos(\\omega t)$', '$\\dfrac{\\omega}{s^2+\\omega^2},\\; \\dfrac{s}{s^2+\\omega^2}$', 'LC無損失振動（テスト14）'],
              ['$e^{-\\alpha t}\\sin(\\omega_d t)$', '$\\dfrac{\\omega_d}{(s+\\alpha)^2+\\omega_d^2}$', 'RLC減衰振動（テスト14・ノートP.26）'],
              ['$f\'(t),\\; \\int_0^t f(\\tau)d\\tau$', '$sF(s)-f(0),\\; \\dfrac{F(s)}{s}$', '微分・積分法則（初期値項に注意）'],
            ],
          },
        },
        {
          heading: '8.2 過渡現象のs領域4ステップ解法＆相互誘導のs領域（ノートP.23・27-28）',
          body:
            '①$t \\lt 0$ の回路を解き（直流定常なら $L$ 短絡・$C$ 開放）、$t=-0$ の $i_L, v_C$ を求める。②連続性より $i_L(+0)=i_L(-0),\\; v_C(+0)=v_C(-0)$ とする。③$t \\ge 0$ の回路を**s領域等価回路**（$R \\to R$, $L \\to sL$ と逆向き電圧源 $Li_L(0)$, $C \\to 1/(sC)$ と同向き電圧源 $v_C(0)/s$）へ変換し、節点/ループ方程式（クラメルの公式）で解く。④部分分数展開して逆ラプラス変換する。<br/>また**相互誘導（ノートP.27-28）**では $V_1(s) = sL_1 I_1(s) + sM I_2(s) - L_1 i_1(0) - M i_2(0)$ となり、初期電流0ならT型等価 $s(L_1-M),\\; s(L_2-M),\\; sM$ でそのまま解ける。**交流RC直列回路（ノートP.24）** $e(t) = E_m\\sin(\\omega t + \\theta)$ では、過渡項の係数 $\\sin(\\theta - \\phi) = 0$（ただし $\\phi = \\tan^{-1}(-1/(\\omega CR))$）すなわち投入位相が定常電流のゼロクロスに一致するとき**過渡現象が発生しない**！',
        },
      ],
    },
  ],

  exercises: [
    {
      groupTitle: '第5章（大問1範囲）｜確認テスト1〜4 厳選問題（全3問）',
      items: [
        {
          badge: '確認テスト1・2｜磁気結合',
          question:
            '自己インダクタンス $L_1, L_2$、相互インダクタンス $M$ の2コイルを和動直列接続および差動直列接続したときの合成インダクタンス $L_{\\text{add}},\\; L_{\\text{sub}}$ を求め、さらに差から $M$ を表せ。',
          hint: '和動は両コイルに同じ向きにドット流入、差動は逆向き。',
          solution:
            '和動直列：$L_{\\text{add}} = L_1 + L_2 + 2M$。<br/>差動直列：$L_{\\text{sub}} = L_1 + L_2 - 2M$。<br/>両式の差をとると $L_{\\text{add}} - L_{\\text{sub}} = 4M$ より **$M = \\dfrac{L_{\\text{add}} - L_{\\text{sub}}}{4}$**。',
        },
        {
          badge: '確認テスト3｜理想変圧器',
          question:
            '巻数比 $1:n$ の理想変圧器の1次側と2次側の間にインダクタ $L$ を橋絡し、2次側に抵抗 $R$ を接続した回路の1次側入力アドミタンス $Y$ を求めよ。',
          hint: '$V_2 = nV_1,\\; I_1\' = nI_2\'$ と、橋絡インダクタ電流 $I_L = (V_1 - nV_1)/(j\\omega L)$。',
          solution:
            '2次側KCLより $I_2\' = \\frac{nV_1}{R} - I_L$。1次側入力電流は $I_1 = nI_2\' + I_L = \\frac{n^2}{R}V_1 + (1-n)I_L = \\left(\\frac{n^2}{R} + \\frac{(1-n)^2}{j\\omega L}\\right)V_1$。よって **$Y = \\dfrac{n^2}{R} + \\dfrac{(1-n)^2}{j\\omega L}$**。',
        },
        {
          badge: '確認テスト4｜従属電源・最大電力',
          question:
            '独立電圧源 $E$・直列抵抗 $R_1$ のループ電流を $I$ とし、別の節点へ電流制御電流源 $kI$ と並列抵抗 $R_2$・負荷抵抗 $r_3$ が接続された回路（確認テスト4）において、負荷 $r_3$ での消費電力 $P$ を最大にする $r_3$ の条件と最大電力を求めよ。',
          hint: '電流源 $kI$ と並列抵抗 $R_2$ はノートン等価回路そのもの！',
          solution:
            '負荷 $r_3$ から見た電源側の等価抵抗（テブナン抵抗）は並列抵抗 $R_2$ そのものなので、最大電力供給条件は **$r_3 = R_2$**。このとき $r_3$ に流れる電流は $kI / 2$ となり、最大消費電力は $P_{\\max} = R_2 \\left(\\frac{kI}{2}\\right)^2 = \\mathbf{\\dfrac{k^2 R_2 E^2}{4 R_1^2}}$（$I = E/R_1$ の場合）。',
        },
      ],
    },
    {
      groupTitle: '第6章（大問2範囲）｜確認テスト5〜7 厳選問題（全3問）',
      items: [
        {
          badge: '確認テスト5｜Z・Y行列',
          question:
            '直列抵抗 $R_1, R_3$ と中央の並列抵抗 $R_2$ からなるT型回路のインピーダンス行列 $Z$ を求め、相反条件・対称条件を確認せよ。',
          hint: '$I_2 = 0$（2次開放）のとき $Z_{11} = V_1/I_1,\\; Z_{21} = V_2/I_1$。',
          solution:
            '$Z = \\begin{bmatrix} R_1 + R_2 & R_2 \\\\ R_2 & R_2 + R_3 \\end{bmatrix}$。$Z_{12} = Z_{21} = R_2$ より常に相反条件を満たし、$R_1 = R_3$ のとき $Z_{11}=Z_{22}$ となり対称回路となる。',
        },
        {
          badge: '確認テスト6｜F行列の縦続積',
          question:
            '並列アドミタンス $Y_1$、直列インピーダンス $Z_2$、並列アドミタンス $Y_3$ からなる $\\pi$ 型2端子対回路のF行列を縦続積で求めよ。',
          hint: '$F = \\begin{bmatrix}1&0\\\\Y_1&1\\end{bmatrix}\\begin{bmatrix}1&Z_2\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&0\\\\Y_3&1\\end{bmatrix}$。',
          solution:
            '前2つの積は $\\begin{bmatrix}1&Z_2\\\\Y_1&1+Y_1Z_2\\end{bmatrix}$。これに第3行列を掛けて **$F = \\begin{bmatrix} 1+Z_2Y_3 & Z_2 \\\\ Y_1+Y_3+Y_1Z_2Y_3 & 1+Y_1Z_2 \\end{bmatrix}$**。検算：$AD-BC = 1$ ✓。',
        },
        {
          badge: '確認テスト7｜h行列と終端インピーダンス',
          question:
            'F行列が $F = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix}$ の2端子対回路の2次側に負荷 $Z_L$ を接続したときの入力インピーダンス $Z_{\\text{in}}$ を求めよ。また2次側を開放（$Z_L\\to\\infty$）および短絡（$Z_L=0$）したときの値も答えよ。',
          hint: '$Z_{\\text{in}} = (AZ_L + B)/(CZ_L + D)$ で極限をとる。',
          solution:
            '一般式：**$Z_{\\text{in}} = \\dfrac{AZ_L + B}{CZ_L + D}$**。<br/>開放時（$Z_L \\to \\infty$）：$Z_{\\text{open}} = \\mathbf{A/C} = Z_{11}$。<br/>短絡時（$Z_L = 0$）：$Z_{\\text{short}} = \\mathbf{B/D} = 1/Y_{11}$。',
        },
      ],
    },
    {
      groupTitle: '第7章（大問3範囲）｜確認テスト8〜10・周波数特性 厳選問題（全3問）',
      items: [
        {
          badge: '確認テスト8・9｜1階RC/RL過渡',
          question:
            '初期電圧 $v_C(0)=0$ のRC直列回路に $t=0$ で直流電圧 $E$ を印加するとき、微分方程式からコンデンサ電圧 $v_C(t)$ と電流 $i(t)$ を求めよ。',
          hint: '$RC\\frac{dv_C}{dt} + v_C = E$。定常解は $E$、時定数は $\\tau = RC$。',
          solution:
            '一般解 $v_C(t) = E + A e^{-t/(RC)}$ に $v_C(0) = 0$ を代入して $A = -E$。よって **$v_C(t) = E(1 - e^{-t/(RC)})$**、電流は $i(t) = C\\frac{dv_C}{dt} = \\mathbf{\\dfrac{E}{R}e^{-t/(RC)}}$。',
        },
        {
          badge: '確認テスト10｜並列C切替の初期値',
          question:
            '直流電源 $E$ に抵抗 $R_1, R_2$ の分圧回路があり、$R_2$ に並列にコンデンサ $C$ が繋がれて定常状態にある。$t=0$ で電源と $R_1$ を切り離し $C$ と $R_2$ の閉回路にしたとき、$t\\ge 0$ のコンデンサ電圧 $v_C(t)$ を求めよ。',
          hint: '切替直前は $C$ が開放なので $v_C(-0)$ は $R_1, R_2$ の分圧電圧！',
          solution:
            '直流定常より $v_C(+0) = v_C(-0) = \\dfrac{R_2}{R_1+R_2}E$。切替後は $R_2 C$ の自然放電なので時定数 $\\tau = R_2 C$ より **$v_C(t) = \\dfrac{R_2 E}{R_1+R_2} e^{-t/(R_2 C)}$**。',
        },
        {
          badge: '7章ノート｜LPFカットオフ周波数',
          question:
            '$R = 1\\text{ k}\\Omega,\\; C = 0.1\\,\\mu\\text{F}$ のRCローパスフィルタについて、(1) カットオフ周波数 $f_c$、(2) $f = f_c$ における利得（dB表示）と位相遅れを答えよ。',
          hint: '$f_c = 1/(2\\pi CR)$、$20\\log_{10}(1/\\sqrt{2}) \\approx -3\\text{ dB}$。',
          solution:
            '(1) $CR = 10^3 \\times 10^{-7} = 10^{-4}\\text{ s}$ より $f_c = \\dfrac{1}{2\\pi\\times 10^{-4}} \\approx \\mathbf{1.59\\text{ kHz}}$。<br/>(2) 利得は $1/\\sqrt{2} \\approx \\mathbf{-3\\text{ dB}}$、位相は $\\arg(1/(1+j)) = \\mathbf{-45^\\circ}$（$45^\\circ$ 遅れ）。',
        },
      ],
    },
    {
      groupTitle: '第8章（大問4範囲）｜確認テスト11〜14 厳選問題（全3問）',
      items: [
        {
          badge: '確認テスト12｜部分分数逆変換',
          question:
            '次のラプラス変換の逆変換を求めよ：(a) $F_1(s) = \\dfrac{2s}{s^2+2s-15}$、(b) $F_2(s) = \\dfrac{s+3}{(s+1)^2 + 4}$。',
          hint: '(a) は $(s-3)(s+5)$ へ因数分解、(b) は分子を $(s+1) + 2$ に分ける！',
          solution:
            '(a) $\\frac{3/4}{s-3}+\\frac{5/4}{s+5}$ より **$f_1(t) = \\frac{3}{4}e^{3t} + \\frac{5}{4}e^{-5t}$**。<br/>(b) $\\frac{s+1}{(s+1)^2+2^2} + \\frac{2}{(s+1)^2+2^2}$ より **$f_2(t) = e^{-t}(\\cos 2t + \\sin 2t)$**。',
        },
        {
          badge: '確認テスト14｜LC無損失振動',
          question:
            '初期電圧 $v_C(0) = E$ に充電されたコンデンサ $C$ と初期電流 $i_L(0)=0$ のインダクタ $L$ を $t=0$ で直列に接続した。s領域等価回路を用いて電流 $i(t)$ を求めよ。',
          hint: 'Cの初期値電源 $E/s$ が放電向きに働く。$\\omega_0 = 1/\\sqrt{LC}$。',
          solution:
            's領域のKVLより $(sL + \\frac{1}{sC})I(s) = \\frac{E}{s} \\implies I(s) = \\dfrac{E/L}{s^2 + 1/(LC)} = E\\sqrt{\\dfrac{C}{L}}\\cdot\\dfrac{\\omega_0}{s^2+\\omega_0^2}$（$\\omega_0=1/\\sqrt{LC}$）。逆ラプラス変換より **$i(t) = E\\sqrt{\\dfrac{C}{L}}\\sin\\!\\left(\\dfrac{t}{\\sqrt{LC}}\\right)$**。',
        },
        {
          badge: '確認テスト14・ノートP.25｜RLC臨界制動',
          question:
            '初期エネルギー0のRLC直列回路（$L=1\\text{ H},\\; C=1/4\\text{ F}$）に $t=0$ で直流電圧 $E=10\\text{ V}$ を印加するとき、臨界制動となる抵抗値 $R$ とそのときの電流 $i(t)$ を求めよ。',
          hint: '臨界制動条件は $R = 2\\sqrt{L/C}$、応答は $i(t) = \\frac{E}{L} t e^{-\\frac{R}{2L}t}$。',
          solution:
            '臨界制動条件より $R = 2\\sqrt{1 / (1/4)} = 2\\times 2 = \\mathbf{4\\,\\Omega}$。このとき $\\alpha = R/(2L) = 2$ なので $I(s) = \\frac{10}{(s+2)^2}$、逆変換して **$i(t) = 10 t e^{-2t}\\text{ (A)}$**。',
        },
      ],
    },
  ],

  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — CHAPTERS 5 TO 8',
    heading: '電気回路2（5〜8章）期末対策 4択テスト（全24問）',
    lead:
      '試験範囲の5章〜8章から各章6問・計24問を厳選しました。確認テスト1〜14の頻出ポイントと減点トラップを一気に総点検できます。',
    items: [
      // === Category 1: ch5-mutual (6問) ===
      {
        id: 'c2-q01',
        no: 'Q01',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト1',
        tag: 'ドット規則',
        question:
          '磁気結合した2つのコイルで、電流 $I_1$ が1次側のドット端子に**流入**し、電流 $I_2$ が2次側のドット端子から**流出**しているとき、1次側端子電圧 $V_1$ はどれか。',
        options: [
          '$V_1 = j\\omega L_1 I_1 - j\\omega M I_2$',
          '$V_1 = j\\omega L_1 I_1 + j\\omega M I_2$',
          '$V_1 = j\\omega (L_1 + M) I_1$',
          '$V_1 = j\\omega L_1 I_1 + j\\omega L_2 I_2$',
        ],
        answer: 0,
        explanation:
          '一方がドットに流入、他方がドットから流出のときは差動結合となり相互誘導項の符号はマイナス（$-j\\omega M I_2$）になる。',
      },
      {
        id: 'c2-q02',
        no: 'Q02',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト2',
        tag: '結合係数',
        question:
          '自己インダクタンス $L_1 = 4\\text{ mH},\\; L_2 = 9\\text{ mH}$、相互インダクタンス $M = 3\\text{ mH}$ のときの結合係数 $k$ はいくらか。',
        options: ['`0.25`', '`0.5`', '`0.75`', '`1.0`'],
        answer: 1,
        explanation:
          '$k = M / \\sqrt{L_1 L_2} = 3 / \\sqrt{4\\times 9} = 3 / 6 = 0.5$。',
      },
      {
        id: 'c2-q03',
        no: 'Q03',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト3',
        tag: '理想変圧器',
        question:
          '巻数比 $1:n$（$n=2$）の理想変圧器の2次側に抵抗 $R = 20\\,\\Omega$ を接続したとき、1次側から見た入力インピーダンス $Z_{\\text{in}}$ はいくらか。',
        options: ['`80 Ω`', '`40 Ω`', '`5 Ω`', '`10 Ω`'],
        answer: 2,
        explanation:
          '巻数比 $1:n$ では $Z_{\\text{in}} = Z_L / n^2 = 20 / 2^2 = 5\\,\\Omega$。',
      },
      {
        id: 'c2-q04',
        no: 'Q04',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト3',
        tag: 'T型等価',
        question:
          '和動結合した磁気結合コイル（$L_1, L_2, M$）をT型等価回路に変換したとき、1次側直列・2次側直列・並列枝のインダクタンスの組み合わせはどれか。',
        options: [
          '$L_1, L_2, M$',
          '$L_1+M, L_2+M, -M$',
          '$L_1-M, L_2-M, -M$',
          '$L_1-M, L_2-M, M$',
        ],
        answer: 3,
        explanation:
          '和動結合では $V_1 = j\\omega(L_1-M)I_1 + j\\omega M(I_1+I_2)$ より直列枝 $L_1-M, L_2-M$、共通並列枝 $M$ となる。',
      },
      {
        id: 'c2-q05',
        no: 'Q05',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト3',
        tag: '橋絡インダクタ',
        question:
          '確認テスト3（巻数比 $1:n$ の理想変圧器にインダクタ $L$ を橋絡、2次側負荷 $R$）において、$n = 1$ としたときの入力アドミタンス $Y = \\frac{n^2}{R} + \\frac{(1-n)^2}{j\\omega L}$ はどうなるか。',
        options: [
          '$Y = 1/R$（橋絡 $L$ に電流が流れない）',
          '$Y = 1/R + 1/(j\\omega L)$',
          '$Y = 0$',
          '$Y = 1/(j\\omega L)$',
        ],
        answer: 0,
        explanation:
          '$n=1$ のとき $V_2 = V_1$ となり橋絡インダクタ両端の電位差が0になるため $I_L = 0$、よって $Y = 1/R$ のみとなる。',
      },
      {
        id: 'c2-q06',
        no: 'Q06',
        category: 'ch5-mutual',
        categoryLabel: '5章：磁気結合・変圧器',
        lecture: '5章・テスト4',
        tag: '従属電源',
        question:
          '従属電源を含む線形回路のテブナン等価抵抗 $R_{\\text{th}}$ を求めるときの正しい手順はどれか。',
        options: [
          '独立電源も従属電源もすべて短絡・開放して合成抵抗を求める',
          '独立電源のみをゼロにし、従属電源は残したまま試験電源 $V_t$ を接続して $V_t/I_t$ を求める',
          '従属電源のみをゼロにして独立電源を残す',
          '従属電源がある回路ではテブナンの定理は使えない',
        ],
        answer: 1,
        explanation:
          '従属電源は回路の電圧・電流に依存する能動素子なので殺してはならない。独立電源のみをゼロにして試験電源法で $R_{\\text{th}}=V_t/I_t$ を求める。',
      },

      // === Category 2: ch6-twoport (6問) ===
      {
        id: 'c2-q07',
        no: 'Q07',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト6',
        tag: '相反条件',
        question:
          '受動素子のみで構成された相反2端子対回路のF行列 $\\begin{bmatrix}A&B\\\\C&D\\end{bmatrix}$ が常に満たす関係式はどれか。',
        options: ['$A + D = 1$', '$AC - BD = 1$', '$AD - BC = 1$', '$AD + BC = 1$'],
        answer: 2,
        explanation:
          '相反条件はF行列の行列式が1、すなわち $AD - BC = 1$ である（対称条件は $A = D$）。',
      },
      {
        id: 'c2-q08',
        no: 'Q08',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト6',
        tag: '基本F行列',
        question:
          '並列アドミタンス $Y$ だけの2端子対区間のF行列として正しいものはどれか。',
        options: [
          '$\\begin{bmatrix}1&Y\\\\0&1\\end{bmatrix}$',
          '$\\begin{bmatrix}Y&0\\\\0&Y\\end{bmatrix}$',
          '$\\begin{bmatrix}1&1/Y\\\\0&1\\end{bmatrix}$',
          '$\\begin{bmatrix}1&0\\\\Y&1\\end{bmatrix}$',
        ],
        answer: 3,
        explanation:
          '並列枝では $V_1 = V_2$ かつ $I_1 = YV_2 + I_2\'$ なので $\\begin{bmatrix}1&0\\\\Y&1\\end{bmatrix}$。直列インピーダンス $Z$ は $\\begin{bmatrix}1&Z\\\\0&1\\end{bmatrix}$。',
      },
      {
        id: 'c2-q09',
        no: 'Q09',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト5〜7',
        tag: '電流向き',
        question:
          'Z・Y・F・h の4つの2端子対行列のうち、第2端子の電流を「回路から**流出する向き**（$I_2\'$）」で定義するものはどれか。',
        options: ['F行列（縦続行列）', 'Z行列（インピーダンス行列）', 'Y行列（アドミタンス行列）', 'h行列（ハイブリッド行列）'],
        answer: 0,
        explanation:
          '縦続接続（カスケード接続）で次段の入力電流と一致させるため、F行列のみ出力電流を流出向き $I_2\' = -I_2$ で定義する。',
      },
      {
        id: 'c2-q10',
        no: 'Q10',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト6',
        tag: '接続と演算',
        question:
          '2つの2端子対回路を**縦続接続**したとき、全体のF行列 $F$ は個々のF行列 $F_1, F_2$ を用いてどう表されるか。',
        options: ['$F = F_1 + F_2$', '$F = F_1 F_2$', '$F = F_2 F_1$', '$F = (F_1^{-1} + F_2^{-1})^{-1}$'],
        answer: 1,
        explanation:
          '入力側から $F_1$、出力側から $F_2$ を縦続接続すると、行列の積の順序通りに $F = F_1 F_2$ となる（非可換なので順序に注意）。',
      },
      {
        id: 'c2-q11',
        no: 'Q11',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト7',
        tag: 'h行列相反',
        question:
          'h行列（ハイブリッド行列）における相反条件として正しいものはどれか。',
        options: ['$h_{12} = h_{21}$', '$h_{11} = h_{22}$', '$h_{12} = -h_{21}$', '$h_{11}h_{22} = 1$'],
        answer: 2,
        explanation:
          'Z・Y行列は $Z_{12}=Z_{21},\\; Y_{12}=Y_{21}$ だが、h行列では電圧・電流の混在により符号が反転して $h_{12} = -h_{21}$ となる。',
      },
      {
        id: 'c2-q12',
        no: 'Q12',
        category: 'ch6-twoport',
        categoryLabel: '6章：2端子対回路',
        lecture: '6章・テスト7',
        tag: '開放・短絡',
        question:
          'F行列 $\\begin{bmatrix}A&B\\\\C&D\\end{bmatrix}$ の2次側を**短絡**（$V_2 = 0$）したときの1次側入力インピーダンスはどれか。',
        options: ['$A / C$', '$D / C$', '$C / D$', '$B / D$'],
        answer: 3,
        explanation:
          '$Z_{\\text{in}} = (AZ_L+B)/(CZ_L+D)$ で $Z_L = 0$ とすると $B / D$ となる（開放時は $A / C$）。',
      },

      // === Category 3: ch7-freq-ode (6問) ===
      {
        id: 'c2-q13',
        no: 'Q13',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章ノート',
        tag: 'カットオフ',
        question:
          'RCローパスフィルタのカットオフ周波数 $f_c$ の公式として正しいものはどれか。',
        options: [
          '$f_c = \\dfrac{1}{2\\pi CR}$',
          '$f_c = 2\\pi CR$',
          '$f_c = \\dfrac{1}{CR}$',
          '$f_c = \\dfrac{1}{2\\pi\\sqrt{LC}}$',
        ],
        answer: 0,
        explanation:
          '$\\omega_c CR = 1$ より $\\omega_c = 1/(CR)$、周波数 $f_c = \\omega_c/(2\\pi) = 1/(2\\pi CR)$。',
      },
      {
        id: 'c2-q14',
        no: 'Q14',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章ノート',
        tag: 'デシベル・位相',
        question:
          '1次RCローパスフィルタにおいて、カットオフ周波数 $f = f_c$ での利得低下量と位相遅れはいくらか。',
        options: [
          '$-6\\text{ dB}$、$-90^\\circ$',
          '$-3\\text{ dB}$、$-45^\\circ$',
          '$-3\\text{ dB}$、$-90^\\circ$',
          '$-20\\text{ dB}$、$-45^\\circ$',
        ],
        answer: 1,
        explanation:
          '$H(j\\omega_c) = \\frac{1}{1+j}$ より大きさは $1/\\sqrt{2} \\approx -3\\text{ dB}$、位相は $-\\tan^{-1}(1) = -45^\\circ$。',
      },
      {
        id: 'c2-q15',
        no: 'Q15',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章・テスト8〜10',
        tag: '初期値連続性',
        question:
          'スイッチ切替の瞬間 $t = 0$（$-0 \\to +0$）において、回路内で必ず連続性を保つ物理量の組み合わせはどれか（インパルスがない通常切替）。',
        options: [
          'インダクタ電圧 $v_L$ とコンデンサ電流 $i_C$',
          '抵抗電圧 $v_R$ と抵抗電流 $i_R$',
          'インダクタ電流 $i_L$ とコンデンサ電圧 $v_C$',
          'すべての枝の電流と電圧',
        ],
        answer: 2,
        explanation:
          '蓄積エネルギー $W_L = \\frac{1}{2}Li_L^2,\\; W_C = \\frac{1}{2}Cv_C^2$ の連続性より、$i_L$ と $v_C$ が連続。一方 $i_C$ や $v_L$ は瞬時に不連続に跳ぶ。',
      },
      {
        id: 'c2-q16',
        no: 'Q16',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章・テスト8',
        tag: '直流定常',
        question:
          'スイッチ切替前の「直流定常状態（$t = -0$）」における、インダクタ $L$ とコンデンサ $C$ の等価な振る舞いはどれか。',
        options: [
          '$L$ は開放、$C$ は短絡',
          '$L$ も $C$ も開放',
          '$L$ も $C$ も短絡',
          '$L$ は短絡、$C$ は開放',
        ],
        answer: 3,
        explanation:
          '直流（$\\omega = 0$）では $Z_L = j\\omega L = 0$（短絡）、$Z_C = 1/(j\\omega C) = \\infty$（開放）となる。',
      },
      {
        id: 'c2-q17',
        no: 'Q17',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章・テスト9',
        tag: '時定数',
        question:
          'RL直列回路の時定数 $\\tau$ と、充電開始後 $t = \\tau$ で電流が定常値の約何%に達するかの組み合わせはどれか。',
        options: [
          '$\\tau = L/R$、約 `63.2%`',
          '$\\tau = RL$、約 `63.2%`',
          '$\\tau = L/R$、約 `36.8%`',
          '$\\tau = R/L$、約 `86.5%`',
        ],
        answer: 0,
        explanation:
          'RL回路の時定数は $\\tau = L/R$。充電時は $1 - e^{-1} \\approx 0.632$（63.2%）に達する（放電時は $36.8\\%$）。',
      },
      {
        id: 'c2-q18',
        no: 'Q18',
        category: 'ch7-freq-ode',
        categoryLabel: '7章：周波数特性・1階過渡',
        lecture: '7章・テスト10',
        tag: '磁束保存',
        question:
          '確認テスト10問3で、初期電流 $I_0$ を持つ $L_1$ と初期電流 $0$ の $L_2$ が $t=0$ で直列閉回路になった直後の電流 $i(+0)$ はどれか。',
        options: [
          '$i(+0) = I_0$',
          '$i(+0) = \\dfrac{L_1}{L_1+L_2} I_0$',
          '$i(+0) = \\dfrac{L_2}{L_1+L_2} I_0$',
          '$i(+0) = 0$',
        ],
        answer: 1,
        explanation:
          '磁束鎖交数保存則 $(L_1+L_2)i(+0) = L_1 I_0$ より $i(+0) = \\frac{L_1}{L_1+L_2}I_0$。',
      },

      // === Category 4: ch8-laplace (6問) ===
      {
        id: 'c2-q19',
        no: 'Q19',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・テスト11',
        tag: '周期方形波',
        question:
          '周期 $T$ で前半 $T/2$ が $E$、後半 $T/2$ が $0$ の方形波のラプラス変換 $E(s)$ を約分した正しい形はどれか（確認テスト11問2）。',
        options: [
          '$\\dfrac{E}{s(1 - e^{-Ts/2})}$',
          '$\\dfrac{E}{s(1 - e^{-Ts})}$',
          '$\\dfrac{E}{s(1 + e^{-Ts/2})}$',
          '$\\dfrac{E e^{-Ts/2}}{s}$',
        ],
        answer: 2,
        explanation:
          '$\\frac{E(1-e^{-Ts/2})}{s(1-e^{-Ts})} = \\frac{E(1-e^{-Ts/2})}{s(1-e^{-Ts/2})(1+e^{-Ts/2})} = \\frac{E}{s(1+e^{-Ts/2})}$。',
      },
      {
        id: 'c2-q20',
        no: 'Q20',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・テスト12',
        tag: '部分分数逆変換',
        question:
          '$F(s) = \\dfrac{2s}{s^2 + 2s - 15}$ の逆ラプラス変換 $f(t)\\;(t\\ge 0)$ として正しいものはどれか（確認テスト12問1(a)）。',
        options: [
          '$\\frac{5}{4}e^{3t} + \\frac{3}{4}e^{-5t}$',
          '$\\frac{3}{4}e^{-3t} + \\frac{5}{4}e^{5t}$',
          '$2e^{3t} - 2e^{-5t}$',
          '$\\frac{3}{4}e^{3t} + \\frac{5}{4}e^{-5t}$',
        ],
        answer: 3,
        explanation:
          '$\\frac{2s}{(s-3)(s+5)} = \\frac{3/4}{s-3} + \\frac{5/4}{s+5}$ より $\\frac{3}{4}e^{3t} + \\frac{5}{4}e^{-5t}$。',
      },
      {
        id: 'c2-q21',
        no: 'Q21',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・テスト13',
        tag: 's領域等価回路',
        question:
          '初期電流 $i_L(0)$ をもつインダクタ $L$ のs領域における電圧電流関係式として正しいものはどれか。',
        options: [
          '$V_L(s) = sL I(s) - L i_L(0)$',
          '$V_L(s) = sL I(s) + L i_L(0)$',
          '$V_L(s) = sL I(s) - \\dfrac{L i_L(0)}{s}$',
          '$V_L(s) = \\dfrac{1}{sL} I(s) + L i_L(0)$',
        ],
        answer: 0,
        explanation:
          '$v_L(t) = L \\frac{di}{dt}$ をラプラス変換すると $V_L(s) = L\\{sI(s) - i_L(0)\\} = sL I(s) - L i_L(0)$。',
      },
      {
        id: 'c2-q22',
        no: 'Q22',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・テスト14',
        tag: '臨界制動',
        question:
          'RLC直列回路が**臨界制動**となる抵抗 $R$ の条件と、直流電圧 $E$ 印加時の電流波形（初期値0）の組み合わせはどれか。',
        options: [
          '$R = \\sqrt{L/C}$、$i(t) = \\frac{E}{R}e^{-\\alpha t}$',
          '$R = 2\\sqrt{L/C}$、$i(t) = \\frac{E}{L} t e^{-\\alpha t}$',
          '$R = 2\\sqrt{LC}$、$i(t) = \\frac{E}{L} t e^{-\\alpha t}$',
          '$R = 2\\sqrt{L/C}$、$i(t) = \\frac{E}{\\omega_d L}e^{-\\alpha t}\\sin\\omega_d t$',
        ],
        answer: 1,
        explanation:
          '判別式 $(\\frac{R}{2L})^2 = \\frac{1}{LC} \\iff R = 2\\sqrt{L/C}$。このとき $I(s)=\\frac{E/L}{(s+\\alpha)^2}$ より $i(t)=\\frac{E}{L}te^{-\\alpha t}$。',
      },
      {
        id: 'c2-q23',
        no: 'Q23',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・テスト14',
        tag: 'LC振動',
        question:
          '初期電圧 $E$ のコンデンサ $C$ とインダクタ $L$ を $t=0$ で直列接続した無損失LC回路の振動角周波数 $\\omega_0$ と最大電流 $I_{\\max}$ はどれか。',
        options: [
          '$\\omega_0 = \\sqrt{LC}$、$I_{\\max} = E\\sqrt{L/C}$',
          '$\\omega_0 = 1/(LC)$、$I_{\\max} = E\\sqrt{C/L}$',
          '$\\omega_0 = 1/\\sqrt{LC}$、$I_{\\max} = E\\sqrt{C/L}$',
          '$\\omega_0 = 1/\\sqrt{LC}$、$I_{\\max} = E\\sqrt{L/C}$',
        ],
        answer: 2,
        explanation:
          '$i(t) = E\\sqrt{\\frac{C}{L}}\\sin\\frac{t}{\\sqrt{LC}}$ より、$\\omega_0 = 1/\\sqrt{LC}$、最大電流 $I_{\\max} = E\\sqrt{C/L}$（エネルギー保存 $\\frac{1}{2}CE^2 = \\frac{1}{2}LI_{\\max}^2$ とも一致！）。',
      },
      {
        id: 'c2-q24',
        no: 'Q24',
        category: 'ch8-laplace',
        categoryLabel: '8章：ラプラス・s領域・RLC',
        lecture: '8章・ノートP.24',
        tag: '交流過渡',
        question:
          '交流電源 $e(t) = E_m\\sin(\\omega t + \\theta)$ をRC直列回路に $t=0$ で投入したとき、過渡現象（指数減衰項）が**全く生じない**ための条件はどれか。',
        options: [
          '常に $\\theta = 0$ のとき',
          '常に $\\theta = \\pi/2$ のとき',
          '$R = 0$ のときのみ',
          '投入位相 $\\theta$ が定常電流の位相角 $\\phi$ と一致（$\\sin(\\theta-\\phi)=0$）し、$t=0$ の定常電流値が初期電流と一致するとき',
        ],
        answer: 3,
        explanation:
          'ノートP.24の通り、過渡項の係数は $\\sin(\\theta-\\phi)$（または初期電流と定常解 $t=0$ 値の差）に比例するため、それが0になるとき過渡現象は発生しない。',
      },
    ],
  },
};
