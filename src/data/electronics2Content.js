/**
 * エレクトロニクスの基礎2（統計力学・Fundamentals of Electronics 2）専用のリッチ学習コンテンツ
 * 参照元：講義資料1回目〜13回目（担当：常盤和靖 先生 / 教科書：裳華房『統計力学』岡部豊 著）、
 *        レポート20261130解答例.pdf（レポート1 全5題）、
 *        過去問一部.jpg（2019年11月7日 1限 試験60分・関数電卓持込可）
 */

export const ELECTRONICS_2_CONTENT = {
  notice:
    '講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）・**レポート1 公式解答例（全5題）**・**過去問（2019年度・試験60分・関数電卓持込可）**を完全統合した試験対策ページです。頻出の証明・導出ドリル4題、全7章の詳細解説、過去問＆レポート完全解答、理解度チェック4択問題（全20問）を収録しています。',

  examFocusTocLabel: '◎ 試験必出 6大テーマ',
  examFocusKicker: 'EXAM PRIORITY — 13 LECTURES × PAST EXAM × REPORT 1',
  examFocusHeading: '◎ 期末試験 6大必出テーマ（過去問×レポート×全13回）',

  essayTocLabel: '◎ 証明・導出ドリル（全4題）',
  essayKicker: 'PROOF & DERIVATION DRILL',
  essayHeading: '◎ 証明・導出セルフチェック（熱力学関係式・分配関数・固体比熱・フェルミ気体）',

  unitsTocLabel: '単元別・全13回講義解説',
  unitsKicker: 'LECTURE NOTES #01 – #13 (TEXTBOOK CH.1 – CH.6)',
  unitsHeading: '単元別・授業レジュメ詳細解説（第1回〜第13回）',

  quizTocLabel: '4択問題演習（全20問）',

  exercisesTocLabel: '過去問＆レポート1全解答',
  exercisesHeading: '過去問（2019）＆ レポート1（全5題）完全解答と解説',

  // ◎ 期末試験 6大必出テーマ（3×2グリッド）
  examHighlights: [
    {
      tag: '必出 1（第1〜2回 / 過去問 大問2 / レポート問1）',
      title: '熱力学ポテンシャル（$U, H, F, G$）とマクスウェルの関係式',
      targetAnchor: '#drill-thermo-relations',
      summary:
        '4つのポテンシャルの全微分とマクスウェル4式から、内部エネルギーの体積依存性 $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ や $C_p - C_V$ を証明する最頻出テーマ。',
      keyFormula: '$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p, \\quad C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$$',
    },
    {
      tag: '必出 2（第4〜6回 / 過去問 大問1(1)(2)）',
      title: '等確率の原理・エルゴード仮説・ボルツマンの関係式',
      targetAnchor: '#unit-principles',
      summary:
        '孤立系の位相空間（$\\mu$ 空間・$\\Gamma$ 空間）、等確率の原理と長時間平均＝位相平均（エルゴード仮説）、熱力学的重率 $W(E)$、スターリングの公式によるエントロピー導出を確実に押さえる。',
      keyFormula: '$$S = k_B \\ln W(E), \\quad \\ln N! \\approx N(\\ln N - 1) \\quad (N \\gg 1)$$',
    },
    {
      tag: '必出 3（第7〜8回 / 過去問 大問3 / レポート問2・5）',
      title: '3つの統計集団（小正準・正準 $Z$・大正準 $Z_G$）',
      targetAnchor: '#drill-canonical-z',
      summary:
        'カノニカル分布の分配関数 $Z$ から $\\langle E \\rangle, F, p, S, C_V$ を一気に導く手順（過去問大問3・レポート問2・5）と、大正準集団の大分配関数 $Z_G$・グランドポテンシャル $\\Omega$ の関係式。',
      keyFormula: '$$\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}, \\quad F = -k_B T \\ln Z, \\quad p = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$$',
    },
    {
      tag: '必出 4（第9〜10回 / 過去問 大問1(3) / レポート問3）',
      title: '2原子分子・固体比熱（デバイの $T^3$ 則）・格子欠陥・吸着',
      targetAnchor: '#drill-solid-heat',
      summary:
        'アインシュタインモデル（高温 $3R$・低温指数減衰）とデバイモデル（低温で $C_V \\propto T^3$）の対比、フレンケル欠陥濃度、ラングミューアの等温吸着式を押さえる。',
      keyFormula: '$$C_V^{\\text{Debye}} \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3 \\quad (T \\ll \\Theta_D)$$',
    },
    {
      tag: '必出 5（第11〜12回 / 過去問 大問1(4)(5)）',
      title: 'ボース統計・フェルミ統計とパウリの排他原理',
      targetAnchor: '#unit-bose-fermi',
      summary:
        '同種粒子の不可区別性から導かれる対称波動関数（ボース粒子）・反対称波動関数（フェルミ粒子・スレーター行列式）・パウリの排他原理、小正準＆大正準による両分布の導出を整理。',
      keyFormula: '$$\\langle n_j \\rangle = \\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} \\mp 1} \\quad (-\\text{：ボース},\\; +\\text{：フェルミ})$$',
    },
    {
      tag: '必出 6（第12〜13回 / 関数電卓計算対応）',
      title: '量子補正（$\\lambda_T$）と理想フェルミ気体の低温電子比熱',
      targetAnchor: '#drill-fermi-gas',
      summary:
        '熱的ド・ブロイ波長 $\\lambda_T$ による量子補正の符号（ボース引力・フェルミ斥力）、フェルミ波数 $k_F$・フェルミ温度 $T_F$（金属 K の数値計算）、ゾンマーフェルト展開からの低温比熱 $C_V = \\gamma T$。',
      keyFormula: '$$C_V = \\gamma T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T, \\quad \\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$$',
    },
  ],

  // 過去問＆レポート1 分析と高得点4大ルール
  examStrategy: {
    tocLabel: '過去問・出題傾向＆攻略',
    kicker: 'PAST EXAM & REPORT ANALYSIS — SCORING STRATEGY',
    heading: '過去問（2019）＆ レポート1 出題分析と高得点4大ルール',
    rules: [
      {
        badge: '試験形式 ①',
        severity: 'danger',
        title: '試験60分・関数電卓持込可（試験約7割＋レポート約3割）',
        detail:
          '2019年度過去問では「試験時間60分・筆記用具と関数電卓のみ持込可」。講義13回目の**金属カリウム（K）の $k_F, v_F, \\mu_0, T_F, \\gamma$ 数値計算**のような問題も電卓計算で出題されうるため、物理定数（$k_B, h, \\hbar, m_e$）の使い方と指数計算を練習しておく。',
      },
      {
        badge: '確実得点 ②',
        severity: 'warn',
        title: '大問1（用語・基本式）は一問一答で満点を狙う',
        detail:
          'エルゴード仮説、ボルツマンの関係式 $S = k_B \\ln W(E)$、デバイの低温比熱（$T^3$ 依存性）、ボース粒子／フェルミ粒子、パウリの排他原理など、**定番の定義・用語は正確に漢字・数式で再現**できるようにする。',
      },
      {
        badge: '減点回避 ③',
        severity: 'danger',
        title: '偏微分の固定変数（添字）を省略せずに必ず明記する',
        detail:
          '熱力学・統計力学の証明では $\\left(\\frac{\\partial U}{\\partial V}\\right)_T$・$\\left(\\frac{\\partial p}{\\partial T}\\right)_V$・$\\left(\\frac{\\partial V}{\\partial T}\\right)_p$・$\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ のように**何を一定にして偏微分しているか**が採点の要になる。',
      },
      {
        badge: '導出パターン ④',
        severity: 'warn',
        title: '$Z, Z_G$ から熱力学量への一本道を丸ごと覚える',
        detail:
          '「$Z = \\sum e^{-\\beta E_j}$ → $\\ln Z$ → $\\langle E \\rangle = -\\partial_\\beta \\ln Z$ → $F = -k_B T\\ln Z$ → $p = -(\\partial F/\\partial V)_{N,T} = k_B T(\\partial \\ln Z/\\partial V)_{N,T}$、$S = -(\\partial F/\\partial T)_V$」および大正準の $\\Omega = -k_B T\\ln Z_G$ の流れは過去問・レポート両方の王道パターン。',
      },
    ],
    trendTable: {
      headers: ['区分・出題元', '出題された内容・テーマ', '関連講義回', '本番で得点するポイント'],
      rows: [
        [
          '**過去問 大問1**',
          '用語・基本式5問（エルゴード仮説、$S=k_B\\ln W(E)$、デバイ $T^3$ 則、ボース/フェルミ粒子、パウリの原理）',
          '第4〜6回・第9回・第11回',
          '定義文からキーワードを即答。$\\log$ と $\\ln$ は自然対数であることを明記',
        ],
        [
          '**過去問 大問2 / レポート問1**',
          '$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ の証明、実在気体（ファンデルワールス近似）と理想気体への適用、$C_p - C_V$ 証明',
          '第1〜2回',
          '$dU=TdS-pdV$ とマクスウェル $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ の2ステップを確実に再現',
        ],
        [
          '**過去問 大問3 / レポート問2・5**',
          'カノニカル分配関数 $Z$ から $\\langle E \\rangle, p$ の導出、プランク振動子・古典理想気体の位相空間分配関数（$1/N!$ の理由・$U, C_V, pV=Nk_B T$）',
          '第5〜7回',
          '$\\beta = 1/(k_B T)$ による連鎖律 $\\frac{\\partial}{\\partial T} = -k_B\\beta^2\\frac{\\partial}{\\partial \\beta}$ とガウス積分・スターリングの公式を正確に使う',
        ],
        [
          '**レポート問3・4 / 応用**',
          'アインシュタインモデルのエントロピー $S$ 証明、1次元ゴム鎖（$W, S, f$, ばね定数 $k_B T/(Na^2)$）、2原子分子回転比熱、格子欠陥、ラングミューア吸着',
          '第6回・第9〜10回',
          'ゴムは $U$ が $x$ に依らず $f=-T(\\partial S/\\partial x)_T$（エントロピー弾性）。デバイ関数の微分・高温/低温極限も確認',
        ],
        [
          '**第11〜13回（発展重点）**',
          'ボース/フェルミ分布（小正準・大正準）、量子補正（$\\lambda_T$）、理想フェルミ気体（$k_F, v_F, \\mu_0, T_F$、金属 K の数値計算）、低温電子比熱 $C_V = \\gamma T$',
          '第11〜13回',
          '過去問範囲より後の講義分。**金属 K の電卓計算・$C_V = \\gamma T$ の定性的理由（$k_B T/\\mu_0$ 倍）・量子補正の符号**が最有力',
        ],
      ],
    },
  },

  // ◎ 証明・導出セルフチェック（全4題）
  essayDrills: [
    {
      id: 'thermo-relations',
      badge: '◎ 証明対策 ①（過去問 大問2 / レポート問1 / 第2回）',
      title: '① 熱力学関係式 $(\\partial U/\\partial V)_T = T(\\partial p/\\partial T)_V - p$ と $C_p - C_V$ の証明',
      situation:
        '熱力学の基本関係式 $dU = TdS - pdV$ およびマクスウェルの関係式から、内部エネルギーの体積依存性の式、1 mol の実在気体・理想気体への適用、さらに定圧・定積比熱の差 $C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$ までを一貫して証明する。',
      svg: `
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="熱力学ポテンシャルU,H,F,Gと独立変数S,V,T,pの熱力学的四角形">
          <defs>
            <pattern id="e2Grid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#e2Grid1)" />
          <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">熱力学的四角形（講義2回目）</text>

          <!-- Square -->
          <rect x="86" y="54" width="128" height="128" fill="rgba(147,197,253,0.06)" stroke="rgba(147,197,253,0.45)" stroke-width="1.5" rx="6" />
          <!-- Diagonal arrows -->
          <line x1="90" y1="58" x2="210" y2="178" stroke="#e5c88e" stroke-width="1.4" stroke-dasharray="4 3" />
          <line x1="90" y1="178" x2="210" y2="58" stroke="#99f6e4" stroke-width="1.4" stroke-dasharray="4 3" />

          <!-- Corner variables -->
          <circle cx="86" cy="54" r="14" fill="#080e1c" stroke="#93c5fd" stroke-width="1.5" />
          <text x="86" y="59" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">V</text>
          <circle cx="214" cy="54" r="14" fill="#080e1c" stroke="#93c5fd" stroke-width="1.5" />
          <text x="214" y="59" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">S</text>
          <circle cx="86" cy="182" r="14" fill="#080e1c" stroke="#e5c88e" stroke-width="1.5" />
          <text x="86" y="187" text-anchor="middle" fill="#f5e3bc" font-size="13" font-weight="600">T</text>
          <circle cx="214" cy="182" r="14" fill="#080e1c" stroke="#99f6e4" stroke-width="1.5" />
          <text x="214" y="187" text-anchor="middle" fill="#ccfbf1" font-size="13" font-weight="600">p</text>

          <!-- Potentials on edges -->
          <text x="150" y="45" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">U(S,V)</text>
          <text x="64" y="122" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">F(T,V)</text>
          <text x="236" y="122" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">H(S,p)</text>
          <text x="150" y="203" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">G(T,p)</text>

          <!-- Right guide -->
          <line x1="274" y1="36" x2="274" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
          <text x="376" y="54" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">よく使う関係式</text>
          <text x="290" y="82" fill="#e2e8f0" font-size="10.2">dU = TdS − pdV</text>
          <text x="290" y="106" fill="#e2e8f0" font-size="10.2">dF = −SdT − pdV</text>
          <text x="290" y="132" fill="#f5e3bc" font-size="10">Maxwell（F より）:</text>
          <text x="290" y="152" fill="#99f6e4" font-size="10.2">(∂S/∂V)_T = (∂p/∂T)_V</text>
          <text x="290" y="180" fill="#f5e3bc" font-size="10">対角線向きで符号 ± 決定</text>
          <text x="290" y="198" fill="#cbd5e1" font-size="9.5">S→T (+), V→−p (−) が基本</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：F(T,V) の完全微分性からマクスウェルの関係式を出す',
          detail:
            'ヘルムホルツの自由エネルギー $F = U - TS$ を全微分すると $dF = dU - TdS - SdT = -SdT - pdV$。したがって $S = -\\left(\\frac{\\partial F}{\\partial T}\\right)_V$, $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_T$。2階偏微分の順序交換 $\\frac{\\partial^2 F}{\\partial V\\partial T} = \\frac{\\partial^2 F}{\\partial T\\partial V}$ より、**$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$** が得られる。',
        },
        {
          step: 'ステップ 2：dU = TdS − pdV を T 一定で V で偏微分する',
          detail:
            '$U(T,V)$ として $dS = \\left(\\frac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\frac{\\partial S}{\\partial V}\\right)_T dV$ を $dU = TdS - pdV$ へ代入し、$dV$ の係数を比較（または $T$ 一定で $V$ 偏微分）すると、$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p$。ここにステップ1のマクスウェルの関係式を代入して **$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$** が証明される。',
        },
        {
          step: 'ステップ 3：C_p − C_V の証明へつなげる（レポート問1(ii)）',
          detail:
            '$d\'Q = dU + pdV = \\left(\\frac{\\partial U}{\\partial T}\\right)_V dT + \\left[\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$。圧力一定のとき $T$ で微分すると $C_p = C_V + \\left[\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p\\right]\\left(\\frac{\\partial V}{\\partial T}\\right)_p$。ステップ2の $\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V$ を代入すると **$C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$** を得る。',
        },
      ],
      modelAnswer:
        '$F = U - TS$ より $dF = -SdT - pdV$。完全微分の条件 $\\frac{\\partial^2 F}{\\partial V\\partial T} = \\frac{\\partial^2 F}{\\partial T\\partial V}$ からマクスウェルの関係式 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ が成り立つ。$dU = TdS - pdV$ より $T$ 一定のもと $V$ で偏微分すると $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$。理想気体（$pV=nRT$）では $\\left(\\frac{\\partial p}{\\partial T}\\right)_V = \\frac{nR}{V} = \\frac{p}{T}$ より $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = 0$ となり、$U$ は $T$ のみの関数となる。',
    },
    {
      id: 'canonical-z',
      badge: '◎ 導出対策 ②（過去問 大問3 / レポート問2・5 / 第7回）',
      title: '② カノニカル分配関数 $Z$ から $\\langle E \\rangle, F, p, S, C_V$ とゆらぎの導出',
      situation:
        '温度 $T$ の熱浴と接する系（粒子数 $N$・体積 $V$ 一定）の分配関数 $Z = \\sum_j g_j e^{-\\beta E_j}$（$\\beta = \\frac{1}{k_B T}$）を出発点に、平均エネルギー $\\langle E \\rangle$、ヘルムホルツの自由エネルギー $F$、圧力 $p$、エントロピー $S$、定積比熱 $C_V$ とエネルギー分散 $\\langle E^2 \\rangle - \\langle E \\rangle^2$ を導く。',
      svg: `
        <svg viewBox="0 0 480 220" class="diagram-svg" role="img" aria-label="カノニカル分配関数ZからlnZを経て各熱力学量E,F,p,S,Cvへつながる関係図">
          <defs>
            <pattern id="e2Grid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="220" rx="10" fill="url(#e2Grid2)" />
          <text x="240" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">分配関数 Z から全熱力学量への一本道</text>

          <!-- Center node Z -->
          <rect x="28" y="84" width="110" height="54" rx="10" fill="rgba(147,197,253,0.16)" stroke="#93c5fd" stroke-width="1.8" />
          <text x="83" y="106" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">Z = Σ g_j e^(−βE_j)</text>
          <text x="83" y="124" text-anchor="middle" fill="#bae6fd" font-size="9.5">β = 1 / (k_B T)</text>

          <!-- Arrows to E and F -->
          <line x1="138" y1="98" x2="196" y2="66" stroke="#e5c88e" stroke-width="1.6" />
          <polygon points="200,64 191,64 195,71" fill="#e5c88e" />
          <line x1="138" y1="124" x2="196" y2="152" stroke="#99f6e4" stroke-width="1.6" />
          <polygon points="200,154 195,147 191,154" fill="#99f6e4" />

          <!-- E box -->
          <rect x="200" y="42" width="128" height="44" rx="8" fill="rgba(229,200,142,0.12)" stroke="#e5c88e" stroke-width="1.5" />
          <text x="264" y="61" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">⟨E⟩ = −∂(ln Z)/∂β</text>
          <text x="264" y="77" text-anchor="middle" fill="#cbd5e1" font-size="9.2">V, N 一定</text>

          <!-- F box -->
          <rect x="200" y="132" width="128" height="44" rx="8" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.5" />
          <text x="264" y="151" text-anchor="middle" fill="#ccfbf1" font-size="11" font-weight="600">F = −k_B T ln Z</text>
          <text x="264" y="167" text-anchor="middle" fill="#cbd5e1" font-size="9.2">独立変数 (T, V, N)</text>

          <!-- Arrows right -->
          <line x1="328" y1="64" x2="354" y2="64" stroke="#e5c88e" stroke-width="1.5" />
          <polygon points="358,64 351,60 351,68" fill="#e5c88e" />
          <line x1="328" y1="146" x2="354" y2="128" stroke="#99f6e4" stroke-width="1.5" />
          <polygon points="358,125 350,126 355,133" fill="#99f6e4" />
          <line x1="328" y1="162" x2="354" y2="180" stroke="#99f6e4" stroke-width="1.5" />
          <polygon points="358,183 355,175 350,182" fill="#99f6e4" />

          <!-- Cv, p, S boxes -->
          <rect x="358" y="42" width="106" height="44" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(229,200,142,0.5)" stroke-width="1.2" />
          <text x="411" y="61" text-anchor="middle" fill="#fde68a" font-size="10.2" font-weight="600">C_V = −k_Bβ² ∂⟨E⟩/∂β</text>
          <text x="411" y="76" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= k_Bβ²(⟨E²⟩−⟨E⟩²)</text>

          <rect x="358" y="102" width="106" height="40" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(153,246,228,0.5)" stroke-width="1.2" />
          <text x="411" y="120" text-anchor="middle" fill="#ccfbf1" font-size="10.2" font-weight="600">p = −(∂F/∂V)_T,N</text>
          <text x="411" y="134" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= k_B T (∂lnZ/∂V)_T,N</text>

          <rect x="358" y="158" width="106" height="40" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(147,197,253,0.5)" stroke-width="1.2" />
          <text x="411" y="176" text-anchor="middle" fill="#bae6fd" font-size="10.2" font-weight="600">S = −(∂F/∂T)_V,N</text>
          <text x="411" y="190" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= (⟨E⟩ − F) / T</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：平均エネルギー ⟨E⟩ = −∂(ln Z)/∂β の証明',
          detail:
            '状態 $j$ の出現確率は $p_j = \\frac{e^{-\\beta E_j}}{Z}$ なので平均エネルギーは $\\langle E \\rangle = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j}$。一方 $-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\frac{\\partial}{\\partial \\beta}\\sum_j e^{-\\beta E_j} = -\\frac{1}{Z}\\sum_j (-E_j)e^{-\\beta E_j} = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j} = \\langle E \\rangle$ となり一致する（縮退度 $g_j$ があっても同じ）。',
        },
        {
          step: 'ステップ 2：F = −k_B T ln Z と圧力 p = k_B T (∂ln Z/∂V)_{N,T} の導出',
          detail:
            '$\\frac{d\\beta}{dT} = -\\frac{1}{k_B T^2}$ より $\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta} = k_B T^2 \\frac{\\partial \\ln Z}{\\partial T}$。ギブス-ヘルムホルツの式 $E = -T^2 \\left(\\frac{\\partial(F/T)}{\\partial T}\\right)_V$ と比較して **$F = -k_B T \\ln Z$** が得られる。これを $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ に代入すると **$p = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$** が示される。',
        },
        {
          step: 'ステップ 3：比熱 C_V とエネルギーのゆらぎ（分散）',
          detail:
            '$C_V = \\left(\\frac{\\partial \\langle E \\rangle}{\\partial T}\\right)_V = -k_B\\beta^2 \\left(\\frac{\\partial \\langle E \\rangle}{\\partial \\beta}\\right)_V$。$\langle E \\rangle = \\frac{\\sum E_j e^{-\\beta E_j}}{Z}$ を商の微分で $\\beta$ 微分すると **$C_V = k_B \\beta^2 (\\langle E^2 \\rangle - \\langle E \\rangle^2)$** が導かれる。',
        },
      ],
      modelAnswer:
        '分配関数 $Z = \\sum_j e^{-\\beta E_j}$ に対し、対数微分 $-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\sum_j (-E_j e^{-\\beta E_j}) = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j} = \\langle E \\rangle$ が成り立つ。また $F = -k_B T \\ln Z$ より $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T} = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$、$S = -\\left(\\frac{\\partial F}{\\partial T}\\right)_{N,V}$、$C_V = -k_B\\beta^2\\left(\\frac{\\partial \\langle E \\rangle}{\\partial \\beta}\\right)_V = k_B\\beta^2(\\langle E^2 \\rangle - \\langle E \\rangle^2)$ となる。',
    },
    {
      id: 'solid-heat',
      badge: '◎ 導出対策 ③（過去問 大問1(3) / レポート問3 / 第9回）',
      title: '③ 固体の格子振動比熱：アインシュタインモデル vs デバイの $T^3$ 則',
      situation:
        '$N$ 個の原子からなる固体を $3N$ 個の基準振動モードとして扱い、アインシュタインモデル（単一角振動数 $\\omega_E$）とデバイモデル（弾性連続体・状態密度 $g(\\omega) \\propto \\omega^2$・カットオフ $\\omega_D$）の低温比熱の違いを明確に説明する。',
      svg: `
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="デバイモデルとアインシュタインモデルの状態密度g(ω)と比熱Cv(T)の比較図">
          <defs>
            <pattern id="e2Grid3" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#e2Grid3)" />

          <!-- Left: g(ω) -->
          <text x="122" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">状態密度 g(ω)</text>
          <line x1="36" y1="168" x2="212" y2="168" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="36" y1="168" x2="36" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <text x="216" y="172" fill="#e2e8f0" font-size="10.5">ω</text>
          <text x="24" y="48" fill="#e2e8f0" font-size="10">g</text>
          <!-- Debye parabola -->
          <path d="M 36 168 Q 108 164 156 58 L 156 168" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="2" />
          <text x="156" y="183" text-anchor="middle" fill="#99f6e4" font-size="9.5">ω_D</text>
          <text x="92" y="118" fill="#99f6e4" font-size="9.5">∝ ω² (Debye)</text>
          <!-- Einstein delta peak -->
          <line x1="122" y1="168" x2="122" y2="52" stroke="#e5c88e" stroke-width="2.2" />
          <polygon points="122,47 118,55 126,55" fill="#e5c88e" />
          <text x="122" y="183" text-anchor="middle" fill="#f5e3bc" font-size="9.5">ω_E</text>
          <text x="124" y="44" text-anchor="middle" fill="#f5e3bc" font-size="8.6">3N δ(ω−ω_E)</text>

          <line x1="242" y1="24" x2="242" y2="196" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Cv(T) -->
          <text x="362" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">定積比熱 C_V(T)</text>
          <line x1="276" y1="168" x2="454" y2="168" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="168" x2="276" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="68" x2="450" y2="68" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="4 3" />
          <text x="262" y="72" text-anchor="end" fill="#e2e8f0" font-size="9">3R</text>
          <text x="458" y="172" fill="#e2e8f0" font-size="10.5">T</text>
          <!-- Debye curve -->
          <path d="M 276 168 C 304 166, 326 112, 360 84 C 390 71, 420 69, 450 68" fill="none" stroke="#99f6e4" stroke-width="2" />
          <!-- Einstein curve (drops faster) -->
          <path d="M 276 168 C 314 168, 336 124, 370 92 C 398 74, 424 70, 450 68" fill="none" stroke="#e5c88e" stroke-width="1.8" stroke-dasharray="5 3" />
          <text x="330" y="110" fill="#99f6e4" font-size="9.2">Debye (∝ T³)</text>
          <text x="366" y="140" fill="#f5e3bc" font-size="9">Einstein (指数減衰)</text>
          <text x="362" y="192" text-anchor="middle" fill="#cbd5e1" font-size="9.2">高温極限は両モデルとも 3Nk_B = 3R（デュロン・プティ則）</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：アインシュタインモデルの比熱と限界',
          detail:
            '全 $3N$ 個の調和振動子が同じ角振動数 $\\omega_E$ をもつと仮定し、$\\Theta_E = \\frac{\\hbar\\omega_E}{k_B}$ とおくと $C_V = 3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2 \\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T}-1)^2}$。高温（$T \\gg \\Theta_E$）では **$3Nk_B = 3R$（デュロン・プティの法則）** に一致するが、低温（$T \\ll \\Theta_E$）では $\\left(\\frac{\\Theta_E}{T}\\right)^2 e^{-\\Theta_E/T}$ と**実際より急激に 0 に近づきすぎる**。',
        },
        {
          step: 'ステップ 2：デバイモデルの状態密度 g(ω) とカットオフ ω_D',
          detail:
            '固体を連続弾性体（1縦波＋2横波＝3モード、分散関係 $\\omega = ck$）とみなすと、周期的境界条件から $g(\\omega)d\\omega = 3 \\times \\frac{V}{2\\pi^2 c^3}\\omega^2 d\\omega$。全自由度 $\\int_0^{\\omega_D} g(\\omega)d\\omega = 3N$ の条件よりカットオフ振動数 $\\omega_D = \\left(\\frac{6\\pi^2 c^3 N}{V}\\right)^{1/3}$ と $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\,(\\omega \\le \\omega_D)$ が決まる。',
        },
        {
          step: 'ステップ 3：デバイ温度 Θ_D と低温の T³ 則',
          detail:
            '$x = \\beta\\hbar\\omega_D = \\frac{\\Theta_D}{T}$、デバイ関数 $D(x) = \\frac{3}{x^3}\\int_0^x \\frac{t^3}{e^t - 1}dt$ を用いると $C_V = 3Nk_B\\left[4D(x) - \\frac{3x}{e^x - 1}\\right]$。低温（$x \\gg 1$）では積分上限を $\\infty$ とでき、$\\int_0^\\infty \\frac{t^3}{e^t - 1}dt = \\Gamma(4)\\zeta(4) = 6\\times\\frac{\\pi^4}{90} = \\frac{\\pi^4}{15}$ より $D(x) \\approx \\frac{\\pi^4}{5x^3}$。よって **$C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$（デバイの $T^3$ 則）** となり実験とよく一致する。',
        },
      ],
      modelAnswer:
        'アインシュタインモデルは単一振動数 $\\omega_E$ を仮定するため低温で $C_V \\propto (\\Theta_E/T)^2 e^{-\\Theta_E/T}$ と急減しすぎた。デバイモデルでは縦波1＋横波2の弾性波状態密度 $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\,(\\omega \\le \\omega_D)$ を導入する。低温 $T \\ll \\Theta_D$ では $x = \\Theta_D/T \\gg 1$ で $D(x) \\approx \\frac{\\pi^4}{5x^3}$ となるため、$C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3$ と **$T^3$ に比例**する（高温極限では $3Nk_B = 3R$）。',
    },
    {
      id: 'fermi-gas',
      badge: '◎ 導出対策 ④（第13回 §6.2 重点・フェルミ縮退）',
      title: '④ 理想フェルミ気体の低温電子比熱 $C_V = \\gamma T$ とフェルミ縮退',
      situation:
        '1価金属（Na, K など）中の自由電子を理想フェルミ気体として扱い、絶対零度でのフェルミエネルギー $\\mu_0$・フェルミ波数 $k_F$ の導出から、ゾンマーフェルト展開を用いて低温で電子比熱が温度 $T$ に比例（$C_V = \\gamma T$）することを示す。',
      svg: `
        <svg viewBox="0 0 480 210" class="diagram-svg" role="img" aria-label="絶対零度と有限温度のフェルミ分布f(ε)およびD(ε)f(ε)のk_B T幅励起図">
          <defs>
            <pattern id="e2Grid4" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="210" rx="10" fill="url(#e2Grid4)" />

          <!-- Left: f(ε) -->
          <text x="122" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">フェルミ分布関数 f(ε)</text>
          <line x1="36" y1="164" x2="212" y2="164" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="36" y1="164" x2="36" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <text x="26" y="64" text-anchor="end" fill="#e2e8f0" font-size="9.5">1</text>
          <text x="26" y="168" text-anchor="end" fill="#e2e8f0" font-size="9.5">0</text>
          <text x="216" y="168" fill="#e2e8f0" font-size="10">ε</text>
          <!-- T=0 step -->
          <path d="M 36 60 L 128 60 L 128 164 L 204 164" fill="none" stroke="#93c5fd" stroke-width="2" />
          <!-- T>0 smooth -->
          <path d="M 36 60 L 96 60 C 118 60, 120 112, 128 112 C 136 112, 138 164, 160 164 L 204 164" fill="none" stroke="#e5c88e" stroke-width="2" />
          <text x="128" y="180" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₀ (ε_F)</text>
          <line x1="110" y1="50" x2="146" y2="50" stroke="#e5c88e" stroke-width="1.2" />
          <text x="128" y="43" text-anchor="middle" fill="#f5e3bc" font-size="9">幅 ~k_B T</text>
          <text x="72" y="80" fill="#93c5fd" font-size="9">T = 0K</text>
          <text x="172" y="96" fill="#f5e3bc" font-size="9">T &gt; 0</text>

          <line x1="242" y1="24" x2="242" y2="192" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: D(ε)f(ε) -->
          <text x="362" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">占有状態数 D(ε)f(ε)</text>
          <line x1="276" y1="164" x2="454" y2="164" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="164" x2="276" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <!-- sqrt(ε) dashed -->
          <path d="M 276 164 Q 320 92 438 56" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- filled area up to μ0 -->
          <path d="M 276 164 Q 320 100 370 79 L 370 164 Z" fill="rgba(147,197,253,0.14)" stroke="#93c5fd" stroke-width="1.6" />
          <!-- excited tail -->
          <path d="M 352 86 C 366 86, 372 128, 396 164" fill="none" stroke="#99f6e4" stroke-width="2" />
          <text x="370" y="180" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₀</text>
          <text x="415" y="128" text-anchor="middle" fill="#99f6e4" font-size="9">励起電子数</text>
          <text x="415" y="142" text-anchor="middle" fill="#99f6e4" font-size="8.8">~ N(k_B T / μ₀)</text>
          <text x="362" y="198" text-anchor="middle" fill="#cbd5e1" font-size="9">ΔE ~ N(k_B T/μ₀)×k_B T ∝ T² → C_V ∝ T</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：状態密度 D(ε) と絶対零度の μ₀, E₀',
          detail:
            'スピン縮退度 $g=2$ の3次元自由電子の状態密度は $D(\\varepsilon) = 2\\pi g V\\left(\\frac{2m}{h^2}\\right)^{3/2}\\sqrt{\\varepsilon} = A\\varepsilon^{1/2}$。$T=0$ では $0 \\le \\varepsilon \\le \\mu_0$ が完全に埋まるので、$N = \\int_0^{\\mu_0} D(\\varepsilon)d\\varepsilon = \\frac{2}{3}A\\mu_0^{3/2}$、$E_0 = \\int_0^{\\mu_0} \\varepsilon D(\\varepsilon)d\\varepsilon = \\frac{2}{5}A\\mu_0^{5/2}$。これより **$D(\\mu_0) = \\frac{3N}{2\\mu_0}$** および **$E_0 = \\frac{3}{5}N\\mu_0$** を得る。',
        },
        {
          step: 'ステップ 2：ゾンマーフェルト展開で全エネルギー E(T) を求める',
          detail:
            '$T \\ll T_F$ の展開式 $\\int_0^\\infty g(\\varepsilon)f(\\varepsilon)d\\varepsilon \\approx \\int_0^\\mu g(\\varepsilon)d\\varepsilon + \\frac{\\pi^2}{6}(k_B T)^2 g\'(\\mu)$ を $g=D$ と $g=\\varepsilon D$ にそれぞれ適用する。粒子数保存より $(\\mu - \\mu_0)D(\\mu_0) + \\frac{\\pi^2}{6}(k_B T)^2 D\'(\\mu_0) = 0$。これを $E$ の式へ代入すると $D\'(\\mu_0)$ の項が相殺し、**$E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$** が得られる。',
        },
        {
          step: 'ステップ 3：温度微分から C_V = γT と定性的な物理解釈',
          detail:
            '$E$ を $T$ で微分すると **$C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$**。また $\\gamma = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$。**定性的な理由**：パウリの原理のため、$\\mu_0$ より深い電子は熱励起できず、フェルミ面付近の $k_B T$ 幅にある電子（全粒子の $\\frac{k_B T}{\\mu_0}$ 程度）だけが $k_B T$ のエネルギーを得るため、$\\Delta E \\propto T^2 \\implies C_V \\propto T$ となる（**フェルミ縮退**）。',
        },
      ],
      modelAnswer:
        '3次元自由電子の状態密度は $D(\\varepsilon) = A\\sqrt{\\varepsilon}$ で、$T=0$ において $D(\\mu_0) = \\frac{3N}{2\\mu_0}$、$E_0 = \\frac{3}{5}N\\mu_0$ が成り立つ。$T \\ll T_F$ でゾンマーフェルト展開を $N$ と $E$ に適用して $\\mu - \\mu_0$ の項を消去すると $E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$ となる。これを $T$ で微分すれば $C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$ と絶対温度に比例する。なお化学ポテンシャルは $\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$ とわずかに減少する。',
    },
  ],

  // 単元別・授業レジュメ詳細解説（第1回〜第13回：全7章）
  units: [
    {
      id: 'unit-thermo',
      chapter: 'CHAPTER 01 · 第1回〜第2回（教科書 第1章）',
      category: 'explanation',
      defaultOpen: true,
      title: '熱力学の復習・ポテンシャル・マクスウェルの関係式・相転移',
      summary:
        '状態量（示量性/示強性）、理想気体の分子運動論、熱力学第1・第2法則、4つの熱力学ポテンシャル（U, H, F, G）、マクスウェルの関係式、化学ポテンシャル、相転移を整理。',
      blocks: [
        {
          heading: '1. 状態量・分子運動論・熱力学第1法則（第1回）',
          body: '物質の性質を巨視的変数で記述するのが**熱力学**、原子・分子（$1\\text{ mol} = N_A = 6.02\\times 10^{23}$ 個）の微視的運動から統計的に導くのが**統計力学**である。<br/>・**示量性変数**（物質量に比例）：$V, U, S, H, N$ ／ **示強性変数**（量に依存しない）：$T, p, \\mu$。<br/>・**ギブスの相律**：自由度 $f = c - P + 2$（$c$: 成分数, $P$: 相の数）。水の三重点（0.01℃, 611 Pa）は $f = 1 - 3 + 2 = 0$。<br/>・**ベルヌーイの式と等分配**：分子衝突による圧力から $pV = \\frac{1}{3}Nm\\overline{v^2} = \\frac{2}{3}E$。理想気体 $pV = nRT = Nk_B T$（$k_B = \\frac{R}{N_A} = 1.381\\times 10^{-23}\\text{ J/K}$）と比較して $\\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$、熱速度 $v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$（酸素は室温で約 $480\\text{ m/s}$）。<br/>・**完全微分と第1法則**：状態量の微小変化は完全微分（$\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$ で経路非依存）。仕事・熱量は状態量でないため不完全微分 $d\'W, d\'Q$ と書く。$dU = d\'Q - pdV$。',
          formula: '$$C_p - C_V = nR\\;\\text{（マイヤーの関係式）}, \\quad pV^\\gamma = \\text{const.},\\; TV^{\\gamma-1} = \\text{const.}\\;\\left(\\gamma = \\frac{C_p}{C_V}\\right)$$',
        },
        {
          heading: '2. カルノーサイクル・エントロピー・熱力学第2法則（第1回）',
          body: '可逆なカルノーサイクルでは等温過程の熱量比が $\\frac{Q_2}{Q_1} = -\\frac{T_2}{T_1}$ となり、**クラウジウスの式** $\\oint \\frac{d\'Q}{T} = 0$ が成り立つ。これは不完全微分 $d\'Q$ に積分因子 $\\frac{1}{T}$ を掛けると状態量**エントロピー $S$**（$dS = \\frac{d\'Q}{T}$）になることを意味する。<br/>不可逆過程を含めると**クラウジウスの不等式** $\\oint \\frac{d\'Q}{T} \\le 0$（微小変化 $d\'Q \\le TdS$）となり、孤立・断熱系（$d\'Q = 0$）では **$dS \\ge 0$（エントロピー増大の法則）** が導かれる。',
          formula: '$$dU = TdS - pdV, \\quad C_V = T\\left(\\frac{\\partial S}{\\partial T}\\right)_V, \\quad C_p = T\\left(\\frac{\\partial S}{\\partial T}\\right)_p$$',
        },
        {
          heading: '3. 4つの熱力学ポテンシャルとマクスウェルの関係式（第2回）',
          body: 'ルジャンドル変換により、実験で制御しやすい独立変数に応じた4つのポテンシャルを定義する。いずれも完全微分であるため、2階偏微分の順序交換から**マクスウェルの関係式4式**が導かれる。また**ギブス-ヘルムホルツの式** $U = F - T\\left(\\frac{\\partial F}{\\partial T}\\right)_V = -T^2\\left(\\frac{\\partial(F/T)}{\\partial T}\\right)_V$ はカノニカル分布の接続に直結する超重要式である。',
          table: {
            headers: ['ポテンシャル', '定義・自然な変数', '全微分（粒子数一定）', 'マクスウェルの関係式'],
            rows: [
              ['内部エネルギー $U$', '$U(S, V)$', '$dU = TdS - pdV$', '$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial p}{\\partial S}\\right)_V$'],
              ['エンタルピー $H$', '$H = U + pV,\\; H(S, p)$', '$dH = TdS + Vdp$', '$\\left(\\frac{\\partial T}{\\partial p}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_p$'],
              ['ヘルムホルツ $F$', '$F = U - TS,\\; F(T, V)$', '$dF = -SdT - pdV$', '$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$'],
              ['ギブス $G$', '$G = U - TS + pV,\\; G(T, p)$', '$dG = -SdT + Vdp$', '$\\left(\\frac{\\partial S}{\\partial p}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_p$'],
            ],
          },
        },
        {
          heading: '4. 化学ポテンシャル・変化の方向・相転移（第2回）',
          body: '粒子数 $N_i$ が変化する開放系では $dU = TdS - pdV + \\sum_i \\mu_i dN_i$ と拡張される。**化学ポテンシャル** $\\mu_i = \\left(\\frac{\\partial U}{\\partial N_i}\\right)_{S,V} = -T\\left(\\frac{\\partial S}{\\partial N_i}\\right)_{U,V} = \\left(\\frac{\\partial H}{\\partial N_i}\\right)_{S,p} = \\left(\\frac{\\partial F}{\\partial N_i}\\right)_{T,V} = \\left(\\frac{\\partial G}{\\partial N_i}\\right)_{T,p}$。<br/>・**オイラーの同次関係式**：$G(T,p,N_1,\\dots) = \\sum_i N_i \\mu_i$。<br/>・**変化の進む方向**：孤立系で $dS \\gt 0$、**等温・定積で $dF \\lt 0$**（$F$ 極小）、**等温・定圧で $dG \\lt 0$**（$G$ 極小）。<br/>・**相転移**：相転移点では $G$ の傾き $-S = \\left(\\frac{\\partial G}{\\partial T}\\right)_p$ や $V = \\left(\\frac{\\partial G}{\\partial p}\\right)_T$ が不連続に変化する（潜熱 $\\Delta Q = T\\Delta S$）。',
        },
      ],
    },
    {
      id: 'unit-maxwell-dist',
      chapter: 'CHAPTER 02 · 第2回後半〜第3回（教科書 §2.1）',
      category: 'explanation',
      title: 'マクスウェル-ボルツマン速度・エネルギー分布とエネルギーゆらぎ',
      summary:
        '速度分布関数、ガウス積分、ガンマ関数を用いたエネルギー分布への変換、エネルギー等分配則の再確認、1粒子エネルギーの分散と比熱の関係を整理。',
      blocks: [
        {
          heading: '1. 速度分布関数とガウス積分（第2回後半）',
          body: '理想気体の速度空間 $(v_x, v_y, v_z)$ における粒子数密度は、規格化条件 $\\iiint f\\,dv_x dv_y dv_z = N$ とガウス積分 $\\int_{-\\infty}^{\\infty} e^{-ax^2}dx = \\sqrt{\\frac{\\pi}{a}}$ より定まる。また $a$ 微分で $\\int_{-\\infty}^{\\infty} x^2 e^{-ax^2}dx = \\frac{1}{2a}\\sqrt{\\frac{\\pi}{a}}$ を得て、$\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\frac{k_B T}{m} \\implies \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$（エネルギー等分配則）。',
          formula: '$$f(v_x, v_y, v_z) = N\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2}\\exp\\left[-\\frac{m(v_x^2+v_y^2+v_z^2)}{2k_B T}\\right]$$',
        },
        {
          heading: '2. エネルギー分布関数とガンマ関数（第3回）',
          body: '運動エネルギー $\\varepsilon = \\frac{1}{2}mv^2$ へ変数変換すると $4\\pi v^2 dv = \\frac{4\\sqrt{2}\\pi\\sqrt{\\varepsilon}}{m^{3/2}}d\\varepsilon$ より、エネルギー分布は $G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon = D\\sqrt{\\varepsilon}e^{-\\varepsilon/(k_B T)}d\\varepsilon$ となる。<br/>**ガンマ関数** $\\Gamma(s) = \\int_0^\\infty x^{s-1}e^{-x}dx$ の性質（$\\Gamma(s+1)=s\\Gamma(s)$, $\\Gamma(n)=(n-1)!$, $\\Gamma(\\frac{1}{2})=\\sqrt{\\pi}$, $\\Gamma(\\frac{3}{2})=\\frac{\\sqrt{\\pi}}{2}$, $\\Gamma(\\frac{5}{2})=\\frac{3\\sqrt{\\pi}}{4}$）を用いて規格化定数 $D = \\frac{2}{\\sqrt{\\pi}(k_B T)^{3/2}}N$ と平均値 $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ を得る。',
        },
        {
          heading: '3. 1粒子エネルギーのゆらぎ（分散）と比熱（第3回）',
          body: '$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ を計算すると、分散は $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また平均エネルギー $\\langle \\varepsilon \\rangle = \\frac{\\int \\varepsilon G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}{\\int G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}$ を $T$ で微分すると、**1粒子あたり比熱がエネルギー分散に比例する**一般関係式が導かれる。',
          formula: '$$c_V = \\frac{d\\langle \\varepsilon \\rangle}{dT} = \\frac{1}{k_B T^2}\\left(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2\\right) = \\frac{3}{2}k_B$$',
        },
      ],
    },
    {
      id: 'unit-principles',
      chapter: 'CHAPTER 03 · 第4回〜第6回（教科書 §2.2〜§2.5）',
      category: 'explanation',
      title: '等確率の原理・熱力学的重率・スターリングの公式・ギブスの定理',
      summary:
        '位相空間（μ・Γ空間）、等確率の原理とエルゴード仮説、状態数・熱力学的重率（量子調和振動子・古典理想気体）、スターリングの公式、エントロピー、結合系の熱平衡とギブスの定理。',
      blocks: [
        {
          heading: '1. 位相空間・等確率の原理・エルゴード仮説（第4回）',
          body: '一般座標 $q_j$ と共役運動量 $p_j$ を軸にとる空間を**位相空間**という（1粒子3次元は6次元の **$\\mu$ 空間**、$N$ 粒子全体は $6N$ 次元の **$\\Gamma$ 空間**）。$N$ 粒子系の全状態は $\\Gamma$ 空間内の1つの**代表点**で表される。<br/>・**等確率の原理**：孤立系（全エネルギー $E$ 一定）の熱平衡では、$E$ と $E+dE$ に囲まれた領域内の実現可能な**すべての微視状態が等しい出現確率を持つ**。<br/>・**エルゴード仮説**：熱平衡状態での物理量観測値の**長時間平均**は、位相空間上の母集団に対する**位相平均**に等しい。',
        },
        {
          heading: '2. 状態数 Ω(E) と熱力学的重率 W(E)（第4回〜第5回）',
          body: 'エネルギー $0 \\sim E$ の微視状態総数を $\\Omega(E)$ とすると、幅 $\\Delta E$ の微視状態数（**熱力学的重率**）は $W(E) = \\frac{d\\Omega(E)}{dE}\\Delta E$（$\\frac{d\\Omega}{dE}$ は状態密度）。<br/>・**量子調和振動子**（$N$ 個、エネルギー $E = M\\hbar\\omega$、ゼロ点エネルギー無視）：重複組合せ（$M$ 個の量子を $N-1$ 個の仕切りで分ける）より $W_N(M) = \\frac{(M+N-1)!}{M!(N-1)!}$。<br/>・**古典理想気体**（$N$ 粒子・体積 $V$）：不確定性原理 $\\Delta q \\cdot \\Delta p \\sim h$ より $6N$ 次元位相空間体積を $h^{3N}$ で割る。単位 $n$ 次元球体積 $C_n = \\frac{\\pi^{n/2}}{\\Gamma(n/2+1)}$ を使うと、$W(E) = \\frac{V^N}{N!}\\left(\\frac{2\\pi m}{h^2}\\right)^{3N/2}\\frac{1}{\\Gamma(3N/2)}E^{3N/2 - 1}\\Delta E$（**不可区別性のため $N!$ で割る**のが示量性の鍵！）。',
        },
        {
          heading: '3. スターリングの公式とボルツマンの関係式（第6回）',
          body: '$N \\gg 1$ で $\\ln N! \\approx N(\\ln N - 1) + \\frac{1}{2}\\ln(2\\pi N)$（本講義では主に **$\\ln N! \\approx N(\\ln N - 1)$**）。**ボルツマンの関係式 $S = k_B \\ln W(E)$** に適用すると：<br/>・**量子調和振動子**：$S = k_B N\\left[\\frac{E}{N\\hbar\\omega}\\ln\\left(1+\\frac{N\\hbar\\omega}{E}\\right) + \\ln\\left(1+\\frac{E}{N\\hbar\\omega}\\right)\\right]$。$\\frac{1}{T} = \\frac{\\partial S}{\\partial E}$ から（ゼロ点含む）$E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\hbar\\omega/(k_B T)}-1}\\right)$。<br/>・**古典理想気体（ザックール-テトローデ式）**：$S = k_B N\\left[\\ln\\frac{V}{N} + \\frac{3}{2}\\ln\\left(\\frac{4\\pi m E}{3h^2 N}\\right) + \\frac{5}{2}\\right]$。$N!$ で割ったことで $S$ が $N$ に比例する示量量になる。',
        },
        {
          heading: '4. 結合系の熱平衡条件とギブスの定理（第6回）',
          body: '熱接触した2系（全エネルギー $E = E_1 + E_2$ 一定）の合成状態数 $W_{1+2}(E) = \\sum_{E_2} W_1(E-E_2)W_2(E_2)$ が最大となる条件 $\\frac{\\partial S_1}{\\partial E_1} = \\frac{\\partial S_2}{\\partial E_2}$ が熱平衡条件（温度の定義 $\\frac{1}{T} \\equiv \\frac{\\partial S}{\\partial E}$）を与える。<br/>系2が巨大な熱浴（$E_1 \\ll E_2$）のとき、系1がエネルギー $E_1$ をとる確率は **$P(E_1) \\propto W_1(E_1)e^{-E_1/(k_B T)}$（ギブスの定理・ボルツマン因子）** となる。',
        },
      ],
    },
    {
      id: 'unit-ensembles',
      chapter: 'CHAPTER 04 · 第7回〜第8回（教科書 第3章）',
      category: 'explanation',
      defaultOpen: true,
      title: '3つの統計集団（小正準・正準・大正準集団）とゆらぎ',
      summary:
        '孤立系・閉鎖系（熱浴接触）・開放系（熱・粒子浴接触）に対応する3大アンサンブルの出現確率、分配関数・大分配関数、熱力学ポテンシャル、エネルギー＆粒子数ゆらぎを完全比較。',
      blocks: [
        {
          heading: '1. 3大統計集団（アンサンブル）の完全比較表（第7回〜第8回）',
          body: '同じマクロ条件を満たす $M$ 個のコピーを用意し、ラグランジュの未定係数法で状態数 $W$ の対数を最大化することで、3つの分布が統一的に導かれる。',
          table: {
            headers: ['統計集団（アンサンブル）', '固定変数 / 交換量', '確率重み / 分配関数', '直結する熱力学量・ゆらぎ'],
            rows: [
              [
                '**小正準集団**<br/>（ミクロカノニカル）',
                '$(E, V, N)$ 一定<br/>孤立系（交換なし）',
                '等確率 $P = \\frac{1}{W(E)}$<br/>$n_j^* = \\frac{N}{Z_1}\\Delta_j e^{-\\beta \\varepsilon_j}$',
                '$S = k_B \\ln W(E)$<br/>$\\frac{1}{T} = \\frac{\\partial S}{\\partial E} = k_B\\beta$',
              ],
              [
                '**正準集団**<br/>（カノニカル）',
                '$(T, V, N)$ 一定<br/>エネルギー交換可',
                '$p(E_j) = \\frac{g_j e^{-\\beta E_j}}{Z}$<br/>$Z = \\sum_j g_j e^{-\\beta E_j}$',
                '$F = -k_B T\\ln Z$, $\\langle E \\rangle = -\\partial_\\beta \\ln Z$<br/>$C_V = k_B\\beta^2(\\langle E^2 \\rangle - \\langle E \\rangle^2)$',
              ],
              [
                '**大正準集団**<br/>（グランドカノニカル）',
                '$(T, V, \\mu)$ 一定<br/>エネルギー・粒子交換可',
                '$p(N_i, E_{ij}) = \\frac{g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}}{Z_G}$<br/>$Z_G = \\sum_{i,j} g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}$',
                '$\\Omega = -pV = -k_B T\\ln Z_G$<br/>$\\langle N \\rangle = k_B T(\\partial_\\mu \\ln Z_G)_{V,T}$<br/>$(\\partial_\\mu \\langle N \\rangle)_{V,T} = \\beta(\\langle N^2 \\rangle - \\langle N \\rangle^2)$',
              ],
            ],
          },
        },
        {
          heading: '2. 状態和の分離と量子調和振動子（第7回）',
          body: '系が相互作用しない $N$ 個の同等な部分系からなるとき、全分配関数は $Z = Z_1^N$ と積に分解できる。角振動数 $\\omega$ の1次元量子調和振動子（$\\varepsilon_n = \\hbar\\omega(n + \\frac{1}{2})$）では等比級数より $Z_1 = \\frac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$。よって $N$ 個の系で $E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega}-1}\\right)$、$F = N\\hbar\\omega\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega}\\ln(1 - e^{-\\beta\\hbar\\omega})\\right]$ が即座に求まる（小正準の結果と完全一致）。',
        },
        {
          heading: '3. 大正準集団とギブス-デュエムの関係式（第8回）',
          body: '未定係数 $\\gamma$ の意味を特定するため、$d\\ln Z_G = -\\langle E \\rangle d\\beta - \\langle N \\rangle d\\gamma$ と、オイラーの関係式 $G = E - TS + pV = N\\mu$ から導かれる**ギブス-デュエムの式** $Nd\\mu + SdT - Vdp = 0$（変形：$d(pV) = Nd\\mu + SdT + pdV$）を比較すると、**$\\gamma = -\\frac{\\mu}{k_B T} = -\\beta\\mu$** および **$\\ln Z_G = \\frac{pV}{k_B T} = -\\beta\\Omega$** が得られる。<br/>**グランドポテンシャル**：$\\Omega(T,V,\\mu) = F - \\mu N = -pV$、$d\\Omega = -SdT - pdV - Nd\\mu$。',
        },
      ],
    },
    {
      id: 'unit-applications',
      chapter: 'CHAPTER 05 · 第9回〜第10回（教科書 第4章）',
      category: 'explanation',
      title: '統計力学の応用：2原子分子回転比熱・固体比熱・格子欠陥・吸着',
      summary:
        '剛体回転子の低温・高温比熱（オイラー・マクローリン公式）、アインシュタイン/デバイ比熱の完全比較、フレンケル欠陥、ラングミューアの等温吸着式を整理。',
      blocks: [
        {
          heading: '1. 2原子分子気体の回転比熱（第9回 §4.1）',
          body: '重心まわりの慣性モーメント $I = m_A a_A^2 + m_B a_B^2$ をもつ剛体回転子のエネルギー固有値は $E_l = \\frac{\\hbar^2 l(l+1)}{2I}$（縮退度 $2l+1$）。1分子の分配関数は $Z_1 = \\sum_{l=0}^\\infty (2l+1)e^{-\\beta\\hbar^2 l(l+1)/(2I)}$。<br/>・**低温（$\\frac{\\beta\\hbar^2}{I} \\gg 1$）**：$l=0,1$ のみで $Z_1 \\approx 1 + 3e^{-\\beta\\hbar^2/I}$、$E \\approx 3N\\frac{\\hbar^2}{I}e^{-\\beta\\hbar^2/I}$、$C_V \\approx 3Nk_B\\left(\\frac{\\beta\\hbar^2}{I}\\right)^2 e^{-\\beta\\hbar^2/I} \\to 0$（回転自由度の凍結）。<br/>・**高温（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）**：オイラー・マクローリンの総和公式で $\\sigma = \\frac{\\beta\\hbar^2}{2I}$ とおくと $Z_1 \\approx \\frac{1}{\\sigma} + \\frac{1}{3} + \\frac{\\sigma}{15}$。比熱は $C_V \\approx Nk_B\\left(1 + \\frac{\\beta^2\\hbar^4}{180 I^2}\\right) \\to Nk_B$（**回転自由度2 × $\\frac{1}{2}k_B$** の等分配則）。',
        },
        {
          heading: '2. 固体の格子振動比熱：アインシュタインモデル vs デバイモデル（第9回 §4.2）',
          body: '3次元固体の $N$ 原子は $3N$ 個の調和振動子モードをもつ。低温極限での振る舞いが実験との決定的な差を生む。',
          table: {
            headers: ['項目', 'アインシュタインモデル', 'デバイモデル'],
            rows: [
              ['状態密度 $g(\\omega)$', '$3N\\delta(\\omega - \\omega_E)$（全モード単一振動数）', '$\\frac{9N}{\\omega_D^3}\\omega^2$（$\\omega \\le \\omega_D$、縦波1＋横波2）'],
              ['特性温度', '$\\Theta_E = \\frac{\\hbar\\omega_E}{k_B}$', '$\\Theta_D = \\frac{\\hbar\\omega_D}{k_B}$'],
              ['定積比熱 $C_V$', '$3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2\\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T}-1)^2}$', '$3Nk_B\\left[4D\\left(\\frac{\\Theta_D}{T}\\right) - \\frac{3\\Theta_D/T}{e^{\\Theta_D/T}-1}\\right]$'],
              ['高温極限（$T \\gg \\Theta$）', '$3Nk_B = 3R$（デュロン・プティ則）', '$3Nk_B = 3R$（$\\approx 1 - \\frac{1}{20}(\\Theta_D/T)^2$）'],
              ['低温極限（$T \\ll \\Theta$）', '$3Nk_B(\\Theta_E/T)^2 e^{-\\Theta_E/T}$（急減しすぎ）', '$\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$（実験と一致）'],
            ],
          },
        },
        {
          heading: '3. 格子欠陥：フレンケル欠陥の平衡濃度（第10回 §4.3）',
          body: '原子が格子点から格子間位置（隙間）へ移る欠陥を**フレンケル欠陥**、表面へ抜けて空孔を作る欠陥を**ショットキー欠陥**という。格子点 $N$・隙間 $N\'$ に $n$ 個の欠陥（生成エネルギー $n\\varepsilon$）ができる場合の状態数は $W_n = \\frac{N!}{(N-n)!n!}\\frac{N\'!}{(N\'-n)!n!}$。$F = n\\varepsilon - k_B T\\ln W_n$ を極小にする条件 $\\frac{\\partial F}{\\partial n} = 0$（$N, N\' \\gg n$）より **$n \\cong \\sqrt{NN\'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$** が得られる（因子 $2$ に注意！）。',
        },
        {
          heading: '4. 気体分子の吸着：ラングミューアの等温吸着式（第10回 §4.4）',
          body: '固体表面の吸着中心 $N_0$ 個（各サイト最大1分子吸着、吸着エネルギー $-\\varepsilon$）に大正準集団を適用すると、大分配関数は二項定理より $Z_G = \\sum_{n=0}^{N_0} \\binom{N_0}{n}e^{\\beta(\\varepsilon+\\mu)n} = (1 + e^{\\beta(\\varepsilon+\\mu)})^{N_0}$。平均被覆率は $\\frac{\\langle n \\rangle}{N_0} = \\frac{1}{1 + e^{-\\beta(\\varepsilon+\\mu)}}$。理想気体の化学ポテンシャル $e^{\\beta\\mu} = \\frac{p}{k_B T}\\lambda_T^3$（熱的ド・ブロイ波長 $\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$）を代入すると、**低温・高圧ほど吸着が進む**ラングミューア式が得られる。',
          formula: '$$\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + \\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}} \\quad \\text{（ラングミューアの等温吸着式）}$$',
        },
      ],
    },
    {
      id: 'unit-bose-fermi',
      chapter: 'CHAPTER 06 · 第11回〜第12回前半（教科書 第5章）',
      category: 'explanation',
      title: 'ボース統計・フェルミ統計とパウリの排他原理',
      summary:
        '同種量子粒子の不可区別性と波動関数の対称性（ボース・フェルミ）、スレーター行列式、パウリの排他原理、小正準＆大正準集団による両分布の導出を整理。',
      blocks: [
        {
          heading: '1. 素粒子の統計性とパウリの排他原理（第11回 §5.1）',
          body: '同種の量子力学的粒子は区別できないため、2粒子の座標交換で観測量 $|\\psi|^2$ が変わらない条件 $\\psi(\\boldsymbol{r}_2, \\boldsymbol{r}_1) = e^{i\\theta}\\psi(\\boldsymbol{r}_1, \\boldsymbol{r}_2)$ を2回適用すると $(e^{i\\theta})^2 = 1 \\implies e^{i\\theta} = \\pm 1$ となる。<br/>・**対称波動関数（$+$）：ボース粒子（ボソン）**（光子フォトン・フォノン・$\\pi$ 中間子・$^4\\text{He}$ 等）。同じ1粒子状態を**何個でも占有できる**。<br/>・**反対称波動関数（$-$）：フェルミ粒子（フェルミオン）**（電子・陽子・中性子・$^3\\text{He}$ 等）。$N$ 粒子では**スレーター行列式**で表され、同じ状態に2粒子を入れると $\\psi_- = \\phi_\\alpha\\phi_\\alpha - \\phi_\\alpha\\phi_\\alpha = 0$ となるため、**1つの1粒子状態は最大1個しか占有できない（パウリの排他原理）**。',
        },
        {
          heading: '2. ボース分布とフェルミ分布の比較（第11回 §5.2〜第12回 §5.3）',
          body: '小正準集団でのラグランジュ未定係数法（$\\alpha = -\\frac{\\mu}{k_B T}, \\beta = \\frac{1}{k_B T}$）と、大正準集団の大分配関数 $Z_G = \\prod_j (1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})^{\\mp 1}$ からの導出 $\\langle n_j \\rangle = \\frac{\\partial \\Omega}{\\partial \\varepsilon_j}$ は完全に一致する。なお $\\beta(\\varepsilon_j - \\mu) \\gg 1$ の古典極限では両者とも**マクスウェル-ボルツマン統計** $\\langle n_j \\rangle \\approx e^{-\\beta(\\varepsilon_j - \\mu)}$ に帰着する。',
          table: {
            headers: ['比較項目', 'ボース統計（ボソン）', 'フェルミ統計（フェルミオン）'],
            rows: [
              ['波動関数の交換対称性', '対称（$+$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=+\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$', '反対称（$-$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=-\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$'],
              ['1状態の占有数 $n_j$', '$n_j = 0, 1, 2, \\dots, \\infty$', '$n_j = 0, 1$（パウリの排他原理）'],
              ['微視状態数 $W(\\{n_j\\})$', '$\\prod_j \\frac{(n_j + \\Delta_j - 1)!}{n_j!(\\Delta_j - 1)!}$', '$\\prod_j \\frac{\\Delta_j!}{n_j!(\\Delta_j - n_j)!}$'],
              ['大分配関数 $Z_G$', '$\\prod_j \\frac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$', '$\\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$'],
              ['平均占有数 $\\langle n_j \\rangle$', '$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$', '$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$'],
            ],
          },
        },
        {
          heading: '3. グランドポテンシャルとエントロピー（第12回 §5.3）',
          body: 'グランドポテンシャルは $\\Omega = -\\frac{1}{\\beta}\\ln Z_G = \\pm\\frac{1}{\\beta}\\sum_j \\ln(1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})$（上: ボース, 下: フェルミ）。$S = -\\left(\\frac{\\partial \\Omega}{\\partial T}\\right)_{V,\\mu}$ を $\\langle n_j \\rangle$ で書き直すと **$S = -k_B\\sum_j\\left[\\langle n_j \\rangle\\ln\\langle n_j \\rangle \\mp (1 \\pm \\langle n_j \\rangle)\\ln(1 \\pm \\langle n_j \\rangle)\\right]$** と統一的に表せる。',
        },
      ],
    },
    {
      id: 'unit-quantum-gas',
      chapter: 'CHAPTER 07 · 第12回後半〜第13回（教科書 §6.1〜§6.2）',
      category: 'supplement',
      defaultOpen: true,
      title: '理想量子気体：量子補正・フェルミ気体・金属 K 計算・低温比熱',
      summary:
        'k空間の状態密度、熱的ド・ブロイ波長 λ_T による量子補正（ボース引力・フェルミ斥力）、フェルミ波数・温度、金属カリウムの具体計算、低温電子比熱 C_V = γT を整理。',
      blocks: [
        {
          heading: '1. ボルツマン統計に対する量子補正（第12回後半 §6.1）',
          body: '1辺 $L$ の立方体（$V=L^3$）の周期的境界条件より波数は $\\frac{2\\pi}{L}$ の整数倍となり、スピン縮退度 $g$ を考慮すると $k$ 空間の単位体積あたり $\\frac{gV}{(2\\pi)^3}$ 個の状態が存在する。高温（$e^{\\beta\\mu} \\ll 1$）で展開して $E$ と $pV = \\frac{2}{3}E$ を求めると、熱的ド・ブロイ波長 **$\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$** を用いた第1次量子補正が得られる。',
          formula: '$$pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right), \\quad e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3$$',
        },
        {
          heading: '2. 量子補正の符号と古典近似の条件（第12回後半）',
          body: '・**ボース統計（$-$ 符号）**：見かけ上**引力**が働いたように振る舞い、圧力が古典理想気体より小さくなる（定圧では体積が小さい）。<br/>・**フェルミ統計（$+$ 符号）**：パウリの原理による見かけの**斥力**が働き、圧力・体積が大きくなる。<br/>・**古典極限の条件**：$e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3 \\ll 1 \\iff \\lambda_T \\ll \\left(\\frac{V}{N}\\right)^{1/3}$（粒子の平均間隔が熱的ド・ブロイ波長より十分大きい）。低温・高密度ほど量子効果が顕著になる。',
        },
        {
          heading: '3. 理想フェルミ気体の基本量と金属カリウム（K）数値例（第13回 §6.2）',
          body: '電子（スピン $s=\\frac{1}{2} \\implies g=2$）では $T=0\\text{ K}$ で $\\varepsilon \\lt \\mu_0$ が占有され、$\\varepsilon \\gt \\mu_0$ は空（**フェルミ球・フェルミ面**）。数密度 $n = \\frac{N}{V}$ に対し、フェルミ波数 $k_F = \\left(\\frac{6\\pi^2 n}{g}\\right)^{1/3} = (3\\pi^2 n)^{1/3}$、フェルミ速度 $v_F = \\frac{\\hbar k_F}{m}$、フェルミエネルギー $\\mu_0 = \\varepsilon_F = \\frac{\\hbar^2 k_F^2}{2m} = k_B T_F$。<br/>・**金属 K の計算例（電卓計算演習に最適！）**：BCC 格子（格子定数 $0.533\\text{ nm}$, 単位格子内2原子）より $n = \\frac{2}{(0.533\\times 10^{-9})^3} \\approx 1.32\\times 10^{28}\\text{ m}^{-3}$。<br/>　→ $k_F = 7.31\\times 10^9\\text{ m}^{-1}$、$v_F = 8.47\\times 10^5\\text{ m/s}$、$\\mu_0 = 3.27\\times 10^{-19}\\text{ J} = \\mathbf{2.04\\text{ eV}}$、$T_F = \\mathbf{2.37\\times 10^4\\text{ K}}$。',
        },
        {
          heading: '4. 低温電子比熱・熱的有効質量・化学ポテンシャルの温度変化（第13回 §6.2）',
          body: 'ゾンマーフェルト展開により低温（$T \\ll T_F$）で $C_V = \\gamma T$（電子比熱係数 $\\gamma = \\frac{\\pi^2 N k_B^2}{2\\mu_0} = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$）。また $e^{\\beta\\mu} \\sim \\frac{4}{3\\sqrt{\\pi}}\\left(\\frac{T_F}{T}\\right)^{3/2}$ となるため、$T_F$ は**縮退温度**とも呼ばれる。<br/>・**金属 K の $\\gamma$（1 mol あたり）**：自由電子値 $\\gamma_{\\text{free}} = 1.73\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$ に対し実験値 $\\gamma_{\\text{exp}} = 2.08\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$。比 **$\\frac{\\gamma_{\\text{exp}}}{\\gamma_{\\text{free}}} = \\frac{m_{\\text{th}}}{m} = 1.20$**（**熱的有効質量**。差異の原因は①結晶格子の周期ポテンシャル、②電子-フォノン相互作用、③電子間相互作用。重い電子系では約1000倍に達するものもある）。',
          formula: '$$\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right], \\quad E \\approx \\frac{3}{5}N\\mu_0\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$$',
        },
      ],
    },
  ],

  // 過去問＆レポート1 完全解答
  exercises: [
    {
      id: 'past-2019',
      set: '★ 過去問（2019年11月7日 1限・常盤和靖 先生・試験60分・全3大問）',
      items: [
        {
          no: '過去問 大問1',
          badge: '用語・基本式（一問一答・確実な得点源）',
          question:
            '以下の内容に関係する用語や式を記入しなさい。<br/>(1) 系が運動するとき、ある物理量の熱平衡状態における観測値について「一つの系の長い時間にわたる平均（長時間平均）は位相空間における母集団に対する平均（位相平均）に等しい」という考え方。<br/>(2) エントロピー $S$ は熱力学的重率 $W(E)$ を用いてどのような式で表されるか。（ボルツマンの関係式）<br/>(3) 固体の格子振動比熱に対するデバイモデルによると、デバイ温度より十分に低温における比熱はどのような温度依存性を示すか。<br/>(4) 素粒子に関して、同等な2つの粒子の波動関数は座標の入れ替えに対して不変であるもの（対称）と、符号を交換して不変であるもの（反対称）が存在する。これらの粒子はそれぞれなんというか。<br/>(5) (4)で反対称な粒子は、同じ状態をただ1個の粒子しか占有することができない。この原理を何というか。',
          hint: 'いずれも講義4・6・9・11回目の最基本キーワード。数式は自然対数（$\\ln$ または $\\log$）で書く。',
          solution:
            '(1) **エルゴード仮説**<br/>(2) **$S = k_B \\ln W(E)$**（または $S = k_B \\log W(E)$）<br/>(3) **$T^3$ に比例する（$C_V \\propto T^3$、デバイの $T^3$ 則）**<br/>(4) 対称：**ボース粒子（ボソン）**、反対称：**フェルミ粒子（フェルミオン）**<br/>(5) **パウリの原理（パウリの排他原理）**',
        },
        {
          no: '過去問 大問2',
          badge: '熱力学関係式・実在気体＆理想気体',
          question:
            'ある体系の内部エネルギーを $U$、温度を $T$、体積を $V$、圧力を $p$、エントロピーを $S$ として以下の問いに答えなさい。<br/>(1) 次の関係が成り立つことを証明しなさい。$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 1モルの気体の状態方程式が $\\dfrac{pV}{RT} = 1 + \\dfrac{b}{V} - \\dfrac{a}{RVT}$ で与えられるとして $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T$ を計算しなさい。ただし $a, b, R$ は定数である。<br/>(3) (2)の特別な場合として、理想気体の状態方程式が成り立つとき、内部エネルギーは $T$ だけの関数で $V$ には依存しないことを示しなさい。',
          hint: '(1) $F = U - TS$ の全微分からマクスウェルの関係式 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ を導く。(2) $p$ について解いてから $T$ で偏微分する。(3) $a = b = 0$ を代入。',
          solution:
            '(1) 熱力学第1法則 $dU = TdS - pdV$ と $F = U - TS$ より $dF = -SdT - pdV$。完全微分の条件より $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ を $dU$ に代入して $dV$ の係数を比較（$T$ 一定で $V$ 偏微分）すると、$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 与式を $p$ について解くと $p = \\dfrac{RT}{V} + \\dfrac{bRT}{V^2} - \\dfrac{a}{V^2}$。$V$ 一定で $T$ 偏微分すると $\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V = \\dfrac{R}{V} + \\dfrac{bR}{V^2}$。(1)に代入して $$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{R}{V} + \\frac{bR}{V^2}\\right) - \\left(\\frac{RT}{V} + \\frac{bRT}{V^2} - \\frac{a}{V^2}\\right) = \\mathbf{\\frac{a}{V^2}}$$<br/>(3) 理想気体は $a = 0, b = 0$ の特別な場合なので $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = 0$。よって内部エネルギー $U$ は体積 $V$ に依存せず、温度 $T$ のみの関数である。',
        },
        {
          no: '過去問 大問3',
          badge: 'カノニカル集団の分配関数 Z',
          question:
            '以下の問いに答えなさい。<br/>(1) 温度 $T$ を持つ外界（熱浴）と接している系がある。系の平均エネルギーを $\\langle E \\rangle$ とするとカノニカル集団の分配関数 $Z$ を用いて $\\langle E \\rangle = -\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\;\\left(\\beta = \\dfrac{1}{k_B T}\\right)$ となることを示せ。<br/>(2) カノニカル集団の分配関数 $Z$ を用いて圧力 $p$ は $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ となることを示しなさい。',
          hint: '(1) $Z = \\sum_j e^{-\\beta E_j}$ の対数を $\\beta$ で偏微分する。(2) $F = -k_B T\\ln Z$ と $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ を使う。',
          solution:
            '(1) カノニカル集団の分配関数 $Z = \\sum_j e^{-\\beta E_j}$ に対し、対数 $\\ln Z$ を $\\beta$ で偏微分すると $$-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\frac{\\partial Z}{\\partial \\beta} = -\\frac{1}{Z}\\sum_j (-E_j)e^{-\\beta E_j} = \\sum_j E_j\\frac{e^{-\\beta E_j}}{Z} = \\langle E \\rangle$$<br/>(2) ヘルムホルツの自由エネルギーは $F = -k_B T\\ln Z$。また $dF = -SdT - pdV$（$N$ 一定）より $p = -\\left(\\dfrac{\\partial F}{\\partial V}\\right)_{N,T}$ が成り立つ。したがって $T, N$ 一定のとき、$$p = -\\left(\\frac{\\partial (-k_B T\\ln Z)}{\\partial V}\\right)_{N,T} = \\mathbf{k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}}$$',
        },
      ],
    },
    {
      id: 'report-1',
      set: '★ レポート1 課題・公式解答例（2026/11/30・全5題）',
      items: [
        {
          no: 'レポート 問1',
          badge: '熱力学関係式 ＆ Cp − Cv',
          question:
            '(i) 熱力学の基本関係式 $dU = TdS - pdV$ から Maxwell の関係式を使うと $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$ となることを説明しなさい。<br/>(ii) (i)の結果を用いて $C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$ を証明しなさい。',
          hint: '$dS$ を $(T,V)$ で展開する方法でも、$F=U-TS$ を使う方法でも導ける。(ii) は $d\'Q = C_V dT + [(\\partial U/\\partial V)_T + p]dV$ を圧力一定で $T$ 微分する。',
          solution:
            '(i) $dS = \\dfrac{dU+pdV}{T} = \\dfrac{1}{T}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_V dT + \\dfrac{1}{T}\\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ と比較して $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T - p$。Maxwell の関係式 $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$ より **$\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$**。<br/>(ii) $d\'Q = C_V dT + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$ より、定圧条件で $C_p = C_V + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right]\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$。(i)を代入して **$C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$**。',
        },
        {
          no: 'レポート 問2',
          badge: 'プランク振動子（Z1, Z, F, S, E, Cv）',
          question:
            '黒体輻射を記述するプランク振動子のエネルギー固有値は $\\varepsilon_n = n\\hbar\\omega\\;(n=0,1,2,3,\\dots)$ で与えられる。温度 $T$ の熱浴に接する互いに相互作用しない $N$ 個の振動子について、(1) 1振動子の状態和 $Z_1$、(2) 全体の分配関数 $Z$、(3) 自由エネルギー $F$、(4) エントロピー $S$・エネルギー $E$・定積比熱 $C_V$ を求めよ。',
          hint: '等比級数 $\\sum_{n=0}^\\infty r^n = \\frac{1}{1-r}$ を使い、$Z = Z_1^N$、$F = -k_B T\\ln Z$ から順次微分する。',
          solution:
            '(1) $Z_1 = \\sum_{n=0}^\\infty e^{-\\beta n\\hbar\\omega} = \\mathbf{\\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}}$<br/>(2) 区別できるので $Z = Z_1^N = \\mathbf{(1 - e^{-\\beta\\hbar\\omega})^{-N}}$<br/>(3) $F = -k_B T\\ln Z = \\mathbf{Nk_B T\\ln(1 - e^{-\\beta\\hbar\\omega})}$<br/>(4)<br/>・$S = -\\left(\\dfrac{\\partial F}{\\partial T}\\right)_V = \\mathbf{-Nk_B\\ln(1 - e^{-\\beta\\hbar\\omega}) + \\dfrac{N\\hbar\\omega}{T(e^{\\beta\\hbar\\omega}-1)}}$<br/>・$E = -\\dfrac{\\partial \\ln Z}{\\partial \\beta} = \\mathbf{\\dfrac{N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}}$<br/>・$C_V = -k_B\\beta^2\\left(\\dfrac{\\partial E}{\\partial \\beta}\\right)_V = \\mathbf{Nk_B\\dfrac{(\\beta\\hbar\\omega)^2 e^{\\beta\\hbar\\omega}}{(e^{\\beta\\hbar\\omega}-1)^2}}$',
        },
        {
          no: 'レポート 問3',
          badge: 'アインシュタインモデルのエントロピー',
          question:
            'アインシュタインモデルにおけるエントロピーが $$S = 3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]$$ で表されることを示しなさい（$\\Theta_E$ はアインシュタイン温度）。',
          hint: '$3N$ 個の1次元調和振動子（$\\varepsilon_n = \\hbar\\omega_E(n + \\frac{1}{2})$、$k_B\\Theta_E = \\hbar\\omega_E$）について $F$ と $E$ を求め、$S = \\frac{E - F}{T}$ に代入する。',
          solution:
            '$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega_E/2}}{1 - e^{-\\beta\\hbar\\omega_E}}$、$Z = Z_1^{3N}$ より $F = 3N\\hbar\\omega_E\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right]$、$E = 3N\\hbar\\omega_E\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega_E}-1}\\right)$。$S = \\dfrac{E - F}{T}$ を計算すると零点エネルギー項 $\\frac{1}{2}$ が相殺され、$\\beta\\hbar\\omega_E = \\dfrac{\\Theta_E}{T}$ を代入して $$S = \\frac{3N\\hbar\\omega_E}{T}\\left[\\frac{1}{e^{\\beta\\hbar\\omega_E}-1} - \\frac{k_B T}{\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right] = \\mathbf{3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]}$$',
        },
        {
          no: 'レポート 問4',
          badge: '1次元ゴム高分子鎖（エントロピー弾性）',
          question:
            '長さ $a$ の棒状セグメント $N$ 個（$N \\gg 1$）が右または左を向いて1次元に連結した高分子鎖の始点から終点までの変位を $x$ とする。(1) セグメント配置数 $W$ とエントロピー $S$ を求めよ。(2) 温度 $T$ 一定で変位を $x$ に保つために外部から加える力 $f$ と、$\\frac{x}{Na} \\ll 1$ のときのばね定数を求めよ（内部エネルギー $U$ は $x$ に依存しない）。',
          hint: '右向き $N_+$、左向き $N_-$ とすると $N_+ + N_- = N$, $a(N_+ - N_-) = x$。$W = \\frac{N!}{N_+! N_-!}$ にスターリングの公式を使う。(2) は $f = \\left(\\frac{\\partial F}{\\partial x}\\right)_T = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T$。',
          solution:
            '(1) $N_+ = \\dfrac{N + x/a}{2},\\; N_- = \\dfrac{N - x/a}{2}$ より $W = \\dfrac{N!}{N_+! N_-!}$。スターリングの公式を適用して整理すると $$S = \\mathbf{\\frac{Nk_B}{2}\\left[2\\ln 2 - \\left(1+\\frac{x}{Na}\\right)\\ln\\left(1+\\frac{x}{Na}\\right) - \\left(1-\\frac{x}{Na}\\right)\\ln\\left(1-\\frac{x}{Na}\\right)\\right]}$$<br/>(2) $dF = -SdT + fdx$ と $\\left(\\dfrac{\\partial U}{\\partial x}\\right)_T = 0$ より $$f = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T = \\mathbf{\\frac{k_B T}{2a}\\ln\\frac{1 + x/(Na)}{1 - x/(Na)}}$$ $\\dfrac{x}{Na} \\ll 1$ で $\\ln(1\\pm u) \\approx \\pm u$ を用いるとゴムが引き戻す力 $f\' = -f \\approx -\\dfrac{k_B T}{Na^2}x$。したがってばね定数は **$\\dfrac{k_B T}{Na^2}$**（温度 $T$ に比例するエントロピー弾性）。',
        },
        {
          no: 'レポート 問5',
          badge: '古典理想気体の位相空間分配関数（全7小問）',
          question:
            '体積 $V$・質量 $m$・粒子数 $N$ の古典理想気体について、(1) 位相空間積分による $Z(\\beta, V) = \\frac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$ の導出と $1/N!$ の理由、(2) 位置積分、(3) 運動量積分、(4) スターリングの公式による $Z$、(5) 内部エネルギー $U$、(6) 定積モル比熱 $C_V$ と等分配則、(7) 状態方程式 $pV = Nk_B T$ を示しなさい。',
          hint: '運動量積分はガウス積分の $3N$ 乗。$Z \\simeq \\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N$ の対数を $\\beta$ および $V$ で偏微分する。',
          solution:
            '(1) 1微視状態の位相空間体積は $h^{3N}$。同種粒子は区別できないため、$N$ 粒子の順列入れ替え **$N!$ 通りの重複**を除く目的で $N!$ で割り $Z(\\beta,V) = \\dfrac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$。<br/>(2) $E = K(\\boldsymbol{p}) = \\sum_{j=1}^N \\frac{1}{2m}(p_{xj}^2+p_{yj}^2+p_{zj}^2)$ は $\\boldsymbol{q}$ に依らないので積に分離でき、位置積分は $\\int d\\boldsymbol{q} = V^N$。<br/>(3) ガウス積分 $\\int_{-\\infty}^\\infty e^{-\\frac{\\beta}{2m}p^2}dp = \\sqrt{\\frac{2\\pi m}{\\beta}}$ の $3N$ 乗より $\\int e^{-\\beta K(\\boldsymbol{p})}d\\boldsymbol{p} = \\left(\\dfrac{2\\pi m}{\\beta}\\right)^{3N/2}$。<br/>(4) $N! \\simeq (N/e)^N$ より $$Z(\\beta,V) \\simeq \\mathbf{\\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N}$$<br/>(5) $\\ln Z \\simeq \\frac{3N}{2}\\ln\\left(\\frac{2\\pi m}{\\beta h^2}\\right) + N\\ln\\left(\\frac{eV}{N}\\right)$ より $U = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N} = \\dfrac{3N}{2\\beta} = \\mathbf{\\dfrac{3}{2}Nk_B T = \\dfrac{3}{2}nRT}$。<br/>(6) $C_V = \\frac{1}{n}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_{V,N} = \\mathbf{\\dfrac{3}{2}R}$。1粒子あたり $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ で、$x,y,z$ の3自由度それぞれに $\\frac{1}{2}k_B T$ が配分される等分配則に一致。<br/>(7) $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{T,N} = k_B T\\cdot\\dfrac{N}{V} \\implies \\mathbf{pV = Nk_B T = nRT}$。',
        },
      ],
    },
  ],

  // 理解度チェック 4択問題演習（全20問・4カテゴリ）
  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — ALL 13 LECTURES & PAST EXAM',
    heading: 'エレクトロニクスの基礎2 理解度チェック 4択問題（全20問）',
    lead: '過去問・レポート・全13回の講義内容から頻出ポイントを厳選した20問です。カテゴリ絞り込みと不正解レビュー機能で試験前の総仕上げに活用してください。',
    items: [
      // --- Category 1: thermo-principle (Q01 - Q05) ---
      {
        id: 'elec2-q01',
        no: 'Q01',
        category: 'thermo-principle',
        categoryLabel: '熱力学・統計力学の原理',
        lecture: '第1回・第2回',
        tag: '状態量',
        question: '熱力学における**示強性変数**（物質の量に依存しない変数）のみを組み合わせたものはどれか。',
        options: [
          '温度 $T$、圧力 $p$、化学ポテンシャル $\\mu$',
          '体積 $V$、内部エネルギー $U$、エントロピー $S$',
          '温度 $T$、体積 $V$、エンタルピー $H$',
          '圧力 $p$、粒子数 $N$、ギブスの自由エネルギー $G$',
        ],
        answer: 0,
        explanation:
          '物質の量に比例する量（$V, U, S, H, G, N$）が**示量性変数**、量に依存しない量（$T, p, \\mu$）が**示強性変数**です。',
      },
      {
        id: 'elec2-q02',
        no: 'Q02',
        category: 'thermo-principle',
        categoryLabel: '熱力学・統計力学の原理',
        lecture: '第2回 / 過去問大問2',
        tag: 'マクスウェル',
        question: 'ヘルムホルツの自由エネルギー $F(T,V) = U - TS$ の完全微分性（$dF = -SdT - pdV$）から直接導かれるマクスウェルの関係式はどれか。',
        options: [
          '$\\left(\\dfrac{\\partial T}{\\partial V}\\right)_S = -\\left(\\dfrac{\\partial p}{\\partial S}\\right)_V$',
          '$\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$',
          '$\\left(\\dfrac{\\partial S}{\\partial p}\\right)_T = -\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$',
          '$\\left(\\dfrac{\\partial T}{\\partial p}\\right)_S = \\left(\\dfrac{\\partial V}{\\partial S}\\right)_p$',
        ],
        answer: 1,
        explanation:
          '$dF = -SdT - pdV$ より $\\frac{\\partial^2 F}{\\partial V\\partial T} = -\\left(\\frac{\\partial S}{\\partial V}\\right)_T$、$\\frac{\\partial^2 F}{\\partial T\\partial V} = -\\left(\\frac{\\partial p}{\\partial T}\\right)_V$ となり、符号が打ち消し合って $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ が得られます。',
      },
      {
        id: 'elec2-q03',
        no: 'Q03',
        category: 'thermo-principle',
        categoryLabel: '熱力学・統計力学の原理',
        lecture: '第4回 / 過去問大問1',
        tag: '過去問必出',
        question: '「一つの系の長時間にわたる平均（長時間平均）は、位相空間における母集団に対する平均（位相平均）に等しい」という考え方を何というか。',
        options: [
          '等確率の原理',
          'エネルギー等分配則',
          'エルゴード仮説',
          'ギブスの定理',
        ],
        answer: 2,
        explanation:
          '2019年度過去問 大問1(1) のそのままの出題です。熱平衡状態での時間平均＝位相平均とする考え方が**エルゴード仮説**です。',
      },
      {
        id: 'elec2-q04',
        no: 'Q04',
        category: 'thermo-principle',
        categoryLabel: '熱力学・統計力学の原理',
        lecture: '第5回・第6回',
        tag: '熱力学的重率',
        question: '古典理想気体（$N$ 粒子・体積 $V$）の熱力学的重率 $W(E)$ を計算する際、$6N$ 次元位相空間体積を $h^{3N}$ で割るだけでなく、さらに **$N!$ で割る理由**として正しいものはどれか。',
        options: [
          'エネルギーのゼロ点振動を差し引くため',
          'ハイゼンベルクの不確定性原理 $\\Delta q\\Delta p \\sim h$ を満たすため',
          '粒子間のファンデルワールス引力を補正するため',
          '同種粒子は区別できず、順列の入れ替え $N!$ 通りの重複を除くため（エントロピーの示量性を保証する）',
        ],
        answer: 3,
        explanation:
          'レポート1 問5(1) でも問われる重要ポイントです。$N!$ で割らないと $S$ が $N$ に比例する示量量になりません（ギブスのパラドックス解消）。',
      },
      {
        id: 'elec2-q05',
        no: 'Q05',
        category: 'thermo-principle',
        categoryLabel: '熱力学・統計力学の原理',
        lecture: '第3回',
        tag: 'ゆらぎと比熱',
        question: 'マクスウェル-ボルツマンのエネルギー分布に従う理想気体分子1個あたりの運動エネルギー平均 $\\langle \\varepsilon \\rangle$ と分散 $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2$ の正しい組み合わせはどれか。',
        options: [
          '$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{3}{2}(k_B T)^2$',
          '$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{15}{4}(k_B T)^2$',
          '$\\langle \\varepsilon \\rangle = \\dfrac{1}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{1}{2}(k_B T)^2$',
          '$\\langle \\varepsilon \\rangle = 3k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = 3(k_B T)^2$',
        ],
        answer: 0,
        explanation:
          '$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ なので、分散は $\\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また $c_V = \\frac{1}{k_B T^2}(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2) = \\frac{3}{2}k_B$ となります。',
      },

      // --- Category 2: ensembles (Q06 - Q10) ---
      {
        id: 'elec2-q06',
        no: 'Q06',
        category: 'ensembles',
        categoryLabel: '統計集団の方法',
        lecture: '第7回・第8回',
        tag: '3大集団比較',
        question: '「温度 $T$、体積 $V$、化学ポテンシャル $\\mu$」が固定され、熱浴と**エネルギーおよび粒子**のやり取りが可能な系を扱う統計集団はどれか。',
        options: [
          '小正準集団（ミクロカノニカル）',
          '大正準集団（グランドカノニカル）',
          '正準集団（カノニカル）',
          'マクスウェル集団',
        ],
        answer: 1,
        explanation:
          '小正準は $(E,V,N)$ 一定、正準は $(T,V,N)$ 一定（エネルギー交換）、**大正準は $(T,V,\\mu)$ 一定（エネルギー＋粒子交換）**です。',
      },
      {
        id: 'elec2-q07',
        no: 'Q07',
        category: 'ensembles',
        categoryLabel: '統計集団の方法',
        lecture: '第7回 / 過去問大問3',
        tag: '分配関数Z',
        question: 'カノニカル集団の分配関数 $Z$（$\\beta = \\frac{1}{k_B T}$）と自由エネルギー $F$・平均エネルギー $\\langle E \\rangle$・圧力 $p$ の関係式として**誤っているもの**はどれか。',
        options: [
          '$F = -k_B T \\ln Z$',
          '$\\langle E \\rangle = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N}$',
          '$p = -k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$',
          '$C_V = k_B \\beta^2\\left(\\langle E^2 \\rangle - \\langle E \\rangle^2\\right)$',
        ],
        answer: 2,
        explanation:
          '$p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ と $F = -k_B T\\ln Z$ のマイナス同士が打ち消し合うため、正しくは **$p = +k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$** です。',
      },
      {
        id: 'elec2-q08',
        no: 'Q08',
        category: 'ensembles',
        categoryLabel: '統計集団の方法',
        lecture: '第7回',
        tag: '調和振動子',
        question: '固有エネルギー $\\varepsilon_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)\\;(n=0,1,2,\\dots)$ をもつ1次元量子調和振動子1個の状態和 $Z_1$ として正しいものはどれか。',
        options: [
          '$Z_1 = \\dfrac{1}{1 + e^{-\\beta\\hbar\\omega}}$',
          '$Z_1 = \\dfrac{e^{+\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$',
          '$Z_1 = \\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}$',
          '$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$',
        ],
        answer: 3,
        explanation:
          'ゼロ点エネルギー $\\frac{1}{2}\\hbar\\omega$ を含む場合は分子に $e^{-\\beta\\hbar\\omega/2}$ が掛かります（ゼロ点を0としたプランク振動子なら $\\frac{1}{1-e^{-\\beta\\hbar\\omega}}$）。',
      },
      {
        id: 'elec2-q09',
        no: 'Q09',
        category: 'ensembles',
        categoryLabel: '統計集団の方法',
        lecture: '第8回',
        tag: '大正準集団',
        question: '大正準集団において、大分配関数 $Z_G$ とグランドポテンシャル $\\Omega = F - \\mu N = -pV$、平均粒子数 $\\langle N \\rangle$ の関係式として正しいものはどれか。',
        options: [
          '$\\ln Z_G = \\dfrac{pV}{k_B T} = -\\beta\\Omega$, $\\langle N \\rangle = k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$',
          '$\\ln Z_G = -\\dfrac{pV}{k_B T} = \\beta\\Omega$, $\\langle N \\rangle = -k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$',
          '$Z_G = -k_B T \\Omega$, $\\langle N \\rangle = \\left(\\dfrac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T}$',
          '$\\ln Z_G = \\dfrac{G}{k_B T}$, $\\langle N \\rangle = \\beta\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$',
        ],
        answer: 0,
        explanation:
          '$Z_G = e^{-\\beta\\Omega}$ より $\\ln Z_G = -\\beta\\Omega = \\frac{pV}{k_B T}$。また $\\langle N \\rangle = -\\left(\\frac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T} = k_B T\\left(\\frac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$ です。',
      },
      {
        id: 'elec2-q10',
        no: 'Q10',
        category: 'ensembles',
        categoryLabel: '統計集団の方法',
        lecture: 'レポート問4',
        tag: 'ゴム弾性',
        question: 'レポート1 問4 の1次元ゴム高分子鎖モデル（セグメント長 $a$、総数 $N$、温度 $T$、内部エネルギーは変位 $x$ に依存しない）において、$\\frac{x}{Na} \\ll 1$ でのばね定数はいくらか。',
        options: [
          '$\\dfrac{Na^2}{k_B T}$',
          '$\\dfrac{k_B T}{Na^2}$',
          '$\\dfrac{2k_B T}{Na^2}$',
          '$\\dfrac{k_B T}{2a}$',
        ],
        answer: 1,
        explanation:
          '張力は $f = \\frac{k_B T}{2a}\\ln\\frac{1+x/(Na)}{1-x/(Na)}$。$\\frac{x}{Na} \\ll 1$ では $f \\approx \\frac{k_B T}{Na^2}x$ となるため、ばね定数は $\\frac{k_B T}{Na^2}$（温度上昇で硬くなるエントロピー弾性）です。',
      },

      // --- Category 3: applications (Q11 - Q15) ---
      {
        id: 'elec2-q11',
        no: 'Q11',
        category: 'applications',
        categoryLabel: '統計力学の応用',
        lecture: '第9回 §4.1',
        tag: '2原子分子回転',
        question: '2原子分子気体の回転運動による定積比熱 $C_V$ の**高温極限**（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）の値として正しいものはどれか。',
        options: [
          '$\\dfrac{1}{2}Nk_B$',
          '$\\dfrac{3}{2}Nk_B$',
          '$Nk_B$',
          '$3Nk_B$',
        ],
        answer: 2,
        explanation:
          '剛体2原子分子の回転自由度は $\\theta, \\varphi$ の **2** なので、エネルギー等分配則により $2 \\times \\frac{1}{2}k_B \\times N = Nk_B$ に漸近します。',
      },
      {
        id: 'elec2-q12',
        no: 'Q12',
        category: 'applications',
        categoryLabel: '統計力学の応用',
        lecture: '第9回 §4.2 / 過去問大問1',
        tag: '過去問必出',
        question: '固体の格子振動比熱に関する**デバイモデル**の特徴として正しいものはどれか。',
        options: [
          'すべての振動モードが単一の角振動数 $\\omega_E$ をもつと仮定する',
          '高温極限では $C_V = \\frac{3}{2}R$ に近づく',
          '低温では $C_V \\propto (\\Theta_D/T)^2 e^{-\\Theta_D/T}$ と指数関数的に減少する',
          '低温（$T \\ll \\Theta_D$）で $C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$ となり実験とよく一致する',
        ],
        answer: 3,
        explanation:
          '単一振動数・低温指数減衰なのはアインシュタインモデル。デバイモデルは $g(\\omega) \\propto \\omega^2$（1縦波＋2横波）により低温で **$T^3$ 則**、高温で $3R$（デュロン・プティ則）を再現します。',
      },
      {
        id: 'elec2-q13',
        no: 'Q13',
        category: 'applications',
        categoryLabel: '統計力学の応用',
        lecture: '第9回 §4.2',
        tag: '状態密度',
        question: 'デバイモデルで3次元固体の弾性波の状態密度 $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\;(\\omega \\le \\omega_D)$ を $0$ からカットオフ $\\omega_D$ まで積分した値はいくらか。',
        options: [
          '$3N$',
          '$N$',
          '$\\dfrac{3}{2}N$',
          '$6N$',
        ],
        answer: 0,
        explanation:
          '$N$ 個の原子は3次元空間で計 **$3N$** 個の振動自由度（1縦波＋2横波モード）をもつため、$\\int_0^{\\omega_D} g(\\omega)d\\omega = 3N$ がカットオフ振動数 $\\omega_D$ を決める条件になります。',
      },
      {
        id: 'elec2-q14',
        no: 'Q14',
        category: 'applications',
        categoryLabel: '統計力学の応用',
        lecture: '第10回 §4.3',
        tag: '格子欠陥',
        question: '格子点 $N$、格子間位置（隙間）$N\'$、1欠陥生成エネルギー $\\varepsilon$ の結晶において、$N, N\' \\gg n$ のときの**フレンケル欠陥**の平衡数 $n$ はどれか。',
        options: [
          '$n \\cong \\sqrt{NN\'}\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$',
          '$n \\cong \\sqrt{NN\'}\\exp\\left(-\\dfrac{\\varepsilon}{2k_B T}\\right)$',
          '$n \\cong (N+N\')\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$',
          '$n \\cong \\dfrac{N}{N\'}\\exp\\left(-\\dfrac{2\\varepsilon}{k_B T}\\right)$',
        ],
        answer: 1,
        explanation:
          '$\\frac{\\partial F}{\\partial n} = 0$ から $\\frac{n^2}{(N-n)(N\'-n)} = e^{-\\varepsilon/(k_B T)}$ となるため、平方根をとった結果 **$n \\cong \\sqrt{NN\'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$**（指数分母に $2$ が入る）となります。',
      },
      {
        id: 'elec2-q15',
        no: 'Q15',
        category: 'applications',
        categoryLabel: '統計力学の応用',
        lecture: '第10回 §4.4',
        tag: 'ラングミューア',
        question: 'ラングミューアの等温吸着式 $\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + (k_B T/\\lambda_T^3)e^{-\\beta\\varepsilon}}$ が示す物理的傾向として正しいものはどれか。',
        options: [
          '高温・低圧ほど吸着が進みやすい',
          '圧力 $p$ を限りなく大きくしても吸着率は $1/2$ までしか上がらない',
          '低温・高圧ほど吸着率 $\\langle n \\rangle / N_0$ が高くなり、高圧極限で $1$ に近づく',
          '吸着エネルギー $\\varepsilon$ が大きいほど吸着しにくくなる',
        ],
        answer: 2,
        explanation:
          '$\\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}$ は低温ほど小さく、また $p$ が大きいほど分母の定数項が無視できて $\\frac{\\langle n \\rangle}{N_0} \\to 1$ に近づきます。',
      },

      // --- Category 4: quantum-stats (Q16 - Q20) ---
      {
        id: 'elec2-q16',
        no: 'Q16',
        category: 'quantum-stats',
        categoryLabel: '量子統計・フェルミ気体',
        lecture: '第11回 / 過去問大問1',
        tag: '過去問必出',
        question: '次の粒子のうち、**ボース粒子（ボソン）**のみを正しく並べた組み合わせはどれか。',
        options: [
          '電子、陽子、中性子',
          '光子（フォトン）、電子、$^3\\text{He}$',
          'フォノン、中性子、$^4\\text{He}$',
          '光子（フォトン）、フォノン、$\\pi$ 中間子、$^4\\text{He}$',
        ],
        answer: 3,
        explanation:
          'ボース粒子の例：フォトン、フォノン、$\\pi$ 中間子、$^4\\text{He}$。フェルミ粒子の例：電子、陽子、中性子、$^3\\text{He}$。',
      },
      {
        id: 'elec2-q17',
        no: 'Q17',
        category: 'quantum-stats',
        categoryLabel: '量子統計・フェルミ気体',
        lecture: '第11回・第12回',
        tag: '分布関数',
        question: '大正準集団の方法で導かれる**フェルミ分布**（1状態を占有する平均粒子数 $\\langle n_j \\rangle$）と大分配関数 $Z_G$ の正しい組はどれか。',
        options: [
          '$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$',
          '$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$, $Z_G = \\prod_j \\dfrac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$',
          '$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j + \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 - e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$',
          '$\\langle n_j \\rangle = e^{-\\beta(\\varepsilon_j - \\mu)}$, $Z_G = \\sum_j e^{-\\beta(\\varepsilon_j - \\mu)}$',
        ],
        answer: 0,
        explanation:
          'フェルミ粒子はパウリの原理から $n_j = 0, 1$ しか取れないため $Z_G = \\prod_j (1 + e^{-\\beta(\\varepsilon_j - \\mu)})$、平均占有数は分母が **$+1$** のフェルミ分布になります。',
      },
      {
        id: 'elec2-q18',
        no: 'Q18',
        category: 'quantum-stats',
        categoryLabel: '量子統計・フェルミ気体',
        lecture: '第12回 §6.1',
        tag: '量子補正',
        question: '理想量子気体の高温における状態方程式 $pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right)$ の解釈として正しいものはどれか。',
        options: [
          'ボース統計は $+$ 符号で見かけの斥力が働く',
          'ボース統計は $-$ 符号で見かけの引力が働き、フェルミ統計は $+$ 符号で見かけの斥力が働く',
          '熱的ド・ブロイ波長 $\\lambda_T$ が粒子平均間隔より十分長いとき古典近似が成り立つ',
          '高温・低密度になるほど量子補正が大きくなる',
        ],
        answer: 1,
        explanation:
          'ボース粒子は同一状態に集まりやすいため見かけ上**引力（$-$ 符号・圧力減）**、フェルミ粒子はパウリの排他原理のため見かけ上**斥力（$+$ 符号・圧力増）**が働きます。古典極限は $\\lambda_T \\ll (V/N)^{1/3}$ です。',
      },
      {
        id: 'elec2-q19',
        no: 'Q19',
        category: 'quantum-stats',
        categoryLabel: '量子統計・フェルミ気体',
        lecture: '第13回 §6.2',
        tag: 'フェルミ比熱',
        question: '理想フェルミ気体（自由電子）の低温（$T \\ll T_F$）における定積比熱 $C_V = \\gamma T$ が絶対温度 $T$ に比例する物理的理由として正しいものはどれか。',
        options: [
          'すべての自由電子がそれぞれ $\\frac{3}{2}k_B T$ のエネルギーを吸収するから',
          '高温の電子が格子振動（フォノン）へ完全に変化するから',
          'パウリの原理により、フェルミ面 $\\mu_0$ 付近の幅 $k_B T$ 程度の電子（全体の約 $\\frac{k_B T}{\\mu_0}$）だけが $k_B T$ の熱エネルギーを得るため $\\Delta E \\propto T^2$ となるから',
          'フェルミエネルギー $\\mu_0$ が絶対温度 $T$ に比例して増加するから',
        ],
        answer: 2,
        explanation:
          'フェルミ面より深い状態にある電子はパウリの原理で励起できず、自由度が凍結しています（**フェルミ縮退**）。その結果 $\\Delta E \\sim N\\frac{k_B T}{\\mu_0}\\cdot k_B T \\propto T^2 \\implies C_V = \\frac{dE}{dT} \\propto T$ となります。',
      },
      {
        id: 'elec2-q20',
        no: 'Q20',
        category: 'quantum-stats',
        categoryLabel: '量子統計・フェルミ気体',
        lecture: '第13回 §6.2',
        tag: '数値・定義',
        question: '絶対零度における3次元理想フェルミ気体の全エネルギー $E_0$ および低温（$T \\ll T_F$）の化学ポテンシャル $\\mu$ として正しいものはどれか。',
        options: [
          '$E_0 = \\dfrac{3}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 + \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$',
          '$E_0 = \\dfrac{1}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{6}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$',
          '$E_0 = N\\mu_0$, $\\mu = \\mu_0$（温度に依存しない）',
          '$E_0 = \\dfrac{3}{5}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$',
        ],
        answer: 3,
        explanation:
          '$D(\\varepsilon) \\propto \\varepsilon^{1/2}$ のため、$T=0$ の平均エネルギーは $\\frac{E_0}{N} = \\frac{3}{5}\\mu_0$ です。また有限温度では状態密度が $\\varepsilon$ とともに増加するため、粒子数を保つために $\\mu$ は $\\mu_0$ から $\\frac{\\pi^2}{12}(T/T_F)^2$ だけわずかに低下します。',
      },
    ],
  },
};
