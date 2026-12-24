// 情報理論（全13回講義・時間内課題(1)〜(12)・中間試験）期末試験対策コンテンツ
// 後半範囲（第7〜13回：通信路容量・線形符号・シンドローム・巡回符号・RS/LDPC/Polar）を重点構成しつつ、前半（中間範囲）も総復習。

export const INFORMATION_THEORY_CONTENT = {
  notice:
    '講義資料全13回（`情報理論01〜13.pdf`）・時間内課題（1）〜（12）および中間試験を完全統合した試験対策ページです。期末試験は**時間内課題と同形式の問題が後半範囲（第7〜13回：相互情報量・通信路容量・線形ブロック符号・検査行列・シンドローム・巡回符号・RS/LDPC/Polar）中心**に出題される見込みのため、後半を厚く解説し、解答未配布の**時間内課題（12）巡回符号の完全解答**と**前半（中間範囲）の総復習**も収録しています。',

  examFocusTocLabel: '◎ 期末必出 6大テーマ',
  examFocusKicker: 'FINAL EXAM PRIORITY — SECOND HALF FOCUS + MIDTERM REVIEW',
  examFocusHeading: '◎ 期末試験 必出 6大テーマ（後半重点＋前半復習）',

  essayTocLabel: '時間内課題 再現演習（5問）',
  essayKicker: 'STEP-BY-STEP QUIZ & EXAM DRILL',
  essayHeading: '◎ 小テスト再現ドリル：満点を取るための計算手順',

  unitsTocLabel: '全13回 単元別解説',
  unitsKicker: 'LECTURE NOTES — PART 2 (MAIN) & PART 1 (REVIEW)',
  unitsHeading: '後半メイン（第7〜13回）＆前半復習（第1〜6回）詳細解説',

  quizTocLabel: '4択確認テスト（24問）',

  exercisesTocLabel: '時間内課題(1)〜(12) 解答集',
  exercisesKicker: 'IN-CLASS QUIZZES & MIDTERM WORKED SOLUTIONS',
  exercisesHeading: '時間内課題・中間試験 厳選12題＋完全解答',

  examHighlights: [
    {
      tag: '後半最頻出｜課題(7)・(8)',
      title: '条件付きエントロピー $H(X|Y)$ と相互情報量 $I(X;Y)$',
      summary:
        '通信路行列 $P$ と入力分布 $P_X$ から出力分布 $P_Y$・事後確率 $P_{X|Y}$ をベイズの定理で計算し、$H(X|Y)$ と $I(X;Y)=H(X)-H(X|Y)$ を求める定番問題。',
      keyFormula: '$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X), \\qquad P_{X|Y}(x|y) = \\frac{P_X(x)P_{Y|X}(y|x)}{P_Y(y)}$$',
      targetAnchor: '#drill-bsc-mi',
    },
    {
      tag: '後半最頻出｜課題(9)',
      title: '2元対称通信路（BSC）の容量 $C(p)$ と通信路符号化定理',
      summary:
        'BSC の通信路容量 $C(p)=1-h(p)$、BEC の $C=1-\\varepsilon$、および「$R \\lt C$ ならば任意の $\\varepsilon \\gt 0$ に対し $P_e \\lt \\varepsilon$ の符号が存在する」の空欄補充。',
      keyFormula: '$$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p), \\qquad R \\lt C \\implies P_e \\lt \\varepsilon$$',
      targetAnchor: '#unit-channel-capacity',
    },
    {
      tag: '後半最頻出｜課題(10)',
      title: '生成行列 $G$・最小距離 $d=w_{\\min}$・復号失敗確率 $P_e$',
      summary:
        '$k\\times n$ 行列 $G$ から全 $2^k$ 符号語を列挙し、最小重み $= d$、訂正可能数 $t=\\lfloor(d-1)/2\\rfloor$、BSC での正復号率 $p_c$ と失敗確率 $P_e=1-p_c$ を算出。',
      keyFormula: '$$t = \\left\\lfloor \\frac{d-1}{2} \\right\\rfloor, \\qquad p_c = \\sum_{i=0}^{t} \\binom{n}{i} p^i (1-p)^{n-i}, \\qquad P_e = 1 - p_c$$',
      targetAnchor: '#drill-linear-pe',
    },
    {
      tag: '後半最頻出｜課題(11)',
      title: '組織符号化 $G=[I_k\\mid P]$・検査行列 $H$・シンドローム',
      summary:
        '行基本変形で $G$ を $[I_k\\mid P]$ にして $H = [P^T\\mid I_{n-k}]$（$\\mathbb{F}_2$ では $-1=1$）を構成。受信語 $r$ に対し $s = rH^T = \\mathbf{0}$ なら符号語、$\\neq \\mathbf{0}$ なら誤りあり。',
      keyFormula: '$$G = [I_k \\mid P] \\;\\Longrightarrow\\; H = [P^T \\mid I_{n-k}] \\;(\\mathbb{F}_2), \\qquad s = r H^T = e H^T$$',
      targetAnchor: '#drill-syndrome',
    },
    {
      tag: '後半最頻出｜課題(12)・第13回',
      title: '巡回符号・CRC多項式除算・RS / LDPC / Polar 符号',
      summary:
        '解答未配布の課題(12)（$g(x)=x^6+x^3+1$）を完全攻略。$r(x)\\bmod g(x)=0$ 判定、検査多項式 $h(x)=(x^n+1)/g(x)$、RS符号のMDS性・LDPC消失復号・Polar分極まで整理。',
      keyFormula: '$$n - k = \\deg g(x), \\qquad h(x) = \\frac{x^n + 1}{g(x)}, \\qquad r(x) \\in C \\iff r(x) \\bmod g(x) = 0$$',
      targetAnchor: '#drill-cyclic-crc',
    },
    {
      tag: '前半復習｜中間試験範囲',
      title: 'マルコフ定常分布・ハフマン（$S^2$拡大）・SFE符号',
      summary:
        '中間試験で出題された3本柱：$wP=w$ による定常分布、ハフマン木と2次拡大 $S^2$（最後に2で割る！）、クラフトの不等式、シャノン-ファノ-イライアス符号化。',
      keyFormula: '$$\\sum_{i=1}^N q^{-l_i} \\le 1, \\qquad H(S) \\le \\bar{n} \\lt H(S)+1, \\qquad H(S) = \\sum_i w_i H(S_i)$$',
      targetAnchor: '#unit-midterm-review',
    },
  ],

  examStrategy: {
    tocLabel: '試験対策の鉄則＆全12小テスト出題マップ',
    kicker: 'QUIZ-TO-EXAM STRATEGY & CHECKLIST',
    heading: '期末試験 攻略の鉄則＆全12小テスト・中間試験マップ',
    rules: [
      {
        severity: 'danger',
        badge: '鉄則1｜F₂演算',
        title: '$\\mathbb{F}_2$ 上の加算・減算はすべて XOR（$1+1=0,\\; -1=1$）',
        detail:
          '線形符号（課題10・11）や巡回符号（課題12）の計算はすべて $\\bmod 2$ で行う。$1+1=0$ であり、引き算は足し算と同じ。検査行列の一般公式 $H=[-P^T\\mid I_{n-k}]$ のマイナスも $\\mathbb{F}_2$ では消えて $H=[P^T\\mid I_{n-k}]$ になる。',
      },
      {
        severity: 'danger',
        badge: '鉄則2｜必ず検算',
        title: '検査行列 $H$ を作ったら必ず $GH^T = O$ を確認する',
        detail:
          '課題11の行基本変形（$G \\to [I_k\\mid P]$）は途中で1ビットでもXORをミスすると $H$ 全体が崩れる。求めた $H$ に対して**元の $G$ の各行と $H$ の各行の内積がすべて $0\\pmod 2$** になるか10秒で検算すれば満点が確定する。',
      },
      {
        severity: 'danger',
        badge: '鉄則3｜距離と能力',
        title: '訂正可能数 $t=\\lfloor(d-1)/2\\rfloor$ と検出可能数 $d-1$ を混同しない',
        detail:
          '最小距離 $d=3$ のとき、**誤り訂正は $t=1$ 個まで**（$2t+1\\le 3$）、**誤り検出は $d-1=2$ 個まで**。課題10(d) の正復号率 $p_c$ は「誤り0個＋誤り1個」の二項確率の和であり、$P_e = 1 - p_c$ で最後に $1$ から引くのを忘れない！',
      },
      {
        severity: 'warn',
        badge: '鉄則4｜検算テクニック',
        title: '相互情報量は $H(X)-H(X|Y) = H(Y)-H(Y|X)$ で二重チェック',
        detail:
          '課題(7)・(8) で $I(X;Y)$ を求めるとき、時間があれば対称性 $H(Y)-H(Y|X)$ でも検算できる。BSC（誤り率 $p$）なら $H(Y|X) = h(p)$ と一定なので、実は **$I(X;Y) = H(Y) - h(p)$** で一瞬で検算可能！（課題(8)：$H(0.42, 0.58) - h(0.1) = 0.981 - 0.469 = 0.512$！）',
      },
      {
        severity: 'warn',
        badge: '鉄則5｜巡回符号',
        title: '多項式除算では次数と項抜けに注意し、$h(x)g(x)=x^n+1$ を確認',
        detail:
          '課題(12) のような巡回符号では、符号長 $n$ は $x^n+1$ の指数、次元は $k = n - \\deg g(x)$。$r(x)$ が符号語かの判定は $g(x)$ で筆算割り算して余りが $0$ かを見るだけ。$x^n$ の係数位置がズレないよう降べきの順で揃えて書く。',
      },
      {
        severity: 'warn',
        badge: '鉄則6｜前半の落とし穴',
        title: '2次拡大 $S^2$ は最後に2で割る・マルコフは $wP=w$（左から行ベクトル）',
        detail:
          '中間範囲の2大失点ポイント：①$S^2$ をハフマン符号化したら、**「$S$ の1記号あたり平均符号長」**は必ず $2$ で割る（課題4：$2.67/2 = 1.335$）。②マルコフ定常分布 $wP=w$ は $P$ の**列方向**に掛ける（第1式は $0.7w_0 + 0.3w_1 + 0.1w_2 = w_0$）。行方向と逆にならないよう注意！',
      },
    ],
    trendTable: {
      headers: ['回・資料', '重点度', '主要テーマ', '小テスト・試験での出題形式'],
      rows: [
        ['**課題(7)・第7回**', '★★★ 後半メイン', '同時分布・条件付きエントロピー・相互情報量', '$4\\times 4$ 同時確率表から $H(X), H(Y|X), H(X,Y), I(X;Y)$ を分数で算出'],
        ['**課題(8)・第8回**', '★★★ 後半メイン', 'BSC通信路行列・事後確率・$H(X|Y)$・$I(X;Y)$', '$P$ と $P_X$ から $P_Y \\to P_{X|Y} \\to H(X|Y) \\to I(X;Y)$ を計算'],
        ['**課題(9)・第8/9回**', '★★★ 後半メイン', 'BSC通信路容量 $C(p)$・通信路符号化定理', '公式 $C(p)=1+p\\log_2 p+(1-p)\\log_2(1-p)$ と $R\\lt C,\\; P_e\\lt\\varepsilon$ 空欄'],
        ['**課題(10)・第10回**', '★★★ 後半メイン', '線形ブロック符号・生成行列 $G$・復号誤り率 $P_e$', '$C(p)$、$n,k,d$、符号化 $c=xG$、二項分布による $P_e=1-p_c$ 算出'],
        ['**課題(11)・第11回**', '★★★ 後半メイン', '組織符号化・検査行列 $H$・シンドローム判定', '全符号語列挙、$G\\to[I_k\\mid P]$、$H=[P^T\\mid I_{n-k}]$、$s=rH^T$ 判定'],
        ['**課題(12)・第12回**', '★★★ 後半メイン', '巡回符号・生成多項式 $g(x)$・CRC判定', '$n,k$、$G,H$ 構成、$r(x)\\bmod g(x)$ 判定、最小距離 $d$（解答未配布）'],
        ['**第13回講義**', '★★☆ 後半発展', 'RS符号（MDS）・LDPC消失復号・Polar通信路分極', '有限体 $\\mathbb{F}_{q}$、タナーグラフ消失復号、$C(W^0), C(W^1)$ の性質'],
        ['**課題(1)・第1回**', '★☆☆ 前半復習', '自己情報量・エントロピー・定常/i.i.d.情報源', '定義式記述、3記号 $H(S)$ 計算、定常/i.i.d. 空欄補充'],
        ['**課題(2)・中間1**', '★★☆ 前半重要', '3元一重マルコフ情報源・定常分布 $wP=w$', '状態遷移図、各状態 $H(S_i)$、定常分布 $w$、$H(S)=\\sum w_i H(S_i)$'],
        ['**課題(3)・第3回**', '★☆☆ 前半復習', 'クラフトの不等式・シャノン第1定理・符号木', '公式空欄、符号木から瞬時符号（葉のみ）か判定・平均符号長'],
        ['**課題(4)(5)・中間2**', '★★☆ 前半重要', 'ハフマン符号・2次拡大 $S^2$・シャノン-ファノ比較', 'ハフマン木・平均符号長、$S^2$ 拡大（÷2）、SF符号との比較記述'],
        ['**課題(6)・中間3**', '★★☆ 前半重要', 'シャノン-ファノ-イライアス（SFE）符号化', '累積分布 $F(x)$・修正 $\\bar{F}(x)$・2進展開・符号長 $\\lceil-\\log_2 p(x)\\rceil+1$'],
      ],
    },
  },

  essayDrills: [
    {
      id: 'bsc-mi',
      badge: '後半最頻出 01｜時間内課題(8) 再現',
      title: '2元対称通信路（BSC）の $P_Y$, $P_{X|Y}$, $H(X|Y)$, $I(X;Y)$ 完全手順',
      situation:
        '通信路行列 $P = \\begin{bmatrix} 0.9 & 0.1 \\\\ 0.1 & 0.9 \\end{bmatrix}$ をもつBSCに入力分布 $P_X(0)=0.4,\\; P_X(1)=0.6$ を与えるとき、(a) 出力分布 $P_Y(y)$、(b) 事後確率 $P_{X|Y}(x|y)$、(c) 条件付きエントロピー $H(X|Y)$、(d) 相互情報量 $I(X;Y)$ を求めよ。',
      svg: `<svg viewBox="0 0 560 255" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2元対称通信路BSCとエントロピーのベン図">
  <rect x="0" y="0" width="560" height="255" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="26" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="600" font-family="sans-serif">2元対称通信路 (BSC: p = 0.1)</text>

  <circle cx="62" cy="86" r="18" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="62" y="91" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">0</text>
  <text x="26" y="90" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="monospace">0.4</text>

  <circle cx="62" cy="186" r="18" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="62" y="191" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">1</text>
  <text x="26" y="190" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="monospace">0.6</text>

  <circle cx="222" cy="86" r="18" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="222" y="91" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">0</text>
  <text x="258" y="90" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="monospace">0.42</text>

  <circle cx="222" cy="186" r="18" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="222" y="191" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">1</text>
  <text x="258" y="190" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="monospace">0.58</text>

  <line x1="80" y1="86" x2="202" y2="86" stroke="#86efac" stroke-width="1.8"/>
  <text x="142" y="78" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="monospace">0.9</text>
  <line x1="80" y1="186" x2="202" y2="186" stroke="#86efac" stroke-width="1.8"/>
  <text x="142" y="202" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="monospace">0.9</text>
  <line x1="78" y1="96" x2="205" y2="176" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="115" y="128" fill="#fda4af" font-size="10" font-family="monospace">0.1</text>
  <line x1="78" y1="176" x2="205" y2="96" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="115" y="156" fill="#fda4af" font-size="10" font-family="monospace">0.1</text>

  <text x="62" y="226" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="sans-serif">入力 X</text>
  <text x="222" y="226" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="sans-serif">出力 Y</text>

  <line x1="286" y1="20" x2="286" y2="238" stroke="#1e293b" stroke-width="1.4"/>

  <text x="424" y="26" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">エントロピーと相互情報量の関係</text>
  <circle cx="386" cy="128" r="64" fill="#7dd3fc" fill-opacity="0.14" stroke="#7dd3fc" stroke-width="1.5"/>
  <circle cx="462" cy="128" r="64" fill="#f9a8d4" fill-opacity="0.14" stroke="#f9a8d4" stroke-width="1.5"/>
  <text x="352" y="125" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-family="sans-serif">H(X|Y)</text>
  <text x="352" y="141" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-family="monospace">0.459</text>
  <text x="424" y="125" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="600" font-family="sans-serif">I(X;Y)</text>
  <text x="424" y="141" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="600" font-family="monospace">0.512</text>
  <text x="496" y="125" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-family="sans-serif">H(Y|X)</text>
  <text x="496" y="141" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-family="monospace">0.469</text>
  <text x="372" y="55" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="sans-serif">H(X) = 0.971</text>
  <text x="476" y="55" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-family="sans-serif">H(Y) = 0.981</text>
  <text x="424" y="218" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">検算: H(X)−H(X|Y) = H(Y)−H(Y|X) = 0.512</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：出力分布 $P_Y(y) = \\sum_x P_X(x) P_{Y|X}(y|x)$ を計算',
          detail:
            '$P_Y(0) = 0.4\\times 0.9 + 0.6\\times 0.1 = \\mathbf{0.42}$、$P_Y(1) = 0.4\\times 0.1 + 0.6\\times 0.9 = \\mathbf{0.58}$（和が $1.00$ になることを確認）。',
        },
        {
          step: 'Step 2：ベイズの定理で事後確率 $P_{X|Y}(x|y)$ を4通り求める',
          detail:
            '$P_{X|Y}(0|0) = \\frac{0.4\\times 0.9}{0.42} = \\mathbf{0.857}$、$P_{X|Y}(1|0) = \\frac{0.06}{0.42} = \\mathbf{0.143}$。同様に $P_{X|Y}(0|1) = \\frac{0.04}{0.58} = \\mathbf{0.069}$、$P_{X|Y}(1|1) = \\frac{0.54}{0.58} = \\mathbf{0.931}$。',
        },
        {
          step: 'Step 3：事後エントロピーを $P_Y(y)$ で重み付け平均して $H(X|Y)$ を得る',
          detail:
            '$H(X|Y) = P_Y(0)H(X|0) + P_Y(1)H(X|1) = 0.42\\times h(0.857) + 0.58\\times h(0.069) = 0.42\\times 0.592 + 0.58\\times 0.362 = \\mathbf{0.459}\\text{ bit/symbol}$。',
        },
        {
          step: 'Step 4：$I(X;Y) = H(X) - H(X|Y)$ を求め、$H(Y) - h(p)$ で検算',
          detail:
            '$H(X) = -0.4\\log_2 0.4 - 0.6\\log_2 0.6 = 0.971$ より $I(X;Y) = 0.971 - 0.459 = \\mathbf{0.512}\\text{ bit/symbol}$。BSCなので $H(Y)-h(0.1) = 0.981 - 0.469 = 0.512$ とピタリ一致！',
        },
      ],
      modelAnswer:
        '(a) $P_Y(0) = 0.4\\times 0.9 + 0.6\\times 0.1 = 0.42$、$P_Y(1) = 0.4\\times 0.1 + 0.6\\times 0.9 = 0.58$。<br/>(b) ベイズの定理より $P_{X|Y}(0|0)=0.36/0.42=0.857$、$P_{X|Y}(1|0)=0.06/0.42=0.143$、$P_{X|Y}(0|1)=0.04/0.58=0.069$、$P_{X|Y}(1|1)=0.54/0.58=0.931$。<br/>(c) $H(X|Y) = 0.42(-0.857\\log_2 0.857 - 0.143\\log_2 0.143) + 0.58(-0.069\\log_2 0.069 - 0.931\\log_2 0.931) = 0.459\\text{ (bit/symbol)}$。<br/>(d) $H(X) = -0.4\\log_2 0.4 - 0.6\\log_2 0.6 = 0.971$ より、$I(X;Y) = H(X) - H(X|Y) = 0.971 - 0.459 = 0.512\\text{ (bit/symbol)}$。',
    },
    {
      id: 'linear-pe',
      badge: '後半最頻出 02｜時間内課題(10) 再現',
      title: '生成行列 $G$ による線形符号化・最小距離・BSC復号失敗確率 $P_e$',
      situation:
        '誤り率 $p=0.1$ のBSCにおいて、生成行列 $G = \\begin{pmatrix} 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 1 & 0 & 0 \\end{pmatrix}$ で定義される符号について、(a) 通信路容量 $C(0.1)$、(b) 符号長 $n$・次元 $k$・最小距離 $d$、(c) 情報語 $x=(0,1,1)$ の符号語、(d) 復号失敗確率 $P_e$ を求めよ。',
      svg: `<svg viewBox="0 0 560 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ハミング球と最小距離・誤り訂正能力の図">
  <rect x="0" y="0" width="560" height="245" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">最小距離 d = 3 とハミング球（t = 1 個の誤りを一意に訂正）</text>

  <circle cx="155" cy="118" r="56" fill="#7dd3fc" fill-opacity="0.13" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="155" cy="118" r="6" fill="#7dd3fc"/>
  <text x="155" y="102" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-family="monospace">c_i (000000)</text>
  <line x1="155" y1="118" x2="211" y2="118" stroke="#86efac" stroke-width="1.5"/>
  <text x="183" y="135" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">半径 t = 1</text>

  <circle cx="405" cy="118" r="56" fill="#f9a8d4" fill-opacity="0.13" stroke="#f9a8d4" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="405" cy="118" r="6" fill="#f9a8d4"/>
  <text x="405" y="102" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-family="monospace">c_j (101100)</text>
  <line x1="349" y1="118" x2="405" y2="118" stroke="#86efac" stroke-width="1.5"/>
  <text x="377" y="135" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">半径 t = 1</text>

  <line x1="163" y1="162" x2="397" y2="162" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="280" y="180" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">最小距離 d = 3  (2t + 1 = 3 &lt;= d → 球が重ならない！)</text>

  <rect x="46" y="196" width="468" height="36" rx="6" fill="#0f172a" stroke="#334155"/>
  <text x="280" y="218" text-anchor="middle" fill="#e2e8f0" font-size="11" font-family="sans-serif">正復号率 p_c = C(6,0)·0.9⁶ + C(6,1)·0.1¹·0.9⁵ = 0.531 + 0.354 = 0.885 → 失敗率 P_e = 0.115</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：BSC の容量 $C(0.1)$ と符号化率 $R = k/n$ の比較',
          detail:
            '$C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = 1 - 0.332 - 0.137 = \\mathbf{0.531}$。この符号の符号化率は $R = 3/6 = 0.5 \\lt 0.531$ なので通信路符号化定理の条件 $R \\lt C$ を満たす。',
        },
        {
          step: 'Step 2：$n$（列数）・$k$（行数）を読み取り、全 $2^3=8$ 符号語の重みを調べる',
          detail:
            '$G$ は $3\\times 6$ 行列なので **$n=6,\\; k=3$**。線形符号では**最小距離 $=$ 非ゼロ符号語の最小重み**。全8個：`000000`(0), `101100`(3), `011101`(4), `110001`(3), `111010`(4), `010110`(3), `100111`(4), `001011`(3) → **$d = 3$**。',
        },
        {
          step: 'Step 3：$c = x\\cdot G$ は「$x$ が1の行をXORで足す」だけ',
          detail:
            '$x = (0, 1, 1)$ は $G$ の第2行 `011101` と第3行 `101100` のXOR：$c = (0+1, 1+0, 1+1, 1+1, 0+0, 1+0) = \\mathbf{(1, 1, 0, 0, 0, 1)}$。',
        },
        {
          step: 'Step 4：$2t+1 \\le d$ より $t=1$、二項分布で $p_c$ を求めて $P_e = 1 - p_c$',
          detail:
            '6ビット中「誤り0個または1個」なら正しく復号できる：$p_c = \\binom{6}{0}0.9^6 + \\binom{6}{1}0.1^1 0.9^5 = 0.5314 + 6\\times 0.0590 = \\mathbf{0.885}$。よって復号失敗確率は $P_e = 1 - 0.885 = \\mathbf{0.115}$。',
        },
      ],
      modelAnswer:
        '(a) $C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = 0.531$。<br/>(b) $G$ の列数より符号長 $n=6$、行数より次元 $k=3$。線形符号より最小距離は非ゼロ符号語の最小重みに一致し、全8符号語の重みを調べると最小重みは $3$ なので $d = 3$。<br/>(c) $c = (0,1,1)G$ は $G$ の2行目と3行目の $\\mathbb{F}_2$ 上の和なので $c = (1,1,0,0,0,1)$。<br/>(d) $2t+1 \\le 3$ より $t=1$ 個の誤りを訂正可能。正復号率は $p_c = \\binom{6}{0}0.9^6 + \\binom{6}{1}0.1^1 0.9^5 = 0.531 + 0.354 = 0.885$、よって復号失敗確率は $P_e = 1 - p_c = 0.115$。',
    },
    {
      id: 'syndrome',
      badge: '後半最頻出 03｜時間内課題(11) 再現',
      title: '組織符号化 $G \\to [I_k \\mid P]$・検査行列 $H$・シンドローム判定',
      situation:
        '生成行列 $G = \\begin{pmatrix} 1 & 0 & 1 & 1 & 1 & 0 \\\\ 1 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 \\end{pmatrix}$ で定義される線形符号について、(a) 全符号語列挙、(b) $n, k, d$、(c) 検査行列 $H$、(d) 受信語 $r = (1,0,1,0,1,1)$ が符号語かどうか判定せよ。',
      svg: `<svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="組織符号化から検査行列とシンドローム判定までの手順">
  <rect x="0" y="0" width="560" height="250" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">行基本変形（F₂）による組織符号化 → 検査行列 H → シンドローム s = r Hᵀ</text>

  <rect x="20" y="44" width="150" height="96" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.3"/>
  <text x="95" y="64" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="600" font-family="sans-serif">① 元の生成行列 G</text>
  <text x="95" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 1 1 1 0</text>
  <text x="95" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 1 1 0 0 0</text>
  <text x="95" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 1 1 0 1</text>

  <text x="188" y="96" text-anchor="middle" fill="#fcd34d" font-size="16" font-family="sans-serif">→</text>

  <rect x="205" y="44" width="150" height="96" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="280" y="64" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">② 組織形 [I₃ | P]</text>
  <text x="280" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 0 | 1 0 1</text>
  <text x="280" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 0 | 1 1 0</text>
  <text x="280" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 0 1 | 0 1 1</text>

  <text x="373" y="96" text-anchor="middle" fill="#fcd34d" font-size="16" font-family="sans-serif">→</text>

  <rect x="390" y="44" width="150" height="96" rx="8" fill="#1f1218" stroke="#f9a8d4" stroke-width="1.3"/>
  <text x="465" y="64" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="600" font-family="sans-serif">③ 検査行列 [Pᵀ | I₃]</text>
  <text x="465" y="88" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 1 0 | 1 0 0</text>
  <text x="465" y="106" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">0 1 1 | 0 1 0</text>
  <text x="465" y="124" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-family="monospace">1 0 1 | 0 0 1</text>

  <rect x="20" y="156" width="520" height="76" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="36" y="178" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">④ シンドローム計算（r = 101011 と H の各行の内積 mod 2）</text>
  <text x="36" y="198" fill="#e2e8f0" font-size="11" font-family="monospace">s₁ = 1·1 + 0·1 + 1·0 + 0·1 + 1·0 + 1·0 = 1   |  s₂ = 0 + 0 + 1 + 0 + 1 + 0 = 0</text>
  <text x="36" y="218" fill="#fda4af" font-size="11" font-family="monospace">s₃ = 1 + 0 + 1 + 0 + 0 + 1 = 1  ⇒  s = (1, 0, 1) != (0, 0, 0) → 符号語ではない！</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：全8符号語の列挙と $n, k, d$',
          detail:
            '$n=6, k=3$。非ゼロ符号語：`011101`(4), `111000`(3), `100101`(3), `101110`(4), `110011`(4), `010110`(3), `001011`(3) より最小重み $= \\mathbf{d = 3}$。',
        },
        {
          step: 'Step 2：行基本変形で左3列を単位行列 $I_3$ にする（符号空間は不変！）',
          detail:
            '①3行目を2行目に加える → 第2行 `100101`。<br/>②新2行目を1行目に加える → 第1行 `001011`。<br/>③新1行目を3行目に加える → 第3行 `010110`。<br/>④行の順番を並べて $G_{\\text{sys}} = [I_3 \\mid P]$（$P = \\begin{pmatrix} 1&0&1\\\\1&1&0\\\\0&1&1 \\end{pmatrix}$）。',
        },
        {
          step: 'Step 3：$H = [P^T \\mid I_3]$ を構成し $GH^T = O$ を検算',
          detail:
            '$P$ を転置して $P^T = \\begin{pmatrix} 1&1&0\\\\0&1&1\\\\1&0&1 \\end{pmatrix}$ とし、右に $I_3$ を連結する。元の $G$ の1行目 `101110` と $H$ 各行の内積は $1+0+1=0,\\; 1+1=0,\\; 1+1=0$ とすべて $0$！',
        },
        {
          step: 'Step 4：シンドローム $s = r H^T$ の判定',
          detail:
            '$r = (1,0,1,0,1,1)$ に対し $s = rH^T = (1, 0, 1) \\neq (0, 0, 0)$。したがって $r \\notin C$（符号語ではなく誤りを含んでいる）。なお $H$ の第3列が $(0,1,1)^T$、第1列が $(1,0,1)^T$ なので、1ビット誤りなら**第1ビットが反転した**と即座に訂正（`001011`）まで可能！',
        },
      ],
      modelAnswer:
        '(a) 符号語は `000000`, `011101`, `111000`, `100101`, `101110`, `110011`, `010110`, `001011` の8個。<br/>(b) $n = 6,\\; k = 3$、線形符号より最小距離 $d = w_{\\min}(C) = 3$。<br/>(c) 行基本変形で組織形 $G_{\\text{sys}} = [I_3 \\mid P]$（$P$ の各行は `101`, `110`, `011`）に変形できる。$\\mathbb{F}_2$ では $-P^T = P^T$ より $H = [P^T \\mid I_3] = \\begin{pmatrix} 1&1&0&1&0&0 \\\\ 0&1&1&0&1&0 \\\\ 1&0&1&0&0&1 \\end{pmatrix}$。<br/>(d) シンドローム $s = r H^T = (1, 0, 1) \\neq (0, 0, 0)$ より、受信語 $r$ は符号語ではない（誤りが含まれている）。',
    },
    {
      id: 'cyclic-crc',
      badge: '後半最頻出 04｜時間内課題(12) 完全解答',
      title: '巡回符号 $g(x) = x^6 + x^3 + 1$（解答未配布回の完全攻略）',
      situation:
        '多項式 $g(x) = x^6 + x^3 + 1$ は $\\mathbb{F}_2$ 上で $x^9 + 1$ を割り切る。$C = \\{i(x)g(x) \\mid i(x)\\in\\mathbb{F}_2[x],\\; \\deg i(x) \\lt 3\\}$ について、(1) 符号長 $n$・次元 $k$、(2) 生成行列 $G$・検査行列 $H$、(3) $x^8+x^6+x^5+x^3+x^2+1$ は符号語か、(4) $x^8+x^7+x^5+x^2+1$ は符号語か、(5) 最小距離について述べよ。',
      svg: `<svg viewBox="0 0 560 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="巡回符号の多項式除算と生成・検査行列">
  <rect x="0" y="0" width="560" height="250" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="24" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="600" font-family="sans-serif">時間内課題(12) g(x) = x⁶ + x³ + 1（n = 9, k = 3, h(x) = x³ + 1）</text>

  <rect x="20" y="40" width="252" height="106" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="146" y="60" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">(3) r₁(x) = x⁸+x⁶+x⁵+x³+x²+1</text>
  <text x="34" y="82" fill="#e2e8f0" font-size="10.5" font-family="monospace">r₁(x) − x²·g(x) = x⁶ + x³ + 1</text>
  <text x="34" y="100" fill="#e2e8f0" font-size="10.5" font-family="monospace">      −  1·g(x) = 0  (余り 0)</text>
  <text x="146" y="128" text-anchor="middle" fill="#86efac" font-size="11" font-weight="600" font-family="sans-serif">⇒ (x²+1)g(x) より符号語である！</text>

  <rect x="288" y="40" width="252" height="106" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.3"/>
  <text x="414" y="60" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="600" font-family="sans-serif">(4) r₂(x) = x⁸+x⁷+x⁵+x²+1</text>
  <text x="302" y="82" fill="#e2e8f0" font-size="10.5" font-family="monospace">r₂(x) − x²·g(x) = x⁷ + 1</text>
  <text x="302" y="100" fill="#e2e8f0" font-size="10.5" font-family="monospace">      −  x·g(x) = x⁴ + x + 1 != 0</text>
  <text x="414" y="128" text-anchor="middle" fill="#fda4af" font-size="11" font-weight="600" font-family="sans-serif">⇒ 余り ≠ 0 より符号語ではない！</text>

  <rect x="20" y="160" width="520" height="74" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-opacity="0.7"/>
  <text x="36" y="182" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">(5) 最小距離の決定：G の3行は非ゼロ位置が互いに素（3回反復符号）</text>
  <text x="36" y="202" fill="#e2e8f0" font-size="10.5" font-family="monospace">G = [I₃ | I₃ | I₃]  →  非ゼロ符号語の重みは 3, 6, 9 のみ</text>
  <text x="36" y="222" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">∴ 最小距離 d = 3（1個誤り訂正・2個誤り検出可能、シングルトン上限 7 以下）</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：符号長 $n = 9$・次元 $k = 3$',
          detail:
            '$g(x) \\mid (x^9 + 1)$ より **$n = 9$**。$\\deg g(x) = 6$ より **$k = n - \\deg g(x) = 9 - 6 = 3$**（$\\deg i(x) \\lt 3$ の自由度も3）。',
        },
        {
          step: 'Step 2：生成行列 $G$（$3\\times 9$）と検査行列 $H$（$6\\times 9$）',
          detail:
            '$g(x)$ の係数 $(1,0,0,1,0,0,1)$ をシフトして並べると $G = [I_3 \\mid I_3 \\mid I_3]$（$3\\times 9$）。検査多項式は $h(x) = (x^9+1)/(x^6+x^3+1) = x^3 + 1$ なので、$(h_3,h_2,h_1,h_0)=(1,0,0,1)$ を6行シフトした $6\\times 9$ 行列が $H$（組織形から作る $H\' = [P^T\\mid I_6]$ も正解）。',
        },
        {
          step: 'Step 3：多項式除算（$\\bmod g(x)$）による符号語判定',
          detail:
            '(3) $r_1(x) = (x^2 + 1)(x^6 + x^3 + 1)$ で割り切れる（余り $0$）→ **符号語である**。<br/>(4) $r_2(x) = (x^2 + x)(x^6 + x^3 + 1) + (x^4 + x + 1)$ で余り $x^4+x+1 \\neq 0$ → **符号語ではない**。',
        },
        {
          step: 'Step 4：最小距離 $d = 3$ の導出',
          detail:
            '$i(x) = a_2 x^2 + a_1 x + a_0$ に $g(x)=x^6+x^3+1$ を掛けると、3項が $\\bmod 3$ で別々の次数に配置されるため互いに打ち消し合わない。よって非ゼロ符号語の重みは $3\\,\\text{wt}(i(x)) \\in \\{3, 6, 9\\}$ となり、**最小距離 $d = 3$**（$t=1$ 個誤り訂正・2個誤り検出可能）。',
        },
      ],
      modelAnswer:
        '(1) $g(x) \\mid (x^9+1)$ より符号長 $n = 9$、$\\deg g(x) = 6$ より次元 $k = 9 - 6 = 3$。<br/>(2) 生成行列は $g(x), xg(x), x^2g(x)$ を並べて $G = \\begin{pmatrix} 1&0&0&1&0&0&1&0&0 \\\\ 0&1&0&0&1&0&0&1&0 \\\\ 0&0&1&0&0&1&0&0&1 \\end{pmatrix}$。検査多項式 $h(x) = (x^9+1)/g(x) = x^3+1$ より検査行列は $(1,0,0,1)$ を1列ずつシフトした $6\\times 9$ 行列 $H$（各行 $i=1..6$ は第 $i$ 列と第 $i+3$ 列が `1`、他 `0`）。<br/>(3) $r_1(x) = (x^2+1)g(x)$ より余り $0$ なので**符号語である**。<br/>(4) $r_2(x) = (x^2+x)g(x) + (x^4+x+1)$ より余り $x^4+x+1 \\neq 0$ なので**符号語ではない**。<br/>(5) 非ゼロ符号語の重みは $3, 6, 9$ のみなので線形符号より最小距離 $d = 3$ であり、1ビット誤り訂正・2ビット誤り検出が可能である（シングルトン限界 $d \\le n-k+1 = 7$ を満たす）。',
    },
    {
      id: 'midterm-markov-huffman',
      badge: '前半復習 05｜中間試験・課題(2)(4) 再現',
      title: '3元マルコフ定常分布 $wP=w$ ＆ 2次拡大 $S^2$ ハフマン符号',
      situation:
        '(1) 遷移行列 $P = \\begin{bmatrix} 0.7&0.1&0.2 \\\\ 0.3&0.6&0.1 \\\\ 0.1&0.1&0.8 \\end{bmatrix}$ の定常分布 $w=(w_0,w_1,w_2)$ と情報源エントロピー $H(S)$ を求めよ（課題(2)＆中間1）。<br/>(2) 情報源 $S=\\binom{a\\;b\\;c}{0.6\\;0.3\\;0.1}$ の1次ハフマン符号と2次拡大 $S^2$ のハフマン符号の1記号あたり平均符号長を比較せよ（課題(4)＆中間2）。',
      svg: `<svg viewBox="0 0 560 245" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3元マルコフ状態遷移図とハフマン木">
  <rect x="0" y="0" width="560" height="245" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="25" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">3元一重マルコフ（定常分布 wP = w）</text>

  <circle cx="80" cy="96" r="22" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.6"/>
  <text x="80" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₀</text>
  <text x="80" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₀=0.35</text>

  <circle cx="212" cy="96" r="22" fill="#0f172a" stroke="#f9a8d4" stroke-width="1.6"/>
  <text x="212" y="100" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₁</text>
  <text x="212" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₁=0.20</text>

  <circle cx="146" cy="186" r="22" fill="#0f172a" stroke="#fcd34d" stroke-width="1.6"/>
  <text x="146" y="190" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">S₂</text>
  <text x="146" y="226" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">w₂=0.45</text>

  <line x1="102" y1="88" x2="190" y2="88" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="146" y="82" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.1 →</text>
  <line x1="190" y1="104" x2="102" y2="104" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="146" y="117" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">← 0.3</text>
  <line x1="94" y1="115" x2="132" y2="168" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="98" y="150" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.2/0.1</text>
  <line x1="198" y1="115" x2="160" y2="168" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="196" y="150" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">0.1/0.1</text>

  <line x1="286" y1="18" x2="286" y2="230" stroke="#1e293b" stroke-width="1.4"/>

  <text x="424" y="25" text-anchor="middle" fill="#f9a8d4" font-size="12" font-weight="600" font-family="sans-serif">2次拡大 S² でエントロピーに近づく</text>
  <rect x="306" y="48" width="234" height="172" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="322" y="74" fill="#7dd3fc" font-size="11" font-family="sans-serif">理論限界 H(S) = 1.295 bit/symbol</text>
  <line x1="322" y1="86" x2="524" y2="86" stroke="#334155"/>
  <text x="322" y="108" fill="#e2e8f0" font-size="11" font-family="sans-serif">1次ハフマン (S):</text>
  <text x="334" y="126" fill="#fcd34d" font-size="11" font-family="monospace">a:0, b:10, c:11 → L = 1.400</text>
  <text x="322" y="154" fill="#e2e8f0" font-size="11" font-family="sans-serif">2次拡大 (S², 9記号):</text>
  <text x="334" y="172" fill="#86efac" font-size="11" font-family="monospace">L(S²) = 2.67 bit/2-sym</text>
  <text x="334" y="194" fill="#86efac" font-size="11.5" font-weight="600" font-family="monospace">1記号あたり = 2.67 / 2 = 1.335</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：マルコフ定常分布 $wP = w$ の連立方程式を立てる',
          detail:
            '行列の**列**を使って $-0.3w_0 + 0.3w_1 + 0.1w_2 = 0$、$0.1w_0 - 0.4w_1 + 0.1w_2 = 0$、$w_0+w_1+w_2=1$ を解く（3本目の遷移式は1,2本目の和から従属なので2本＋正規化式で解ける）。解は **$w = (7/20,\\, 1/5,\\, 9/20) = (0.35,\\, 0.20,\\, 0.45)$**。',
        },
        {
          step: 'Step 2：各状態のエントロピーを定常分布で加重平均する',
          detail:
            '$H(S_0)=1.157,\\; H(S_1)=1.295,\\; H(S_2)=0.922$ より、$H(S) = 0.35\\times 1.157 + 0.20\\times 1.295 + 0.45\\times 0.922 = \\mathbf{1.079}\\text{ bit/symbol}$。',
        },
        {
          step: 'Step 3：ハフマン木は「確率最小の2つを毎回合成」して下から組む',
          detail:
            '$S$ では `b(0.3)+c(0.1)=0.4` → `a(0.6)+0.4=1.0` より `a:0, b:10, c:11`、$\\bar{n}=1.40$。$S^2$ では9記号（`0.36, 0.18, 0.18, 0.09, 0.06, 0.06, 0.03, 0.03, 0.01`）を最小2つずつ合成し、平均符号長 $2.67$ を得る。',
        },
        {
          step: 'Step 4：2次拡大では最後に必ず $2$ で割って1記号あたりに換算',
          detail:
            '$2.67 / 2 = \\mathbf{1.335}\\text{ bit/symbol}$ となり、1次の `1.400` よりエントロピー $H(S)=1.295$ に近づく（シャノンの第1定理 $H(S) \\le L_m/m \\lt H(S) + 1/m$）。',
        },
      ],
      modelAnswer:
        '(1) $wP = w$ と $w_0+w_1+w_2=1$ より $w = (0.35, 0.20, 0.45)$。各状態のエントロピー $H(S_0)=1.157,\\; H(S_1)=1.295,\\; H(S_2)=0.922$ を重み付けして $H(S) = 0.35(1.157)+0.20(1.295)+0.45(0.922) = 1.079\\text{ (bit/symbol)}$。<br/>(2) $H(S)=1.295$。1次ハフマン符号は `a:0, b:10, c:11` で平均符号長 $1.400$。2次拡大 $S^2$（9記号）のハフマン符号の平均符号長は $2.67\\text{ bit/symbol}(S^2)$ なので、$S$ の1記号あたりは $2.67 / 2 = 1.335\\text{ bit/symbol}$ となり、拡大によってエントロピー $1.295$ に近づく。',
    },
  ],

  units: [
    {
      id: 'unit-channel-capacity',
      chapter: 'CHAPTER 01【後半メイン】｜第7・8・9回（時間内課題 7・8・9）',
      title: '相互情報量・通信路容量（BSC / BEC / 対称消失）・通信路符号化定理',
      summary:
        '同時分布と条件付きエントロピー、無記憶一様通信路の容量公式、代表的な3通信路の容量、典型系列とランダム符号化によるシャノンの第2定理。',
      defaultOpen: true,
      blocks: [
        {
          heading: '1.1 各種エントロピーと相互情報量（連鎖律）',
          body:
            '入力 $X$ と出力 $Y$ の同時確率 $P(x, y) = P(x)P(y|x) = P(y)P(x|y)$ から、**同時エントロピー** $H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$ が成り立つ。**相互情報量** $I(X;Y)$ は「$Y$ を観測して $X$ について減少したあいまいさ」であり、非負かつ対称（$I(X;Y)=I(Y;X) \\ge 0$）。$X, Y$ が独立なら $I(X;Y) = 0$。',
          formula: '$$I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X,Y)$$',
        },
        {
          heading: '1.2 通信路容量 $C = \\max_{P_X} I(X;Y)$ と3大通信路公式',
          body:
            '通信路行列の各行の要素集合が同一（**入力一様**）なとき $H(Y|X)$ は入力分布に依らず定数となる。さらに入力等確率 $P_X(0)=P_X(1)=1/2$ で $H(Y)$ が最大化され、以下の公式が得られる（$h(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ は2元エントロピー関数）。',
          table: {
            headers: ['通信路モデル', '通信路行列', '通信路容量 $C$', '最大化する入力分布'],
            rows: [
              ['**2元対称通信路 (BSC)**', '$\\begin{bmatrix} 1-p & p \\\\ p & 1-p \\end{bmatrix}$', '$1 - h(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$', '$P_X(0)=P_X(1)=1/2$'],
              ['**2元消失通信路 (BEC)**', '$\\begin{bmatrix} 1-\\varepsilon & \\varepsilon & 0 \\\\ 0 & \\varepsilon & 1-\\varepsilon \\end{bmatrix}$', '$1 - \\varepsilon$', '$P_X(0)=P_X(1)=1/2$'],
              ['**2元対称消失通信路**', '誤り $p$・消失 $\\varepsilon$', '$(1-\\varepsilon)\\left\\{1 - h\\!\\left(\\dfrac{p}{1-\\varepsilon}\\right)\\right\\}$', '$P_X(0)=P_X(1)=1/2$'],
            ],
          },
        },
        {
          heading: '1.3 通信路符号化定理（シャノンの第2定理：第9回・課題9）',
          body:
            '長さ $n$ の符号で $M = 2^{nR}$ 個のメッセージを伝送するとき、情報伝送速度は $R = \\frac{\\log_2 M}{n}$。典型系列の数は $2^{nH(X)}$、1つの受信語に対応する候補数は $2^{nH(X|Y)}$ なので、ランダム符号化での復号誤り率は $P_e \\approx 2^{-n(C-R)}$ で抑えられる。よって **$R \\lt C$ ならば任意の $\\varepsilon \\gt 0$ に対し $P_e \\lt \\varepsilon$ を満たす符号が存在する**（逆に $R \\gt C$ なら $n\\to\\infty$ で $P_e \\to 1$）。',
        },
      ],
    },
    {
      id: 'unit-linear-code',
      chapter: 'CHAPTER 02【後半メイン】｜第10回（時間内課題 10）',
      title: '線形ブロック符号・有限体 $\\mathbb{F}_2$・最小距離と復号誤り率 $P_e$',
      summary:
        '生成行列 $G$ による符号化、線形性から導かれる $d_{\\min} = w_{\\min}$、シングルトン限界（MDS符号）、およびBSCでの正復号率計算。',
      defaultOpen: false,
      blocks: [
        {
          heading: '2.1 生成行列 $G$ と線形性・$d_{\\min} = w_{\\min}$ の定理',
          body:
            '符号長 $n$、次元（情報長）$k$ の線形符号は、$\\text{rank}\\, G = k$ の $k\\times n$ 行列 $G$ を用いて $C = \\{xG \\mid x\\in\\mathbb{F}_2^k\\}$ で定義される。任意の2符号語 $c_1, c_2 \\in C$ の差 $c_1 - c_2$ も再び $C$ に属するため、**最小距離 $d_{\\min}(C)$ は非ゼロ符号語の最小ハミング重み $w_{\\min}(C)$ と一致する**（全ペア $\\binom{2^k}{2}$ を比べずに $2^k - 1$ 個の重みだけ調べればよい！）。',
        },
        {
          heading: '2.2 誤り訂正・検出能力とシングルトン限界',
          body:
            '最小距離 $d$ の符号は、ハミング球が重ならない条件 $2t + 1 \\le d$ より **$t = \\lfloor(d-1)/2\\rfloor$ 個以下の誤りを訂正可能**、かつ **$d - 1$ 個以下の誤りを検出可能**。また任意の $(n, k)$ 符号について **$d \\le n - k + 1$（シングルトン限界）**が成り立ち、等号を満たす符号を **MDS（最大距離分離）符号**という。',
          formula: '$$t = \\left\\lfloor \\frac{d-1}{2} \\right\\rfloor, \\qquad d \\le n - k + 1 \\;(\\text{シングルトン限界})$$',
        },
      ],
    },
    {
      id: 'unit-check-syndrome',
      chapter: 'CHAPTER 03【後半メイン】｜第11回（時間内課題 11）',
      title: '検査行列 $H$・組織符号化・シンドローム復号・ハミング符号',
      summary:
        '行基本変形による $G=[I_k\\mid P]$ 構成、$GH^T=O$、シンドローム $s=rH^T=eH^T$ による誤り検出・訂正、検査行列の列独立性と最小距離、$(7,4)$ ハミング符号。',
      defaultOpen: false,
      blocks: [
        {
          heading: '3.1 組織符号化と検査行列 $H$ の構成',
          body:
            '生成行列 $G$ に行基本操作（行のスカラー倍・他行への加算・行の入れ替え）を行っても生成される符号空間 $C$ 全体は変わらない。これを用いて $G = [I_k \\mid P]$（組織符号：前 $k$ ビットが情報語そのまま、後ろ $n-k$ ビットが検査記号）に変形すれば、検査行列は **$H = [-P^T \\mid I_{n-k}]$**（$\\mathbb{F}_2$ 上では **$H = [P^T \\mid I_{n-k}]$**）と直ちに求まり、$GH^T = O$ を満たす。',
        },
        {
          heading: '3.2 シンドローム $s = rH^T$ と検査行列による最小距離',
          body:
            '受信語 $r = c + e$（$c\\in C$、$e$ は誤り語）に対し、シンドロームは **$s = rH^T = cH^T + eH^T = eH^T$** となり、送信語 $c$ によらず**誤り語 $e$ のみに依存**する。$s = \\mathbf{0}$ なら符号語（誤りなしと判定）、$s \\neq \\mathbf{0}$ なら誤り検出。さらに**1ビット誤り**（第 $j$ ビットが反転）なら $s$ は **$H$ の第 $j$ 列ベクトルと一致**する！また、$H$ の任意の $d-1$ 列が線形独立で、ある $d$ 列が線形従属のとき最小距離は $d$ となる。',
        },
        {
          heading: '3.3 ハミング符号（1ビット誤り訂正の代表例）',
          body:
            '検査ビット数 $m$ に対し、非ゼロの $m$ 次元列ベクトル $2^m - 1$ 個をすべて並べた $m\\times (2^m-1)$ 行列を検査行列 $H$ とする符号（$n = 2^m - 1,\\; k = n - m,\\; d = 3$）。$m=3$ の $(7,4)$ ハミング符号では $H$ の2列はすべて異なるので任意2列が線形独立、ある3列の和が0なので $d=3$（1個訂正可能）。',
        },
      ],
    },
    {
      id: 'unit-cyclic-modern',
      chapter: 'CHAPTER 04【後半メイン】｜第12・13回（時間内課題 12・その他符号）',
      title: '巡回符号・CRC・Reed-Solomon・LDPC・Polar 符号',
      summary:
        '多項式表現 $\\mathbb{F}[x]/(x^n-1)$、非組織/組織巡回符号化、CRCのバースト誤り検出能力、RS符号・LDPC消失復号・Polar通信路分極の要点。',
      defaultOpen: false,
      blocks: [
        {
          heading: '4.1 巡回符号と CRC（巡回冗長検査：第12回・課題12）',
          body:
            '任意の符号語の巡回シフトが再び符号語になる線形符号。多項式表現 $c(x)=c_0+c_1x+\\cdots+c_{n-1}x^{n-1}$ では1ビット巡回シフトが **$x c(x) \\bmod (x^n-1)$** に対応する。$x^n-1$ を割り切る次数 $n-k$ の多項式を**生成多項式 $g(x)$**、商 $h(x)=(x^n-1)/g(x)$ を**検査多項式**と呼ぶ。非組織符号化は $c(x)=i(x)g(x)$、組織符号化は $R(x) = i(x)x^{n-k} \\bmod g(x)$ を求めて $c(x)=i(x)x^{n-k}-R(x)$。受信側で $r(x) \\bmod g(x) = 0$ を検査するのが **CRC** で、以下を検出できる：①$d-1$ 個以下のランダム誤り、②$g(x)$ が $(x+1)$ を因子に持てば**奇数個の誤りすべて**、③長さ $l \\le n-k = \\deg g$ の**バースト誤り1個を100%**（$l=n-k+1$ なら $1-2^{-(n-k-1)}$、$l\\gt n-k+1$ なら $1-2^{-(n-k)}$）。',
        },
        {
          heading: '4.2 Reed-Solomon・LDPC・Polar 符号の要点（第13回）',
          body:
            '現代通信・記録媒体で使われる3つの重要符号の特徴を整理しておく。',
          table: {
            headers: ['符号名', '構造・原理', '主な性質・用途'],
            rows: [
              ['**Reed-Solomon (RS) 符号**', '拡大体 $\\mathbb{F}_q$ 上の巡回符号（$n=q-1$）。生成多項式 $g(x)=(x-\\alpha)\\cdots(x-\\alpha^{n-k})$', '**MDS符号（$d=n-k+1$）**で $t=(n-k)/2$ 誤り訂正。CD/DVD/BD・QRコード・デジタル放送・McEliece暗号'],
              ['**LDPC 符号**', '疎な検査行列 $H$（$m\\times n, k=n-m$）とタナーグラフ上の BP（sum-product）復号', 'シャノン限界に迫る性能。**消失復号**では「未知（消失 $E$）が1個だけのチェックノード」から順にXORで確定。DVB-S.2・無線LAN'],
              ['**Polar 符号**', '通信路分極（2本のBECを結合すると $C(W^0)=1-2\\varepsilon+\\varepsilon^2$ と $C(W^1)=1-\\varepsilon^2$ へ二極化）', '和は保存 $C(W^0)+C(W^1)=2C(W)$。分極を繰り返し容量の良い通信路だけで送信（5G制御チャネル等で採用）'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-midterm-entropy',
      chapter: 'CHAPTER 05【前半復習】｜第1〜3回（課題 1〜3・中間1）',
      title: '情報量・エントロピー・マルコフ情報源・クラフトの不等式',
      summary:
        '自己情報量とエントロピーの定義、定常・i.i.d.情報源、マルコフ情報源の定常分布とエントロピー、瞬時符号とシャノンの第1定理。',
      defaultOpen: false,
      blocks: [
        {
          heading: '5.1 情報量・エントロピー・定常/i.i.d.情報源（課題1）',
          body:
            '生起確率 $p$ の事象の情報量は $I(p) = -\\log_2 p\\text{ (bit)}$、エントロピー（平均情報量）は $H(S) = -\\sum_{i=1}^N p_i \\log_2 p_i\\text{ (bit/symbol)}$（$0\\le H(S)\\le \\log_2 N$、一様分布で最大）。時間のずれで同時確率が不変な情報源を**定常情報源**、さらに各出力が独立なものを **i.i.d.（独立同一分布）情報源**という。',
        },
        {
          heading: '5.2 マルコフ情報源（課題2・中間1）とクラフトの不等式（課題3）',
          body:
            '単純マルコフ情報源では定常状態分布 $wP = w,\\; \\sum w_i = 1$ を求め、$H(S) = \\sum_i w_i H(S_i)$ でエントロピーを計算する。また、長さ $l_1,\\dots,l_N$ の $q$ 元符号が**瞬時符号**（符号木ですべての記号が**葉**に割り当てられる接頭符号）となる必要十分条件は **クラフトの不等式 $\\sum_{i=1}^N q^{-l_i} \\le 1$**。シャノンの第1定理より、瞬時符号の平均符号長 $\\bar{n}$ は **$H(S) \\le \\bar{n} \\lt H(S)+1$** を満たすものが存在し、$H(S)$ 未満にはできない。',
        },
      ],
    },
    {
      id: 'unit-midterm-review',
      chapter: 'CHAPTER 06【前半復習】｜第4〜6回（課題 4〜6・中間2・3）',
      title: 'ハフマン符号・シャノン-ファノ符号・シャノン-ファノ-イライアス符号',
      summary:
        '3つの代表的な情報源符号化アルゴリズムの手順・平均符号長比較・2次拡大 $S^2$ の効果。',
      defaultOpen: false,
      blocks: [
        {
          heading: '6.1 3つの情報源符号化法の比較まとめ',
          body:
            '中間試験・課題(4)〜(6)で出題された3手法の違いを1表で押さえる。',
          table: {
            headers: ['符号化法', '構成手順', '特徴・最適性'],
            rows: [
              ['**ハフマン符号**（課題4・5・6）', '確率最小の2節点を合成し、ボトムアップで二分木を作成', '**瞬時符号の中で平均符号長が最短（最適）**。$m$ 次拡大 $S^m$ で $H(S)$ へ収束'],
              ['**シャノン-ファノ符号**（課題5）', '確率降順に並べ、合計確率が均等になる位置でトップダウンに2分割', '必ずしも最短にはならない（課題5：ハフマン `2.39` vs SF `2.42`）'],
              ['**シャノン-ファノ-イライアス (SFE)**（課題6・中間3）', '累積分布 $F(x)=\\sum_{a\\le x}p(a)$ から $\\bar{F}(x)=F(x)-\\frac{1}{2}p(x)$ を2進展開し、先頭 $l(x)=\\lceil-\\log_2 p(x)\\rceil+1$ 桁をとる', '記号の並び替え不要。平均符号長は $H(S)+1 \\le \\bar{L} \\lt H(S)+2$（ハフマンより長くなる）'],
            ],
          },
        },
      ],
    },
  ],

  exercises: [
    {
      groupTitle: '【後半メイン】時間内課題(7)〜(12) 完全収録＆解答（全6問）',
      items: [
        {
          badge: '時間内課題(7)｜同時分布',
          question:
            '4×4の同時確率分布 $P(X,Y)$：行 $Y=1$ が $(1/8, 1/16, 1/32, 1/32)$、$Y=2$ が $(1/16, 1/8, 1/32, 1/32)$、$Y=3$ が $(1/16, 1/16, 1/16, 1/16)$、$Y=4$ が $(1/4, 0, 0, 0)$ のとき、(1) $H(X)$、(2) $H(Y|X)$、(3) $H(X,Y)$、(4) $I(X;Y)$ を求めよ。',
          hint: '列和が $P(X)$、行和が $P(Y)$。$H(1/2, 1/4, 1/8, 1/8) = 7/4$ と $H(1/2, 1/4, 1/4) = 6/4$ を使うと暗算できる！',
          solution:
            '(1) 列和より $P(X) = (1/2, 1/4, 1/8, 1/8)$。よって $H(X) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 2\\cdot\\frac{1}{8}\\cdot 3 = \\mathbf{7/4}$。<br/>(2) 各列を列和で割ると条件付き分布は $X=1$ が $(1/4, 1/8, 1/8, 1/2)$（$H=7/4$）、$X=2,3,4$ がすべて $(1/4, 1/2, 1/4, 0)$ の並び替え（$H=6/4$）。よって $H(Y|X) = \\frac{1}{2}\\cdot\\frac{7}{4} + (\\frac{1}{4}+\\frac{1}{8}+\\frac{1}{8})\\cdot\\frac{6}{4} = \\frac{7}{8} + \\frac{6}{8} = \\mathbf{13/8}$。<br/>(3) $H(X,Y) = H(X) + H(Y|X) = \\frac{14}{8} + \\frac{13}{8} = \\mathbf{27/8}$。<br/>(4) 行和より $P(Y)=(1/4, 1/4, 1/4, 1/4)$ なので $H(Y) = 2$。よって $I(X;Y) = H(Y) - H(Y|X) = 2 - \\frac{13}{8} = \\mathbf{3/8}$。',
        },
        {
          badge: '時間内課題(8)｜BSC通信路',
          question:
            '誤り率 $p=0.1$ のBSCに入力分布 $P_X(0)=0.4, P_X(1)=0.6$ を入力したとき、$P_Y(y),\\; P_{X|Y}(x|y),\\; H(X|Y),\\; I(X;Y)$ を求めよ。',
          hint: 'ベイズの定理で事後確率を求め、最後に $H(Y) - h(0.1)$ で検算する。',
          solution:
            '$P_Y(0)=0.42,\\; P_Y(1)=0.58$。<br/>$P_{X|Y}(0|0)=0.857,\\; P_{X|Y}(1|0)=0.143,\\; P_{X|Y}(0|1)=0.069,\\; P_{X|Y}(1|1)=0.931$。<br/>$H(X|Y) = 0.42\\times 0.592 + 0.58\\times 0.362 = \\mathbf{0.459}\\text{ bit/symbol}$。<br/>$I(X;Y) = H(X) - H(X|Y) = 0.971 - 0.459 = \\mathbf{0.512}\\text{ bit/symbol}$。',
        },
        {
          badge: '時間内課題(9)｜符号化定理',
          question:
            '空欄を埋めよ：(a) 誤り率 $p$ の2元対称通信路の通信路容量 $C$ は［ ① ］である。(b) 通信路容量 $C$ の通信路が与えられたとき、［ ② ］であれば、任意の正数 $\\varepsilon$ に対し、復号誤り率 $P_e$ が［ ③ ］を満たす情報速度 $R$ の符号が存在する。',
          hint: 'BSCの2元エントロピー関数 $h(p)$ の符号に注意（$1 - h(p)$ なので $+ p\\log_2 p$）。',
          solution:
            '① **$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$**<br/>② **$R \\lt C$**<br/>③ **$P_e \\lt \\varepsilon$**',
        },
        {
          badge: '時間内課題(10)｜線形符号＆P_e',
          question:
            'BSC（$p=0.1$）で生成行列 $G$ の各行が `111010`, `011101`, `101100` の符号について、(a) $C(0.1)$、(b) $n, k, d$、(c) $x=(0,1,1)$ の符号語、(d) 復号失敗確率 $P_e$ を求めよ。',
          hint: '$R=k/n=0.5 \\lt C(0.1)$。$d=3 \\implies t=1$ より誤り0個と1個の和を1から引く。',
          solution:
            '(a) $C(0.1) = 1 + 0.1\\log_2 0.1 + 0.9\\log_2 0.9 = \\mathbf{0.531}$。<br/>(b) $n = 6,\\; k = 3$、全8符号語の最小重みより $d = \\mathbf{3}$。<br/>(c) 2行目と3行目のXORより $c = \\mathbf{(1,1,0,0,0,1)}$。<br/>(d) $t=1$ より $p_c = 0.9^6 + 6\\times 0.1\\times 0.9^5 = 0.531 + 0.354 = 0.885$、よって $P_e = 1 - 0.885 = \\mathbf{0.115}$。',
        },
        {
          badge: '時間内課題(11)｜検査行列＆シンドローム',
          question:
            '生成行列 $G$ の各行が `101110`, `111000`, `011101` の符号について、(a) $n, k, d$、(b) 検査行列 $H$、(c) 受信語 $r = (101011)$ が符号語かどうか判定せよ。',
          hint: '行基本変形で $G \\to [I_3\\mid P]$ にし、$H=[P^T\\mid I_3]$ を構成して $s=rH^T$ を計算。',
          solution:
            '(a) $n=6,\\; k=3,\\; d=3$。<br/>(b) 組織形 $G_{\\text{sys}}=[I_3\\mid P]$（$P$ の各行 `101`, `110`, `011`）より $H=[P^T\\mid I_3]$ の各行は **`110100`, `011010`, `101001`**。<br/>(c) $s = rH^T = (1, 0, 1) \\neq (0,0,0)$ より**符号語ではない（誤りあり）**。',
        },
        {
          badge: '時間内課題(12)｜巡回符号［解答未配布］',
          question:
            '$g(x) = x^6 + x^3 + 1$（$x^9+1$ の約数、$\\mathbb{F}_2$ 上）を生成多項式とする巡回符号 $C$ について、(1) $n, k$、(2) $G, H$、(3) $r_1(x)=x^8+x^6+x^5+x^3+x^2+1$ は符号語か、(4) $r_2(x)=x^8+x^7+x^5+x^2+1$ は符号語か、(5) 最小距離を答えよ。',
          hint: '$h(x)=(x^9+1)/g(x)=x^3+1$。多項式の引き算は $\\mathbb{F}_2$ なのでXOR。',
          solution:
            '(1) $n=9,\\; k = 9-6 = 3$。<br/>(2) $G = [I_3\\mid I_3\\mid I_3]$（$3\\times 9$）。$h(x)=x^3+1$ より $H$ は第 $i$ 行（$i=1..6$）の第 $i$ 列と第 $i+3$ 列が `1` の $6\\times 9$ 行列。<br/>(3) $r_1(x) = (x^2+1)g(x)$ より余り $0$ → **符号語である**。<br/>(4) $r_2(x) = (x^2+x)g(x) + (x^4+x+1)$ より余り $\\neq 0$ → **符号語ではない**。<br/>(5) 非ゼロ符号語の重みは $3, 6, 9$ のみなので **最小距離 $d = 3$**（1ビット訂正・2ビット検出可能）。',
        },
      ],
    },
    {
      groupTitle: '【後半発展】第8・11・12・13回 頻出計算・応用（全3問）',
      items: [
        {
          badge: '後半応用 07｜BEC・対称消失容量',
          question:
            '(1) 消失確率 $\\varepsilon = 0.2$ の2元消失通信路（BEC）の通信路容量 $C$ を求めよ。<br/>(2) 消失確率 $\\varepsilon = 0.2$、反転誤り確率 $p = 0.08$ の2元対称消失通信路の通信路容量を求めよ（$h(0.1) = 0.469$ を用いよ）。',
          hint: 'BECは $1-\\varepsilon$、対称消失は $(1-\\varepsilon)\\{1 - h(p/(1-\\varepsilon))\\}$。',
          solution:
            '(1) $C_{\\text{BEC}} = 1 - \\varepsilon = 1 - 0.2 = \\mathbf{0.8}\\text{ bit/symbol}$。<br/>(2) $\\dfrac{p}{1-\\varepsilon} = \\dfrac{0.08}{0.8} = 0.1$ なので $C = (1 - 0.2)(1 - h(0.1)) = 0.8 \\times (1 - 0.469) = 0.8 \\times 0.531 = \\mathbf{0.4248}\\text{ bit/symbol}$。',
        },
        {
          badge: '後半応用 08｜ハミング符号の1ビット訂正',
          question:
            '第11回講義の $(7,4)$ ハミング符号（検査行列 $H$ の各行：`1110100`, `1101010`, `0111001`）で受信語 $r = (1,1,1,1,1,0,0)$ を受け取った。シンドローム $s = rH^T$ を求め、誤りビットを特定して正しい符号語と情報語4ビットを復元せよ。',
          hint: '$s$ が $H$ の何列目と一致するかを見る。',
          solution:
            '$s_1 = 1+1+1+1 = 0$、$s_2 = 1+1+1+0 = 1$、$s_3 = 1+1+1+0 = 1$ より $s = (0, 1, 1)$。これは $H$ の **第4列** $(0, 1, 1)^T$ と一致するため、$r_4$ が誤りである。第4ビットを反転して正しい符号語 $c = \\mathbf{(1,1,1,0,1,0,0)}$、情報語は先頭4ビット **`(1,1,1,0)`**。',
        },
        {
          badge: '後半応用 09｜RS・LDPC・Polar符号',
          question:
            '(1) $\\mathbb{F}_8$ 上の $(n=7, k=3)$ Reed-Solomon 符号の最小距離 $d$ と誤り訂正数 $t$ を求めよ。<br/>(2) 第13回講義のLDPC検査行列 $c_1: x_1\\oplus x_4\\oplus x_5=0,\\; c_2: x_2\\oplus x_4=0,\\; c_3: x_2\\oplus x_3\\oplus x_5=0$ で受信語 $(0, 1, E, E, E)$ を消失復号せよ。<br/>(3) 消失率 $\\varepsilon = 0.1$ のBECを1回Polar分極させたときの $C(W^0), C(W^1)$ を求めよ。',
          hint: 'RSはMDS（$d=n-k+1$）。LDPCは未知が1つだけの式から順に解く。Polarは $1-2\\varepsilon+\\varepsilon^2$ と $1-\\varepsilon^2$。',
          solution:
            '(1) RS符号はMDS符号なので $d = n - k + 1 = 7 - 3 + 1 = \\mathbf{5}$、訂正数 $t = (5-1)/2 = \\mathbf{2}$ 個。<br/>(2) まず $c_2: x_2 \\oplus x_4 = 0$ の未知は $x_4$ のみなので $x_4 = x_2 = 1$。次に $c_1: x_1 \\oplus x_4 \\oplus x_5 = 0$ より $x_5 = 0 \\oplus 1 = 1$。最後に $c_3: x_2 \\oplus x_3 \\oplus x_5 = 0$ より $x_3 = 1 \\oplus 1 = 0$。復元語は **`(0, 1, 0, 1, 1)`**。<br/>(3) 元の容量 $C(W)=0.9$。分極後は $C(W^0)=1-0.2+0.01=\\mathbf{0.81}$（悪化）、$C(W^1)=1-0.01=\\mathbf{0.99}$（良化）。和は $0.81+0.99 = 1.80 = 2C(W)$ で保存！',
        },
      ],
    },
    {
      groupTitle: '【前半復習】中間試験＆時間内課題(1)〜(6) 厳選（全3問）',
      items: [
        {
          badge: '前半復習 10｜マルコフ情報源',
          question:
            '中間試験・課題(2)の3元マルコフ情報源 $P = \\begin{bmatrix} 0.7&0.1&0.2 \\\\ 0.3&0.6&0.1 \\\\ 0.1&0.1&0.8 \\end{bmatrix}$ について、定常分布 $w=(w_0,w_1,w_2)$ と情報源エントロピー $H(S)$ を求めよ。',
          hint: '$wP=w$ の連立方程式は $P$ の列ベクトルと $w$ の内積をとる。',
          solution:
            '$-0.3w_0+0.3w_1+0.1w_2=0$、$0.1w_0-0.4w_1+0.1w_2=0$、$w_0+w_1+w_2=1$ を解くと $w = (0.35, 0.20, 0.45)$。$H(S_0)=1.157, H(S_1)=1.295, H(S_2)=0.922$ より $H(S) = 0.35(1.157)+0.20(1.295)+0.45(0.922) = \\mathbf{1.079}\\text{ bit/symbol}$。',
        },
        {
          badge: '前半復習 11｜クラフト＆瞬時符号',
          question:
            '課題(3)：記号 $a,b,c,d,e$（確率 $0.4, 0.2, 0.2, 0.1, 0.1$）に対し、符号 $C_1 = \\{0, 01, 10, 11, 111\\}$ と $C_2 = \\{00, 01, 10, 110, 111\\}$ の平均符号長を求め、瞬時符号か判定せよ。また $C_1$ についてクラフトの不等式の左辺を計算せよ。',
          hint: 'ある符号語が別の符号語の先頭（接頭辞）になっていれば瞬時符号ではない。',
          solution:
            '$C_1$：平均符号長 $0.4(1)+0.2(2)+0.2(2)+0.1(2)+0.1(3) = \\mathbf{1.7}$。`0` が `01` の先頭、`11` が `111` の先頭（葉にない）のため**瞬時符号ではない**。クラフト左辺 $= 2^{-1}+3\\cdot 2^{-2}+2^{-3} = 11/8 \\gt 1$。<br/>$C_2$：平均符号長 $0.4(2)+0.2(2)+0.2(2)+0.1(3)+0.1(3) = \\mathbf{2.2}$。全記号が葉にあるため**瞬時符号である**（クラフト左辺 $= 3\\cdot 2^{-2}+2\\cdot 2^{-3} = 1 \\le 1$）。',
        },
        {
          badge: '前半復習 12｜シャノン-ファノ-イライアス符号',
          question:
            '課題(6)：情報源 $S = \\binom{a\\;b\\;c\\;d\\;e}{0.5\\;0.2\\;0.15\\;0.1\\;0.05}$ をシャノン-ファノ-イライアス（SFE）符号化し、各記号の符号語と平均符号長を求めよ。',
          hint: '$\\bar{F}(x) = F(x) - p(x)/2$ を2進展開し、先頭 $l(x) = \\lceil -\\log_2 p(x) \\rceil + 1$ 桁をとる。',
          solution:
            '$a$: $\\bar{F}=0.25=(0.01)_2$, $l=\\lceil 1\\rceil+1=2$ → `01`<br/>$b$: $\\bar{F}=0.6=(0.10011\\dots)_2$, $l=\\lceil 2.32\\rceil+1=4$ → `1001`<br/>$c$: $\\bar{F}=0.775=(0.110001\\dots)_2$, $l=\\lceil 2.74\\rceil+1=4$ → `1100`<br/>$d$: $\\bar{F}=0.9=(0.111001\\dots)_2$, $l=\\lceil 3.32\\rceil+1=5$ → `11100`<br/>$e$: $\\bar{F}=0.975=(0.111110\\dots)_2$, $l=\\lceil 4.32\\rceil+1=6$ → `111110`<br/>平均符号長 $L = 0.5(2)+0.2(4)+0.15(4)+0.1(5)+0.05(6) = \\mathbf{3.2}\\text{ bit/symbol}$（ハフマン符号 `1.95` より長い）。',
        },
      ],
    },
  ],

  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — SECOND HALF WEIGHTED',
    heading: '情報理論 期末対策 4択確認テスト（全24問）',
    lead:
      '後半メイン（通信路容量・線形符号・シンドローム・巡回符号・RS/LDPC/Polar）18問＋前半復習6問の計24問です。時間内課題と同系統の問題で即座に実力チェックできます。',
    items: [
      // === Category 1: channel (6問) ===
      {
        id: 'it-q01',
        no: 'Q01',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '課題(7)・第8回',
        tag: '相互情報量',
        question:
          '相互情報量 $I(X; Y)$ の恒等式として**誤っているもの**はどれか。',
        options: [
          '$I(X; Y) = H(X) + H(X|Y)$',
          '$I(X; Y) = H(X) - H(X|Y)$',
          '$I(X; Y) = H(Y) - H(Y|X)$',
          '$I(X; Y) = H(X) + H(Y) - H(X, Y)$',
        ],
        answer: 0,
        explanation:
          '相互情報量は $H(X)$ から条件付きエントロピー $H(X|Y)$ を**引いた**量である。$H(X)+H(Y|X)$ は同時エントロピー $H(X,Y)$ になる。',
      },
      {
        id: 'it-q02',
        no: 'Q02',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '課題(8)・第8回',
        tag: 'BSC容量',
        question:
          'ビット誤り率 $p$ の2元対称通信路（BSC）の通信路容量 $C(p)$ として正しいものはどれか。',
        options: [
          '$C(p) = 1 - p$',
          '$C(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$',
          '$C(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$',
          '$C(p) = 1 - p\\log_2 p - (1-p)\\log_2(1-p)$',
        ],
        answer: 1,
        explanation:
          '$C(p) = 1 - h(p)$ であり、$h(p) = -p\\log_2 p - (1-p)\\log_2(1-p)$ なのでマイナスが打ち消して $1 + p\\log_2 p + (1-p)\\log_2(1-p)$ となる。',
      },
      {
        id: 'it-q03',
        no: 'Q03',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '第8回',
        tag: 'BEC容量',
        question:
          '消失確率 $\\varepsilon = 0.25$ の2元消失通信路（BEC）の通信路容量 $C$ はいくらか。',
        options: ['`0.25`', '`0.50`', '`0.75`', '`0.811`'],
        answer: 2,
        explanation:
          'BECの通信路容量は $C = 1 - \\varepsilon$ である。よって $1 - 0.25 = 0.75\\text{ bit/symbol}$。',
      },
      {
        id: 'it-q04',
        no: 'Q04',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '課題(9)・第9回',
        tag: '符号化定理',
        question:
          'シャノンの通信路符号化定理（第2定理）の内容として正しいものはどれか。',
        options: [
          '$R \\gt C$ であれば符号長を長くすることで誤り率を0に近づけられる',
          '$R = C$ のときのみ誤り訂正符号が存在する',
          '符号化率 $R$ に依らず、どんな通信路でも誤り率を0にできる',
          '$R \\lt C$ であれば任意の正数 $\\varepsilon$ に対し $P_e \\lt \\varepsilon$ を満たす情報速度 $R$ の符号が存在する',
        ],
        answer: 3,
        explanation:
          '時間内課題(9)そのままの出題！$R \\lt C$ なら $P_e \\lt \\varepsilon$ を達成する符号が存在し、$R \\gt C$ では $n\\to\\infty$ で $P_e \\to 1$ となる。',
      },
      {
        id: 'it-q05',
        no: 'Q05',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '課題(8)・第8回',
        tag: 'BSC計算',
        question:
          '誤り率 $p = 0.5$ の2元対称通信路（BSC）の通信路容量 $C(0.5)$ はいくらか。',
        options: ['`0`', '`0.5`', '`1`', '`0.25`'],
        answer: 0,
        explanation:
          '$p=0.5$ では出力が入力と完全に独立（ランダム）になるため $h(0.5)=1$ より $C(0.5) = 1 - 1 = 0$。情報は一切伝わらない。',
      },
      {
        id: 'it-q06',
        no: 'Q06',
        category: 'channel',
        categoryLabel: '通信路・相互情報量',
        lecture: '課題(7)',
        tag: '独立性',
        question:
          '確率変数 $X$ と $Y$ が互いに独立であるとき、常に成り立つ関係はどれか。',
        options: [
          '$H(X, Y) = 0$',
          '$I(X; Y) = 0$ かつ $H(X|Y) = H(X)$',
          '$H(X|Y) = 0$',
          '$I(X; Y) = H(X) + H(Y)$',
        ],
        answer: 1,
        explanation:
          '$X$ と $Y$ が独立なら $Y$ を観測しても $X$ のあいまいさは減らないため $H(X|Y) = H(X)$、よって $I(X;Y) = H(X)-H(X|Y) = 0$。',
      },

      // === Category 2: linear-syndrome (6問) ===
      {
        id: 'it-q07',
        no: 'Q07',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '課題(10)・第10回',
        tag: '最小距離',
        question:
          '線形ブロック符号 $C$ において最小距離 $d_{\\min}(C)$ と常に一致するものはどれか。',
        options: [
          '符号長 $n$ と次元 $k$ の差 $n - k$',
          '生成行列 $G$ の各行の重みの最大値',
          '非ゼロ符号語の最小ハミング重み $w_{\\min}(C)$',
          '検査行列 $H$ の行数',
        ],
        answer: 2,
        explanation:
          '線形性より $c_1, c_2 \\in C \\implies c_1 - c_2 \\in C$ なので $d(c_1, c_2) = w(c_1 - c_2)$。よって最小距離は非ゼロ符号語の最小重みと一致する。',
      },
      {
        id: 'it-q08',
        no: 'Q08',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '第10回',
        tag: '誤り訂正数',
        question:
          '最小距離 $d = 5$ の線形符号が必ず訂正できる誤りの最大個数 $t$ と、検出できる誤りの最大個数の組み合わせはどれか。',
        options: [
          '訂正 `1` 個、検出 `2` 個',
          '訂正 `2` 個、検出 `3` 個',
          '訂正 `3` 個、検出 `5` 個',
          '訂正 `2` 個、検出 `4` 個',
        ],
        answer: 3,
        explanation:
          '訂正可能数は $t = \\lfloor(d-1)/2\\rfloor = \\lfloor 4/2\\rfloor = 2$ 個、検出可能数は $d - 1 = 4$ 個である。',
      },
      {
        id: 'it-q09',
        no: 'Q09',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '課題(11)・第11回',
        tag: '検査行列',
        question:
          '$\\mathbb{F}_2$ 上の組織生成行列 $G = [I_k \\mid P]$（$k\\times n$）に対応する検査行列 $H$ の形として正しいものはどれか。',
        options: [
          '$H = [P^T \\mid I_{n-k}]$',
          '$H = [I_{n-k} \\mid P]$',
          '$H = [P \\mid I_k]$',
          '$H = [I_k \\mid P^T]$',
        ],
        answer: 0,
        explanation:
          '一般には $H = [-P^T \\mid I_{n-k}]$ だが、$\\mathbb{F}_2$ 上では $-1 = 1$ なので $H = [P^T \\mid I_{n-k}]$（サイズ $(n-k)\\times n$）となり $GH^T = P + P = O$ を満たす。',
      },
      {
        id: 'it-q10',
        no: 'Q10',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '課題(11)・第11回',
        tag: 'シンドローム',
        question:
          '受信語 $r = c + e$（$c\\in C$、$e$ は誤り語）のシンドローム $s = r H^T$ の性質として正しいものはどれか。',
        options: [
          '$s = c H^T$ となり送信符号語のみに依存する',
          '$s = e H^T$ となり誤り語のみに依存する（$s = \\mathbf{0} \\iff r \\in C$）',
          '$s \\neq \\mathbf{0}$ のとき誤りがないことを意味する',
          '$s$ の長さは次元 $k$ に等しい',
        ],
        answer: 1,
        explanation:
          '$c H^T = \\mathbf{0}$ より $s = (c+e)H^T = eH^T$。長さは $n-k$（検査記号数）であり、$s = \\mathbf{0}$ なら符号語と判定する。',
      },
      {
        id: 'it-q11',
        no: 'Q11',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '第10回',
        tag: 'シングルトン限界',
        question:
          '符号長 $n = 10$、次元 $k = 6$ の線形符号の最小距離 $d$ に対するシングルトン限界（上限）はいくらか。',
        options: ['`3`', '`4`', '`5`', '`6`'],
        answer: 2,
        explanation:
          'シングルトン限界は $d \\le n - k + 1$。よって $10 - 6 + 1 = 5$ が最小距離の理論上限（等号達成がMDS符号）。',
      },
      {
        id: 'it-q12',
        no: 'Q12',
        category: 'linear-syndrome',
        categoryLabel: '線形符号・検査行列',
        lecture: '第11回',
        tag: 'ハミング符号',
        question:
          '検査ビット数 $m = 3$ の $(7, 4)$ ハミング符号で、受信語に1ビット誤りが生じたときのシンドローム $s = rH^T$ から誤り位置を特定する方法はどれか。',
        options: [
          'シンドロームの重みがそのまま誤り位置になる',
          '生成行列 $G$ の行と一致する番号が誤り位置になる',
          '常に先頭ビットを反転させる',
          '検査行列 $H$ の列ベクトルの中で $s^T$ と一致する列番号が誤り位置になる',
        ],
        answer: 3,
        explanation:
          '第 $j$ ビットのみが1の誤り語 $e_j$ に対し $s = e_j H^T$ は $H$ の第 $j$ 列（の転置）になる。ハミング符号は $H$ の全列が異なる非ゼロベクトルなので1ビット誤りを一意に特定できる。',
      },

      // === Category 3: cyclic-modern (6問) ===
      {
        id: 'it-q13',
        no: 'Q13',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '課題(12)・第12回',
        tag: '巡回符号の次元',
        question:
          '$\\mathbb{F}_2$ 上で $x^9 + 1$ を割り切る次数 $6$ の生成多項式 $g(x) = x^6 + x^3 + 1$ が生成する巡回符号の符号長 $n$ と次元 $k$ はどれか。',
        options: [
          '$n = 9,\\; k = 3$',
          '$n = 9,\\; k = 6$',
          '$n = 6,\\; k = 3$',
          '$n = 15,\\; k = 6$',
        ],
        answer: 0,
        explanation:
          '$g(x) \\mid (x^n+1)$ より $n=9$、$\\deg g(x) = n - k = 6$ より $k = 9 - 6 = 3$。',
      },
      {
        id: 'it-q14',
        no: 'Q14',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '第12回',
        tag: 'CRC検出能力',
        question:
          '次数 $r = n - k$ の生成多項式 $g(x)$ を用いるCRCの検出能力として**正しいもの**はどれか。',
        options: [
          '長さ $r$ 以下のバースト誤りは確率 $50\\%$ でしか検出できない',
          '長さ $r = n - k$ 以下のバースト誤り1個は必ず（100%）検出できる',
          '$g(x)$ が $(x+1)$ を因子に持つと偶数個の誤りをすべて検出できる',
          '受信多項式 $r(x)$ を $g(x)$ で割った商が $0$ のとき誤りなしと判定する',
        ],
        answer: 1,
        explanation:
          'CRCは長さ $n-k = \\deg g$ 以下のバースト誤り1個を100%検出でき、$(x+1) \\mid g(x)$ なら**奇数個**の誤りをすべて検出する。判定に使うのは商ではなく**余り**。',
      },
      {
        id: 'it-q15',
        no: 'Q15',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '第12回',
        tag: '検査多項式',
        question:
          '符号長 $n = 7$ の巡回符号で生成多項式が $g(x) = x^4 + x^2 + x + 1$ のとき、検査多項式 $h(x) = (x^7 + 1)/g(x)$ はどれか（$\\mathbb{F}_2$ 上）。',
        options: [
          '$x^3 + x^2 + 1$',
          '$x^4 + x + 1$',
          '$x^3 + x + 1$',
          '$x^3 + 1$',
        ],
        answer: 2,
        explanation:
          '$(x^4+x^2+x+1)(x^3+x+1) = x^7 + (x^5+x^5) + (x^4+x^4) + (x^3+x^3) + (x^2+x^2) + (x+x) + 1 = x^7 + 1$（第12回スライド14の例題）。',
      },
      {
        id: 'it-q16',
        no: 'Q16',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '第13回',
        tag: 'Reed-Solomon',
        question:
          'Reed-Solomon（RS）符号に関する記述として**誤っているもの**はどれか。',
        options: [
          '最小距離 $d = n - k + 1$ を満たすMDS（最大距離分離）符号である',
          'CD・DVD・BDやQRコードなどの記録媒体に広く利用されている',
          '有限体の拡大体 $\\mathbb{F}_q$ 上で定義され、符号長は $n = q - 1$ である',
          '常に2元体 $\\mathbb{F}_2$ 上の係数のみで構成され、1ビット誤りしか訂正できない',
        ],
        answer: 3,
        explanation:
          'RS符号は拡大体 $\\mathbb{F}_q$（$q = p^m$）上で定義され、$t = (n-k)/2$ 個のシンボル誤りを訂正できる強力なMDS符号である。',
      },
      {
        id: 'it-q17',
        no: 'Q17',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '第13回',
        tag: 'LDPC符号',
        question:
          'LDPC（Low-Density Parity-Check）符号の特徴として正しいものはどれか。',
        options: [
          '疎な検査行列とタナーグラフ上のBP（sum-product）復号によりシャノン限界に迫る性能を持つ',
          '密な（1が非常に多い）検査行列を用いることで復号計算量を削減する',
          '消失誤りには一切対応できない',
          '最小距離が常にシングルトン限界に一致するMDS符号である',
        ],
        answer: 0,
        explanation:
          'LDPC符号は1の密度が低い（疎な）検査行列を特徴とし、タナーグラフ上での確率的メッセージ伝搬（BP復号）や消失復号で極めて高い性能を発揮する。',
      },
      {
        id: 'it-q18',
        no: 'Q18',
        category: 'cyclic-modern',
        categoryLabel: '巡回符号・RS/LDPC/Polar',
        lecture: '第13回',
        tag: 'Polar符号',
        question:
          'Polar符号において、消失率 $\\varepsilon$ の2つの独立なBEC（容量 $C(W)=1-\\varepsilon$）を1回結合分極したときの2つの合成通信路容量 $C(W^0),\\; C(W^1)$ の関係として正しいものはどれか。',
        options: [
          '$C(W^0) + C(W^1) \\lt 2C(W)$ となり全体の容量が失われる',
          '$C(W^0) = 1 - 2\\varepsilon + \\varepsilon^2 \\lt C(W) \\lt 1 - \\varepsilon^2 = C(W^1)$ で、和は $2C(W)$ に保存される',
          '2つとも元の容量より大きくなり $C(W^0) = C(W^1) = 1 - \\varepsilon^2$ となる',
          '分極を繰り返しても容量の差は広がらない',
        ],
        answer: 1,
        explanation:
          '通信路分極では合計容量 $C(W^0)+C(W^1)=2C(W)$ を保ったまま、悪い通信路（$1-2\\varepsilon+\\varepsilon^2$）と良い通信路（$1-\\varepsilon^2$）へ二極化していく。',
      },

      // === Category 4: midterm (6問) ===
      {
        id: 'it-q19',
        no: 'Q19',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(1)・第1回',
        tag: '情報源分類',
        question:
          '発生する情報系列の統計的性質が時間をずらしても変化しない情報源を（A）、さらに各出力記号が互いに独立なものを（B）という。（A）・（B）の組み合わせはどれか。',
        options: [
          '（A）マルコフ情報源、（B）拡大情報源',
          '（A）エルゴード情報源、（B）定常情報源',
          '（A）定常情報源、（B）独立同一分布（i.i.d.）情報源',
          '（A）i.i.d.情報源、（B）定常情報源',
        ],
        answer: 2,
        explanation:
          '時間シフト不変が「定常情報源」、定常かつ各出力が独立なのが「独立同一分布情報源（i.i.d.情報源）」（課題(1)空欄問題）。',
      },
      {
        id: 'it-q20',
        no: 'Q20',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(2)・中間1',
        tag: 'マルコフ',
        question:
          '遷移確率行列 $P$ をもつ単純マルコフ情報源の定常状態分布 $w = (w_0, w_1, w_2)$ が満たす方程式として正しいものはどれか。',
        options: [
          '$Pw = w$ かつ $w_0 + w_1 + w_2 = 0$',
          '$wP = \\mathbf{0}$ かつ $w_0 + w_1 + w_2 = 1$',
          '$wP^T = w$ かつ $w_0 w_1 w_2 = 1$',
          '$wP = w$ かつ $w_0 + w_1 + w_2 = 1$',
        ],
        answer: 3,
        explanation:
          '行ベクトル $w$ を左から $P$ に掛けて $wP = w$（各列と $w$ の内積が対応成分に等しい）および正規化条件 $\\sum w_i = 1$ を解く。',
      },
      {
        id: 'it-q21',
        no: 'Q21',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(3)・第3回',
        tag: 'クラフトの不等式',
        question:
          '2元符号（$q = 2$）で符号長が $(1, 2, 2, 3)$ の4つの符号語を持つ**瞬時符号**は存在するか。',
        options: [
          'クラフト左辺が $1/2 + 1/4 + 1/4 + 1/8 = 9/8 \\gt 1$ なので存在しない',
          'クラフト左辺が $1$ 以下なので存在する',
          '符号語数が偶数なので必ず存在する',
          '平均符号長が $2$ 未満なので必ず存在する',
        ],
        answer: 0,
        explanation:
          'クラフトの不等式 $\\sum 2^{-l_i} \\le 1$ が必要十分条件。$2^{-1}+2^{-2}+2^{-2}+2^{-3} = 9/8 \\gt 1$ のため瞬時符号は構成できない。',
      },
      {
        id: 'it-q22',
        no: 'Q22',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(4)・中間2',
        tag: '2次拡大',
        question:
          '情報源 $S$ の2次拡大情報源 $S^2$ をハフマン符号化したところ、$S^2$ の1記号（2文字ブロック）あたりの平均符号長が `2.67 bit` だった。元の情報源 $S$ の1記号あたりの平均符号長はいくらか。',
        options: ['`2.67 bit/symbol`', '`1.335 bit/symbol`', '`5.34 bit/symbol`', '`0.6675 bit/symbol`'],
        answer: 1,
        explanation:
          '$S^2$ の1記号は $S$ の2記号分をまとめたブロックなので、元の1記号あたりに換算するには $2$ で割る：$2.67 / 2 = 1.335\\text{ bit/symbol}$。',
      },
      {
        id: 'it-q23',
        no: 'Q23',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(5)・第5回',
        tag: 'ハフマン vs SF',
        question:
          'ハフマン符号とシャノン-ファノ符号の比較（課題(5)）として正しいものはどれか。',
        options: [
          'シャノン-ファノ符号は常にハフマン符号より平均符号長が短い',
          'ハフマン符号とシャノン-ファノ符号は常に同じ平均符号長になる',
          'シャノン-ファノ符号は最短符号になるとは限らず、ハフマン符号が平均符号長最小（最適）である',
          'ハフマン符号は瞬時符号ではないため復号に区切り記号が必要である',
        ],
        answer: 2,
        explanation:
          '課題(5)の6記号例ではハフマン `2.39` に対しシャノン-ファノ `2.42` となった。ハフマン符号は常に瞬時符号の中で平均符号長が最短である。',
      },
      {
        id: 'it-q24',
        no: 'Q24',
        category: 'midterm',
        categoryLabel: '前半復習（中間範囲）',
        lecture: '課題(6)・中間3',
        tag: 'SFE符号長',
        question:
          'シャノン-ファノ-イライアス（SFE）符号化において、生起確率 $p(x) = 0.2$ の記号 $x$ に割り当てられる符号長 $l(x) = \\lceil -\\log_2 p(x) \\rceil + 1$ はいくらか（$-\\log_2 0.2 \\approx 2.322$）。',
        options: ['`2`', '`3`', '`5`', '`4`'],
        answer: 3,
        explanation:
          '$\\lceil 2.322 \\rceil = 3$ なので、それに $1$ を足して $l(x) = 3 + 1 = 4\\text{ bit}$（課題(6)の記号 $b$ で符号語 `1001`）。',
      },
    ],
  },
};
