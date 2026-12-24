// 電気統計学（講義資料 第2〜14回 ＋ 過去問17年分 st2008〜st2024）期末試験対策コンテンツ
// 17年連続100%出題の「変数変換 Y=g(X)」「離散・連続分布の期待値/分散」、頻出の「積率母関数」「3公理証明」「チェビシェフ」「独立性・ポアソン再生性」を完全網羅。

export const ELECTRICAL_STATISTICS_CONTENT = {
  notice:
    '授業レジュメ（第2〜14回）と**過去問17年分（2008〜2024年度 `st2008〜st2024.pdf`）**を徹底分析した試験得点特化ページです。17年間ほぼ毎年同じ定番パターン（①変数変換 $Y=g(X)$ の密度関数［17/17年］、②離散・連続分布の期待値/分散［17/17年］、③積率母関数 $\\phi(\\theta)$［10/17年］、④確率の3公理証明［9/17年］、⑤チェビシェフ・独立性・ポアソン再生性［各5回前後］）が出題されているため、これらを型通りに解き切れば高得点が狙えます。',

  examFocusTocLabel: '◎ 17年分析 必出6大テーマ',
  examFocusKicker: '17-YEAR PAST EXAM ANALYSIS (2008–2024)',
  examFocusHeading: '◎ 過去問17年分から厳選：期末試験 必出6大テーマ',

  essayTocLabel: '定番証明・計算ドリル（5問）',
  essayKicker: 'RECURRING PROOF & DERIVATION DRILLS',
  essayHeading: '◎ 定番計算＆証明ドリル（型を覚えて満点を取る）',

  unitsTocLabel: '講義第2〜14回 体系解説',
  unitsKicker: 'LECTURE NOTES — SESSIONS 02 TO 14',
  unitsHeading: '授業レジュメ（第2〜14回）重要公式・導出まとめ',

  quizTocLabel: '4択過去問ドリル（24問）',

  exercisesTocLabel: '過去問2024〜2016 厳選12題',
  exercisesKicker: 'PAST EXAM WORKED SOLUTIONS (2016–2024)',
  exercisesHeading: '最新2024年度〜頻出過去問 12題＋完全解答',

  examHighlights: [
    {
      tag: '17/17年 毎年100%出題',
      title: '変数変換 $Y = g(X)$ の確率密度関数 $f_Y(y)$',
      summary:
        '線形変換 $Y=aX+b$（特に $a\\lt 0$ の不等号反転注意！）および $Y=X^2$（2016/2020/2024 はすべて指数分布 $e^{-x}$）、$Y=\\sqrt{X}$。分布関数 $F_Y(y)$ から微分する手順を完全定着。',
      keyFormula: '$$f_Y(y) = \\frac{d}{dy} F_Y(y), \\qquad Y=aX+b \\implies f_Y(y) = \\frac{1}{|a|} f_X\\!\\left(\\frac{y-b}{a}\\right)$$',
      targetAnchor: '#drill-transform',
    },
    {
      tag: '17/17年 毎年100%出題',
      title: '離散分布（幾何・ポアソン・二項）＆連続分布の期待値・分散',
      summary:
        '最終大問で毎年出題。$P_i = p(1-p)^i$（$2\\cdot 3^{-(k+1)}$ や $5^i/6^{i+1}$ を見抜く！）、$e^{-\\lambda}\\lambda^i/i!$、連続分布 $xe^{-x}$（$\\Gamma$関数で一撃）やラプラス分布を網羅。',
      keyFormula: '$$G(s)=\\sum_k P_k s^k:\\quad E[X]=G\'(1),\\quad \\mathrm{Var}[X]=G\'\'(1)+G\'(1)-\\{G\'(1)\\}^2$$',
      targetAnchor: '#drill-dist-ev',
    },
    {
      tag: '10/17年 超頻出',
      title: '積率母関数 $\\phi(\\theta)$ から $E[(X-1)^3],\\; E[(X-2)^2]$ を求める',
      summary:
        '2024年は $\\phi(\\theta)=e^{\\theta^2/2}$ で $E[(X-1)^3]$、2023年は $\\frac{1}{1-\\theta}$ で $E[(X-2)^2]$、2021年は $\\frac{2}{2-\\theta}$ で $E[(X+1)^3]$。$\\phi^{(k)}(0)=E[X^k]$ を使う。',
      keyFormula: '$$\\phi(\\theta) = E[e^{\\theta X}], \\qquad E[X^k] = \\left.\\frac{d^k \\phi(\\theta)}{d\\theta^k}\\right|_{\\theta=0}$$',
      targetAnchor: '#drill-mgf-pgf',
    },
    {
      tag: '9/17年 証明の王道',
      title: '確率の3公理からの証明（余事象・単調性・加法定理）',
      summary:
        '3公理 (1)$0\\le P(A)\\le 1$、(2)$P(I)=1, P(\\emptyset)=0$、(3)排反加法性のみを使って、$P(\\bar{A})=1-P(A)$、$A\\subseteq B\\Rightarrow P(A)\\le P(B)$、加法定理を厳密証明。',
      keyFormula: '$$P(A\\cup B) = P(A) + P(B) - P(A\\cap B) \\quad\\text{（排反分解が鍵！）}$$',
      targetAnchor: '#drill-axioms-chebyshev',
    },
    {
      tag: '5/17年 定番証明',
      title: 'チェビシェフの不等式の証明（連続分布 $f(x)$ 版）',
      summary:
        '2009・2015・2016・2017・2022年に出題。分散の積分 $\\sigma^2 = \\int_{-\\infty}^{\\infty}(x-\\mu)^2 f(x)\\,dx$ を3区間に分け、$|x-\\mu|\\gt k\\sigma$ の領域を下から $k^2\\sigma^2$ で評価する。',
      keyFormula: '$$\\Pr\\{|X - \\mu| \\gt k\\sigma\\} \\lt \\frac{1}{k^2} \\qquad (k \\gt 0)$$',
      targetAnchor: '#drill-axioms-chebyshev',
    },
    {
      tag: '2024年 W出題！',
      title: '独立性の証明（$E[XY]=E[X]E[Y]$・分散加法性）＆ポアソン再生性',
      summary:
        '2024年は問4で $E[XY]=E[X]E[Y]$、問6で独立ポアソン和の再生性が両方出題！独立和の母関数が「母関数の積」になる性質から一発で証明できる。',
      keyFormula: '$$G_{X_1+\\dots+X_N}(s) = \\prod_{i=1}^N e^{\\lambda_i(s-1)} = e^{(\\sum \\lambda_i)(s-1)}$$',
      targetAnchor: '#drill-indep-poisson',
    },
  ],

  examStrategy: {
    tocLabel: '17年出題傾向＆失点回避ルール',
    kicker: '17-YEAR TREND & ZERO-MISTAKE STRATEGY',
    heading: '過去問17年分の出題傾向表＆計算ミス回避の鉄則',
    rules: [
      {
        severity: 'danger',
        badge: '鉄則1｜変数変換',
        title: '$a \\lt 0$ の線形変換 $Y=aX+b$ は不等号が反転し絶対値 $|a|$ が付く',
        detail:
          '`2012, 2014, 2017, 2021` で出題された $Y = -2X + 1$ や $Y = -2X + 3$ で最も多いミスが「$-1/2$ を掛けて密度関数が負になる」こと！$F_Y(y) = \\Pr\\{X \\ge (y-b)/a\\} = 1 - F_X((y-b)/a)$ なので微分するとマイナスが打ち消し合い、必ず **$\\frac{1}{|a|}$**（正！）になる。また **$y$ の定義域（$f_Y(y)=0$ の範囲も含む）**を必ず明記する。',
      },
      {
        severity: 'danger',
        badge: '鉄則2｜幾何分布',
        title: '$2\\cdot 3^{-(k+1)}$ や $5^i/6^{i+1}$ を見たら即「幾何分布 $p(1-p)^k$」に直す',
        detail:
          '過去問では幾何分布がそのまま $p(1-p)^k$ と書かれず、$2\\times 3^{-(k+1)} = \\frac{2}{3}(\\frac{1}{3})^k$（2008・2023年、$p=2/3$）や $\\frac{5^i}{6^{i+1}} = \\frac{1}{6}(\\frac{5}{6})^i$（2017・2021年、$p=1/6$）の形で出題される。この講義の幾何分布は **$k=0,1,2,\\dots$ 始まり**なので、$E[X]=\\frac{1-p}{p}$、$\\mathrm{Var}[X]=\\frac{1-p}{p^2}$（$1/p$ ではない！）に要注意！',
      },
      {
        severity: 'danger',
        badge: '鉄則3｜連続積分',
        title: '$\\int_0^\\infty x^n e^{-x}\\,dx = n!$（$\\Gamma(n+1)=n!$）を必ず使いこなす',
        detail:
          '`2015, 2021, 2024` で3回出題された $f(x)=xe^{-x}\\,(x\\ge 0)$ は部分積分で何度も計算すると符号ミスしやすい。$\\int_0^\\infty x^n e^{-x}\\,dx = n!$ を知っていれば、$E[X]=\\int_0^\\infty x^2 e^{-x}dx = 2! = 2$、$E[X^2]=\\int_0^\\infty x^3 e^{-x}dx = 3! = 6$、$\\mathrm{Var}[X]=6-2^2=2$ と10秒で正確に検算できる！',
      },
      {
        severity: 'warn',
        badge: '鉄則4｜母関数',
        title: '積率母関数 $\\phi(\\theta)$ は「微分」と「マクローリン展開」を使い分ける',
        detail:
          '$\\phi(\\theta) = e^{\\theta^2/2}$（2014/2022/2024）は展開すれば $1 + \\frac{1}{2}\\theta^2 + \\frac{1}{8}\\theta^4 + \\dots$ なので、係数比較 $\\frac{E[X^k]}{k!}$ から $E[X]=0,\\; E[X^2]=1,\\; E[X^3]=0,\\; E[X^4]=3$ が暗算で求まる！$\\frac{a}{a-\\theta} = (1-\\theta/a)^{-1}$ は $k$ 階微分が $k!/a^k$（指数分布）。',
      },
      {
        severity: 'warn',
        badge: '鉄則5｜確率母関数',
        title: '分散は $G\'\'(1) - \\{G\'(1)\\}^2$ ではなく **$G\'\'(1) + G\'(1) - \\{G\'(1)\\}^2$**！',
        detail:
          '確率母関数 $G(s)$ の2階微分は $G\'\'(1) = E[X(X-1)] = E[X^2] - E[X]$ である。したがって $E[X^2] = G\'\'(1) + G\'(1)$ となり、**$+ G\'(1)$ を足し忘れる**のが定番の失点パターン！積率母関数 $\\phi\'\'(0) = E[X^2]$ との違いを明確に区別しよう。',
      },
      {
        severity: 'warn',
        badge: '鉄則6｜3公理証明',
        title: '公理(3)を使う前に必ず「2つの事象が排反（$\\cap = \\emptyset$）」と明記する',
        detail:
          '3公理からの証明では、単に集合を分けるだけでなく「$A \\cap \\bar{A} = \\emptyset$ かつ $A \\cup \\bar{A} = I$」「$A \\cap (B\\setminus A) = \\emptyset$ かつ $A \\cup (B\\setminus A) = B$」と**排反性と和集合の両方**を明記して公理(3)を適用すると減点されない。',
      },
    ],
    trendTable: {
      headers: ['出題パターン', '17年中回数', '出題年度（`st2008〜2024`）', '最頻出の具体例・対策'],
      rows: [
        ['**① 変数変換 $Y=g(X)$ の密度関数**', '**17 / 17年**', '2008〜2024 全年', '$Y=X^2$（指数・一様）、$Y=\\pm 2X+b$（正規・指数）、$Y=\\sqrt{X}$'],
        ['**② 離散・連続分布の期待値＆分散**', '**17 / 17年**', '2008〜2024 全年', '幾何・ポアソン・二項、$xe^{-x}$・$3x^2$・一様・ラプラス'],
        ['**③ 積率母関数 $\\phi(\\theta)$ の計算**', '**10 / 17年**', '11, 13, 14, 15, 18, 21, 22, 23, 24', '$e^{\\theta^2/2},\\; \\frac{1}{1-\\theta},\\; \\frac{2}{2-\\theta}$ から $E[(aX+b)^{2\\text{or}3}]$'],
        ['**④ 確率の3公理からの証明**', '**9 / 17年**', '08, 09, 11, 12, 14, 15, 18, 19, 22', '$P(\\bar{A})=1-P(A)$、$A\\subseteq B$、加法定理'],
        ['**⑤ チェビシェフの不等式の証明**', '**5 / 17年**', '09, 15, 16, 17, 22', '連続分布 $f(x)$ の3区間積分分割による証明'],
        ['**⑥ 独立性証明・ポアソン再生性**', '**6 / 17年**', '08, 10, 13, 16, 23, 24', '$E[XY]=E[X]E[Y]$、$\\mathrm{Var}[X+Y]$、$X=\\sum X_i \\sim \\mathrm{Po}(\\sum\\lambda_i)$'],
        ['**⑦ 記述統計公式・サイコロ/コイン**', '**13 / 17年**', '08〜10, 12〜17, 19〜21, 23, 24', '分散/共分散展開、0-1データ（2024）、コイン5回・サイコロ2個'],
      ],
    },
  },

  essayDrills: [
    {
      id: 'transform',
      badge: '毎年100%出題 01｜2016・2020・2024年 同一出題',
      title: '変数変換 $Y=X^2$（指数分布）および $Y=-2X+1$（標準正規）の密度関数',
      situation:
        '(1) 確率変数 $X$ の確率密度関数が $f_X(x) = e^{-x}\\;(x\\ge 0),\\; 0\\;(x\\lt 0)$ のとき、$Y = X^2$ の確率密度関数 $f_Y(y)$ を求めよ（2016・2020・2024年）。<br/>(2) $X$ が標準正規分布 $f_X(x)=\\frac{1}{\\sqrt{2\\pi}}e^{-x^2/2}$ に従うとき、$Y = -2X + 1$ の確率密度関数 $f_Y(y)$ を求めよ（2017・2021年）。',
      svg: `<svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="変数変換Y=X^2とY=-2X+1の手順図">
  <rect x="0" y="0" width="560" height="250" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="600" font-family="sans-serif">変数変換の必勝3ステップ：F_Y(y) = Pr{g(X) &lt;= y} → 場合分け → 微分</text>

  <rect x="20" y="44" width="252" height="184" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="146" y="65" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(1) Y = X²（f_X(x) = e⁻ˣ, x &gt;= 0）</text>
  <text x="34" y="88" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">① y &lt; 0 のとき：X² &lt;= y は不可能</text>
  <text x="44" y="105" fill="#94a3b8" font-size="10.5" font-family="monospace">F_Y(y) = 0  ⇒  f_Y(y) = 0</text>
  <text x="34" y="130" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">② y &gt;= 0（X &gt;= 0 より 0 &lt;= X &lt;= √y）</text>
  <text x="44" y="148" fill="#86efac" font-size="10.5" font-family="monospace">F_Y(y) = F_X(√y) = 1 − e^(−√y)</text>
  <text x="34" y="174" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">③ y で微分（合成関数 (√y)′ = 1/(2√y)）</text>
  <text x="44" y="196" fill="#fcd34d" font-size="11" font-weight="600" font-family="monospace">f_Y(y) = e^(−√y) / (2√y)  (y &gt; 0)</text>
  <text x="34" y="216" fill="#94a3b8" font-size="9.5" font-family="sans-serif">※ y=0 は分母0なので y &gt; 0 と書く</text>

  <rect x="288" y="44" width="252" height="184" rx="8" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="414" y="65" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="600" font-family="sans-serif">(2) Y = −2X + 1（負の傾き注意！）</text>
  <text x="302" y="88" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">① −2X + 1 &lt;= y を X について解く</text>
  <text x="312" y="105" fill="#fda4af" font-size="10.5" font-family="monospace">X &gt;= (1 − y)/2 （不等号が反転！）</text>
  <text x="302" y="130" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">② 分布関数で表す</text>
  <text x="312" y="148" fill="#86efac" font-size="10.5" font-family="monospace">F_Y(y) = 1 − F_X((1 − y)/2)</text>
  <text x="302" y="174" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">③ y で微分（− と −1/2 で +1/2）</text>
  <text x="312" y="196" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="monospace">f_Y(y) = (1/2)·f_X((1−y)/2)</text>
  <text x="312" y="216" fill="#cbd5e1" font-size="10" font-family="sans-serif">→ 平均 1、標準偏差 2 の正規分布 N(1, 2²)</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：必ず分布関数 $F_Y(y) = \\Pr\\{Y \\le y\\}$ から出発する',
          detail:
            '公式の丸暗記だと符号ミスや定義域ミスが起きる。常に $F_Y(y) = \\Pr\\{g(X) \\le y\\}$ を $X$ の不等式に書き換える。',
        },
        {
          step: 'Step 2：(1) $Y=X^2$ では $y \\lt 0$ と $y \\ge 0$ で場合分け',
          detail:
            '$X \\ge 0$ なので $y \\lt 0$ では $F_Y(y)=0$。$y \\ge 0$ では $\\Pr\\{X^2 \\le y\\} = \\Pr\\{0 \\le X \\le \\sqrt{y}\\} = F_X(\\sqrt{y})$。両辺を $y$ で微分すると $f_Y(y) = f_X(\\sqrt{y})\\cdot\\frac{1}{2\\sqrt{y}} = \\frac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}\\; (y \\gt 0)$。',
        },
        {
          step: 'Step 3：(2) $Y = -2X + 1$ は負数で割るので不等号が反転',
          detail:
            '$-2X + 1 \\le y \\iff X \\ge \\frac{1-y}{2}$。よって $F_Y(y) = 1 - F_X\\!\\left(\\frac{1-y}{2}\\right)$。微分すると $-f_X\\!\\left(\\frac{1-y}{2}\\right)\\cdot\\left(-\\frac{1}{2}\\right) = \\frac{1}{2}f_X\\!\\left(\\frac{1-y}{2}\\right)$。',
        },
        {
          step: 'Step 4：代入して整理し、平均・分散の検算を行う',
          detail:
            '$f_Y(y) = \\frac{1}{2\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(y-1)^2}{8}\\right)$。$X\\sim N(0,1)$ より $Y=-2X+1 \\sim N(1, (-2)^2) = N(1, 4)$ の密度関数と完全一致！',
        },
      ],
      modelAnswer:
        '(1) $Y$ の分布関数を $F_Y(y) = \\Pr\\{X^2 \\le y\\}$ とする。$y \\lt 0$ のとき $F_Y(y) = 0$ より $f_Y(y) = 0$。$y \\ge 0$ のとき $X \\ge 0$ より $F_Y(y) = \\Pr\\{0 \\le X \\le \\sqrt{y}\\} = \\int_0^{\\sqrt{y}} e^{-x}\\,dx = 1 - e^{-\\sqrt{y}}$。これを $y$ で微分して $f_Y(y) = \\dfrac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}\\; (y \\gt 0)$、$0\\; (y \\le 0)$。<br/>(2) $F_Y(y) = \\Pr\\{-2X+1 \\le y\\} = \\Pr\\{X \\ge \\frac{1-y}{2}\\} = 1 - F_X\\!\\left(\\frac{1-y}{2}\\right)$。これを $y$ で微分すると $f_Y(y) = -f_X\\!\\left(\\frac{1-y}{2}\\right)\\cdot\\left(-\\frac{1}{2}\\right) = \\dfrac{1}{2\\sqrt{2\\pi}} e^{-\\frac{(y-1)^2}{8}}\\; (-\\infty \\lt y \\lt \\infty)$。',
    },
    {
      id: 'mgf-pgf',
      badge: '10/17年出題 02｜2024問3・2023問3・2021問5',
      title: '積率母関数 $\\phi(\\theta)$ からの高次モーメント計算（3定番パターン）',
      situation:
        '次の過去問3題を解け。<br/>(1) 2024問3：$\\phi(\\theta) = e^{\\theta^2/2}$ のとき $E[(X-1)^3]$。<br/>(2) 2023問3：$\\phi(\\theta) = \\dfrac{1}{1-\\theta}$ のとき $E[(X-2)^2]$。<br/>(3) 2021問5：$\\phi(\\theta) = \\dfrac{2}{2-\\theta}\\;(\\theta\\lt 2)$ のとき $E[(X+1)^3]$。',
      svg: `<svg viewBox="0 0 560 235" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="積率母関数からの高次モーメント計算まとめ">
  <rect x="0" y="0" width="560" height="235" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="600" font-family="sans-serif">積率母関数 φ(θ) の定番3パターンと E[Xᵏ] = φ⁽ᵏ⁾(0)</text>

  <rect x="18" y="44" width="168" height="172" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="102" y="66" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">① φ(θ) = e^(θ²/2)</text>
  <text x="102" y="84" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">（標準正規 N(0,1)）</text>
  <text x="30" y="108" fill="#e2e8f0" font-size="10.5" font-family="monospace">1 + θ²/2 + θ⁴/8 + ...</text>
  <text x="30" y="130" fill="#86efac" font-size="10.5" font-family="monospace">E[X] = 0, E[X²] = 1</text>
  <text x="30" y="148" fill="#86efac" font-size="10.5" font-family="monospace">E[X³] = 0, E[X⁴] = 3</text>
  <text x="102" y="182" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">2024: E[(X−1)³] = −4</text>
  <text x="102" y="200" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">2022: E[(X−3)²] = 10</text>

  <rect x="196" y="44" width="168" height="172" rx="8" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="280" y="66" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="600" font-family="sans-serif">② φ(θ) = 1/(1−θ)</text>
  <text x="280" y="84" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">（指数分布 λ=1）</text>
  <text x="208" y="108" fill="#e2e8f0" font-size="10.5" font-family="monospace">φ⁽ᵏ⁾(θ) = k!/(1−θ)ᵏ⁺¹</text>
  <text x="208" y="130" fill="#86efac" font-size="10.5" font-family="monospace">E[X] = 1, E[X²] = 2</text>
  <text x="208" y="148" fill="#86efac" font-size="10.5" font-family="monospace">E[X³] = 6</text>
  <text x="280" y="182" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">2023: E[(X−2)²] = 2</text>
  <text x="280" y="200" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">（2 − 4(1) + 4 = 2）</text>

  <rect x="374" y="44" width="168" height="172" rx="8" fill="#0f172a" stroke="#86efac" stroke-width="1.3"/>
  <text x="458" y="66" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="600" font-family="sans-serif">③ φ(θ) = 2/(2−θ)</text>
  <text x="458" y="84" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">（指数分布 λ=2）</text>
  <text x="386" y="108" fill="#e2e8f0" font-size="10.5" font-family="monospace">φ⁽ᵏ⁾(0) = k! / 2ᵏ</text>
  <text x="386" y="130" fill="#86efac" font-size="10.5" font-family="monospace">E[X] = 1/2, E[X²] = 1/2</text>
  <text x="386" y="148" fill="#86efac" font-size="10.5" font-family="monospace">E[X³] = 3/4</text>
  <text x="458" y="182" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">2021: E[(X+1)³] = 19/4</text>
  <text x="458" y="200" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="sans-serif">（3/4 + 3/2 + 3/2 + 1）</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：期待値の線形性で多項式を展開する',
          detail:
            'まず $E[(X-1)^3] = E[X^3] - 3E[X^2] + 3E[X] - 1$ のように $E[X], E[X^2], E[X^3]$ の1次結合へ展開しておく。',
        },
        {
          step: 'Step 2：(1) $\\phi(\\theta)=e^{\\theta^2/2}$ の1〜3階微分',
          detail:
            '$\\phi\'(\\theta)=\\theta e^{\\theta^2/2} \\Rightarrow E[X]=0$。$\\phi\'\'(\\theta)=(1+\\theta^2)e^{\\theta^2/2} \\Rightarrow E[X^2]=1$。$\\phi\'\'\'(\\theta)=(3\\theta+\\theta^3)e^{\\theta^2/2} \\Rightarrow E[X^3]=0$。代入して $0 - 3(1) + 3(0) - 1 = \\mathbf{-4}$。',
        },
        {
          step: 'Step 3：(2) $\\phi(\\theta)=(1-\\theta)^{-1}$ の1・2階微分',
          detail:
            '$\\phi\'(\\theta)=(1-\\theta)^{-2} \\Rightarrow E[X]=1$、$\\phi\'\'(\\theta)=2(1-\\theta)^{-3} \\Rightarrow E[X^2]=2$。よって $E[(X-2)^2] = 2 - 4(1) + 4 = \\mathbf{2}$。',
        },
        {
          step: 'Step 4：(3) $\\phi(\\theta)=2(2-\\theta)^{-1}$ の1〜3階微分',
          detail:
            '$\\phi\'(0)=2/4=1/2$、$\\phi\'\'(0)=4/8=1/2$、$\\phi\'\'\'(0)=12/16=3/4$。よって $E[(X+1)^3] = \\frac{3}{4} + 3\\cdot\\frac{1}{2} + 3\\cdot\\frac{1}{2} + 1 = \\mathbf{19/4}$。',
        },
      ],
      modelAnswer:
        '(1) $\\phi\'(0)=0,\\; \\phi\'\'(0)=1,\\; \\phi\'\'\'(0)=0$ より $E[X]=0,\\; E[X^2]=1,\\; E[X^3]=0$。したがって $E[(X-1)^3] = E[X^3] - 3E[X^2] + 3E[X] - 1 = 0 - 3 + 0 - 1 = -4$。<br/>(2) $\\phi\'(0)=1,\\; \\phi\'\'(0)=2$ より $E[X]=1,\\; E[X^2]=2$。したがって $E[(X-2)^2] = E[X^2] - 4E[X] + 4 = 2 - 4 + 4 = 2$。<br/>(3) $\\phi\'(0)=1/2,\\; \\phi\'\'(0)=1/2,\\; \\phi\'\'\'(0)=3/4$ より $E[(X+1)^3] = E[X^3] + 3E[X^2] + 3E[X] + 1 = \\frac{3}{4} + \\frac{3}{2} + \\frac{3}{2} + 1 = \\frac{19}{4}$。',
    },
    {
      id: 'axioms-chebyshev',
      badge: '証明定番 03｜3公理9回・チェビシェフ5回出題',
      title: '確率の3公理からの証明 ＆ チェビシェフの不等式（連続分布版）',
      situation:
        '(1) 確率の3公理から ①$P(\\bar{A})=1-P(A)$、②$A\\subseteq B \\Rightarrow P(A)\\le P(B)$、③$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ を証明せよ。<br/>(2) 連続確率変数 $X$（平均 $\\mu$、標準偏差 $\\sigma$、密度関数 $f(x)$）に対し、チェビシェフの不等式 $\\Pr\\{|X-\\mu|\\gt k\\sigma\\} \\lt 1/k^2\\;(k\\gt 0)$ を証明せよ。',
      svg: `<svg viewBox="0 0 560 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="排反分解のベン図とチェビシェフ不等式の3区間積分分割">
  <rect x="0" y="0" width="560" height="245" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="136" y="24" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">排反分解（加法定理の証明）</text>
  <circle cx="102" cy="112" r="52" fill="#7dd3fc" fill-opacity="0.18" stroke="#7dd3fc" stroke-width="1.5"/>
  <circle cx="164" cy="112" r="52" fill="#f9a8d4" fill-opacity="0.16" stroke="#f9a8d4" stroke-width="1.5"/>
  <text x="78" y="116" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="sans-serif">A</text>
  <text x="133" y="116" text-anchor="middle" fill="#fef08a" font-size="10" font-family="sans-serif">A∩B</text>
  <text x="188" y="116" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-family="sans-serif">B\A</text>
  <text x="136" y="186" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="sans-serif">A∪B = A ∪ (B\A) [排反]</text>
  <text x="136" y="204" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="sans-serif">B = (A∩B) ∪ (B\A) [排反]</text>
  <text x="136" y="224" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">→ P(B\A) を消去すれば完成！</text>

  <line x1="274" y1="18" x2="274" y2="230" stroke="#1e293b" stroke-width="1.4"/>

  <text x="418" y="24" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="600" font-family="sans-serif">チェビシェフの不等式（3区間積分分割）</text>
  <path d="M 294 172 Q 340 168 372 108 Q 418 42 464 108 Q 496 168 542 172" fill="none" stroke="#c4b5fd" stroke-width="2"/>
  <path d="M 294 172 L 348 172 L 348 142 Q 325 166 294 172 Z" fill="#fb7185" fill-opacity="0.35"/>
  <path d="M 488 172 L 542 172 Q 511 166 488 142 Z" fill="#fb7185" fill-opacity="0.35"/>
  <line x1="290" y1="172" x2="546" y2="172" stroke="#64748b" stroke-width="1.2"/>
  <line x1="348" y1="138" x2="348" y2="176" stroke="#fb7185" stroke-dasharray="3 2"/>
  <line x1="418" y1="68" x2="418" y2="176" stroke="#7dd3fc" stroke-dasharray="3 2"/>
  <line x1="488" y1="138" x2="488" y2="176" stroke="#fb7185" stroke-dasharray="3 2"/>
  <text x="348" y="191" text-anchor="middle" fill="#fda4af" font-size="9.5" font-family="monospace">μ−kσ</text>
  <text x="418" y="191" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-family="monospace">μ</text>
  <text x="488" y="191" text-anchor="middle" fill="#fda4af" font-size="9.5" font-family="monospace">μ+kσ</text>
  <text x="418" y="212" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="sans-serif">赤領域では (x−μ)² &gt; k²σ²、中央は &gt;= 0</text>
  <text x="418" y="229" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">σ² &gt; k²σ²·Pr{|X−μ|&gt;kσ} ⇒ Pr &lt; 1/k²</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：余事象と単調性の証明',
          detail:
            '①$A \\cup \\bar{A} = I,\\; A \\cap \\bar{A} = \\emptyset$ より公理(2)(3)から $1 = P(I) = P(A) + P(\\bar{A})$。<br/>②$A \\subseteq B$ のとき $B = A \\cup (B\\cap\\bar{A})$（排反）より公理(3)から $P(B) = P(A) + P(B\\cap\\bar{A})$。公理(1)より $P(B\\cap\\bar{A}) \\ge 0$ なので $P(A) \\le P(B)$。',
        },
        {
          step: 'Step 2：加法定理の証明',
          detail:
            '排反分解 $A \\cup B = A \\cup (\\bar{A}\\cap B)$ と $B = (A\\cap B) \\cup (\\bar{A}\\cap B)$ に公理(3)を適用すると、$P(A\\cup B) = P(A) + P(\\bar{A}\\cap B)$ かつ $P(B) = P(A\\cap B) + P(\\bar{A}\\cap B)$。後式から $P(\\bar{A}\\cap B) = P(B) - P(A\\cap B)$ を代入して完成！',
        },
        {
          step: 'Step 3：チェビシェフの不等式 — 分散の積分を3分割',
          detail:
            '$\\sigma^2 = \\int_{-\\infty}^{\\infty}(x-\\mu)^2 f(x)\\,dx = \\int_{-\\infty}^{\\mu-k\\sigma} + \\int_{\\mu-k\\sigma}^{\\mu+k\\sigma} + \\int_{\\mu+k\\sigma}^{\\infty}$。',
        },
        {
          step: 'Step 4：中央を $0$ 以上で落とし、両端を $(x-\\mu)^2 \\gt k^2\\sigma^2$ で下から抑える',
          detail:
            '$\\sigma^2 \\gt k^2\\sigma^2\\left(\\int_{-\\infty}^{\\mu-k\\sigma} f(x)\\,dx + \\int_{\\mu+k\\sigma}^{\\infty} f(x)\\,dx\\right) = k^2\\sigma^2 \\Pr\\{|X-\\mu|\\gt k\\sigma\\}$。両辺を $k^2\\sigma^2 \\gt 0$ で割れば $\\Pr\\{|X-\\mu|\\gt k\\sigma\\} \\lt 1/k^2$。',
        },
      ],
      modelAnswer:
        '(1) ①$A\\cup\\bar{A}=I$ かつ $A\\cap\\bar{A}=\\emptyset$ より公理(2)(3)から $P(A)+P(\\bar{A})=P(I)=1$、よって $P(\\bar{A})=1-P(A)$。②$A\\subseteq B$ より $B=A\\cup(B\\cap\\bar{A})$（排反）なので $P(B)=P(A)+P(B\\cap\\bar{A})$。公理(1)より $P(B\\cap\\bar{A})\\ge 0$ ゆえ $P(A)\\le P(B)$。③排反分解 $A\\cup B=A\\cup(\\bar{A}\\cap B)$ と $B=(A\\cap B)\\cup(\\bar{A}\\cap B)$ に公理(3)を用い、$P(\\bar{A}\\cap B)=P(B)-P(A\\cap B)$ を代入すると $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$。<br/>(2) $\\sigma^2 = \\int_{-\\infty}^{\\mu-k\\sigma}(x-\\mu)^2 f(x)dx + \\int_{\\mu-k\\sigma}^{\\mu+k\\sigma}(x-\\mu)^2 f(x)dx + \\int_{\\mu+k\\sigma}^{\\infty}(x-\\mu)^2 f(x)dx$。中央項は $\\ge 0$、両端では $(x-\\mu)^2 \\gt k^2\\sigma^2$ より $\\sigma^2 \\gt k^2\\sigma^2\\left(\\int_{-\\infty}^{\\mu-k\\sigma}f(x)dx + \\int_{\\mu+k\\sigma}^{\\infty}f(x)dx\\right) = k^2\\sigma^2\\Pr\\{|X-\\mu|\\gt k\\sigma\\}$。両辺を $k^2\\sigma^2$ で割って $\\Pr\\{|X-\\mu|\\gt k\\sigma\\} \\lt 1/k^2$。',
    },
    {
      id: 'indep-poisson',
      badge: '2024年 W出題 04｜2013・2023・2024年',
      title: '独立確率変数の証明（$E[XY],\\; \\mathrm{Var}[X+Y]$）＆ポアソン分布の再生性',
      situation:
        '(1) 独立な連続確率変数 $X, Y$ に対し $E[XY] = E[X]E[Y]$ を示し、さらに $E[XY]=E[X]E[Y]$ から $\\mathrm{Var}[X+Y] = \\mathrm{Var}[X] + \\mathrm{Var}[Y]$ を証明せよ（2008/2010/2016/2023/2024）。<br/>(2) 互いに独立な $N$ 個のポアソン確率変数 $X_i \\sim \\mathrm{Po}(\\lambda_i)$ の和 $X = \\sum_{i=1}^N X_i$ がパラメータ $\\lambda = \\sum_{i=1}^N \\lambda_i$ のポアソン分布に従うことを示せ（2013・2024問6）。',
      svg: `<svg viewBox="0 0 560 225" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="独立性の二重積分分離とポアソン再生性の母関数証明">
  <rect x="0" y="0" width="560" height="225" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="600" font-family="sans-serif">独立性の2大証明：二重積分の分離 &amp; 母関数の積（ポアソン再生性）</text>

  <rect x="20" y="42" width="252" height="164" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="146" y="63" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(1) 独立 ⇒ E[XY]=E[X]E[Y] ⇒ Var和</text>
  <text x="34" y="86" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">独立より f_XY(x,y) = f_X(x)·f_Y(y)</text>
  <text x="34" y="106" fill="#86efac" font-size="10.5" font-family="monospace">∬ xy f_X(x)f_Y(y) dx dy</text>
  <text x="34" y="124" fill="#86efac" font-size="10.5" font-family="monospace">= (∫ x f_X dx)(∫ y f_Y dy)</text>
  <line x1="34" y1="138" x2="258" y2="138" stroke="#334155"/>
  <text x="34" y="158" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">Var[X+Y] = E[(X+Y)²] − (E[X]+E[Y])²</text>
  <text x="34" y="178" fill="#fcd34d" font-size="10.5" font-family="sans-serif">交差項 2(E[XY] − E[X]E[Y]) = 0 で消滅！</text>

  <rect x="288" y="42" width="252" height="164" rx="8" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="414" y="63" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="600" font-family="sans-serif">(2) ポアソン分布の再生性（2024問6）</text>
  <text x="302" y="86" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">① 各 X_i の確率母関数：G_i(s) = e^(λ_i(s−1))</text>
  <text x="302" y="108" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">② 独立和の母関数は積になる：</text>
  <text x="308" y="128" fill="#86efac" font-size="10.5" font-family="monospace">G_X(s) = Π G_i(s) = e^((Σλ_i)(s−1))</text>
  <text x="302" y="154" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">③ これは Po(Σλ_i) の母関数と一致</text>
  <text x="302" y="178" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">④ 母関数の一意性より X ~ Po(Σλ_i)！</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：独立の定義 $f_{XY}(x,y) = f_X(x)f_Y(y)$ を二重積分に代入',
          detail:
            '$E[XY] = \\int_{-\\infty}^\\infty\\int_{-\\infty}^\\infty xy f_X(x)f_Y(y)\\,dx\\,dy = \\left(\\int_{-\\infty}^\\infty x f_X(x)\\,dx\\right)\\left(\\int_{-\\infty}^\\infty y f_Y(y)\\,dy\\right) = E[X]E[Y]$。',
        },
        {
          step: 'Step 2：$\\mathrm{Var}[X+Y]$ を展開して交差項を消す',
          detail:
            '$\\mathrm{Var}[X+Y] = E[(X+Y)^2] - (E[X+Y])^2 = (E[X^2]-E[X]^2) + (E[Y^2]-E[Y]^2) + 2(E[XY]-E[X]E[Y]) = \\mathrm{Var}[X] + \\mathrm{Var}[Y]$。',
        },
        {
          step: 'Step 3：ポアソン分布の確率母関数を導出（$e^u = \\sum u^k/k!$）',
          detail:
            '$G_{X_i}(s) = \\sum_{k=0}^\\infty \\frac{e^{-\\lambda_i}\\lambda_i^k}{k!} s^k = e^{-\\lambda_i}\\sum_{k=0}^\\infty \\frac{(\\lambda_i s)^k}{k!} = e^{-\\lambda_i}e^{\\lambda_i s} = e^{\\lambda_i(s-1)}$。',
        },
        {
          step: 'Step 4：独立和の母関数は各母関数の積＋一意性で完結',
          detail:
            '$G_X(s) = E[s^{X_1+\\dots+X_N}] = \\prod_{i=1}^N E[s^{X_i}] = \\prod_{i=1}^N e^{\\lambda_i(s-1)} = e^{(\\sum_{i=1}^N \\lambda_i)(s-1)}$。これは母数 $\\lambda=\\sum\\lambda_i$ のポアソン分布の確率母関数と一致するため、母関数の一意性より $X \\sim \\mathrm{Po}(\\sum\\lambda_i)$。',
        },
      ],
      modelAnswer:
        '(1) $X, Y$ が独立より同時密度関数は $f_{XY}(x,y)=f_X(x)f_Y(y)$。よって $E[XY] = \\iint xy f_X(x)f_Y(y)\\,dx\\,dy = (\\int x f_X(x)dx)(\\int y f_Y(y)dy) = E[X]E[Y]$。また $\\mathrm{Var}[X+Y] = E[(X+Y)^2]-(E[X]+E[Y])^2 = (E[X^2]-E[X]^2)+(E[Y^2]-E[Y]^2)+2(E[XY]-E[X]E[Y]) = \\mathrm{Var}[X]+\\mathrm{Var}[Y]$。<br/>(2) $X_i \\sim \\mathrm{Po}(\\lambda_i)$ の確率母関数は $G_{X_i}(s)=\\sum_{k=0}^\\infty e^{-\\lambda_i}\\frac{(\\lambda_i s)^k}{k!} = e^{\\lambda_i(s-1)}$。$X_1,\\dots,X_N$ は独立なので $X=\\sum X_i$ の確率母関数は $G_X(s) = \\prod_{i=1}^N G_{X_i}(s) = e^{(\\sum_{i=1}^N \\lambda_i)(s-1)}$ となる。これはパラメータ $\\lambda = \\sum_{i=1}^N \\lambda_i$ のポアソン分布の確率母関数と一致するため、確率母関数と確率分布の1対1対応（一意性）より $X$ はパラメータ $\\lambda = \\sum_{i=1}^N \\lambda_i$ のポアソン分布に従う。',
    },
    {
      id: 'dist-ev',
      badge: '毎年100%出題 05｜2024問7・2023問5・2022問5',
      title: '幾何分布 $P_i=p(1-p)^i$ ＆ 連続分布 $f(x)=xe^{-x}$ の期待値・分散',
      situation:
        '2024年問7（2015・2021年とも同一系統）：次の確率分布の平均（期待値）と分散を求めよ。<br/>(a) 離散分布 $P_i = p(1-p)^i\\; (0\\lt p\\lt 1,\\; i=0,1,2,\\dots)$。<br/>(b) 連続分布 $f(x) = xe^{-x}\\;(x\\ge 0),\\; 0\\;(x\\lt 0)$。',
      svg: `<svg viewBox="0 0 560 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="幾何分布の確率母関数とxe^-xのガンマ関数計算">
  <rect x="0" y="0" width="560" height="220" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="600" font-family="sans-serif">2024問7：最終大問の鉄板ペア（幾何分布 G(s) ＋ 連続分布 Γ関数）</text>

  <rect x="20" y="42" width="252" height="160" rx="8" fill="#0f172a" stroke="#86efac" stroke-width="1.3"/>
  <text x="146" y="63" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="600" font-family="sans-serif">(a) 幾何分布 P_i = p(1−p)ⁱ (i=0,1,...)</text>
  <text x="34" y="86" fill="#e2e8f0" font-size="10.5" font-family="monospace">G(s) = p / (1 − (1−p)s)</text>
  <text x="34" y="106" fill="#e2e8f0" font-size="10.5" font-family="monospace">G′(1) = (1−p) / p</text>
  <text x="34" y="124" fill="#e2e8f0" font-size="10.5" font-family="monospace">G″(1) = 2(1−p)² / p²</text>
  <text x="34" y="152" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">E[X] = (1−p)/p</text>
  <text x="34" y="172" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">Var[X] = G″(1)+G′(1)−(G′(1))² = (1−p)/p²</text>
  <text x="34" y="191" fill="#94a3b8" font-size="9.5" font-family="sans-serif">※ p=2/3(2023) → E=1/2, V=3/4</text>

  <rect x="288" y="42" width="252" height="160" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="414" y="63" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(b) 連続分布 f(x) = x e⁻ˣ (x &gt;= 0)</text>
  <text x="302" y="86" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">公式: ∫₀^∞ xⁿ e⁻ˣ dx = Γ(n+1) = n!</text>
  <text x="302" y="108" fill="#86efac" font-size="10.5" font-family="monospace">E[X]  = ∫₀^∞ x² e⁻ˣ dx = 2! = 2</text>
  <text x="302" y="128" fill="#86efac" font-size="10.5" font-family="monospace">E[X²] = ∫₀^∞ x³ e⁻ˣ dx = 3! = 6</text>
  <text x="302" y="156" fill="#fcd34d" font-size="11" font-weight="600" font-family="sans-serif">E[X] = 2,   Var[X] = 6 − 2² = 2</text>
  <text x="302" y="180" fill="#94a3b8" font-size="9.5" font-family="sans-serif">※ 別解：φ(θ) = (1−θ)⁻² からも同じ結果！</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：(a) 幾何分布の確率母関数を無限等比級数で求める',
          detail:
            '$G(s) = \\sum_{i=0}^\\infty p(1-p)^i s^i = \\dfrac{p}{1-(1-p)s} = p\\{1-(1-p)s\\}^{-1}$（収束条件 $|(1-p)s|\\lt 1$ は $s=1$ を含む）。',
        },
        {
          step: 'Step 2：1階・2階微分して $s=1$ を代入',
          detail:
            '$G\'(s)=p(1-p)\\{1-(1-p)s\\}^{-2} \\Rightarrow G\'(1)=\\frac{1-p}{p}$。$G\'\'(s)=2p(1-p)^2\\{1-(1-p)s\\}^{-3} \\Rightarrow G\'\'(1)=\\frac{2(1-p)^2}{p^2}$。よって $\\mathrm{Var}[X]=\\frac{2(1-p)^2}{p^2}+\\frac{1-p}{p}-\\frac{(1-p)^2}{p^2}=\\frac{(1-p)^2+p(1-p)}{p^2}=\\mathbf{\\frac{1-p}{p^2}}$。',
        },
        {
          step: 'Step 3：(b) $f(x)=xe^{-x}$ は部分積分（または $\\Gamma$ 関数）で計算',
          detail:
            '$E[X] = \\int_0^\\infty x^2 e^{-x}\\,dx = [-x^2 e^{-x}]_0^\\infty + 2\\int_0^\\infty x e^{-x}\\,dx = 2\\cdot 1 = \\mathbf{2}$。',
        },
        {
          step: 'Step 4：$E[X^2]$ と分散 $\\mathrm{Var}[X] = E[X^2] - (E[X])^2$',
          detail:
            '$E[X^2] = \\int_0^\\infty x^3 e^{-x}\\,dx = 3\\int_0^\\infty x^2 e^{-x}\\,dx = 3\\cdot 2 = 6$。よって $\\mathrm{Var}[X] = 6 - 2^2 = \\mathbf{2}$。',
        },
      ],
      modelAnswer:
        '(a) 確率母関数は $G(s) = \\sum_{i=0}^\\infty p(1-p)^i s^i = \\dfrac{p}{1-(1-p)s}$。微分して $s=1$ を代入すると $G\'(1)=\\dfrac{1-p}{p}$、$G\'\'(1)=\\dfrac{2(1-p)^2}{p^2}$。したがって平均 $E[X] = G\'(1) = \\dfrac{1-p}{p}$、分散 $\\mathrm{Var}[X] = G\'\'(1) + G\'(1) - \\{G\'(1)\\}^2 = \\dfrac{1-p}{p^2}$。<br/>(b) 部分積分（または $\\int_0^\\infty x^n e^{-x}dx = n!$）より、平均 $E[X] = \\int_0^\\infty x^2 e^{-x}\\,dx = 2$、2次モーメント $E[X^2] = \\int_0^\\infty x^3 e^{-x}\\,dx = 6$。よって分散 $\\mathrm{Var}[X] = E[X^2] - (E[X])^2 = 6 - 2^2 = 2$。',
    },
  ],

  units: [
    {
      id: 'unit-descriptive',
      chapter: 'CHAPTER 01｜第1〜3回講義',
      title: '記述統計・変動係数・チェビシェフの不等式・共分散と相関係数',
      summary:
        '平均・分散・標準偏差の展開公式、平均の異なるデータを比較する変動係数、共分散の展開公式、相関係数 $-1\\le r\\le 1$ と回帰直線。',
      defaultOpen: true,
      blocks: [
        {
          heading: '1.1 分散・共分散の展開公式と変動係数（2009・2013・2016・2024年）',
          body:
            '$N$ 個のデータ $X_1,\\dots,X_N$ の平均 $\\bar{X}=\\frac{1}{N}\\sum X_i$ に対し、分散と共分散はそれぞれ展開公式が成り立つ（過去問でそのまま証明出題あり）。また、平均値が大きく異なるデータ同士の広がりを比較するには、標準偏差を平均で割った**変動係数 $\\sigma / \\mu$** を用いる。',
          formula: '$$\\frac{1}{N}\\sum_{i=1}^N (X_i - \\bar{X})^2 = \\frac{1}{N}\\sum_{i=1}^N X_i^2 - \\bar{X}^2, \\qquad \\frac{1}{N}\\sum_{i=1}^N (X_i-\\bar{X})(Y_i-\\bar{Y}) = \\frac{1}{N}\\sum_{i=1}^N X_i Y_i - \\bar{X}\\bar{Y}$$',
        },
        {
          heading: '1.2 相関係数 $r$ と回帰直線（第3回）',
          body:
            '共分散 $s_{XY}$ を各標準偏差の積 $s_X s_Y$ で割った $r = \\dfrac{s_{XY}}{s_X s_Y}$ を**相関係数**といい、任意のデータに対し **$-1 \\le r \\le 1$** を満たす。$r = \\pm 1$ のとき全データが一直線上に並び、$r \\approx 0$ のとき無相関（直線関係なし）。',
        },
      ],
    },
    {
      id: 'unit-axioms-rv',
      chapter: 'CHAPTER 02｜第4〜8回講義',
      title: '公理的確率・確率変数・分布関数・度数関数と確率密度関数',
      summary:
        '確率の3公理、分布関数 $F(x)$ の4つの基本性質（特に右連続性）、離散の度数関数 $P_k$ と連続の密度関数 $f(x)=F\'(x)$。',
      defaultOpen: false,
      blocks: [
        {
          heading: '2.1 分布関数 $F(x) = \\Pr\\{X \\le x\\}$ の4性質と密度関数',
          body:
            '分布関数 $F(x)$ は離散・連続を問わず定義でき、①$0\\le F(x)\\le 1$、②$\\lim_{x\\to -\\infty}F(x)=0,\\; \\lim_{x\\to\\infty}F(x)=1$、③**非減少関数**、④**右連続関数**（$\\lim_{x\\to a+0}F(x)=F(a)$、左連続とは限らない！）の4性質を持つ。連続分布の密度関数は $f(x) = F\'(x)$ であり、全積分 $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$（規格化条件：2019・2020年の定数 $c$ 決定に必須！）および $\\Pr\\{a\\le X\\le b\\} = \\int_a^b f(x)\\,dx = F(b)-F(a)$ を満たす。',
        },
      ],
    },
    {
      id: 'unit-transform',
      chapter: 'CHAPTER 03｜第9回講義（毎年100%出題！）',
      title: '確率変数の関数と変数変換 $Y = g(X)$',
      summary:
        '線形変換 $Y=aX+b$、2乗変換 $Y=X^2$、平方根変換 $Y=\\sqrt{X}$ の密度関数導出パターン総整理。',
      defaultOpen: false,
      blocks: [
        {
          heading: '3.1 過去問17年分の全変数変換パターン一覧',
          body:
            '必ず分布関数 $F_Y(y) = \\Pr\\{g(X)\\le y\\}$ を $X$ の範囲に書き換えてから微分する。',
          table: {
            headers: ['変換 $Y = g(X)$', '分布関数 $F_Y(y)$', '密度関数 $f_Y(y)$', '過去問出題例'],
            rows: [
              ['$Y = aX + b\\; (a\\gt 0)$', '$F_X\\!\\left(\\frac{y-b}{a}\\right)$', '$\\frac{1}{a} f_X\\!\\left(\\frac{y-b}{a}\\right)$', '2008, 2010, 2023'],
              ['$Y = aX + b\\; (a\\lt 0)$', '$1 - F_X\\!\\left(\\frac{y-b}{a}\\right)$', '$\\frac{1}{|a|} f_X\\!\\left(\\frac{y-b}{a}\\right)$', '2012, 2014, 2017, 2021'],
              ['$Y = X^2\\; (X\\ge 0)$', '$F_X(\\sqrt{y})\\; (y\\ge 0)$', '$\\frac{1}{2\\sqrt{y}} f_X(\\sqrt{y})\\; (y\\gt 0)$', '2011, 13, 15, 16, 18, 19, 20, 24'],
              ['$Y = \\sqrt{X}\\; (X\\ge 0)$', '$F_X(y^2)\\; (y\\ge 0)$', '$2y f_X(y^2)\\; (y\\ge 0)$', '2022（$f_Y(y)=2ye^{-y^2}$）'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-mgf-pgf',
      chapter: 'CHAPTER 04｜第10・11回講義',
      title: '積率母関数 $\\phi(\\theta)$ と確率母関数 $G(s)$',
      summary:
        '母関数によるモーメント計算の使い分け、$G(s)=\\phi(\\ln s)$ の関係、分散公式の致命的な違い。',
      defaultOpen: false,
      blocks: [
        {
          heading: '4.1 積率母関数 vs 確率母関数の比較表',
          body:
            '非負整数値をとる離散分布には $s = e^\\theta$ と置いた**確率母関数 $G(s)$** が圧倒的に便利。一方、連続分布や一般のモーメント計算には**積率母関数 $\\phi(\\theta)$** を使う。',
          table: {
            headers: ['項目', '積率母関数 $\\phi(\\theta)$', '確率母関数 $G(s)$（非負整数離散）'],
            rows: [
              ['定義', '$E[e^{\\theta X}] = \\int e^{\\theta x}f(x)\\,dx$（離散は $\\sum e^{\\theta k}P_k$）', '$E[s^X] = \\sum_{k=0}^\\infty P_k s^k$'],
              ['平均 $E[X]$', '$\\phi\'(0)$', '$G\'(1)$'],
              ['2次モーメント', '$E[X^2] = \\phi\'\'(0)$', '$G\'\'(1) = E[X(X-1)] = E[X^2] - E[X]$'],
              ['分散 $\\mathrm{Var}[X]$', '$\\phi\'\'(0) - \\{\\phi\'(0)\\}^2$', '$G\'\'(1) + G\'(1) - \\{G\'(1)\\}^2$（**$+G\'(1)$ 必須！**）'],
              ['独立和 $X+Y$', '$\\phi_{X+Y}(\\theta) = \\phi_X(\\theta)\\phi_Y(\\theta)$', '$G_{X+Y}(s) = G_X(s)G_Y(s)$'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-independent',
      chapter: 'CHAPTER 05｜第12・13回講義',
      title: '独立な確率変数と3大離散分布（二項・幾何・ポアソン）',
      summary:
        '独立の定義、$E[XY]=E[X]E[Y]$・分散加法性、二項分布からポアソン分布への極限導出、3大離散分布の母関数・期待値・分散・再生性。',
      defaultOpen: false,
      blocks: [
        {
          heading: '5.1 3大離散分布の完全比較表（第13回）',
          body:
            'ポアソン分布は二項分布で $np = \\lambda$ 一定のまま $n\\to\\infty$ とした極限から導かれる。',
          table: {
            headers: ['分布（記号）', '度数関数 $P_k$', '確率母関数 $G(s)$', '平均 $\\mu$', '分散 $\\sigma^2$'],
            rows: [
              ['**二項分布** $B(n,p)$', '$\\binom{n}{k}p^k(1-p)^{n-k}$', '$(ps + 1 - p)^n$', '$np$', '$np(1-p)$'],
              ['**幾何分布** $G(p)$', '$p(1-p)^k\\; (k=0,1,\\dots)$', '$\\dfrac{p}{1-(1-p)s}$', '$\\dfrac{1-p}{p}$', '$\\dfrac{1-p}{p^2}$'],
              ['**ポアソン分布** $\\mathrm{Po}(\\lambda)$', '$\\dfrac{e^{-\\lambda}\\lambda^k}{k!}\\; (k=0,1,\\dots)$', '$e^{\\lambda(s-1)}$', '$\\lambda$', '$\\lambda$'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-continuous',
      chapter: 'CHAPTER 06｜第14回講義',
      title: '4大連続分布（一様・ワイブル・指数・正規）と $\\Gamma$ 関数',
      summary:
        '一様分布の直接計算、ハザード関数 $h(t)=ct^\\alpha$ からのワイブル分布導出、指数分布（$p=1$）、正規分布とガンマ関数の性質。',
      defaultOpen: false,
      blocks: [
        {
          heading: '6.1 4大連続分布の公式まとめ（第14回）',
          body:
            '多項式型の密度関数（一様分布や $3x^2$ 等）は積率母関数より**直接積分の方が簡単**である点も第14回で強調されている。$\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}\\,dx$ の性質：$\\Gamma(s+1)=s\\Gamma(s)$、$\\Gamma(n)=(n-1)!$、$\\Gamma(1/2)=\\sqrt{\\pi}$。',
          table: {
            headers: ['分布', '密度関数 $f(x)$', '平均 $\\mu$', '分散 $\\sigma^2$', '特徴・用途'],
            rows: [
              ['**一様分布** $[a,b]$', '$\\frac{1}{b-a}\\; (a\\le x\\le b)$', '$\\frac{a+b}{2}$', '$\\frac{(b-a)^2}{12}$', '直接積分が最速（2008, 2023）'],
              ['**指数分布** $EP(\\theta)$', '$\\frac{1}{\\theta}e^{-x/\\theta}\\; (x\\ge 0)$', '$\\theta$', '$\\theta^2$', 'ワイブル $p=1$。ポアソン生起間隔'],
              ['**ワイブル分布** $W(p,\\theta)$', '$\\frac{p}{\\theta}(\\frac{x}{\\theta})^{p-1}e^{-(x/\\theta)^p}$', '$\\theta\\Gamma(1+\\frac{1}{p})$', '$\\theta^2\\{\\Gamma(1+\\frac{2}{p})-\\Gamma^2(1+\\frac{1}{p})\\}$', '$p\\gt 1$ 摩耗故障、$p=1$ 偶発故障'],
              ['**標準正規分布** $N(0,1)$', '$\\frac{1}{\\sqrt{2\\pi}}e^{-x^2/2}$', '$0$', '$1$', '$\\phi(\\theta)=e^{\\theta^2/2}$'],
            ],
          },
        },
      ],
    },
  ],

  exercises: [
    {
      groupTitle: '最新 2024年度 過去問（st2024）完全解答（全5問）',
      items: [
        {
          badge: '2024 問1｜0-1データ統計',
          question:
            '$N$ 個のデータのうち $R$ 個が `1`、$(N-R)$ 個が `0` であるとき、このデータの平均値 $\\bar{X}$ と分散 $s^2$ を求めよ。',
          hint: '分散は展開公式 $\\frac{1}{N}\\sum X_i^2 - \\bar{X}^2$ を使うと一瞬（$1^2=1,\\; 0^2=0$）！',
          solution:
            '和は $\\sum_{i=1}^N X_i = R\\cdot 1 + (N-R)\\cdot 0 = R$ なので平均 $\\bar{X} = \\mathbf{\\dfrac{R}{N}}$。<br/>また $X_i^2 = X_i$ より $\\frac{1}{N}\\sum X_i^2 = \\frac{R}{N}$。よって分散は $s^2 = \\dfrac{R}{N} - \\left(\\dfrac{R}{N}\\right)^2 = \\mathbf{\\dfrac{R(N-R)}{N^2}}$（$= p(1-p)$、ただし $p=R/N$）。',
        },
        {
          badge: '2024 問2｜変数変換',
          question:
            '$f_X(x) = e^{-x}\\;(x\\ge 0),\\; 0\\;(x\\lt 0)$ のとき $Y = X^2$ の確率密度関数 $f_Y(y)$ を求めよ（2016・2020年と完全同一）。',
          hint: '$F_Y(y)=\\Pr\\{X^2\\le y\\}=F_X(\\sqrt{y})$ を $y$ で微分する。',
          solution:
            '$y \\le 0$ のとき $f_Y(y) = 0$。$y \\gt 0$ のとき $F_Y(y) = 1 - e^{-\\sqrt{y}}$ より微分して $f_Y(y) = \\mathbf{\\dfrac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}}$。',
        },
        {
          badge: '2024 問3｜積率母関数',
          question:
            '積率母関数が $\\phi(\\theta) = e^{\\theta^2/2}$ のとき、$E[(X-1)^3]$ を求めよ。',
          hint: '$\\phi(\\theta)$ の1〜3階微分（またはマクローリン展開）で $E[X], E[X^2], E[X^3]$ を求める。',
          solution:
            '$E[X]=0,\\; E[X^2]=1,\\; E[X^3]=0$ より、$E[(X-1)^3] = E[X^3] - 3E[X^2] + 3E[X] - 1 = 0 - 3(1) + 0 - 1 = \\mathbf{-4}$。',
        },
        {
          badge: '2024 問6｜ポアソン再生性',
          question:
            '互いに独立な $N$ 個のポアソン確率変数 $X_i \\sim \\mathrm{Po}(\\lambda_i)$ の和 $X = \\sum_{i=1}^N X_i$ がパラメータ $\\lambda = \\sum_{i=1}^N \\lambda_i$ のポアソン分布に従うことを証明せよ。',
          hint: '独立和の確率母関数は各確率母関数 $e^{\\lambda_i(s-1)}$ の積になる。',
          solution:
            '$G_{X_i}(s) = e^{\\lambda_i(s-1)}$ かつ独立性より $G_X(s) = \\prod_{i=1}^N G_{X_i}(s) = e^{(\\sum_{i=1}^N \\lambda_i)(s-1)}$。これは母数 $\\lambda = \\sum_{i=1}^N \\lambda_i$ のポアソン分布の確率母関数に一致するため、母関数の一意性より $X \\sim \\mathrm{Po}(\\lambda)$。',
        },
        {
          badge: '2024 問7｜幾何＆連続分布',
          question:
            '(a) 離散分布 $P_i = p(1-p)^i\\;(i=0,1,\\dots)$、(b) 連続分布 $f(x)=xe^{-x}\\;(x\\ge 0)$ の平均と分散を求めよ。',
          hint: '(a) は確率母関数 $G(s)=p/(1-(1-p)s)$、(b) は $\\int_0^\\infty x^n e^{-x}dx = n!$。',
          solution:
            '(a) $E[X] = \\mathbf{\\dfrac{1-p}{p}}$、$\\mathrm{Var}[X] = \\mathbf{\\dfrac{1-p}{p^2}}$。<br/>(b) $E[X] = 2! = \\mathbf{2}$、$E[X^2] = 3! = 6$ より $\\mathrm{Var}[X] = 6 - 4 = \\mathbf{2}$。',
        },
      ],
    },
    {
      groupTitle: '2023〜2021年度 頻出過去問 精選（全4問）',
      items: [
        {
          badge: '2023 問2・2021 問4｜正規線形変換',
          question:
            '標準正規分布 $f_X(x)=\\frac{1}{\\sqrt{2\\pi}}e^{-x^2/2}$ に対し、(a) $Y = 2X - 1$（2023問2）、(b) $Y = -2X + 1$（2021問4）の密度関数 $f_Y(y)$ を求めよ。',
          hint: '$Y = aX+b$ は $f_Y(y) = \\frac{1}{|a|}f_X((y-b)/a)$。$a=-2$ でも係数は正の $+1/2$！',
          solution:
            '(a) $f_Y(y) = \\frac{1}{2\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(y+1)^2}{8}\\right)$（$N(-1, 2^2)$）。<br/>(b) $f_Y(y) = \\frac{1}{2\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(y-1)^2}{8}\\right)$（$N(1, 2^2)$）。',
        },
        {
          badge: '2023 問3・2021 問5｜分数型MGF',
          question:
            '(a) $\\phi(\\theta) = \\frac{1}{1-\\theta}$ のとき $E[(X-2)^2]$（2023問3）。<br/>(b) $\\phi(\\theta) = \\frac{2}{2-\\theta}\\;(\\theta\\lt 2)$ のとき $E[(X+1)^3]$（2021問5）。',
          hint: '$(a-\\theta)^{-1}$ を $k$ 回微分して $\\theta=0$ を代入する。',
          solution:
            '(a) $E[X]=1,\\; E[X^2]=2$ より $E[(X-2)^2] = 2 - 4(1) + 4 = \\mathbf{2}$。<br/>(b) $E[X]=1/2,\\; E[X^2]=1/2,\\; E[X^3]=3/4$ より $E[(X+1)^3] = \\frac{3}{4} + \\frac{3}{2} + \\frac{3}{2} + 1 = \\mathbf{\\frac{19}{4}}$。',
        },
        {
          badge: '2023 問5｜幾何変形＆一様分布',
          question:
            '(a) $P_k = 2\\times 3^{-(k+1)}\\;(k=0,1,\\dots)$、(b) $f(x) = 1/3\\;(2\\le x\\le 5)$ の平均と分散を求めよ（2008問5と完全同一）。',
          hint: '(a) は $\\frac{2}{3}(\\frac{1}{3})^k$ より $p=2/3$ の幾何分布。(b) は $[2, 5]$ の一様分布。',
          solution:
            '(a) $p=2/3$ の幾何分布なので $E[X]=\\frac{1/3}{2/3}=\\mathbf{\\frac{1}{2}}$、$\\mathrm{Var}[X]=\\frac{1/3}{4/9}=\\mathbf{\\frac{3}{4}}$。<br/>(b) $a=2, b=5$ の一様分布より $E[X]=\\frac{2+5}{2}=\\mathbf{\\frac{7}{2}}$、$\\mathrm{Var}[X]=\\frac{(5-2)^2}{12}=\\mathbf{\\frac{3}{4}}$。',
        },
        {
          badge: '2022 問3・問5｜√X ＆ ラプラス分布',
          question:
            '(a) $f_X(x)=e^{-x}\\;(x\\ge 0)$ のとき $Y = \\sqrt{X}$ の密度関数 $f_Y(y)$（2022問3）。<br/>(b) ラプラス分布 $f(x) = \\frac{1}{2}e^{-|x-1|}$ の平均と分散（2022問5(2)）。',
          hint: '(a) は $F_Y(y)=F_X(y^2)$ を微分。(b) は $t = x - 1$ と置換して対称性を使う！',
          solution:
            '(a) $y \\lt 0$ で $f_Y(y)=0$、$y \\ge 0$ で $F_Y(y)=1-e^{-y^2}$ より微分して $f_Y(y) = \\mathbf{2y e^{-y^2}}\\;(y\\ge 0)$。<br/>(b) $t = x - 1$ とおくと $f(t+1)=\\frac{1}{2}e^{-|t|}$ は偶関数なので $E[T]=0 \\Rightarrow E[X] = \\mathbf{1}$。分散は $\\mathrm{Var}[X] = E[T^2] = 2\\int_0^\\infty t^2\\cdot\\frac{1}{2}e^{-t}dt = 2! = \\mathbf{2}$。',
        },
      ],
    },
    {
      groupTitle: '規格化・独立和・幾何応用 頻出過去問（全3問）',
      items: [
        {
          badge: '2019 問4・2020 問3｜規格化定数 c',
          question:
            '密度関数が $f(x) = cx(3-x)\\;(0\\le x\\le 3),\\; 0\\;(\\text{その他})$ のとき、(1) 定数 $c$、(2) $X$ の平均と分散を求めよ。',
          hint: '全積分 $\\int_0^3 cx(3-x)\\,dx = 1$ から $c$ を決定する。グラフは $x=3/2$ で対称！',
          solution:
            '(1) $\\int_0^3 (3x-x^2)\\,dx = [\\frac{3}{2}x^2 - \\frac{1}{3}x^3]_0^3 = \\frac{27}{2}-9 = \\frac{9}{2}$ より $c = \\mathbf{2/9}$。<br/>(2) 対称性より $E[X] = \\mathbf{3/2}$。$E[X^2] = \\frac{2}{9}\\int_0^3 (3x^3-x^4)dx = \\frac{2}{9}(\\frac{243}{4}-\\frac{243}{5}) = \\frac{27}{10}$。よって $\\mathrm{Var}[X] = \\frac{27}{10} - \\frac{9}{4} = \\mathbf{9/20}$。',
        },
        {
          badge: '2017 問4・2020 問4｜独立な2変数の和',
          question:
            '互いに独立な確率変数 $X, Y$ がそれぞれパラメータ $\\lambda_1=1,\\; \\lambda_2=2$ のポアソン分布に従うとき、(1) $X+Y$ の平均と分散、(2) $E[(2X+Y)^2]$ を求めよ。',
          hint: '$E[X]=\\mathrm{Var}[X]=1,\\; E[Y]=\\mathrm{Var}[Y]=2$。独立なので $E[XY]=E[X]E[Y]=2$。',
          solution:
            '(1) ポアソン分布の再生性より $X+Y \\sim \\mathrm{Po}(3)$、よって平均 `3`・分散 `3`。<br/>(2) $E[X^2]=1+1^2=2,\\; E[Y^2]=2+2^2=6,\\; E[XY]=1\\times 2=2$。よって $E[(2X+Y)^2] = 4E[X^2] + 4E[XY] + E[Y^2] = 4(2)+4(2)+6 = \\mathbf{22}$。',
        },
        {
          badge: '2016 問6(1)(2)｜ポアソン＆1/x²',
          question:
            '(a) $P_i = \\dfrac{3^i}{e^3 i!}\\;(i=0,1,\\dots)$、(b) $f(x) = \\dfrac{2}{x^2}\\;(1\\le x\\le 2)$ の平均と分散を求めよ。',
          hint: '(a) は $\\lambda=3$ のポアソン分布。(b) は直接積分（$\\int 1/x\\,dx = \\ln x$）。',
          solution:
            '(a) $\\lambda=3$ のポアソン分布なので平均 **3**・分散 **3**。<br/>(b) $E[X] = \\int_1^2 \\frac{2}{x}\\,dx = \\mathbf{2\\ln 2}$。$E[X^2] = \\int_1^2 2\\,dx = 2$。よって分散 $\\mathrm{Var}[X] = \\mathbf{2 - 4(\\ln 2)^2}$。',
        },
      ],
    },
  ],

  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — 17-YEAR PAST EXAM EDITION',
    heading: '電気統計学 過去問対応 4択ドリル（全24問）',
    lead:
      '17年分の過去問と全14回レジュメから厳選した4択演習です（4カテゴリ×各6問）。試験前の公式・符号・計算スピードの最終確認に活用してください。',
    items: [
      // === Category 1: axioms-basic (6問) ===
      {
        id: 'es-q01',
        no: 'Q01',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '第2回',
        tag: '変動係数',
        question:
          '平均値が大きく異なる複数のデータ群の「広がり（ばらつき）」を比較するために用いられる変動係数の定義はどれか。',
        options: ['$\\sigma / \\mu$', '$\\mu / \\sigma$', '$\\sigma^2 / \\mu$', '$\\mu \\cdot \\sigma$'],
        answer: 0,
        explanation:
          '変動係数は標準偏差 $\\sigma$ を平均値 $\\mu$ で割った無次元量 $\\sigma/\\mu$ で定義される（第2回講義）。',
      },
      {
        id: 'es-q02',
        no: 'Q02',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '第10回・過去問5回',
        tag: 'チェビシェフ',
        question:
          '任意の確率分布（平均 $\\mu$、標準偏差 $\\sigma$）に対し、$|X-\\mu|$ が $k\\sigma$（$k\\gt 0$）より大きくなる確率の上界を与えるチェビシェフの不等式はどれか。',
        options: [
          '$\\Pr\\{|X-\\mu| \\gt k\\sigma\\} \\lt 1/k$',
          '$\\Pr\\{|X-\\mu| \\gt k\\sigma\\} \\lt 1/k^2$',
          '$\\Pr\\{|X-\\mu| \\gt k\\sigma\\} \\gt 1/k^2$',
          '$\\Pr\\{|X-\\mu| \\lt k\\sigma\\} \\lt 1/k^2$',
        ],
        answer: 1,
        explanation:
          'チェビシェフの不等式は $\\Pr\\{|X-\\mu|\\gt k\\sigma\\} \\lt 1/k^2$。例えば $k=2$ なら $2\\sigma$ の外に出る確率は必ず $1/4 = 25\\%$ 未満。',
      },
      {
        id: 'es-q03',
        no: 'Q03',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '第3回',
        tag: '相関係数',
        question:
          '相関係数 $r$ に関する記述として**誤っているもの**はどれか。',
        options: [
          '共分散 $s_{XY}$ と同符号である',
          '任意のデータに対して $-1 \\le r \\le 1$ が成り立つ',
          '$r = 0$ のとき、すべてのデータが一直線上に並ぶ',
          '$r = \\pm 1$ のとき、すべてのデータが同一直線上に存在する',
        ],
        answer: 2,
        explanation:
          '一直線上に並ぶのは $r = \\pm 1$ のとき。$r \\approx 0$ は線形な相関がない（無相関）ことを表す。',
      },
      {
        id: 'es-q04',
        no: 'Q04',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '第5回・過去問9回',
        tag: '公理的確率',
        question:
          '確率の3公理から $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$ を証明するとき、公理(3)を適用するために用いる排反分解はどれか。',
        options: [
          '$A\\cup B = A \\cup B$',
          '$A\\cap B = A \\cup (\\bar{A}\\cap B)$',
          '$B = A \\cup (A\\cap B)$',
          '$A\\cup B = A \\cup (\\bar{A}\\cap B)$ かつ $B = (A\\cap B) \\cup (\\bar{A}\\cap B)$',
        ],
        answer: 3,
        explanation:
          '共通部分が空（排反）になるように $\\bar{A}\\cap B$ を使って2つの和集合を分解し、公理(3)を適用して $P(\\bar{A}\\cap B)$ を消去する。',
      },
      {
        id: 'es-q05',
        no: 'Q05',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '2024問1',
        tag: '0-1データ',
        question:
          '$N$ 個のデータのうち $R$ 個が `1`、$(N-R)$ 個が `0` であるとき、このデータの分散として正しいものはどれか（2024年問1）。',
        options: [
          '$\\dfrac{R(N-R)}{N^2}$',
          '$\\dfrac{R}{N}$',
          '$\\dfrac{R^2}{N^2}$',
          '$\\dfrac{N-R}{N}$',
        ],
        answer: 0,
        explanation:
          '展開公式より $\\frac{1}{N}\\sum X_i^2 - \\bar{X}^2 = \\frac{R}{N} - (\\frac{R}{N})^2 = \\frac{R(N-R)}{N^2}$。',
      },
      {
        id: 'es-q06',
        no: 'Q06',
        category: 'axioms-basic',
        categoryLabel: '記述統計・公理・チェビシェフ',
        lecture: '第7回',
        tag: '分布関数',
        question:
          '任意の確率変数 $X$ の分布関数 $F(x) = \\Pr\\{X\\le x\\}$ の性質として**常に成り立つもの**はどれか。',
        options: [
          'すべての点で左連続である',
          '非減少関数であり、すべての点で右連続である',
          '$\\lim_{x\\to -\\infty} F(x) = 1$ である',
          'すべての点で微分可能である',
        ],
        answer: 1,
        explanation:
          '離散分布では跳び（段差）があるため左連続とは限らないが、$\\le x$ の定義により**右連続**かつ非減少であることは常に成り立つ。',
      },

      // === Category 2: transform-rv (6問) ===
      {
        id: 'es-q07',
        no: 'Q07',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2016/2020/2024',
        tag: 'Y=X²変換',
        question:
          '$f_X(x) = e^{-x}\\;(x\\ge 0)$ のとき、$Y = X^2$ の確率密度関数 $f_Y(y)\\;(y\\gt 0)$ として正しいものはどれか。',
        options: [
          '$e^{-\\sqrt{y}}$',
          '$2\\sqrt{y}e^{-\\sqrt{y}}$',
          '$\\dfrac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}$',
          '$e^{-y^2}$',
        ],
        answer: 2,
        explanation:
          '$F_Y(y) = F_X(\\sqrt{y}) = 1 - e^{-\\sqrt{y}}$ を $y$ で微分すると、合成関数の微分 $(\\sqrt{y})\' = 1/(2\\sqrt{y})$ が出て $\\frac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}$。',
      },
      {
        id: 'es-q08',
        no: 'Q08',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2017/2021',
        tag: '負の線形変換',
        question:
          '確率密度関数 $f_X(x)$ をもつ確率変数 $X$ を $Y = -2X + 1$ と変換したとき、$f_Y(y)$ として正しいものはどれか。',
        options: [
          '$-\\dfrac{1}{2}f_X\\!\\left(\\dfrac{1-y}{2}\\right)$',
          '$2 f_X\\!\\left(\\dfrac{1-y}{2}\\right)$',
          '$\\dfrac{1}{2}f_X\\!\\left(\\dfrac{y+1}{2}\\right)$',
          '$\\dfrac{1}{2}f_X\\!\\left(\\dfrac{1-y}{2}\\right)$',
        ],
        answer: 3,
        explanation:
          '$F_Y(y) = 1 - F_X((1-y)/2)$ を $y$ で微分すると $-f_X((1-y)/2)\\cdot(-1/2) = \\frac{1}{2}f_X((1-y)/2)$。密度関数は必ず非負！',
      },
      {
        id: 'es-q09',
        no: 'Q09',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2022問3',
        tag: 'Y=√X変換',
        question:
          '$f_X(x) = e^{-x}\\;(x\\ge 0)$ のとき、$Y = \\sqrt{X}$ の確率密度関数 $f_Y(y)\\;(y\\ge 0)$ はどれか（2022年問3）。',
        options: [
          '$2y e^{-y^2}$',
          '$e^{-y^2}$',
          '$\\dfrac{1}{2y}e^{-y^2}$',
          '$y e^{-y^2}$',
        ],
        answer: 0,
        explanation:
          '$F_Y(y) = \\Pr\\{X\\le y^2\\} = 1 - e^{-y^2}$ を $y$ で微分すると $2y e^{-y^2}$ となる（レイリー分布・ワイブル分布 $p=2$ の形）。',
      },
      {
        id: 'es-q10',
        no: 'Q10',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2019/2020',
        tag: '規格化定数',
        question:
          '$f(x) = cx(3-x)\\;(0\\le x\\le 3),\\; 0\\;(\\text{その他})$ が確率密度関数となるための定数 $c$ はいくらか。',
        options: ['`1/9`', '`2/9`', '`1/3`', '`4/9`'],
        answer: 1,
        explanation:
          '$\\int_0^3 (3x-x^2)\\,dx = 9/2$ なので、全積分 $= 1$ より $c = 2/9$。',
      },
      {
        id: 'es-q11',
        no: 'Q11',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2011/2018',
        tag: '一様2乗変換',
        question:
          '$X$ が区間 $[0, 2]$ 上の一様分布 $f_X(x)=1/2\\;(0\\le x\\le 2)$ に従うとき、$Y = X^2$ の密度関数 $f_Y(y)$ の定義域と式はどれか。',
        options: [
          '$f_Y(y) = 1/4\\; (0\\le y\\le 4)$',
          '$f_Y(y) = \\dfrac{1}{2\\sqrt{y}}\\; (0\\lt y\\le 2)$',
          '$f_Y(y) = \\dfrac{1}{4\\sqrt{y}}\\; (0\\lt y\\le 4)$',
          '$f_Y(y) = \\sqrt{y}/2\\; (0\\le y\\le 4)$',
        ],
        answer: 2,
        explanation:
          '$0\\le X\\le 2 \\implies 0\\le Y\\le 4$。$F_Y(y) = \\frac{\\sqrt{y}}{2}$ を微分して $f_Y(y) = \\frac{1}{4\\sqrt{y}}\\; (0\\lt y\\le 4)$。',
      },
      {
        id: 'es-q12',
        no: 'Q12',
        category: 'transform-rv',
        categoryLabel: '変数変換・密度関数',
        lecture: '2020問5(2)',
        tag: '多項式密度',
        question:
          '$f(x) = 4x^3\\;(0\\le x\\le 1),\\; 0\\;(\\text{その他})$ の期待値 $E[X]$ はいくらか（2020年問5）。',
        options: ['`1/2`', '`2/3`', '`3/4`', '`4/5`'],
        answer: 3,
        explanation:
          '$E[X] = \\int_0^1 4x^4\\,dx = [\\frac{4}{5}x^5]_0^1 = 4/5$。',
      },

      // === Category 3: mgf-indep (6問) ===
      {
        id: 'es-q13',
        no: 'Q13',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '2024問3',
        tag: '積率母関数',
        question:
          '積率母関数が $\\phi(\\theta) = e^{\\theta^2/2}$ である確率変数 $X$ について、$E[(X-1)^3]$ の値はいくらか（2024年問3）。',
        options: ['`-4`', '`-1`', '`0`', '`2`'],
        answer: 0,
        explanation:
          '$E[X]=0,\\; E[X^2]=1,\\; E[X^3]=0$ より $E[(X-1)^3] = 0 - 3(1) + 3(0) - 1 = -4$。',
      },
      {
        id: 'es-q14',
        no: 'Q14',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '第11回',
        tag: '確率母関数',
        question:
          '確率母関数 $G(s) = \\sum_{k=0}^\\infty P_k s^k$ を用いた分散 $\\mathrm{Var}[X]$ の公式として正しいものはどれか。',
        options: [
          '$G\'\'(1) - \\{G\'(1)\\}^2$',
          '$G\'\'(1) + G\'(1) - \\{G\'(1)\\}^2$',
          '$G\'\'(0) - \\{G\'(0)\\}^2$',
          '$G\'\'(1) - G\'(1) - \\{G\'(1)\\}^2$',
        ],
        answer: 1,
        explanation:
          '$G\'\'(1) = E[X(X-1)] = E[X^2] - E[X]$ なので $E[X^2] = G\'\'(1) + G\'(1)$。よって $\\mathrm{Var}[X] = G\'\'(1) + G\'(1) - \\{G\'(1)\\}^2$。',
      },
      {
        id: 'es-q15',
        no: 'Q15',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '2023問3',
        tag: '積率母関数',
        question:
          '積率母関数が $\\phi(\\theta) = \\dfrac{1}{1-\\theta}\\;(\\theta\\lt 1)$ のとき、$E[(X-2)^2]$ はいくらか（2023年問3）。',
        options: ['`1`', '`4`', '`2`', '`6`'],
        answer: 2,
        explanation:
          '$\\phi\'(0)=1,\\; \\phi\'\'(0)=2$ より $E[(X-2)^2] = E[X^2] - 4E[X] + 4 = 2 - 4 + 4 = 2$。',
      },
      {
        id: 'es-q16',
        no: 'Q16',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '第13回・2024問6',
        tag: 'ポアソン再生性',
        question:
          '独立な確率変数 $X_1 \\sim \\mathrm{Po}(2)$ と $X_2 \\sim \\mathrm{Po}(5)$ の和 $X_1 + X_2$ が従う分布と、その確率母関数はどれか。',
        options: [
          '$\\mathrm{Po}(10)$、$e^{10(s-1)}$',
          '$\\mathrm{Po}(7)$、$(7s-6)$',
          '$\\mathrm{Po}(3.5)$、$e^{3.5(s-1)}$',
          '$\\mathrm{Po}(7)$、$e^{7(s-1)}$',
        ],
        answer: 3,
        explanation:
          '独立和の確率母関数は積 $e^{2(s-1)}\\cdot e^{5(s-1)} = e^{7(s-1)}$ となり、パラメータ $2+5=7$ のポアソン分布に従う。',
      },
      {
        id: 'es-q17',
        no: 'Q17',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '2017/2020問4',
        tag: '独立線形結合',
        question:
          '互いに独立な $X, Y$ について $\\mathrm{Var}[X]=1,\\; \\mathrm{Var}[Y]=2$ のとき、$\\mathrm{Var}[2X - Y]$ はいくらか。',
        options: ['`6`', '`2`', '`3`', '`0`'],
        answer: 0,
        explanation:
          '独立なので $\\mathrm{Var}[aX + bY] = a^2\\mathrm{Var}[X] + b^2\\mathrm{Var}[Y] = 2^2(1) + (-1)^2(2) = 4 + 2 = 6$（負号も2乗でプラス！）。',
      },
      {
        id: 'es-q18',
        no: 'Q18',
        category: 'mgf-indep',
        categoryLabel: '母関数・独立性・再生性',
        lecture: '2014/2022問4',
        tag: '積率母関数',
        question:
          '積率母関数が $\\phi(\\theta) = e^{\\theta^2/2}$ のとき、$E[(X-3)^2]$ の値はいくらか（2014・2022年問4）。',
        options: ['`9`', '`10`', '`8`', '`1`'],
        answer: 1,
        explanation:
          '$E[X]=0,\\; E[X^2]=1$ より $E[(X-3)^2] = E[X^2] - 6E[X] + 9 = 1 - 0 + 9 = 10$。',
      },

      // === Category 4: distributions (6問) ===
      {
        id: 'es-q19',
        no: 'Q19',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '2024問7(a)・第13回',
        tag: '幾何分布',
        question:
          '幾何分布 $P_i = p(1-p)^i\\;(i = 0, 1, 2, \\dots)$ の平均と分散の組み合わせとして正しいものはどれか。',
        options: [
          '平均 $1/p$、分散 $(1-p)/p^2$',
          '平均 $(1-p)/p$、分散 $(1-p)/p$',
          '平均 $(1-p)/p$、分散 $(1-p)/p^2$',
          '平均 $p$、分散 $p(1-p)$',
        ],
        answer: 2,
        explanation:
          '本講義の幾何分布は $i=0$ 始まり（成功までの失敗回数）なので $E[X]=(1-p)/p,\\; \\mathrm{Var}[X]=(1-p)/p^2$。',
      },
      {
        id: 'es-q20',
        no: 'Q20',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '2015/2021/2024',
        tag: 'Γ関数積分',
        question:
          '連続分布 $f(x) = x e^{-x}\\;(x\\ge 0)$ の平均 $E[X]$ と分散 $\\mathrm{Var}[X]$ の組み合わせはどれか（2015・2021・2024年）。',
        options: [
          '平均 `1`、分散 `1`',
          '平均 `2`、分散 `4`',
          '平均 `2`、分散 `6`',
          '平均 `2`、分散 `2`',
        ],
        answer: 3,
        explanation:
          '$\\int_0^\\infty x^n e^{-x}dx = n!$ より $E[X] = 2! = 2,\\; E[X^2] = 3! = 6$、よって $\\mathrm{Var}[X] = 6 - 2^2 = 2$。',
      },
      {
        id: 'es-q21',
        no: 'Q21',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '2008/2023問5',
        tag: '一様分布',
        question:
          '区間 $[2, 5]$ 上の一様分布 $f(x) = 1/3\\;(2\\le x\\le 5)$ の平均と分散はいくらか（2008・2023年問5）。',
        options: [
          '平均 `7/2`、分散 `3/4`',
          '平均 `7/2`、分散 `9/4`',
          '平均 `3/2`、分散 `3/4`',
          '平均 `3`、分散 `1/3`',
        ],
        answer: 0,
        explanation:
          '一様分布 $[a,b]$ の平均は $(a+b)/2 = 7/2$、分散は $(b-a)^2/12 = 9/12 = 3/4$。',
      },
      {
        id: 'es-q22',
        no: 'Q22',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '2017/2021問6',
        tag: '幾何変形',
        question:
          '度数関数が $P_i = \\dfrac{5^i}{6^{i+1}}\\; (i = 0, 1, 2, \\dots)$ で与えられる確率変数の平均 $E[X]$ はいくらか（2017・2021年）。',
        options: ['`6`', '`5`', '`5/6`', '`1/6`'],
        answer: 1,
        explanation:
          '$P_i = \\frac{1}{6}(\\frac{5}{6})^i$ より $p=1/6$ の幾何分布。よって $E[X] = (1-p)/p = (5/6)/(1/6) = 5$（分散は $30$）。',
      },
      {
        id: 'es-q23',
        no: 'Q23',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '第14回',
        tag: 'ワイブル＆指数',
        question:
          'ワイブル分布 $W(p, \\theta)$ において、時間経過しても劣化しない（偶発故障を表す）指数分布 $EP(\\theta)$ に一致するのはパラメータ $p$ がいくつのときか。',
        options: ['$p = 0$', '$p = 2$', '$p = 1$', '$p = \\infty$'],
        answer: 2,
        explanation:
          'ハザード関数 $h(t)=ct^\\alpha$ で $\\alpha = p - 1 = 0$ すなわち $p = 1$ のとき故障率が時間一定の指数分布 $EP(\\theta)$ になる。',
      },
      {
        id: 'es-q24',
        no: 'Q24',
        category: 'distributions',
        categoryLabel: '主要離散・連続分布',
        lecture: '2012/2022問5',
        tag: 'ラプラス分布',
        question:
          '連続分布 $f(x) = \\dfrac{1}{2}e^{-|x-1|}\\;(-\\infty\\lt x\\lt\\infty)$ の平均と分散はいくらか（2022年問5）。',
        options: [
          '平均 `0`、分散 `1`',
          '平均 `1`、分散 `1`',
          '平均 `0`、分散 `2`',
          '平均 `1`、分散 `2`',
        ],
        answer: 3,
        explanation:
          '$x=1$ を中心に対称なので平均は `1`。$t=x-1$ と置くと分散は $2\\int_0^\\infty t^2\\cdot\\frac{1}{2}e^{-t}dt = 2! = 2$。',
      },
    ],
  },
};
