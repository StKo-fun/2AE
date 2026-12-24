// プログラミング実習2（全13課題・C言語ソース＆数値計算）試験予想・バグ診断特化コンテンツ
// 注意: KaTeX数式内の '<' は '\\lt '、'%' は '\\%'、バックスラッシュは二重化。バッククォート内には数式を書かないこと。

export const PROGRAMMING_PRACTICE_2_CONTENT = {
  notice:
    '全13課題（課題1「一次元セルオートマトン」〜課題13「反応拡散方程式・Gray-Scottモデル」）と配布PDF・実ソースコード（`kadai1.c`〜`kadai13-5.c`・`kadai8_model_answer.c`・`error.xlsx`）を総点検した予想試験対策ページです。過去問未入手のため、過去出題例のある**`int`/`double` 混在除算・型変換バグの原因記述**を筆頭に、全課題に潜むバグ発見問題・コード穴埋め・離散化式/安定性解析・4択予想問題（24問）を網羅しています。',

  examFocusTocLabel: '◎ 予想出題 6大テーマ',
  examFocusKicker: 'PREDICTED EXAM PRIORITY — ALL 13 ASSIGNMENTS',
  examFocusHeading: '◎ 定期試験 予想必出 6大テーマ',

  essayTocLabel: 'バグ原因・数理記述（6問）',
  essayKicker: 'BUG DIAGNOSIS & LOGICAL EXPLANATION DRILL',
  essayHeading: '◎ 予想記述対策：バグの発生理由と数値計算の原理',

  unitsTocLabel: '全13課題 体系解説',
  unitsKicker: 'LECTURE NOTES — KADAI 01 TO KADAI 13',
  unitsHeading: '全13課題・Cプログラム＆数値計算法 詳細解説',

  quizTocLabel: '4択予想問題（24問）',

  exercisesTocLabel: '予想試験問題 15題＋解答',
  exercisesKicker: 'PREDICTED EXAM PROBLEMS & SOLUTIONS',
  exercisesHeading: '予想試験問題（バグ記述・コード穴埋め・数理計算）',

  examHighlights: [
    {
      tag: '最頻出バグ［過去出題あり］',
      title: 'int / double 混在除算とキャスト順序の罠',
      summary:
        '整数同士の除算は小数点以下が切り捨てられ、結果が `0` や `1` になる。`(double)(m/n)` は除算後のキャストなので手遅れ。`RAND_MAX+1` の32bit整数オーバーフローにも要注意。',
      keyFormula: '$$\\text{NG: } \\texttt{(double)(m/n)} \\quad\\longrightarrow\\quad \\text{OK: } \\texttt{(double)m / n} \\;\\text{or}\\; \\texttt{1.0 * m / n}$$',
      targetAnchor: '#drill-int-div',
    },
    {
      tag: '構造バグ［複数課題共通］',
      title: '同時更新（一時配列）vs インプレース上書き',
      summary:
        'CA・ライフゲーム・マンデルブロ・連立ODE・拡散/反応拡散では、現世代を `u0` や `xt, yt` に退避しないと新旧値が混ざる。逆に**ガウス-ザイデル法だけは意図的に新値を使う**。',
      keyFormula: '$$u_i^{(n+1)} = F\\!\\left(u_{i-1}^{(n)},\\, u_i^{(n)},\\, u_{i+1}^{(n)}\\right) \\quad\\text{（一時配列で同時更新）}$$',
      targetAnchor: '#drill-simultaneous',
    },
    {
      tag: '課題4・5・7［乱数＆統計］',
      title: 'モンテカルロ収束則・中心極限定理・I/Oの罠',
      summary:
        '円周率推定の相対誤差は $N^{-1/2}$ に比例し、精度を1桁上げるのに試行回数は100倍必要。`grand()` は一様乱数12個の和から `6` を引く。`fscanf` の `%lf`・`&`・`EOF` 判定順序も頻出。',
      keyFormula: '$$\\text{Error} \\propto N^{-1/2}, \\qquad z = \\sum_{i=1}^{12} x_i - 6 \\sim \\mathcal{N}(0, 1)$$',
      targetAnchor: '#unit-mc-rw',
    },
    {
      tag: '課題8［線形代数］',
      title: '最小二乗法・正規方程式・ガウスの消去法',
      summary:
        '計画行列 $\\mathbf{X}$ の最終列を `1.0` にして切片を組み込み、正規方程式をガウスの消去法（前進消去＋後退代入）で解く。行列の次元 `m` と `n` の取り違えやゼロ初期化忘れが狙われる。',
      keyFormula: '$$(\\mathbf{X}^T \\mathbf{X})\\mathbf{w} = \\mathbf{X}^T \\mathbf{y}, \\qquad R^2 = \\frac{\\text{Var}(\\hat{y})}{\\text{Var}(y)} = r_{y,\\hat{y}}^2$$',
      targetAnchor: '#unit-least-squares',
    },
    {
      tag: '課題9・10［常微分方程式］',
      title: 'オイラー・ホイン・RK4の誤差次数と2階連立化',
      summary:
        '刻み幅 $h$ を $1/10$ にしたとき、誤差はオイラー $1/10$・ホイン $1/100$・4次RK $1/10000$ 倍になる。2階ODEは位置・速度の1階連立系へ変換し、角度は必ずラジアンにする。',
      keyFormula: '$$\\text{誤差次数: } \\text{Euler } O(h),\\quad \\text{Heun } O(h^2),\\quad \\text{RK4 } O(h^4)$$',
      targetAnchor: '#unit-ode',
    },
    {
      tag: '課題11〜13［偏微分方程式］',
      title: '5点ラプラシアン・SOR加速・FTCS安定性条件',
      summary:
        '静電ポアソンの符号 `+ h*h*rho/eps0`、SOR加速パラメータ $0 \\lt \\omega \\lt 2$（最適値 `1.94`）、拡散方程式の安定性限界（1D: `0.005`、2D: `0.0025`）と周期境界ゴーストセル `[N+2]`。',
      keyFormula: '$$\\Delta t \\le \\frac{(\\Delta x)^2}{2D} \\;(\\text{1D}), \\qquad \\Delta t \\le \\frac{(\\Delta x)^2}{4D} \\;(\\text{2D}), \\qquad 0 \\lt \\omega \\lt 2$$',
      targetAnchor: '#drill-stability',
    },
  ],

  examStrategy: {
    tocLabel: 'バグ診断の鉄則＆全13課題マップ',
    kicker: 'EXAM PREDICTION & BUG-CHECK STRATEGY',
    heading: '定期試験 予想出題マップ＆バグ原因記述の鉄則',
    rules: [
      {
        severity: 'danger',
        badge: '鉄則1｜最頻出バグ',
        title: '整数除算・キャスト順序・オーバーフローを疑え',
        detail:
          '割り算 `/` を見たら**左辺の型ではなく左右のオペランドの型**を必ず確認！`m/n`・`(double)(m/n)`・`i/NX`・`4/3`・`1/6`・`L/N`（`L` が整数マクロのとき `0`）はすべて切り捨てバグになる。`RAND_MAX+1` や `k*=10`（$10^9$ 超）の32bit `int` オーバーフロー、`long long` を `%ld` で出力する書式不一致も要チェック。',
      },
      {
        severity: 'danger',
        badge: '鉄則2｜同時更新',
        title: '一時配列 `temp`/`u0`/`xt,yt` の有無と唯一の例外',
        detail:
          'CA（`cell_temp`）、ライフゲーム（`cell_temp`）、複素反復（`xt, yt`）、アフィン変換（`xt, yt`）、連立ODE（`x0, y0`）、ヤコビ法（`phi0`）、拡散・反応拡散（`u0, uu, vv`）では**全要素を現世代の値で計算する**ため一時退避が必須。例外は**ガウス-ザイデル法・SOR法**のみで、既に更新された `phi[i-1][j]` と `phi[i][j-1]` を意図的に使う。',
      },
      {
        severity: 'danger',
        badge: '鉄則3｜配列境界',
        title: '`[N]` / `[N+1]` / `[N+2]` の違いと範囲外アクセス',
        detail:
          '課題1・3・6・7・8は `0..N-1` の **`[N]`**。課題11・12（節点ベース分割 $N$ 区間）は `0..N` の **`[N+1]`**。課題2・13（両端ゴーストセル）は `0..N+1` の **`[N+2]`**（内部更新は `1..N`）。また `x >= XMAX` のとき `x = XMAX` ではなく `x = XMAX - 1`、`writeVtk` での添字クリップ忘れによるセグフォにも注意。',
      },
      {
        severity: 'warn',
        badge: '鉄則4｜スコープ・I/O',
        title: '寿命・`fscanf`・累積変数の初期化漏れを点検',
        detail:
          'ローカル変数は関数を抜けると破棄される（再呼出で値がリセット）。`fscanf` で `double` を読むときは `%f` ではなく **`%lf`**、`&x[i]` のアドレス演算子 `&` 必須（ただし文字列配列 `filename` は先頭アドレスなので不要）。`while (n < 4096 && fscanf(...) != EOF)` の短絡順序、反復ループ内の **`error = 0.0;`** リセット忘れも典型的なバグ。',
      },
      {
        severity: 'warn',
        badge: '鉄則5｜物理・数値',
        title: '安定性 $\\Delta t$・ラジアン・符号・ノイズ範囲を確認',
        detail:
          '拡散方程式で `DT` が $\\Delta x^2/(2D)$（1D）や $\\Delta x^2/(4D)$（2D）を超えると数値振動が指数発散し `NaN`/異常終了する。`sin`/`cos` に度数法をそのまま渡すバグ（`deg * M_PI / 180.0` 必須）、ポアソン方程式 $\\Delta\\phi = -\\rho/\\varepsilon_0$ の符号反転、Gray-Scott の非負ノイズ（`+0.1*urand()`）vs BZの $\\pm 1\\%$ ノイズも区別。',
      },
      {
        severity: 'warn',
        badge: '鉄則6｜記述の型',
        title: 'バグ原因記述は「現象 → 原因 → 修正コード」の3段で書く',
        detail:
          '記述問題で満点を取るには ①**何が起きるか**（例：常に `0.0` になる／左右非対称に歪む／値が発散して `NaN` になる）、②**なぜ起きるか**（例：C言語の規約で `int` 同士の除算は先に整数演算され小数部が切り捨てられるため）、③**どう直すか**（例：`(double)m / n` または `1.0 * m / n` とする）の3要素を必ずセットで書く。',
      },
    ],
    trendTable: {
      headers: ['課題・テーマ', '核となる数理・アルゴリズム', '狙われやすいバグ・罠', '予想される試験問題タイプ'],
      rows: [
        [
          '**課題1・2**<br/>1D CA（ルール90）<br/>ライフゲーム',
          'XOR遷移 `cell_temp[i-1] != cell_temp[i+1]`、ムーア8近傍、`init/dump/update` 関数分割',
          '一時配列 `cell_temp` なしの逐次上書き、ローカル変数の寿命リセット、`i=0, N-1` 更新ミス',
          'バグ記述（同時更新・スコープ）／第0〜3世代トレース',
        ],
        [
          '**課題3**<br/>マンデルブロ集合<br/>ジュリア集合',
          '$z_{n+1}=z_n^2+c$ の実部・虚部分解、発散判定 $|z_n|^2 \\gt 4$、拡大 $2^{20}$、回転 $\\theta=2\\pi k/180$',
          '`i/NX` の整数除算、`xt, yt` なしで `x` を先に更新、`a,b` と `x,y` の固定/変動取り違え、PDFの `NAMX`/二重宣言',
          'バグ記述（`x` 先更新・整数除算）／コード穴埋め・2集合の対比',
        ],
        [
          '**課題4**<br/>モンテカルロ法<br/>乱数・超球体積',
          '`urand()`、`dice()`、`grand()`（12個和−6）、$\\pi$推定、誤差 $\\propto N^{-1/2}$、積分・$d$次元超球',
          '`rand()/(RAND_MAX+1)` のオーバーフロー、`4*(N_in/n)`、`4/3`、`k*=10` の `int` オーバーフロー、`srand()` 混入、`y*y <= x` で `sqrt` 使用禁止',
          'バグ記述（型変換・`RAND_MAX`）／誤差計算（精度10倍に $N$ 100倍）／CLT導出',
        ],
        [
          '**課題5**<br/>ランダムウォーク<br/>ブラウン運動',
          '2D等確率4方向移動、CSVリダイレクト、$\\mathbf{r}(t+h)=\\mathbf{r}(t)+\\alpha\\mathbf{z}$、MP・MSD',
          '`mpx, mpy, msd` の毎ステップ `0.0` 初期化忘れ、CSV出力の書式・区切りミス、`sqrt(2)` を `1/sqrt(2)` でなく整数除算',
          'コード穴埋め／$\\alpha=1/\\sqrt{2}$ のとき $\\text{MSD}(t)=t$ となる導出',
        ],
        [
          '**課題6**<br/>DLA・反射/周期境界<br/>バーンズリーのシダ',
          '反射境界 vs 周期境界、吸着判定 `s[x0][y0]=1`、非等方確率 25:25:28:22、4アフィン変換',
          '境界はみ出しを `XMAX` に戻す（`XMAX-1` が正解）、累積確率 `0.01, 0.86, 0.93` ミス、`xt, yt` 同時更新漏れ、グリッド範囲チェック漏れ',
          'バグ記述（配列範囲外・境界処理）／アフィン変換コード穴埋め',
        ],
        [
          '**課題7**<br/>ファイル入出力<br/>基本統計量',
          '`fopen/fscanf/fclose`、`EOF` 終了、平均・分散（展開式）・共分散・相関係数・中央値',
          '`%f` と `%lf` 混同、`&x[i]` の `&` 忘れ、`fp == NULL` 未確認、`fscanf` と `n<4096` の評価順、`sum/m` の型、ソートで元配列破壊',
          'バグ記述（`fscanf`・`EOF`・短絡評価）／分散・相関係数関数穴埋め',
        ],
        [
          '**課題8**<br/>最小二乗法<br/>ガウスの消去法',
          '$(\\mathbf{X}^T\\mathbf{X})\\mathbf{w}=\\mathbf{X}^T\\mathbf{y}$、転置・積、前進消去/後退代入、決定係数 $R^2$',
          '行列次元 `m` と `n` の逆転、積配列 `c[i]`, `C[i][j]` の `0.0` 初期化忘れ、切片列 `X[i][n-1]=1.0` 忘れ、ピボット `p=0` 除算、テンプレートの `;` 抜け',
          'コード穴埋め（次元指定・消去ループ）／正規方程式導出・$R^2=r^2$',
        ],
        [
          '**課題9**<br/>常微分方程式1<br/>Euler/Heun/RK4',
          '1次オイラー、2次ホイン、4次ルンゲ-クッタ、両対数誤差評価（`%g`）、応用3題',
          '`(1/6)*(...)` が `0` になる整数除算、`k2`〜`k4` の係数・引数ミス（`0.5*k1*h`）、`n=(int)((t1-t0)/h)` の浮動小数丸め誤差、`x` 更新後に `k2` 計算',
          '誤差次数計算（$h\\to h/10$）／RK4・ホイン法コード穴埋め',
        ],
        [
          '**課題10**<br/>常微分方程式2<br/>連立・2階・蔵本',
          'ロトカ-ヴォルテラ、SIR、BZ、3Dニューロン、空気抵抗投射、バネ-ダンパ、蔵本モデル（Euler/RK4）',
          '`x` 更新後の値で `y` を更新するバグ（PDF明記）、角度のラジアン未変換、`do..while` 終了条件、減衰係数 `c` の分類混同',
          'バグ記述（連立Euler先更新）／2階→1階連立化／臨界減衰の物理的意味',
        ],
        [
          '**課題11**<br/>Poisson方程式<br/>Jacobi / GS / SOR',
          '2階中央差分、5点ステンシル、$\\Delta\\phi=-\\rho/\\varepsilon_0$、ヤコビ→ガウス-ザイデル→SOR（$\\omega=1.94$）',
          '電磁気符号 `+h*h*rho/eps0` の反転、`error = 0.0` のリセット位置ミス、`omega` が `(0,2)` 外で発散、`L/N` の整数除算、境界セルを上書き',
          '3手法の更新式比較・穴埋め／収束判定・`omega` 役割記述',
        ],
        [
          '**課題12**<br/>拡散方程式<br/>1D/2D FTCS・安定性',
          '時間前進＋空間中央差分（FTCS）、ディリクレ vs 周期境界、フォン・ノイマン安定性 $\\Delta t \\le \\Delta x^2/(2D)$',
          '`DT=0.006` での数値発散（`NaN`）と `writeVtk` 配列外アクセス、周期境界を毎ステップ適用し忘れ、一時配列 `u0` なし',
          '安定性条件の計算（1D/2D上限値）／`dt=0.004, 0.005, 0.006` の結果記述',
        ],
        [
          '**課題13**<br/>反応拡散方程式<br/>BZ・Gray-Scott',
          '拡散項＋反応項、ゴーストセル `[N+2]`、Fisher-KPP、BZ渦巻波、Gray-Scottチューリングパターン',
          '`u[0]=u[N]; u[N+1]=u[1];` を `u[N-1]` と混同、グローバル `u` と仮引数名衝突、ノイズ範囲（BZ $\\pm 1\\%$ vs GS $+0.1$ 非負）、`init()` 後の `pbc()` 忘れ',
          'ゴーストセル境界条件の実装・穴埋め／反応項コード・パターン条件',
        ],
      ],
    },
  },

  essayDrills: [
    {
      id: 'int-div',
      badge: '予想記述 01｜過去出題テーマ直撃',
      title: 'int / double 混在の除算・キャスト順序・RAND_MAX+1.0 のバグ原因',
      situation:
        '次の4つのコード片は、本講義の課題で実際に起こりうる典型的な型変換・除算バグである。それぞれ「なぜ期待した値にならないのか」「どう修正すべきか」を論理的に説明せよ。<br/>(1) `int m = 3, n = 2; double x = (double)(m / n);`（課題4）<br/>(2) `a = CX - LX/2.0 + LX * (i / NX);`（課題3：`i, NX` は `int`）<br/>(3) `double v = (4 / 3) * M_PI;`、`xrk = xrk + (1 / 6) * (k1 + 2*k2 + 2*k3 + k4) * h;`（課題4-6・9-3）<br/>(4) `double urand(void) { return rand() / (RAND_MAX + 1); }`（課題4）',
      svg: `<svg viewBox="0 0 560 270" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="整数除算とキャスト順序の比較図">
  <rect x="0" y="0" width="560" height="270" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="26" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">C言語における演算子の評価順序と型昇格（int vs double）</text>

  <rect x="24" y="46" width="248" height="104" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.4"/>
  <text x="148" y="68" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="600" font-family="sans-serif">NG: 除算の後にキャスト</text>
  <text x="148" y="92" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">x = (double)(m / n);</text>
  <text x="148" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">① (3 / 2) → int型で 1 に切捨て</text>
  <text x="148" y="134" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="600" font-family="sans-serif">② (double)1 → 1.0（誤差 −0.5！）</text>

  <rect x="288" y="46" width="248" height="104" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.4"/>
  <text x="412" y="68" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">OK: 除算の前に片方を double 化</text>
  <text x="412" y="92" text-anchor="middle" fill="#f8fafc" font-size="12" font-family="monospace">x = (double)m / n;</text>
  <text x="412" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">① (double)3 → 3.0 へ型変換</text>
  <text x="412" y="134" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="600" font-family="sans-serif">② 3.0 / 2 → 3.0 / 2.0 = 1.5（正確）</text>

  <rect x="24" y="166" width="512" height="86" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="40" y="188" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">課題横断で見落としやすい「0になる整数除算・オーバーフロー」一覧</text>
  <text x="40" y="210" fill="#e2e8f0" font-size="11" font-family="monospace">i / NX        → 0 (0 &lt;= i &lt; NX)  → 正: (double)i / NX</text>
  <text x="40" y="226" fill="#e2e8f0" font-size="11" font-family="monospace">4 / 3, 1 / 6  → 1, 0             → 正: 4.0 / 3.0, 1.0 / 6.0</text>
  <text x="40" y="242" fill="#e2e8f0" font-size="11" font-family="monospace">RAND_MAX + 1  → int溢出で負数化   → 正: RAND_MAX + 1.0 (double昇格)</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：左辺の型ではなく、演算子 `/` の左右の型だけで演算が決まる',
          detail:
            'C言語では、代入先の変数 `x` が `double` 型であっても、右辺の `m / n` はまず**オペランド（`m` と `n`）の型**で評価される。両方が `int` なら整数除算となり小数点以下が切り捨てられる。',
        },
        {
          step: 'Step 2：`(double)(m / n)` はカッコ内の整数除算が先に終わる',
          detail:
            'カッコにより `m / n` が優先評価されて `1`（または `i / NX` なら `0`）になった**後で** `double` 型に変換されるため、`1.0` や `0.0` にしかならない。同様に `4.0 * (N_in / n)`（課題4-4）や `LX * (i / NX)`（課題3-1）も先に `0` になる。',
        },
        {
          step: 'Step 3：定数リテラル同士の除算 `(4 / 3)`・`(1 / 6)` も整数演算',
          detail:
            '変数を使わずリテラルで書いても `4` と `3`、`1` と `6` は `int` リテラルである。`4 / 3 == 1`、`1 / 6 == 0` となるため、`4.0 / 3.0` や `/ 6.0` のように小数点を付けて `double` リテラルにする必要がある。',
        },
        {
          step: 'Step 4：`RAND_MAX + 1` の32bit符号付き整数オーバーフロー',
          detail:
            '大学サーバ等では `RAND_MAX = 2147483647`（$2^{31}-1$、32bit符号付き `int` の最大値）。整数リテラル `1` を足すとオーバーフローを起こし未定義動作（多くは `-2147483648`）になる。`1.0` を足すことで先に `double` 型に昇格し、安全に `[0, 1)` の実数乱数が得られる。',
        },
      ],
      modelAnswer:
        'C言語では代入先の変数の型ではなく、除算演算子 `/` の左右のオペランドの型によって演算種別が決まり、`int` 型同士の除算は小数点以下が切り捨てられる。そのため、(1) `(double)(m / n)` は先に整数除算 `3 / 2 = 1` が実行されてから `double` に変換され `1.0` となる。正しくは `(double)m / n` または `1.0 * m / n` とし、除算前に一方を `double` 型へ昇格させる。(2) `i / NX` は `0 ≤ i < NX` の全範囲で整数除算により `0` となり、全画素が同一座標 `a = CX - LX/2.0` を指してしまうため、`((double)i / NX)` と修正する。(3) `4 / 3` は `1`、`1 / 6` は `0` となるため、`4.0 / 3.0` や `1.0 / 6.0` と記述する。(4) `RAND_MAX` は32bit符号付き `int` の最大値 `2147483647` であるため、`RAND_MAX + 1` は整数オーバーフローを起こして負数（`-2147483648` 等）になり、期待する `[0, 1)` の乱数が得られない。`RAND_MAX + 1.0` とすれば `double` 型へ自動昇格され、オーバーフローと整数除算の両方を防げる。',
    },
    {
      id: 'simultaneous',
      badge: '予想記述 02｜複数課題にまたがる構造バグ',
      title: '同時更新（一時配列）を忘れたときのバグと、ガウス-ザイデル法との対比',
      situation:
        '課題1（一次元CA）・課題3（マンデルブロ）・課題10（連立ODE）・課題12（拡散方程式）では一時配列や一時変数で現世代の値を退避している。退避を忘れた場合にどのようなバグが発生するか述べよ。また、課題11-3のガウス-ザイデル法では退避済みの新値をあえて利用する理由と対比して説明せよ。',
      svg: `<svg viewBox="0 0 560 270" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同時更新と逐次上書きの比較図">
  <rect x="0" y="0" width="560" height="270" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="26" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">配列更新時の「新旧値の混在バグ」とガウス-ザイデル法の違い</text>

  <rect x="24" y="48" width="250" height="118" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.3"/>
  <text x="149" y="69" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="600" font-family="sans-serif">NG: 一時配列なし（逐次上書き）</text>
  <rect x="44" y="84" width="60" height="32" rx="4" fill="#fb7185" fill-opacity="0.25" stroke="#fb7185"/>
  <text x="74" y="104" text-anchor="middle" fill="#fda4af" font-size="11" font-family="monospace">u[i-1]</text>
  <rect x="119" y="84" width="60" height="32" rx="4" fill="#334155" stroke="#94a3b8"/>
  <text x="149" y="104" text-anchor="middle" fill="#f8fafc" font-size="11" font-family="monospace">u[i]</text>
  <rect x="194" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="224" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u[i+1]</text>
  <text x="74" y="132" text-anchor="middle" fill="#fda4af" font-size="10" font-family="sans-serif">新(t+dt)</text>
  <text x="149" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">更新対象</text>
  <text x="224" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="sans-serif">旧(t)</text>
  <text x="149" y="154" text-anchor="middle" fill="#fda4af" font-size="10.5" font-family="sans-serif">左右の時刻がズレて非対称・別法則に！</text>

  <rect x="286" y="48" width="250" height="118" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.3"/>
  <text x="411" y="69" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">OK: 一時配列 u0 を参照（同時更新）</text>
  <rect x="306" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="336" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i-1]</text>
  <rect x="381" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="411" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i]</text>
  <rect x="456" y="84" width="60" height="32" rx="4" fill="#1e3a5f" stroke="#7dd3fc"/>
  <text x="486" y="104" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">u0[i+1]</text>
  <text x="411" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="sans-serif">3点すべて同一時刻 t の値</text>
  <text x="411" y="154" text-anchor="middle" fill="#86efac" font-size="10.5" font-family="sans-serif">対称性・時間発展の整合性が保たれる</text>

  <rect x="24" y="182" width="512" height="70" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.7"/>
  <text x="40" y="204" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">例外：課題11-3 ガウス-ザイデル法（定常問題の反復解法）</text>
  <text x="40" y="224" fill="#e2e8f0" font-size="11" font-family="sans-serif">解きたいのは時間発展ではなく、最終的に到達する定常解 Δφ = −ρ/ε₀。</text>
  <text x="40" y="242" fill="#e2e8f0" font-size="11" font-family="sans-serif">更新済みの phi[i-1][j], phi[i][j-1] を即座に使うことで収束が速まる（ヤコビ法の約2倍）。</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：課題1（ルール90）・課題12（拡散）で一時配列を忘れた場合',
          detail:
            '`for (i=1; i<N-1; i++)` で `i` を左から順に更新するとき、`cell[i]` を直接書き換えると、次の `i+1` の計算で参照する `cell[i-1]` は**すでに次世代の値**になっている。その結果、本来の対称なルール90（シェルピンスキーの三角形）や等方拡散が壊れ、走査方向（右方向）へ偏った別シミュレーションになる。',
        },
        {
          step: 'Step 2：課題3（マンデルブロ）で `xt, yt` を使わない場合',
          detail:
            '`x = x*x - y*y + a; y = 2.0*x*y + b;` と書くと、2行目の `x` に**更新後の $x_{n+1}$** が入り、虚部 $y_{n+1}$ が全く別の漸化式になってしまう。課題6-5のバーンズリーのシダのアフィン変換も全く同じバグを起こす。',
        },
        {
          step: 'Step 3：課題10（連立ODE）のPDF「*注意」のバグ',
          detail:
            '`x = x + f(t,x,y)*h; y = y + g(t,x,y)*h;` とすると、`g` に時刻 $t+h$ の `x` と時刻 $t$ の `y` が混在して渡される（これはシンプレクティック・オイラーに似た別の更新法であり、通常のオイラー法としては誤り）。`x0 = x; y0 = y;` と退避必須。',
        },
        {
          step: 'Step 4：なぜガウス-ザイデル法・SOR法だけは新値を使ってよいのか',
          detail:
            'ポアソン方程式は時間発展ではなく**定常状態（連立一次方程式 $\\mathbf{A}\\mathbf{x}=\\mathbf{b}$ の解）**を反復で求める問題である。収束後の固定点は同じなので、新しい近似値 `phi[i-1][j], phi[i][j-1]` を直ちに反映させた方が誤差の伝搬が速くなり、反復回数を減らせる。ただし**収束判定 `error` の計算用には依然として `phi0` の退避が必要**。',
        },
      ],
      modelAnswer:
        'CA（課題1・2）・拡散/反応拡散方程式（課題12・13）・複素漸化式（課題3）・連立ODE（課題10）はすべて、時刻 $t$ の全要素の値から時刻 $t+\\Delta t$ の値を同時に決定するアルゴリズムである。一時配列 `cell_temp` / `u0` や一時変数 `xt, yt` / `x0, y0` を用いずに直接上書きすると、既に更新された新世代の値（例：`u[i-1]` や `x`）と未更新の現世代の値（例：`u[i+1]` や `y`）が同一ステップの計算に混在し、本来の対称性や微分方程式の離散化が破綻して誤った結果（右方向への偏りや別図形・別軌道）になる。一方、課題11-3のガウス-ザイデル法（およびSOR法）は、時間発展の履歴ではなく定常状態の連立一次方程式の解を反復法で求める手法であり、収束先の解自体は同じであるため、既に更新されたより新しい値 `phi[i-1][j]`・`phi[i][j-1]` を即座に利用することでヤコビ法より少ない反復回数で収束させることができる（なお収束判定 `phi[i][j] - phi0[i][j]` を計算するため `phi0` の保存自体は必要である）。',
    },
    {
      id: 'scope-io',
      badge: '予想記述 03｜C言語の基礎仕様バグ',
      title: '変数のスコープ・寿命・`fscanf` の罠・累積変数のリセット漏れ',
      situation:
        '次の4つのバグについて、実行時の振る舞いと原因・修正方法を答えよ。<br/>(1) 課題1のサンプルコード1：`add(10)` の次に `add(90)` を呼んでも2回目が `sum = 100` ではなく `sum = 90` と表示される。<br/>(2) 課題7-1：`double x; fscanf(fp, "%f", &x);` や `fscanf(fp, "%lf", x);` と書いた。<br/>(3) 課題7-3：`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`（4096行超のデータ入力時）。<br/>(4) 課題11-1：反復ループ `for (step=1; ...)` の**外側**で `double error = 0.0;` と初期化し、ループ内でリセットし忘れた。',
      svg: `<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="スコープ・寿命・ファイル入出力バグの図解">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">ローカル変数の寿命と fscanf / 配列境界・短絡評価の落とし穴</text>

  <rect x="24" y="42" width="248" height="106" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-opacity="0.7"/>
  <text x="148" y="63" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600" font-family="sans-serif">ローカル変数の寿命（課題1）</text>
  <text x="38" y="84" fill="#cbd5e1" font-size="10.5" font-family="monospace">1回目 add(10): gokei=0 → 10 → 破棄</text>
  <text x="38" y="102" fill="#fda4af" font-size="10.5" font-family="monospace">2回目 add(90): gokei=0 → 90 → 破棄</text>
  <text x="38" y="122" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">return 時にメモリ解放されるため</text>
  <text x="38" y="138" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">前回の値は保持されない（sum = 90）</text>

  <rect x="288" y="42" width="248" height="106" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.7"/>
  <text x="412" y="63" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">fscanf / scanf の型とアドレス（課題7）</text>
  <text x="302" y="84" fill="#fda4af" font-size="10.5" font-family="monospace">NG: fscanf(fp, "%f", &amp;x); // double</text>
  <text x="302" y="102" fill="#fda4af" font-size="10.5" font-family="monospace">NG: fscanf(fp, "%lf", x); // &amp;漏れ</text>
  <text x="302" y="122" fill="#86efac" font-size="10.5" font-family="monospace">OK: fscanf(fp, "%lf", &amp;x);</text>
  <text x="302" y="138" fill="#86efac" font-size="10.5" font-family="monospace">OK: scanf("%s", filename); // 配列名</text>

  <rect x="24" y="162" width="512" height="86" rx="8" fill="#1f1218" stroke="#fb7185" stroke-opacity="0.8"/>
  <text x="40" y="183" fill="#fda4af" font-size="11.5" font-weight="600" font-family="sans-serif">短絡評価の順序逆転によるバッファオーバーフロー（課題7-3）</text>
  <text x="40" y="205" fill="#fda4af" font-size="10.5" font-family="monospace">NG: while (fscanf(fp, "%lf", &amp;x[n]) != EOF &amp;&amp; n &lt; 4096) n++;</text>
  <text x="40" y="222" fill="#cbd5e1" font-size="10.5" font-family="sans-serif">→ n == 4096 のとき、先に &amp;x[4096] へ書き込んでから n &lt; 4096 を判定してしまう！</text>
  <text x="40" y="239" fill="#86efac" font-size="10.5" font-family="monospace">OK: while (n &lt; 4096 &amp;&amp; fscanf(fp, "%lf", &amp;x[n]) != EOF) n++;</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：スコープ（見える範囲）と寿命（メモリが存在する期間）',
          detail:
            '`add` 関数内の `int gokei = 0;` はローカル変数であり、関数呼出のたびに確保され `return` で破棄される。そのため2回目の `add(90)` でも再び `0` から始まり `90` を返す。累積させたいならグローバル変数 `int sum;` にするか、`main` 側で `sum += add(x);` と加算する。',
        },
        {
          step: 'Step 2：`fscanf` の `%lf` とアドレス渡し `&`',
          detail:
            '`printf` では `float` が自動で `double` に昇格するため `%f` が使えるが、**`fscanf` / `scanf` では `double` 型に `%lf` が必須**（`%f` だと4バイトの `float` と誤認してメモリ破壊・ゴミ値）。また変数には `&x` や `&x[i]` が必須。一方 `char filename[32]` は配列名自体が先頭アドレスなので `scanf("%s", filename)` に `&` は不要。',
        },
        {
          step: 'Step 3：論理積 `&&` の左から右への短絡評価（Short-circuit）',
          detail:
            '`A && B` では `A` が偽なら `B` は評価されない。配列サイズが `4096`（有効添字 `0..4095`）のとき、境界チェック **`n < 4096` を左側**に置けば `n == 4096` で即座にループが止まり、`&x[4096]` への範囲外書き込みを防げる。',
        },
        {
          step: 'Step 4：累積変数 `error = 0.0`・`mpx = 0.0` のリセット位置',
          detail:
            '課題11の収束判定 `error += (phi - phi0)*(phi - phi0)` を毎 `step` ゼロ初期化しないと、前ステップまでの誤差が永久に蓄積され続け、`error < epsilon` の終了条件を**永遠に満たさず最大100万回まで回り続ける**。課題5-3の `mpx, mpy, msd` や課題8の `c[i], C[i][j]` も同様。',
        },
      ],
      modelAnswer:
        '(1) `add` 関数内の `gokei` はローカル変数であり、関数が呼ばれるたびにメモリが確保・`0` 初期化され、`return` 時に破棄される（変数の寿命）。したがって2回目の `add(90)` でも前回の `10` は保持されず `90` が返る。累積するにはグローバル変数にするか、呼び出し側で `sum += ...` と加算する必要がある。(2) `fscanf` で `double` 型に `%f` を指定すると4バイトの `float` 型として書き込まれ値が壊れるため `%lf` が必須。また `fscanf` は書き込み先のメモリアドレスを必要とするため `&x` を渡す（`filename` のような配列名は先頭アドレスを表すので `&` 不要）。(3) 課題7-3の条件式は左の `fscanf` が先に評価されるため、`n == 4096` のとき範囲外 `&x[4096]` に書き込んでから `n < 4096` で偽となるバッファオーバーフローを起こす。`n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF` の順に書くことで短絡評価が効き安全に停止する。(4) `error` が毎反復で `0.0` にリセットされないため過去のステップの誤差が単調増加で累積し続け、収束条件 `error < epsilon` が永久に満たされず最大反復回数まで終了しなくなる。`for (step=1; ...)` の内部で毎回 `error = 0.0;` と初期化すべきである。',
    },
    {
      id: 'mc-clt',
      badge: '予想記述 04｜課題4・5（確率・統計の数理）',
      title: 'モンテカルロ法の誤差 $O(N^{-1/2})$ と「一様乱数12個の和−6」の根拠',
      situation:
        '課題4-3の標準正規乱数生成関数 `grand()` は「$[0,1)$ の一様乱数を12個加えて6を引く」という手順をとる。平均・分散を計算してこの式が妥当である理由を説明せよ。また、課題4-4（`error.xlsx`）の円周率推定で両対数グラフの累乗近似式の指数 $b$ が $-0.5$ に近くなる意味と、誤差を $1/10$ にするのに必要な試行回数の倍率を答えよ。',
      svg: `<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="モンテカルロ法の誤差 N^-0.5 と error.xlsx の実測データ">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">課題4-4 error.xlsx 両対数プロット（相対誤差 ∝ N^(−0.5)）</text>

  <line x1="78" y1="218" x2="342" y2="218" stroke="#64748b" stroke-width="1.2"/>
  <line x1="78" y1="48" x2="78" y2="218" stroke="#64748b" stroke-width="1.2"/>

  <line x1="78" y1="175" x2="342" y2="175" stroke="#1e293b" stroke-dasharray="3 3"/>
  <line x1="78" y1="132" x2="342" y2="132" stroke="#1e293b" stroke-dasharray="3 3"/>
  <line x1="78" y1="89" x2="342" y2="89" stroke="#1e293b" stroke-dasharray="3 3"/>

  <line x1="90" y1="68" x2="328" y2="196" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="255" y="132" fill="#7dd3fc" font-size="11" font-family="sans-serif">理論傾き b = −0.5</text>
  <text x="255" y="147" fill="#7dd3fc" font-size="10" font-family="sans-serif">(y = a · N^(−0.5))</text>

  <polyline fill="none" stroke="#86efac" stroke-width="1.8" points="92,72 120,88 148,100 176,82 204,174 232,175 260,145 288,168 316,204"/>
  <circle cx="92" cy="72" r="3.5" fill="#86efac"/>
  <circle cx="120" cy="88" r="3.5" fill="#86efac"/>
  <circle cx="148" cy="100" r="3.5" fill="#86efac"/>
  <circle cx="176" cy="82" r="3.5" fill="#86efac"/>
  <circle cx="204" cy="174" r="3.5" fill="#86efac"/>
  <circle cx="232" cy="175" r="3.5" fill="#86efac"/>
  <circle cx="260" cy="145" r="3.5" fill="#86efac"/>
  <circle cx="288" cy="168" r="3.5" fill="#86efac"/>
  <circle cx="316" cy="204" r="3.5" fill="#86efac"/>

  <text x="92" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10</text>
  <text x="148" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10³</text>
  <text x="204" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁵</text>
  <text x="260" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁷</text>
  <text x="316" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">10⁹</text>
  <text x="210" y="251" text-anchor="middle" fill="#cbd5e1" font-size="11" font-family="sans-serif">試行回数 N（対数軸）</text>

  <text x="70" y="75" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻²</text>
  <text x="70" y="118" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻³</text>
  <text x="70" y="161" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻⁴</text>
  <text x="70" y="204" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">10⁻⁵</text>
  <text x="22" y="135" text-anchor="middle" fill="#cbd5e1" font-size="10.5" transform="rotate(-90 22 135)" font-family="sans-serif">相対誤差（対数軸）</text>

  <rect x="360" y="54" width="180" height="164" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="450" y="76" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">中心極限定理（12個和−6）</text>
  <text x="372" y="100" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">X_i ~ U[0, 1)</text>
  <text x="372" y="118" fill="#7dd3fc" font-size="10.5" font-family="sans-serif">E[X_i] = 1/2,  Var(X_i) = 1/12</text>
  <line x1="372" y1="130" x2="528" y2="130" stroke="#334155"/>
  <text x="372" y="148" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">Z = Σ(i=1..12) X_i − 6</text>
  <text x="372" y="168" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">E[Z] = 12×(1/2) − 6 = 0</text>
  <text x="372" y="186" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">Var(Z) = 12×(1/12) = 1</text>
  <text x="372" y="206" fill="#94a3b8" font-size="9.5" font-family="sans-serif">※ 値域は [−6, +6) で有限</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：一様分布 $U[0,1)$ の期待値と分散（課題4-1でも確認）',
          detail:
            '確率密度 $p(x)=1\\,(0\\le x\\lt 1)$ より、平均 $E[X]=\\int_0^1 x\\,dx = 1/2$、分散 $V[X]=\\int_0^1 (x-1/2)^2\\,dx = 1/12$。',
        },
        {
          step: 'Step 2：独立な12個の和から `6` を引く理由',
          detail:
            '独立な確率変数の和は平均・分散ともに足し算できる。12個足すと平均 $12\\times(1/2)=6$、分散 $12\\times(1/12)=1$ となるため、`6` を引くだけでちょうど **平均 `0`・分散 `1`** になり、平方根の割り算が不要になる。中心極限定理により分布形状は標準正規分布 $\\mathcal{N}(0,1)$ に良好に近似される。',
        },
        {
          step: 'Step 3：モンテカルロ誤差の $N^{-1/2}$ 則',
          detail:
            '円周率推定値 $\\pi_{\\text{MC}} = 4 N_{\\text{in}} / N$ の標準誤差は二項分布の標準偏差より $\\sigma \\propto 1/\\sqrt{N} = N^{-1/2}$ で減少する。両対数グラフでは $\\log(\\text{error}) = \\log a - 0.5\\log N$ の直線になり、傾きが $b \\approx -0.5$ となる。',
        },
        {
          step: 'Step 4：課題4-4の実測コードに潜む `int` オーバーフロー注意',
          detail:
            '最大試行回数 $N = 10^9$（`1000000000LL`）では、最後の `k *= 10` が $10^{10}$ となり32bit `int`（上限約 $2.14\\times 10^9$）を超える。`long long` 型を使うのが安全（`kadai4-4.c` では `long long n, N, k, N_in;` で回避している）。',
        },
      ],
      modelAnswer:
        '区間 $[0, 1)$ の一様乱数 $X_i$ は平均 $E[X_i] = 1/2$、分散 $V[X_i] = 1/12$ を持つ。これらを独立に12個加えて定数6を引いた $Z = \\sum_{i=1}^{12} X_i - 6$ は、期待値の線形性と独立和の分散の加法性により $E[Z] = 12\\times(1/2) - 6 = 0$、$V[Z] = 12\\times(1/12) = 1$ となり、中心極限定理によって標準正規分布 $\\mathcal{N}(0, 1)$ に近似される（12個という個数は、分散をちょうど1にして標準化の割り算を省けるため選ばれている）。また、モンテカルロ法の相対誤差は $O(N^{-1/2})$ で減衰するため、両対数グラフ上の累乗近似 $y = a N^b$ の指数 $b$ は $-0.5$ に近づく（実際 `error.xlsx` でも $N=10$ の `1.86e-2` から $N=10^9$ の `3.49e-6` までおおよそ $10^{-4}$ 倍に減少）。誤差を $1/10$ にする（有効数字を1桁増やす）には $N^{-1/2} = 1/10$ より試行回数 $N$ を **100倍** にする必要がある。',
    },
    {
      id: 'ode-order',
      badge: '予想記述 05｜課題9・10（ODE誤差＆減衰）',
      title: 'オイラー／ホイン／4次RK法の誤差次数と、質量-バネ-ダンパ系の臨界減衰',
      situation:
        '(1) 課題9-4のように $dx/dt = x,\\, x(0)=1$ の時刻 $t=1$ での誤差を刻み幅 $h = 0.1, 0.01, 0.001$ で両対数プロットしたとき、オイラー法・ホイン法・4次ルンゲ-クッタ法の3本の直線の傾きはどうなるか、その意味を含めて説明せよ。<br/>(2) 課題10-6（質量-バネ-ダンパ系 $m=1, k=1$）の $c=0.5, 2, 4$ の運動を分類し、ドアクローザーに臨界減衰（$c=2$）が選ばれる理由を述べよ。',
      svg: `<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ODE誤差次数と質量バネダンパ系の減衰比較">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="145" y="25" text-anchor="middle" fill="#86efac" font-size="12" font-weight="600" font-family="sans-serif">課題9-4 両対数誤差（h 縮小）</text>
  <line x1="48" y1="215" x2="255" y2="215" stroke="#64748b" stroke-width="1.2"/>
  <line x1="48" y1="45" x2="48" y2="215" stroke="#64748b" stroke-width="1.2"/>
  <line x1="65" y1="62" x2="240" y2="96" stroke="#fb7185" stroke-width="2.2"/>
  <text x="200" y="76" fill="#fda4af" font-size="10" font-family="sans-serif">Euler O(h)</text>
  <line x1="65" y1="88" x2="240" y2="152" stroke="#fcd34d" stroke-width="2.2"/>
  <text x="195" y="128" fill="#fcd34d" font-size="10" font-family="sans-serif">Heun O(h²)</text>
  <line x1="65" y1="126" x2="180" y2="208" stroke="#4ade80" stroke-width="2.2"/>
  <text x="132" y="196" fill="#86efac" font-size="10" font-family="sans-serif">RK4 O(h⁴)</text>
  <text x="65" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.001</text>
  <text x="152" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.01</text>
  <text x="240" y="230" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">0.1</text>
  <text x="152" y="248" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">刻み幅 h（対数軸）</text>

  <line x1="280" y1="18" x2="280" y2="248" stroke="#1e293b" stroke-width="1.5"/>

  <text x="420" y="25" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600" font-family="sans-serif">課題10-6 減衰応答の比較（x(0)=1）</text>
  <line x1="312" y1="165" x2="536" y2="165" stroke="#64748b" stroke-width="1.1"/>
  <line x1="312" y1="50" x2="312" y2="225" stroke="#64748b" stroke-width="1.1"/>
  <text x="304" y="168" text-anchor="end" fill="#94a3b8" font-size="9.5" font-family="monospace">0</text>
  <text x="304" y="74" text-anchor="end" fill="#94a3b8" font-size="9.5" font-family="monospace">1</text>

  <path d="M 312 72 Q 338 72 356 165 T 398 195 T 438 148 T 478 172 T 532 164" fill="none" stroke="#fb7185" stroke-width="2"/>
  <path d="M 312 72 Q 338 75 362 135 T 420 164 L 532 165" fill="none" stroke="#4ade80" stroke-width="2.4"/>
  <path d="M 312 72 Q 355 95 408 134 T 532 158" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 3"/>

  <rect x="388" y="54" width="148" height="62" rx="6" fill="#0f172a" stroke="#334155"/>
  <line x1="398" y1="68" x2="418" y2="68" stroke="#fb7185" stroke-width="2"/>
  <text x="424" y="72" fill="#fda4af" font-size="9.5" font-family="sans-serif">c=0.5 不足減衰</text>
  <line x1="398" y1="86" x2="418" y2="86" stroke="#4ade80" stroke-width="2.4"/>
  <text x="424" y="90" fill="#86efac" font-size="9.5" font-family="sans-serif">c=2.0 臨界減衰</text>
  <line x1="398" y1="104" x2="418" y2="104" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="424" y="108" fill="#7dd3fc" font-size="9.5" font-family="sans-serif">c=4.0 過減衰</text>
  <text x="424" y="248" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="sans-serif">時間 t（平衡位置 x=0 への収束）</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：全体誤差の次数（Global Truncation Error）',
          detail:
            '1ステップあたりの局所誤差はオイラー $O(h^2)$、ホイン $O(h^3)$、4次RK $O(h^5)$。ステップ数 $n = T/h$ を掛けると、全体誤差はそれぞれ **$O(h)$・$O(h^2)$・$O(h^4)$** となる。',
        },
        {
          step: 'Step 2：両対数グラフの傾きと実際の数値感',
          detail:
            '$\\log(\\text{error}) \\approx p \\log h + C$ より、傾き $p$ はオイラー **1**、ホイン **2**、4次RK **4**。$h$ を $1/10$ にすると誤差はそれぞれ約 **$1/10$、$1/100$、$1/10000$** に激減する（`h=0.001` では4次RKは倍精度浮動小数の丸め誤差限界に近づく場合もある）。',
        },
        {
          step: 'Step 3：特性方程式 $m\\lambda^2 + c\\lambda + k = 0$ の判別式',
          detail:
            '判別式 $D = c^2 - 4mk$（$m=1, k=1$ より $c^2 - 4$）の符号で分類される。$c=0$ は単振動、$c=0.5$（$D\\lt 0$）は**不足減衰**（振動しながら収束）、$c=2$（$D=0$）は**臨界減衰**、$c=4$（$D\\gt 0$）は**過減衰**（振動せずゆっくり収束）。',
        },
        {
          step: 'Step 4：ドアクローザーの設計理由',
          detail:
            '不足減衰だとドアがバタンと勢いよく閉まって跳ね返り（振動）危険である。過減衰だと振動はないが閉まるまでに時間がかかりすぎる。臨界減衰は**振動（オーバーシュート）を起こさずに最も速く平衡位置（閉位置）に到達する**境界条件であるため理想的。',
        },
      ],
      modelAnswer:
        '(1) オイラー法は1次、ホイン法は2次、4次ルンゲ-クッタ（RK4）法は4次の解法であり、時刻 $t=1$ における大域誤差はそれぞれ $O(h)$、$O(h^2)$、$O(h^4)$ に従う。したがって両対数グラフ上の直線の傾きは、オイラー法が **1**、ホイン法が **2**、RK4法が **4** となる。これは刻み幅 $h$ を $1/10$ に縮小すると誤差がそれぞれ約 $1/10$・$1/100$・$1/10000$ に減少することを意味し、高次法ほど少ない計算ステップで高精度が得られる。(2) $m\\ddot{x} + c\\dot{x} + kx = 0$（$m=1, k=1$）の特性方程式の判別式は $c^2 - 4mk = c^2 - 4$ である。$c=0.5$ は不足減衰（振動しながら減衰）、$c=2$ は臨界減衰、$c=4$ は過減衰（非振動で緩やかに減衰）である。ドアクローザーに臨界減衰が選ばれるのは、不足減衰のような跳ね返りや衝撃（振動・オーバーシュート）を起こさず、かつ過減衰より遅れることなく**最短時間で静かに閉位置へ戻せる**ためである。',
    },
    {
      id: 'stability',
      badge: '予想記述 06｜課題12・13（PDE安定性・境界）',
      title: '拡散方程式の安定性限界（$\\Delta t = 0.004, 0.005, 0.006$）と異常終了の理由',
      situation:
        '課題12-4（$L=10, N=100, D=1$）において、タイムステップ $\\Delta t$ を `0.004`、`0.005`、`0.006` と変えて1次元拡散方程式のFTCS法を実行した。それぞれどのような結果になるか、フォン・ノイマンの安定性条件と**`writeVtk` 関数内の配列アクセス**の両面から説明せよ。また2次元版（課題12-5）の $\\Delta t$ 上限値も求めよ。',
      svg: `<svg viewBox="0 0 560 265" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1次元拡散方程式の安定・臨界・発散の比較図">
  <rect x="0" y="0" width="560" height="265" rx="12" fill="#080f1d" stroke="#1e293b"/>
  <text x="280" y="25" text-anchor="middle" fill="#86efac" font-size="13" font-weight="600" font-family="sans-serif">FTCS法の安定性パラメータ r = D·Δt / Δx²（Δx = 0.1, D = 1.0）</text>

  <rect x="22" y="46" width="164" height="148" rx="8" fill="#0c1f1a" stroke="#4ade80" stroke-width="1.4"/>
  <text x="104" y="68" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.004 (r = 0.4)</text>
  <path d="M 38 150 Q 104 72 170 150" fill="none" stroke="#4ade80" stroke-width="2.2"/>
  <line x1="34" y1="152" x2="174" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="104" y="176" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="600" font-family="sans-serif">r &lt; 0.5：安定に拡散</text>

  <rect x="198" y="46" width="164" height="148" rx="8" fill="#1c1910" stroke="#fcd34d" stroke-width="1.4"/>
  <text x="280" y="68" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.005 (r = 0.5)</text>
  <path d="M 214 150 Q 247 110 264 100 L 280 95 L 296 100 Q 313 110 346 150" fill="none" stroke="#fcd34d" stroke-width="2.2"/>
  <line x1="210" y1="152" x2="350" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="280" y="176" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="600" font-family="sans-serif">r = 0.5：安定性の境界</text>

  <rect x="374" y="46" width="164" height="148" rx="8" fill="#1f1218" stroke="#fb7185" stroke-width="1.4"/>
  <text x="456" y="68" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="600" font-family="sans-serif">Δt = 0.006 (r = 0.6)</text>
  <polyline fill="none" stroke="#fb7185" stroke-width="2.2" points="390,148 404,132 418,162 432,102 446,170 460,82 474,174 488,108 502,158 518,136"/>
  <line x1="386" y1="152" x2="526" y2="152" stroke="#475569" stroke-width="1"/>
  <text x="456" y="176" text-anchor="middle" fill="#fda4af" font-size="10.5" font-weight="600" font-family="sans-serif">r &gt; 0.5：振動発散・異常終了</text>

  <rect x="22" y="206" width="516" height="44" rx="8" fill="#0f172a" stroke="#334155"/>
  <text x="280" y="225" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">u_new[i] = r · u[i-1] + (1 − 2r) · u[i] + r · u[i+1]</text>
  <text x="280" y="241" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="sans-serif">r &gt; 0.5 だと中央の重み (1 − 2r) が負になり、高周波の交互振動が毎ステップ増幅する</text>
</svg>`,
      logicSteps: [
        {
          step: 'Step 1：重み係数 $(1 - 2r)$ が負になると物理法則（最大値原理）が壊れる',
          detail:
            '拡散係数比を $r = D\\Delta t / (\\Delta x)^2$ とすると更新式は $u_i^{(n+1)} = r u_{i-1}^{(n)} + (1 - 2r) u_i^{(n)} + r u_{i+1}^{(n)}$。$r \\le 0.5$ なら3点の重みがすべて非負（加重平均）だが、$r \\gt 0.5$ だと中央の係数が負になり、周囲の最小/最大を超えて振動が増幅する。',
        },
        {
          step: 'Step 2：課題12-4の数値代入',
          detail:
            '$\\Delta x = L/N = 10.0/100 = 0.1,\\, D = 1.0$ より上限は $\\Delta t_{\\max} = \\frac{0.1^2}{2\\times 1.0} = \\mathbf{0.005}$。よって `0.004`（$r=0.4$）は滑らかに安定収束、`0.005`（$r=0.5$）は臨界境界、`0.006`（$r=0.6$）は指数関数的に振動発散する。',
        },
        {
          step: 'Step 3：なぜ `kadai12-4_dt0006.c` が異常終了（Segmentation Fault）するのか',
          detail:
            '実際のソース `writeVtk()` には **`j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;`** という記述があり、`j` の範囲チェック（`0..149`）がない。発散により `u[i]` が負や1.4超になると `j` が配列外添字になり、メモリ破壊・セグメンテーション違反で異常終了する。',
        },
        {
          step: 'Step 4：2次元拡散（課題12-5）では上限が半分になる',
          detail:
            '2次元では上下左右の4点を使うため $u_{i,j}^{(n+1)} = (1-4r)u_{i,j} + r(u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1})$。非負条件は $1-4r \\ge 0 \\implies r \\le 0.25$ となり、上限は $\\Delta t \\le \\frac{(\\Delta x)^2}{4D} = \\mathbf{0.0025}$。実習の `DT = 0.002`（$r=0.2$）は安定域内。',
        },
      ],
      modelAnswer:
        '課題12-4のパラメータは $\\Delta x = L/N = 0.1$、$D = 1.0$ なので、1次元拡散方程式（FTCS法）のフォン・ノイマン安定性条件は $\\Delta t \\le (\\Delta x)^2 / (2D) = 0.005$ である。無次元拡散数 $r = D\\Delta t / (\\Delta x)^2$ で整理すると、更新式は $u_i^{(n+1)} = r(u_{i-1}^{(n)} + u_{i+1}^{(n)}) + (1-2r)u_i^{(n)}$ となる。したがって、①`DT = 0.004`（$r=0.4$）は重みがすべて非負で安定に滑らかな拡散が得られる。②`DT = 0.005`（$r=0.5$）は安定限界ちょうど（臨界）であり、理論上ギリギリ発散しない（丸め誤差の影響で不安定になりうる境界）。③`DT = 0.006`（$r=0.6$）では中央の重み $1-2r = -0.2$ が負になり、高周波成分の符号反転・増幅が毎ステップ繰り返されて数値解が指数発散する。さらに `writeVtk` 内の `j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;` には範囲チェックがないため、発散値から範囲外の添字 `j` が計算され Segmentation Fault 等で異常終了する。なお2次元版（課題12-5）では中央の重みが $1-4r$ となるため安定性条件は $\\Delta t \\le (\\Delta x)^2/(4D) = 0.0025$ であり、`DT=0.002` は安定である。',
    },
  ],

  units: [
    {
      id: 'unit-ca-basics',
      chapter: 'CHAPTER 01｜課題 1・2（kadai1.c・kadai2.c）',
      title: '一次元セルオートマトン（ルール90）・ライフゲーム・関数とスコープ',
      summary:
        'セルオートマトンの同時更新、ルール90のXOR簡約、2次元ライフゲームのムーア近傍、およびC言語の関数分割・プロトタイプ宣言・変数スコープ/寿命の基礎。',
      defaultOpen: true,
      blocks: [
        {
          heading: '1.1 一次元セルオートマトン（ルール90）の簡約とコード',
          body:
            '課題1の遷移表（表1）を2進数として下から上へ並べると $(01011010)_2 = 90_{10}$ となるため「ルール90」と呼ばれる。表をよく見ると**中央 `cell[i]` 自身には依存せず、両隣の排他的論理和（XOR）**に一致する。初期状態で中央1点 `cell[N/2] = 1` を置くと、自己相似なフラクタル図形（シェルピンスキーの三角形）が現れる。',
          formula: '$$\\text{cell}_{\\text{next}}[i] = \\text{cell}[i-1] \\oplus \\text{cell}[i+1] \\quad\\Longleftrightarrow\\quad \\texttt{cell\\_temp[i-1] != cell\\_temp[i+1]}$$',
          table: {
            headers: ['`cell[i-1]`', '`cell[i]`', '`cell[i+1]`', '次世代 `cell[i]`', '備考'],
            rows: [
              ['`0`', '`0` / `1`', '`0`', '`0`', '両隣が同じ（0, 0）→ 0'],
              ['`0`', '`0` / `1`', '`1`', '`1`', '両隣が異なる（0, 1）→ 1'],
              ['`1`', '`0` / `1`', '`0`', '`1`', '両隣が異なる（1, 0）→ 1'],
              ['`1`', '`0` / `1`', '`1`', '`0`', '両隣が同じ（1, 1）→ 0'],
            ],
          },
        },
        {
          heading: '1.2 ライフゲーム（`kadai2.c`）と2次元ゴースト境界',
          body:
            '`M = 40, N = 40` の盤面を囲むように `int cell[M+2][N+2] = {0};` とし、外枠（添字 `0` と `M+1` / `N+1`）を常に `0` に固定して内部 `1..M, 1..N` のみを更新する。これにより周囲8近傍（ムーア近傍）の和 `sum` を計算するときに**端のセルでも `if` 分岐による境界チェックが不要**になる。ルール：死セル(`0`)で `sum == 3` なら誕生、生セル(`1`)で `sum <= 1` は過疎死・`sum >= 4` は過密死・`sum == 2 or 3` は生存。',
        },
        {
          heading: '1.3 関数プロトタイプ宣言・グローバル変数とローカル変数',
          body:
            '自作関数を `main()` より下に定義する場合は上部にプロトタイプ宣言 `int func(int, int);` が必要（書かないとコンパイルエラー／警告）。また、ローカル変数は**宣言された関数内のみ有効（スコープ）で、`return` 時に破棄される（寿命）**。グローバル変数は全関数から参照できるが予期せぬ上書きバグを招くため、`for` ループのカウンタ変数 `i, j` は必ずローカル変数にする。',
        },
      ],
    },
    {
      id: 'unit-fractal-dla',
      chapter: 'CHAPTER 02｜課題 3・6（kadai3-1〜3-4, kadai6-1〜6-6）',
      title: 'マンデルブロ集合・ジュリア集合・DLA・バーンズリーのシダ',
      summary:
        '複素漸化式によるフラクタル描画と座標変換、2次元格子上の反射境界 vs 周期境界、拡散律速凝集（DLA）、アフィン変換の反復関数系（IFS）。',
      defaultOpen: false,
      blocks: [
        {
          heading: '2.1 マンデルブロ集合とジュリア集合の違い',
          body:
            'どちらも同じ漸化式 $z_{n+1} = z_n^2 + c$ を用いる。実部・虚部に分解し、$|z_n| \\gt 2$ すなわち**平方根を使わず高速な `xt*xt + yt*yt > 4.0`** で発散判定を行う。マンデルブロ集合では $z_0 = 0$ 固定で $c=(a,b)$ を格子走査し、ジュリア集合では $c=(a,b)$ 固定で初期値 $z_0=(x,y)$ を格子走査する。なお課題3-1のPDFテンプレートには `#define NAMX 1000` のスペルミスや `double CX` の二重宣言が混在しているためデバッグ注意。',
          formula: '$$x_{n+1} = x_n^2 - y_n^2 + a, \\qquad y_{n+1} = 2x_n y_n + b, \\qquad x_{n+1}^2 + y_{n+1}^2 \\gt 4.0 \\text{ で発散}$$',
          table: {
            headers: ['課題', '対象', '座標に割り当てる変数', '主な条件・ループ'],
            rows: [
              ['`kadai3-1.c`', 'マンデルブロ集合', '$c = (a, b)$（$x=y=0$ 固定）', '`LX=LY=4.0, CX=CY=0.0, NMAX=1000`'],
              ['`kadai3-2.c`', 'ジュリア集合', '$z_0 = (x, y)$（$a=-0.8, b=0.156$ 固定）', '発散時の反復数 `n` の平方根をVTK出力'],
              ['`kadai3-3.c`', 'マンデルブロ拡大', '$c = (a, b)$', '`k=0..19` で毎回 `LX/=2, LY/=2`（$2^{20}$倍拡大）'],
              ['`kadai3-4.c`', 'ジュリア連続変形', '$z_0 = (x, y)$', '`k=0..179`, $a=0.7885\\cos\\theta,\\; b=0.7885\\sin\\theta$'],
            ],
          },
        },
        {
          heading: '2.2 格子ランダムウォーク境界（`kadai6-1`・`6-2`）とDLA（`kadai6-3`・`6-4`）',
          body:
            '配列 `s[XMAX][YMAX]` の有効添字は `0` 〜 `XMAX - 1` である。**反射境界**では `x >= XMAX` のとき `x = XMAX - 1`、`x < 0` のとき `x = 0` に戻す。**周期境界**では `x >= XMAX` のとき `x = 0`、`x < 0` のとき `x = XMAX - 1` へワープさせる。DLAモデル1（`kadai6-3`）では中央に核を置き、半径 `XMAX/2` の円周上から粒子を放ち、`s[x][y] == 1` のとき**移動前の位置 `x0, y0` に吸着（`s[x0][y0] = 1`）**させて `break` する。モデル2（`kadai6-4`）では底面 `y=0` を核・上面 `y=YMAX-1` から発生・左右周期境界・上面反射・移動確率 **右22% / 左28% / 上25% / 下25%**（累積しきい値 `0.22, 0.50, 0.75`）で非等方な樹枝状クラスタを作る。',
        },
        {
          heading: '2.3 バーンズリーのシダ（`kadai6-5`）とフラクタルアート（`kadai6-6`）',
          body:
            '2次元アフィン変換 $(x_{n+1}, y_{n+1}) = (ax_n + by_n + e,\\; cx_n + dy_n + f)$ を確率 $p$ に応じて `r = urand()` の累積しきい値（`r < 0.01`, `r < 0.86`, `r < 0.93`, `else`）で選び、`NMAX = 1000000` 回反復する。変換時も必ず `xt, yt` を用いて同時更新し、グリッド変換 `ix = (int)((xt - XMIN) / ((XMAX - XMIN) / NX));` の後に **`ix >= 0 && ix < NX && iy >= 0 && iy < NY`** で範囲外アクセスを防ぐ。なお配布PDFの表と実コード `kadai6-5.c` を比べると `f2` の `b, c` の符号が反転している（PDF: `b=+0.04, c=-0.04`、コード: `-0.04, +0.04`）。試験では与えられた係数表の符号を正確に写すこと！',
        },
      ],
    },
    {
      id: 'unit-mc-rw',
      chapter: 'CHAPTER 03｜課題 4・5（kadai4-1〜4-8, kadai5-1〜5-3）',
      title: 'モンテカルロ法・乱数・型変換・ランダムウォークとブラウン運動',
      summary:
        '擬似乱数 `rand()` と `urand()`、`srand()` を課題で使わない理由、一様/標準正規乱数、面積・体積・$d$次元超球積分、ブラウン運動の平均二乗変位（MSD）。',
      defaultOpen: false,
      blocks: [
        {
          heading: '3.1 乱数生成と再現性・整数除算の回避',
          body:
            '標準ライブラリ `stdlib.h` の `rand()` は `0` 〜 `RAND_MAX`（サーバでは `2147483647`）の整数を返す。サイコロ `dice()` は `rand() % 6 + 1`、`[0, 1)` の一様実数乱数 `urand()` は **`rand() / (RAND_MAX + 1.0)`** とする。`srand((unsigned int)time(NULL))` を使うと実行毎に乱数列が変わり採点・再現性が失われるため、本演習では使用禁止。また課題4-1の実コードにある `long long n;` を `%ld` で出力する箇所は、Windows等の64bit環境（`long` が32bit）では `%lld` にすべきである。',
        },
        {
          heading: '3.2 モンテカルロ積分の判定不等式と理論値（課題4-4〜4-8）',
          body:
            '立方体・正方形などの単純な領域に一様乱数点を $N$ 個打ち、目的の領域に入った点数 $N_{\\text{in}}$ の比率に外接領域の体積（面積）を掛ける。',
          table: {
            headers: ['課題', '求める量', '外接領域と体積/面積', '内部判定条件', '推定式・理論値'],
            rows: [
              ['`4-4`', '円周率 $\\pi$', '$[0,1)^2$（1）', '`x*x + y*y <= 1.0`', '$4 N_{\\text{in}}/N \\approx 3.14159$'],
              ['`4-5`', '$\\int_0^1 \\sqrt{x}\\,dx$', '$[0,1)^2$（1）', '`y*y <= x`（`sqrt`禁止）', '$N_{\\text{in}}/N \\approx 2/3$'],
              ['`4-6`', '半径1の球体積', '$[0,1)^3$（1/8球）', '`x*x + y*y + z*z <= 1.0`', '$8 N_{\\text{in}}/N \\approx 4\\pi/3$'],
              ['`4-7`', '回転体 $x=e^z$', '$[-e,e]^2\\times[0,1]$（$4e^2$）', '`x*x+y*y <= exp(z)*exp(z)`', '$4e^2 N_{\\text{in}}/N \\approx \\frac{\\pi}{2}(e^2-1)$'],
              ['`4-8`', '$d$次元超球体積', '$[-1,1]^d$（$2^d$）', '$\\sum_{i=1}^d x_i^2 \\le 1$', '$2^d M / N$（$d=1..20$）'],
            ],
          },
        },
        {
          heading: '3.3 ランダムウォークとブラウン運動の統計量（課題5-1〜5-3）',
          body:
            '1D・2D格子ランダムウォークではステップ毎に `printf("%d, %d\\n", x, y);` としてリダイレクト `./a.out > out.csv` でCSV保存する。2Dブラウン運動は標準正規乱数ベクトル $\\mathbf{z}=(z_x, z_y)$ を用いて $\\mathbf{r}(t+h) = \\mathbf{r}(t) + \\alpha\\mathbf{z}$ で更新する。各成分が独立で $E[z]=0,\\, E[z^2]=1$ より、平均位置は $MP_x(t) \\approx 0,\\, MP_y(t) \\approx 0$、平均二乗変位は $\\text{MSD}(t) = E[x(t)^2 + y(t)^2] = 2\\alpha^2 t$ となる。課題設定 $\\alpha = 1/\\sqrt{2}$ では $2\\alpha^2 = 1$ のため **$\\text{MSD}(t) = t$（傾き1の直線）** になる！',
          formula: '$$\\text{MSD}(t) = \\frac{1}{N}\\sum_{i=1}^N \\left[(r_{i,x}(t)-r_{i,x}(0))^2 + (r_{i,y}(t)-r_{i,y}(0))^2\\right] \\xrightarrow{N\\to\\infty} 2\\alpha^2 t = t \\quad\\left(\\alpha = \\frac{1}{\\sqrt{2}}\\right)$$',
        },
      ],
    },
    {
      id: 'unit-stats-io',
      chapter: 'CHAPTER 04｜課題 7（kadai7-1〜7-8）',
      title: 'ファイル入出力・基本統計量（平均・分散・共分散・相関係数・中央値）',
      summary:
        '`FILE*` ポインタとエラー処理、2列CSV読み込み、可変長配列（VLA）の関数渡し、分散の展開式と桁落ち、元配列を壊さない中央値計算。',
      defaultOpen: false,
      blocks: [
        {
          heading: '4.1 ファイル入出力の基本パターンとチェックポイント',
          body:
            '①`fp = fopen(filename, "r");` の直後に必ず **`if (fp == NULL)`** でエラー判定して終了する。②2列CSVは `fscanf(fp, "%lf,%lf", &x[i], &y[i])` とカンマを含めた書式にする。③ループ条件は短絡評価のため **`while (i < n && fscanf(...) != EOF)`** とし、最後に `n = i; fclose(fp);` とする。なお課題7-4〜7-6のPDFヒントには `void main()` が書かれているが、標準Cでは `int main(void)` を使い `return 0;` / `return -1;` を返すこと。',
        },
        {
          heading: '4.2 平均・分散・共分散・相関係数・中央値（課題7-6〜7-8）',
          body:
            '分散の展開式 $v = \\frac{1}{n}\\sum x_i^2 - \\mu^2$ は1回のループで求まる利点があるが、データのばらつきに対して平均値が非常に大きい場合は**桁落ち**により負の小さな値が出ることがある（`sqrt(v)` が `NaN` になるリスク）。課題8模範解答では安全のため定義式 $\\frac{1}{m}\\sum(a_i - \\bar{a})^2$ を採用し、さらに `correlation()` で `var_a == 0.0 || var_b == 0.0` のゼロ除算ガードを入れている。中央値 `get_median()` では**元配列 `a` を書き換えないよう `temp` にコピーしてからバブルソート**し、奇数なら `temp[m/2]`、偶数なら `(temp[m/2 - 1] + temp[m/2]) / 2.0` を返す。',
          formula: '$$\\text{cov}[x,y] = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y}), \\qquad r = \\frac{\\text{cov}[x,y]}{s_x s_y} \\in [-1, 1]$$',
        },
      ],
    },
    {
      id: 'unit-least-squares',
      chapter: 'CHAPTER 05｜課題 8（kadai8.c・kadai8_model_answer.c）',
      title: '最小二乗法・線形代数演算・ガウスの消去法・決定係数 $R^2$',
      summary:
        '残差平方和の最小化から正規方程式を導出し、C言語で転置・積・ガウスの消去法・決定係数を一貫実装する際の配列次元と注意点。',
      defaultOpen: false,
      blocks: [
        {
          heading: '5.1 正規方程式の導出と計画行列 $\\mathbf{X}$ の構造',
          body:
            'データ組数を **`m`**、求める係数の数を **`n`** とする（単回帰 `y = ax + b` なら `n = 2`、重回帰 `y = ax₁ + bx₂ + c` なら `n = 3`）。切片項を表現するため、`X[i][n-1] = 1.0;` を全行に設定する。残差ベクトル $\\mathbf{e} = \\mathbf{y} - \\mathbf{X}\\mathbf{w}$ の二乗和 $\\|\\mathbf{e}\\|^2 = \\mathbf{w}^T\\mathbf{X}^T\\mathbf{X}\\mathbf{w} - 2\\mathbf{y}^T\\mathbf{X}\\mathbf{w} + \\mathbf{y}^T\\mathbf{y}$ を $\\mathbf{w}$ で偏微分して $\\mathbf{0}$ と置くと正規方程式が得られる。',
          formula: '$$\\nabla\\|\\mathbf{e}\\|^2 = 2\\mathbf{X}^T\\mathbf{X}\\mathbf{w} - 2\\mathbf{X}^T\\mathbf{y} = \\mathbf{0} \\quad\\Longrightarrow\\quad (\\mathbf{X}^T\\mathbf{X})\\mathbf{w} = \\mathbf{X}^T\\mathbf{y}$$',
          table: {
            headers: ['変数名', '型・次元', '意味', '呼び出し・計算関数'],
            rows: [
              ['`X`', '`double X[m][n]`', '計画行列（最終列は `1.0`）', 'CSV読込＋`X[i][n-1] = 1.0`'],
              ['`y`', '`double y[m]`', '目的変数ベクトル', 'CSV読込'],
              ['`XT`', '`double XT[n][m]`', '転置行列 $\\mathbf{X}^T$', '`transpose_matrix(m, n, X, XT)`'],
              ['`XTy`', '`double XTy[n]`', '右辺ベクトル $\\mathbf{X}^T\\mathbf{y}$', '`matrix_vector_product(n, m, XT, y, XTy)`'],
              ['`XTX`', '`double XTX[n][n]`', '対称係数行列 $\\mathbf{X}^T\\mathbf{X}$', '`matrix_matrix_product(n, m, n, XT, X, XTX)`'],
              ['`w`', '`double w[n]`', '回帰係数ベクトル', '`gaussian_elimination(n, XTX, XTy, w)`'],
              ['`y_hat`', '`double y_hat[m]`', '予測値ベクトル $\\hat{\\mathbf{y}}=\\mathbf{X}\\mathbf{w}$', '`matrix_vector_product(m, n, X, w, y_hat)`'],
            ],
          },
        },
        {
          heading: '5.2 ガウスの消去法（前進消去＋後退代入）とバグ注意点',
          body:
            '①**前進消去**：各段 `k = 0..m-1` でピボット `p = A[k][k]` で `k` 行目と `b[k]` を割って対角成分を `1` にする（`p == 0` だとゼロ除算になるので本来はピボット選択が必要）。続いて `i = k+1..m-1` に対し `q = A[i][k]` を退避してから `A[i][j] -= q * A[k][j]; b[i] -= q * b[k];` で下側を `0` にする（`q` を退避せずループ内で `A[i][k]` を直接掛けると `j=k` で `A[i][k]` が `0` になった後が壊れる！）。②**後退代入**：`i = m-1` から `0` へ戻り、`x[i] = b[i];` のあと `j = m-1..i+1` で `x[i] -= A[i][j] * x[j];`。なお**`kadai8.c` テンプレートには `printf("\\n")` のセミコロン抜け**があり、PDF側にも `print_matix`・`print_vecotr`・`print_vector(..., y)`（正しくは `XTy`）等の誤記がある。',
        },
        {
          heading: '5.3 決定係数 $R^2$ と検証値（課題8-6）',
          body:
            '切片を含む線形最小二乗回帰では、予測値 $\\hat{y}$ の分散と実測値 $y$ の分散の比で定義される決定係数 $R^2$ は、**$y$ と $\\hat{y}$ の相関係数 $r$ の2乗に一致する**。実行結果：`data_10_2.csv` では `w = [1.375758, 35.333333]`、`data_10_3.csv` では `w = [0.605551, 0.441508, 0.093720]`。',
          formula: '$$R^2 = \\frac{\\sum_{i=1}^m (\\hat{y}_i - \\bar{\\hat{y}})^2}{\\sum_{i=1}^m (y_i - \\bar{y})^2} = \\frac{\\text{Var}(\\hat{y})}{\\text{Var}(y)} = r_{y,\\hat{y}}^2$$',
        },
      ],
    },
    {
      id: 'unit-ode',
      chapter: 'CHAPTER 06｜課題 9・10（kadai9-1〜9-7, kadai10-1〜10-8）',
      title: '常微分方程式の数値解法（Euler / Heun / RK4・連立ODE・2階ODE・蔵本）',
      summary:
        '1階ODEの3解法と精度比較、連立非線形モデル（ロトカ-ヴォルテラ・SIR・BZ・3Dニューロン・蔵本モデル）、2階ODEの1階連立化と物理的考察。',
      defaultOpen: false,
      blocks: [
        {
          heading: '6.1 オイラー法・ホイン法・4次ルンゲ-クッタ法の公式',
          body:
            '微分方程式 $dx/dt = f(t, x)$ を刻み幅 $h$ で進める。重みは**ホイン法が $(1, 1)/2$**、**4次RK法が $(1, 2, 2, 1)/6$**（中点 $t + h/2$ の傾き `k2, k3` を2倍に重み付け）。コードでは `1.0 / 6.0` または `/ 6.0` を用い、`(1/6)` と書かないこと。また `n = (int)((t1 - t0) / h);` は2進浮動小数の丸め誤差（例：`(1.0-0.0)/0.1` や `0.3/0.1` が `2.999999...`）で1回少なくなることがあるため注意。',
          formula: '$$k_1 = f(t, x),\\; k_2 = f\\!\\left(t+\\frac{h}{2},\\, x+\\frac{k_1}{2}h\\right),\\; k_3 = f\\!\\left(t+\\frac{h}{2},\\, x+\\frac{k_2}{2}h\\right),\\; k_4 = f(t+h,\\, x+k_3 h)$$ $$x(t+h) = x(t) + \\frac{k_1 + 2k_2 + 2k_3 + k_4}{6}h$$',
        },
        {
          heading: '6.2 連立ODEと2階ODEの1階連立化（課題10-1〜10-8）',
          body:
            '2階ODEは $x_1 = x,\\; x_2 = dx/dt$ と置けば1階連立系 $\\dot{x}_1 = x_2,\\; \\dot{x}_2 = g(t, x_1, x_2)$ に帰着できる。連立オイラー法では必ず `x0 = x; y0 = y;` のように**時刻 $t$ の値を退避してから**同時に更新する。',
          table: {
            headers: ['課題', 'モデル・方程式', '試験で押さえる要点・注意点'],
            rows: [
              ['`10-1`', 'ロトカ-ヴォルテラ（捕食-被食）', '被食者 $x$ と捕食者 $y$ が周期振動。`x0, y0` 退避必須'],
              ['`10-2`', 'SIR感染症モデル', '全人口保存 $S+I+R = \\text{const}$（式9+10+11=0）。$\\gamma$ 大（`0.5`）でピーク低下'],
              ['`10-3`', 'BZ反応（タイソンの式）', '化学振動。`a=0.1` で割る硬い式のため小刻み幅が必要'],
              ['`10-4`', '3次元ニューロン（Hindmarsh-Rose）', 'バースト発火カオス軌道。解析解なし、`h=0.01, t=0..1000`'],
              ['`10-5`', '空気抵抗のある斜方投射', '抵抗なし最適角 $45^\\circ$ → 抵抗あり（$\\gamma=0.2$）では **`30°`** へ低下。ラジアン変換必須'],
              ['`10-6`', '質量-バネ-ダンパ系', '$c=0$: 単振動、$0.5$: 不足減衰、$2$: 臨界減衰、$4$: 過減衰'],
              ['`10-7/8`', '蔵本モデル（$N=16, K=4.0$）', '位相同期。`10-8` のRK4は配列 `tmp[N]` に中間位相を作って `calc_deriv()` を4回呼ぶ'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-pde',
      chapter: 'CHAPTER 07｜課題 11・12・13（kadai11〜kadai13）',
      title: '偏微分方程式（ポアソン方程式・拡散方程式・反応拡散＆Gray-Scott）',
      summary:
        'テイラー展開による2階中央差分の導出、ヤコビ／ガウス-ザイデル／SOR法の比較、1D/2D FTCS拡散の安定性条件、ゴーストセル周期境界、Gray-Scottモデル。',
      defaultOpen: false,
      blocks: [
        {
          heading: '7.1 2階中央差分とポアソン方程式の反復解法（課題11-1〜11-5）',
          body:
            '$u(x+\\Delta x)$ と $u(x-\\Delta x)$ のテイラー展開を足すと奇数次項が打ち消し合い、2階中央差分 $\\frac{u_{i+1}+u_{i-1}-2u_i}{\\Delta x^2}$ が2次精度 $O(\\Delta x^2)$ で得られる。2次元では $\\Delta x = \\Delta y = h$ のとき**5点ステンシル**になる。静電ポアソン $\\Delta\\phi = -\\rho/\\varepsilon_0$ では $f = -\\rho/\\varepsilon_0$ なので右辺の電荷項は **`+ hxy*hxy * rho[i][j] / eps0`**（プラス符号！）になる点に要注意。',
          table: {
            headers: ['手法（課題）', '右辺で参照する4点', '特徴・収束速度'],
            rows: [
              ['ヤコビ法（`11-1, 11-2`）', '`phi0[i+1][j], phi0[i-1][j], phi0[i][j+1], phi0[i][j-1]`', '全点同時更新。最も遅いが並列化しやすい'],
              ['ガウス-ザイデル法（`11-3`）', '`phi0[i+1][j], phi[i-1][j], phi0[i][j+1], phi[i][j-1]`', '更新済み2点を即利用。ヤコビ法の約2倍速い'],
              ['SOR法（`11-4, 11-5`）', '`(1 - omega)*phi0[i][j] + omega * GS更新式`', '$0\\lt\\omega\\lt 2$ で収束。$\\omega=1$ でGS、最適値 **`1.94`**'],
            ],
          },
        },
        {
          heading: '7.2 周期境界条件の2つの実装方式（課題12 vs 課題13）',
          body:
            '試験で添字のズレを問われやすい重要ポイント！両端を**物理点**として持つか（`[N+1]`）、**架空のゴーストセル**として持つか（`[N+2]`）でコピー元が1つズレる。どちらの場合も内部更新の**毎ステップ後**に境界コピーを再適用する必要がある。',
          table: {
            headers: ['実装方式', '配列サイズ', '内部更新ループ', '周期境界コピー式'],
            rows: [
              ['`kadai12-3`（1D節点）', '`double u[N+1]`', '`for (i=1; i<N; i++)`', '`u[0] = u[N-1]; u[N] = u[1];`'],
              ['`kadai12-7`（2D節点）', '`double u[N+1][N+1]`', '`1 <= i,j < N`', '`u[0][j]=u[N-1][j]; u[N][j]=u[1][j];`（$y$も同様）'],
              ['`kadai13-1/2`（1Dゴースト）', '`double u[N+2]`', '`for (i=1; i<N+1; i++)`', '`u[0] = u[N]; u[N+1] = u[1];`'],
              ['`kadai13-3〜5`（2Dゴースト）', '`double u[N+2][N+2]`', '`1 <= i,j < N+1`', '`u[0][j]=u[N][j]; u[N+1][j]=u[1][j];`（$y$も同様）'],
            ],
          },
        },
        {
          heading: '7.3 反応拡散方程式（Fisher-KPP・BZ・Gray-Scott：課題13-1〜13-5）',
          body:
            '拡散項に反応項 $R(u, v)\\Delta t$ を加えるだけで解ける。**`kadai13-1`**：グローバル配列 `u` と衝突しないよう反応関数は `func_u(double x)` と別仮引数にする。**`kadai13-4`**（2D BZ反応）：平衡点 `0.13651` に **$\\pm 1\\%$ ノイズ** `0.13651 * (1.0 + 0.01 * (2.0 * urand() - 1.0))` を与え、**`init()` 直後にも `pbc()` を呼ぶ**（乱数で初期境界の周期性が崩れるため）。**`kadai13-5`**（Gray-Scottチューリングパターン）：`ALPHA=0.035, BETA=0.065`（提出用Bセット）、$D_u = 2\\times 10^{-5} \\gt D_v = 1\\times 10^{-5}$、ノイズはパーセントではなく **非負の `+0.1 * urand()`**。安定性チェック：$\\frac{\\Delta x^2}{4D_u} = \\frac{10^{-4}}{8\\times 10^{-5}} = 1.25 \\ge \\text{DT}(=1.0)$ なので安定！',
          formula: '$$\\frac{\\partial u}{\\partial t} = D_u \\nabla^2 u - uv^2 + \\alpha(1-u), \\qquad \\frac{\\partial v}{\\partial t} = D_v \\nabla^2 v + uv^2 - (\\alpha+\\beta)v$$',
        },
      ],
    },
  ],

  exercises: [
    {
      groupTitle: '予想問題①：バグ発見・原因記述問題（全6問）',
      items: [
        {
          badge: '予想問題 01｜型変換・除算',
          question:
            '課題4-4（円周率推定）において、`long long n, N_in;` に対して `double pi_MC = 4 * (N_in / n);` と書いたところ、ほとんどの試行で `pi_MC = 0.000000` と出力された。バグの発生理由を説明し、修正案を2通り示せ。',
          hint: 'カッコ内の `N_in / n` が先にどの型で計算されるかに着目する。',
          solution:
            '【原因】`N_in` と `n` はともに整数型（`long long`）であり、カッコにより `N_in / n` が先に整数除算として評価される。円内の点数 $N_{\\text{in}}$ は常に $N_{\\text{in}} \\le n$ なので、小数点以下が切り捨てられて `0`（稀に全点円内なら `1`）になり、それに `4` を掛けて `double` に代入するため `0.0` となる。<br/>【修正案】①`double pi_MC = 4.0 * N_in / n;`（左から評価され `4.0 * N_in` が `double` になるため除算も実数演算になる）、②`double pi_MC = 4 * ((double)N_in / n);`（キャストで先に `double` 化）。',
        },
        {
          badge: '予想問題 02｜整数除算・オーバーフロー',
          question:
            '次の3つのコード片に潜むバグをそれぞれ指摘し、原因と修正を述べよ。<br/>(a) 課題4-6：`double theoretical = (4 / 3) * M_PI;`<br/>(b) 課題3-1：`a = CX - LX/2.0 + LX * (i / NX);`<br/>(c) 課題4：`double urand() { return rand() / (RAND_MAX + 1); }`',
          hint: '整数リテラル同士の `/` と、32bit符号付き `int` の上限 `2147483647` を思い出そう。',
          solution:
            '(a) `4 / 3` は `int` 同士の除算で `1` に切り捨てられるため、`theoretical` が $\\pi \\approx 3.14$ になる（正しくは `4.0 / 3.0 * M_PI`）。<br/>(b) `i` と `NX` が `int` で `0 <= i < NX` のため `i / NX` が常に `0` になり、全格子点が `a = CX - LX/2.0` を計算してしまう（正しくは `(double)i / NX`）。<br/>(c) `RAND_MAX = 2147483647`（$2^{31}-1$）に整数 `1` を足すと32bit `int` のオーバーフローを起こし負数になる。`rand() / (RAND_MAX + 1.0)` とすれば `double` 型に昇格してオーバーフローと整数除算を両方防げる。',
        },
        {
          badge: '予想問題 03｜同時更新バグ',
          question:
            '課題10-1（ロトカ-ヴォルテラ方程式）で `x = x + f(t,x,y)*h; y = y + g(t,x,y)*h;` と記述した場合、オイラー法としてなぜ誤りなのかを説明せよ。また課題1（1次元CA）で一時配列を使わずに `cell[i]` を直接更新したとき何が起きるかも述べよ。',
          hint: '2行目の関数が受け取る `x` と `y` の時刻に注目。',
          solution:
            '【課題10-1】1行目で `x` が時刻 $t+h$ の値に更新されてしまうため、2行目の `g(t, x, y)` には「時刻 $t+h$ の `x`」と「時刻 $t$ の `y`」が混在して渡される。本来のオイラー法はすべての傾きを時刻 $t$ の値で評価すべきなので、`x0 = x; y0 = y;` と退避して `x = x0 + f(t,x0,y0)*h; y = y0 + g(t,x0,y0)*h;` と修正する。<br/>【課題1】左（`i=1`）から順に更新すると、`i` 番目の計算時に `cell[i-1]` は次世代の値、`cell[i+1]` は現世代の値となり、同時更新ルールが壊れて非対称な誤ったパターンが生成される。',
        },
        {
          badge: '予想問題 04｜スコープ・I/O・初期化',
          question:
            '次の3箇所のバグ原因と修正を答えよ。<br/>(a) 課題7-1：`double x; fscanf(fp, "%f", &x);`<br/>(b) 課題7-3：`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`<br/>(c) 課題11-1：`error = 0.0;` を `for (step=1; ...)` の直前に書いた。',
          hint: '書式指定子・`&&` の短絡評価・毎ステップ初期化。',
          solution:
            '(a) `fscanf` で `double` 型に `%f` を使うと4バイト `float` として格納されメモリ破壊・ゴミ値となる。`%lf` に修正する。<br/>(b) `&&` の左側が先に実行されるため、`n == 4096` のとき配列範囲外 `&x[4096]` に書き込んでから条件が偽となる。`while (n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;` に修正する。<br/>(c) `error` が反復ごとにリセットされないため前ステップの誤差が累積し続け、`error < epsilon` の収束条件を永遠に満たさず最大100万回まで回り続ける。`for (step=1; ...)` の**内部**（2重ループの直前）で毎回 `error = 0.0;` とリセットする。',
        },
        {
          badge: '予想問題 05｜境界・符号・行列初期化',
          question:
            '次の3箇所のバグ原因と修正を答えよ。<br/>(a) 課題6-1（反射境界）：`if (x >= XMAX) x = XMAX;`<br/>(b) 課題11-2（静電ポアソン）：`phi[i][j] = (phi0[i+1][j] + ... - hxy*hxy*rho[i][j]/eps0) / 4.0;`<br/>(c) 課題8-4（行列積）：`C[i][j] = 0.0;` の初期化を省略して `C[i][j] += A[i][h] * B[h][j];` とした。',
          hint: '配列の最終添字、$\\Delta\\phi = -\\rho/\\varepsilon_0$ の符号、未初期化ローカル配列の中身。',
          solution:
            '(a) `int s[XMAX][YMAX]` の有効添字は `0` 〜 `XMAX-1`。`x = XMAX` にすると `s[x][y] = 1;` が配列範囲外アクセスになるため `x = XMAX - 1;` とする。<br/>(b) 一般形 $\\Delta u = f$ は $-h^2 f$ だが、静電ポアソンは $\\Delta\\phi = -\\rho/\\varepsilon_0$ なので $f = -\\rho/\\varepsilon_0$ より **`+ hxy*hxy*rho[i][j]/eps0`**（正符号）でなければならない。負符号だと電荷の正負による電位の高低が逆転する。<br/>(c) ローカル配列 `C` は自動初期化されず不定値（ゴミ値）が入っているため、そこに `+=` すると正しい行列積が得られない。ループ前で必ず `C[i][j] = 0.0;` とする。',
        },
        {
          badge: '予想問題 06｜数値発散・異常終了',
          question:
            '課題12-4で `DT = 0.006` に設定して実行すると、途中で計算が異常終了することがある。数値計算理論上の理由と、Cソースコード（`writeVtk`）上の直接的なクラッシュ原因の両方を答えよ。',
          hint: '無次元拡散数 $r = D\\Delta t / \\Delta x^2$ の値と、`writeVtk` 内の `j = (int)(u[i]/0.01) + 10;` を確認しよう。',
          solution:
            '【数値理論上の理由】$\\Delta x = 0.1, D = 1.0$ のとき安定条件 $\\Delta t \\le \\Delta x^2/(2D) = 0.005$ を超えるため、$r = 0.6 \\gt 0.5$ となり更新式の中心係数が $1 - 2r = -0.2 \\lt 0$ となる。これにより高周波の交互振動が毎ステップ増幅し、数値解が指数発散する。<br/>【直接のクラッシュ原因】`writeVtk` 内で `j = (int)(u[i]/0.01) + 10; uu[i][j] = 1.0;` と添字計算しており、`0 <= j < 150` の範囲チェックがない。発散して `u[i]` が負または `1.4` 以上になると配列 `uu[N+1][150]` の範囲外へ書き込み、Segmentation Fault で異常終了する。',
        },
      ],
    },
    {
      groupTitle: '予想問題②：コード穴埋め・出力トレース問題（全5問）',
      items: [
        {
          badge: '予想問題 07｜トレース',
          question:
            '課題1（ルール90）で `N = 9`、第0世代が `....@....` のとき、第1・第2・第3世代の出力を答えよ。また `update()` 内の条件式を1行で書け。',
          hint: 'ルール90は両隣のセルが異なる（XOR）とき `1`、同じとき `0`。両端 `i=0, 8` は常に `0`。',
          solution:
            '第0世代：`....@....`<br/>第1世代：`...@.@...`<br/>第2世代：`..@...@..`<br/>第3世代：`.@.@.@.@.`<br/>条件式：`cell[i] = (cell_temp[i-1] != cell_temp[i+1]) ? 1 : 0;`（または `if (cell_temp[i-1] != cell_temp[i+1]) cell[i] = 1; else cell[i] = 0;`）。',
        },
        {
          badge: '予想問題 08｜穴埋め',
          question:
            '課題3-1（マンデルブロ集合）のメインループの空欄 (A)〜(E) を埋めよ。<br/>`a = (A); b = (B); x = 0.0; y = 0.0;`<br/>`xt = (C); yt = (D);`<br/>`if ( (E) ) break;`',
          hint: '領域の中心 `CX, CY`、幅 `LX, LY`、分割数 `NX, NY`。発散判定は平方根を使わない。',
          solution:
            '(A) `CX - LX / 2.0 + LX * ((double)i / NX)`<br/>(B) `CY - LY / 2.0 + LY * ((double)j / NY)`<br/>(C) `x * x - y * y + a`<br/>(D) `2.0 * x * y + b`<br/>(E) `xt * xt + yt * yt > 4.0`',
        },
        {
          badge: '予想問題 09｜穴埋め',
          question:
            '課題8（最小二乗法・データ数 `m`・係数数 `n`）について、(a) `XT, XTy, XTX, w` の配列宣言、(b) `gaussian_elimination()` の前進消去・後退代入の更新式を埋めよ。<br/>`A[k][j] (①); b[k] (②);` / `A[i][j] (③); b[i] (④);` / `x[i] (⑤);`',
          hint: '`p = A[k][k];`、`q = A[i][k];`、`x[i] = b[i];` が直前に書かれている。',
          solution:
            '(a) `double XT[n][m]; double XTy[n]; double XTX[n][n]; double w[n];`<br/>(b) ① `/= p`、② `/= p`、③ `-= q * A[k][j]`、④ `-= q * b[k]`、⑤ `-= A[i][j] * x[j]`。',
        },
        {
          badge: '予想問題 10｜穴埋め・変換',
          question:
            '課題10-6（質量-バネ-ダンパ系 $m\\ddot{x} = -kx - c\\dot{x}$）を1階連立ODEに変換した関数 `fx1, fx2` を書き、課題9-3の4次ルンゲ-クッタ法の更新式を完成させよ。',
          hint: '$x_1 = x,\\; x_2 = dx/dt$ と置く。`double` の除算・重み `(1, 2, 2, 1)` に注意。',
          solution:
            '`double fx1(double t, double x1, double x2) { return x2; }`<br/>`double fx2(double t, double x1, double x2) { return -(K / M) * x1 - (C / M) * x2; }`<br/>RK4更新式：<br/>`k1 = f(t, xrk);`<br/>`k2 = f(t + 0.5*h, xrk + 0.5*k1*h);`<br/>`k3 = f(t + 0.5*h, xrk + 0.5*k2*h);`<br/>`k4 = f(t + h, xrk + k3*h);`<br/>`xrk = xrk + (k1 + 2.0*k2 + 2.0*k3 + k4) * h / 6.0;`',
        },
        {
          badge: '予想問題 11｜穴埋め',
          question:
            '課題11-4（SOR法）の更新式と、課題13-3（2次元ゴーストセル配列 `u[N+2][N+2]`）の周期境界処理 `pbc()` を記述せよ。',
          hint: 'SOR法は `(1.0 - omega) * phi0[i][j] + omega * (...)`。ゴーストセルの有効内部は `1..N`。',
          solution:
            'SOR更新式：<br/>`phi[i][j] = (1.0 - omega) * phi0[i][j] + omega * ((phi0[i+1][j] + phi[i-1][j] + phi0[i][j+1] + phi[i][j-1] + hxy*hxy*rho[i][j]/eps0) / 4.0);`<br/>2次元 `pbc()`：<br/>`for (j=1; j<N+1; j++) { u[0][j] = u[N][j]; u[N+1][j] = u[1][j]; }`<br/>`for (i=0; i<N+2; i++) { u[i][0] = u[i][N]; u[i][N+1] = u[i][1]; }`',
        },
      ],
    },
    {
      groupTitle: '予想問題③：数理導出・数値解析計算問題（全4問）',
      items: [
        {
          badge: '予想問題 12｜モンテカルロ計算',
          question:
            '課題4-5において $\\int_0^1 \\sqrt{x}\\,dx$ を平方根を使わずにモンテカルロ法で求める判定不等式を導け。また、課題4-4で試行回数 $N = 10^4$ の相対誤差が約 `0.009` だったとき、相対誤差を約 `0.0009`（$1/10$）にするには $N$ をおよそいくつにする必要があるか。',
          hint: '$0 \\le x, y \\le 1$ より両辺2乗しても同値。誤差は $N^{-1/2}$ に比例する。',
          solution:
            '【判定不等式】$y \\le \\sqrt{x}$ の両辺は非負なので2乗しても同値であり、**`y * y <= x`** となる（理論値は $2/3 \\approx 0.6667$）。<br/>【必要な試行回数】相対誤差 $\\varepsilon \\propto N^{-1/2}$ より、誤差を $1/10$ にするには $N^{-1/2}$ を $1/10$ にする必要がある。よって $N$ は $10^2 = \\mathbf{100}$ 倍の **$N \\approx 10^6$** が必要。',
        },
        {
          badge: '予想問題 13｜ブラウン運動・決定係数',
          question:
            '(1) 課題5-3の2次元ブラウン運動 $\\mathbf{r}(t+1) = \\mathbf{r}(t) + \\alpha\\mathbf{z}$（初期位置原点、$z_x, z_y$ は独立な標準正規乱数）で、$\\text{MSD}(t) = 2\\alpha^2 t$ を導き、$\\alpha = 1/\\sqrt{2}$ のときの値を求めよ。<br/>(2) 課題8-6の `data_10_2.csv` において、最小二乗法で得た決定係数 $R^2$ と相関係数 $r_{y, \\hat{y}}$ の関係を述べよ。',
          hint: '独立な増分 $\\Delta x_k = \\alpha z_{x,k}$ の和の2乗の期待値をとる。',
          solution:
            '(1) $x(t) = \\alpha\\sum_{k=1}^t z_{x,k}$。各ステップの乱数は独立で $E[z_{x,k}]=0,\\, E[z_{x,k}^2]=1$ より交差項の期待値は0となり、$E[x(t)^2] = \\alpha^2 t$。$y$ 方向も同様に $E[y(t)^2] = \\alpha^2 t$。よって $\\text{MSD}(t) = E[x(t)^2 + y(t)^2] = 2\\alpha^2 t$。$\\alpha = 1/\\sqrt{2}$ を代入すると **$\\text{MSD}(t) = t$**。<br/>(2) 切片ありの線形回帰では $R^2 = \\text{Var}(\\hat{y})/\\text{Var}(y) = r_{y, \\hat{y}}^2$ が厳密に成り立つ。',
        },
        {
          badge: '予想問題 14｜差分導出・安定性計算',
          question:
            '(1) $u(x+\\Delta x)$ と $u(x-\\Delta x)$ のテイラー展開から2階中央差分近似式を導け。<br/>(2) 課題13-5（Gray-Scottモデル：`DX = 0.01, DU = 2.0e-5, DV = 1.0e-5, DT = 1.0`）の拡散項が2次元FTCS安定性条件を満たしているか計算で確かめよ。',
          hint: '2つのテイラー展開を足し合わせると1階・3階微分が消える。2次元条件は $\\Delta t \\le (\\Delta x)^2/(4D)$。',
          solution:
            '(1) $u(x\\pm\\Delta x) = u(x) \\pm u\'(x)\\Delta x + \\frac{1}{2}u\'\'(x)(\\Delta x)^2 \\pm \\frac{1}{6}u\'\'\'(x)(\\Delta x)^3 + O(\\Delta x^4)$ の和をとると $u(x+\\Delta x)+u(x-\\Delta x) = 2u(x) + u\'\'(x)(\\Delta x)^2 + O(\\Delta x^4)$。整理すると $u\'\'(x) \\approx \\dfrac{u(x+\\Delta x)+u(x-\\Delta x)-2u(x)}{(\\Delta x)^2}$。<br/>(2) 拡散係数が大きい $D_u = 2.0\\times 10^{-5}$ が厳しい制約となる。上限は $\\Delta t_{\\max} = \\dfrac{(0.01)^2}{4\\times 2.0\\times 10^{-5}} = \\dfrac{10^{-4}}{8\\times 10^{-5}} = \\mathbf{1.25}$。実設定 `DT = 1.0 <= 1.25`（$r_u = 0.2 \\le 0.25$）より安定性条件を満たしている。',
        },
        {
          badge: '予想問題 15｜誤差次数計算',
          question:
            '課題9-4において、$h = 0.1$ での大域誤差がオイラー法 `1.1e-1`、ホイン法 `4.2e-3`、4次RK法 `2.1e-6` であったとする。刻み幅を $h = 0.01$ にしたとき、理論上の誤差はそれぞれおおよそいくらになると予想されるか。また出力書式指定子に `%f` ではなく `%g` が推奨される理由を述べよ。',
          hint: '$h$ が $1/10$ になったとき、1次・2次・4次法で誤差が何倍になるかを計算する。',
          solution:
            '【予想誤差】$h$ が $1/10$ になると、オイラー法（$O(h)$）は $10^{-1}$ 倍の **`1.1e-2`**、ホイン法（$O(h^2)$）は $10^{-2}$ 倍の **`4.2e-5`**、4次RK法（$O(h^4)$）は $10^{-4}$ 倍の **`2.1e-10`** 程度になる。<br/>【`%g` が推奨される理由】`%f` はデフォルトで小数点以下6桁までしか表示されないため、4次RK法のような極小誤差（`2.1e-10` 等）が **`0.000000` に丸められて読めなくなる**。`%g` を使えば値の大きさに応じて自動的に指数表示（`2.1e-10`）に切り替わり、有効桁を失わずExcelにもそのまま読み込める。',
        },
      ],
    },
  ],

  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — ALL 13 ASSIGNMENTS',
    heading: 'プログラミング実習2 予想4択問題（全24問）',
    lead:
      '全13課題と実Cソースコードから作成した4択予想ドリルです。選択肢をクリックすると即座に正誤と根拠解説が表示されます（4カテゴリ×各6問）。',
    items: [
      // === Category 1: bug-c (6問) ===
      {
        id: 'p2-q01',
        no: 'Q01',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題4',
        tag: '型変換',
        question:
          '`int m = 5, n = 2; double x = (double)(m / n);` を実行したとき、`x` に格納される値として正しいものはどれか。',
        options: ['`2.0`', '`2.5`', '`0.0`', 'コンパイルエラー'],
        answer: 0,
        explanation:
          'カッコ内の `m / n` が先に `int` 同士で計算されて `2` となり、その後 `(double)` で `2.0` に変換される。`2.5` を得るには `(double)m / n` とする。',
      },
      {
        id: 'p2-q02',
        no: 'Q02',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題4',
        tag: '乱数オーバーフロー',
        question:
          '一様実数乱数関数を `return rand() / (RAND_MAX + 1.0);` と書き、`+ 1` ではなく `+ 1.0` にする最大の理由はどれか。',
        options: [
          '乱数の周期を10倍に延ばすため',
          '整数のオーバーフローと整数除算の両方を防ぐため',
          '`rand()` の戻り値を負数にしないため',
          '`math.h` のインクルードを不要にするため',
        ],
        answer: 1,
        explanation:
          '大学サーバ環境では `RAND_MAX = 2147483647`（32bit `int` 最大値）。`1` を足すとオーバーフローし、さらに整数除算でほぼ `0` になる。`1.0` なら `double` へ昇格し安全。',
      },
      {
        id: 'p2-q03',
        no: 'Q03',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題1',
        tag: 'スコープ・寿命',
        question:
          '関数 `int add(int x) { int gokei = 0; gokei += x; return gokei; }` を `add(10);` の次に `add(90);` と呼び出したときの2回目の戻り値はどれか。',
        options: ['`100`', '`10`', '`90`', '`0`'],
        answer: 2,
        explanation:
          '`gokei` はローカル変数であり、`return` 時にメモリが破棄される。2回目の呼び出しでも `0` から再初期化されるため `90` を返す。',
      },
      {
        id: 'p2-q04',
        no: 'Q04',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題7-3',
        tag: '短絡評価',
        question:
          'サイズ4096の配列 `double x[4096];` へファイルから読み込む `while` ループとして最も安全な記述はどれか。',
        options: [
          '`while (fscanf(fp, "%lf", &x[n]) != EOF && n < 4096) n++;`',
          '`while (n <= 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;`',
          '`while (n < 4096 && fscanf(fp, "%f", &x[n]) != EOF) n++;`',
          '`while (n < 4096 && fscanf(fp, "%lf", &x[n]) != EOF) n++;`',
        ],
        answer: 3,
        explanation:
          '範囲チェック `n < 4096` を左側に置けば `n == 4096` で短絡評価が効き `&x[4096]` への書き込みを防げる。また `double` 型には `%lf` が必須。',
      },
      {
        id: 'p2-q05',
        no: 'Q05',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題9-3',
        tag: '整数除算',
        question:
          '4次ルンゲ-クッタ法の更新式で `xrk = xrk + (1 / 6) * (k1 + 2*k2 + 2*k3 + k4) * h;` と書くとどうなるか。',
        options: [
          '`(1 / 6)` が `0` になり、`xrk` が初期値から一切変化しない',
          '精度がオイラー法と同じ1次に落ちる',
          '`double` へ自動昇格するため問題なく動作する',
          '値が指数関数的に発散する',
        ],
        answer: 0,
        explanation:
          '`1` も `6` も整数リテラルなので `1 / 6` は `0` に切り捨てられる。`(1.0 / 6.0)` または `... * h / 6.0` と記述する必要がある。',
      },
      {
        id: 'p2-q06',
        no: 'Q06',
        category: 'bug-c',
        categoryLabel: 'C言語の罠・バグ診断',
        lecture: '課題7-1・7-2',
        tag: 'I/O書式',
        question:
          'C言語の `scanf` / `fscanf` に関する記述として**正しいもの**はどれか。',
        options: [
          '`double` 変数を読むときは `%f` を使っても `%lf` と全く同じ結果になる',
          '文字列を `char filename[32]` に読むときは `scanf("%s", filename);` と `&` を付けなくてよい',
          '`fopen` が失敗すると `fp` には `0` ではなく `-1` が返る',
          '`scanf` で `int` 変数を読むときはアドレス演算子 `&` を省略できる',
        ],
        answer: 1,
        explanation:
          '配列名は先頭アドレスを表すので `filename` には `&` 不要。`double` 入力には `%lf` 必須、`fopen` 失敗時は `NULL` を返す、`int` 入力には `&` 必須。',
      },

      // === Category 2: ca-fractal-mc (6問) ===
      {
        id: 'p2-q07',
        no: 'Q07',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題1',
        tag: 'ルール90',
        question:
          '課題1の一次元セルオートマトン（ルール90）で、現在の3セル `(cell[i-1], cell[i], cell[i+1])` と次世代 `cell[i]` の関係と等価なC言語式はどれか。',
        options: [
          '`cell_temp[i-1] && cell_temp[i+1]`',
          '`cell_temp[i-1] || cell_temp[i+1]`',
          '`cell_temp[i-1] != cell_temp[i+1]`',
          '`cell_temp[i-1] == cell_temp[i]`',
        ],
        answer: 2,
        explanation:
          'ルール90は中央のセル自身に依存せず、両隣が異なる（0と1、または1と0）とき `1`、同じ（0と0、または1と1）とき `0` となるXORルールである。',
      },
      {
        id: 'p2-q08',
        no: 'Q08',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題3-1・3-2',
        tag: 'フラクタル',
        question:
          'マンデルブロ集合とジュリア集合（同じ漸化式 $z_{n+1} = z_n^2 + c$）の違いとして正しいものはどれか。',
        options: [
          'マンデルブロ集合は $|z_n| \\gt 1$ で発散判定し、ジュリア集合は $|z_n| \\gt 2$ で判定する',
          'マンデルブロ集合は $c$ を固定し、ジュリア集合は $z_0 = 0$ を固定する',
          'ジュリア集合は実数のみを使い虚部は常に0とする',
          'マンデルブロ集合は $z_0 = 0$ 固定で $c$ を走査し、ジュリア集合は $c$ 固定で $z_0$ を走査する',
        ],
        answer: 3,
        explanation:
          '発散条件はどちらも $|z_n| \\gt 2$（`xt*xt + yt*yt > 4.0`）。$z_0=0$ 固定で $c=(a,b)$ を動かすのがマンデルブロ集合、$c=(a,b)$ 固定で $z_0=(x,y)$ を動かすのがジュリア集合。',
      },
      {
        id: 'p2-q09',
        no: 'Q09',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題4-4',
        tag: '収束速度',
        question:
          'モンテカルロ法による円周率推定で、相対誤差を現在の約 $1/10$ に縮めるために必要な試行回数 $N$ はおよそ何倍か。',
        options: ['約 `100` 倍', '約 `10` 倍', '約 `1000` 倍', '約 `3.16` 倍'],
        answer: 0,
        explanation:
          'モンテカルロ法の相対誤差は $O(N^{-1/2})$ に従う（両対数グラフの傾き $b \\approx -0.5$）。誤差を $1/10$ にするには $N$ を $10^2 = 100$ 倍にする必要がある。',
      },
      {
        id: 'p2-q10',
        no: 'Q10',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題4-3',
        tag: '正規乱数',
        question:
          '`[0, 1)` の一様乱数12個の和から `6` を引く `grand()` 関数で生成される乱数の理論上の平均と分散はいくらか。',
        options: [
          '平均 `0`・分散 `12`',
          '平均 `0`・分散 `1`',
          '平均 `6`・分散 `1`',
          '平均 `0.5`・分散 `1/12`',
        ],
        answer: 1,
        explanation:
          '一様乱数1個の平均は $1/2$、分散は $1/12$。独立な12個の和では平均 $6$・分散 $1$ となるので、`6` を引くと平均 `0`・分散 `1` の標準正規分布に近似される。',
      },
      {
        id: 'p2-q11',
        no: 'Q11',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題5-3',
        tag: 'ブラウン運動',
        question:
          '初期位置原点の2次元ブラウン運動 $\\mathbf{r}(t+1)=\\mathbf{r}(t)+\\alpha\\mathbf{z}$ で $\\alpha = 1/\\sqrt{2}$ としたとき、粒子数 $N$ を十分大きくしたときの平均二乗変位 $\\text{MSD}(t)$ の振る舞いはどれか。',
        options: [
          '時間に依らず常に `0` に近い',
          '$t^2$ に比例して放物線状に増加する',
          'ほぼ $\\text{MSD}(t) = t$（傾き1の直線）になる',
          '$\\sqrt{t}$ に比例して増加する',
        ],
        answer: 2,
        explanation:
          '$x$ 方向・$y$ 方向それぞれが $\\alpha^2 t$ ずつ増えるため $\\text{MSD}(t) = 2\\alpha^2 t$。$\\alpha = 1/\\sqrt{2}$ なら $2\\alpha^2 = 1$ より $\\text{MSD}(t) = t$。',
      },
      {
        id: 'p2-q12',
        no: 'Q12',
        category: 'ca-fractal-mc',
        categoryLabel: 'CA・フラクタル・MC・統計',
        lecture: '課題6-2・6-3',
        tag: 'DLA境界',
        question:
          'サイズ `XMAX`（有効添字 `0..XMAX-1`）の2次元格子で `x` を `+1` した結果 `x >= XMAX` になったとき、**反射境界**と**周期境界**の修正値の組み合わせとして正しいものはどれか。',
        options: [
          '反射：`x = XMAX`、周期：`x = 0`',
          '反射：`x = XMAX - 1`、周期：`x = 1`',
          '反射：`x = 0`、周期：`x = XMAX - 1`',
          '反射：`x = XMAX - 1`、周期：`x = 0`',
        ],
        answer: 3,
        explanation:
          '格子の右端の有効な添字は `XMAX - 1` であり、反射境界では端に戻す `x = XMAX - 1`。周期境界では反対側の左端 `x = 0` にワープさせる。',
      },

      // === Category 3: linalg-ode (6問) ===
      {
        id: 'p2-q13',
        no: 'Q13',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題8',
        tag: '正規方程式',
        question:
          'データ組数 `m = 10`、説明変数2個の重回帰 `y = ax₁ + bx₂ + c`（`n = 3`）を課題8で解くとき、計画行列 `X` と係数行列 `XTX` のサイズとして正しい組み合わせはどれか。',
        options: [
          '`X` は `10×3`、`XTX` は `3×3`',
          '`X` は `10×2`、`XTX` は `2×2`',
          '`X` は `3×10`、`XTX` は `10×10`',
          '`X` は `10×3`、`XTX` は `10×3`',
        ],
        answer: 0,
        explanation:
          '切片 `c` の列（全要素 `1.0`）を含めて `X` は `m×n = 10×3`。その転置 `XT` は `3×10` なので、`XTX` は `n×n = 3×3` の対称行列となる。',
      },
      {
        id: 'p2-q14',
        no: 'Q14',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題8-6',
        tag: '決定係数',
        question:
          '課題8-6（切片を含む線形回帰）で、実測値 `y` と予測値 `y_hat = X*w` から計算される決定係数 $R^2$ と相関係数 $r_{y, \\hat{y}}$ の関係として正しいものはどれか。',
        options: [
          '$R^2 = r_{y, \\hat{y}}$',
          '$R^2 = r_{y, \\hat{y}}^2$',
          '$R^2 = 1 - r_{y, \\hat{y}}$',
          '$R^2 = \\sqrt{r_{y, \\hat{y}}}$',
        ],
        answer: 1,
        explanation:
          '切片項を持つ線形最小二乗回帰では、予測値の分散と実測値の分散の比 $R^2 = \\text{Var}(\\hat{y})/\\text{Var}(y)$ は $y$ と $\\hat{y}$ の相関係数の2乗 $r^2$ と厳密に一致する。',
      },
      {
        id: 'p2-q15',
        no: 'Q15',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題8-5',
        tag: 'ガウスの消去法',
        question:
          '課題8-5のガウスの消去法（前進消去）で、`q = A[i][k];` を一時変数に退避せず `for (j=k; j<m; j++) A[i][j] -= A[i][k] * A[k][j];` と書いた場合何が起きるか。',
        options: [
          '計算速度が上がるだけで結果は同じ',
          '後退代入のループ回数が増える',
          '`j = k` で `A[i][k]` が `0` になり、`j > k` の消去計算が行われなくなる',
          '行列 `A` が転置されてしまう',
        ],
        answer: 2,
        explanation:
          '最初の `j = k` で `A[k][k] == 1` のため `A[i][k]` が `0` に書き換わる。その後 `j = k+1` 以降の引き算がすべて `0` を掛けることになり消去が失敗する。',
      },
      {
        id: 'p2-q16',
        no: 'Q16',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題9-4',
        tag: '誤差次数',
        question:
          '刻み幅 $h$ を $1/10$ に縮小したとき、オイラー法・ホイン法・4次ルンゲ-クッタ法の大域誤差はそれぞれ理論上およそ何倍になるか。',
        options: [
          '$1/2$, $1/4$, $1/8$ 倍',
          '$1/10$, $1/20$, $1/40$ 倍',
          '$1/10$, $1/100$, $1/1000$ 倍',
          '$1/10$, $1/100$, $1/10000$ 倍',
        ],
        answer: 3,
        explanation:
          '大域誤差はオイラー $O(h)$（1次）、ホイン $O(h^2)$（2次）、4次RK $O(h^4)$（4次）。$h \\to h/10$ で誤差は $10^{-1}, 10^{-2}, 10^{-4}$ 倍となる。',
      },
      {
        id: 'p2-q17',
        no: 'Q17',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題10-5',
        tag: '空気抵抗投射',
        question:
          '課題10-5の斜方投射で、空気抵抗がないとき最大到達距離を与える角度は $45^\\circ$ である。速度比例の空気抵抗 $\\gamma = 0.2$ を加えたとき（`kadai10-5.c`）、最大到達距離の角度はどう変化するか。',
        options: [
          '$45^\\circ$ より小さくなる（約 $30^\\circ$）',
          '常に $45^\\circ$ のまま変化しない',
          '$45^\\circ$ より大きくなる（約 $60^\\circ$）',
          '$90^\\circ$（真上）になる',
        ],
        answer: 0,
        explanation:
          '空気抵抗があると水平速度が減衰し続けるため、滞空時間を長くするより低く速く遠くへ飛ばした方が到達距離が伸びる。実習条件では最適角は約 `30°`。',
      },
      {
        id: 'p2-q18',
        no: 'Q18',
        category: 'linalg-ode',
        categoryLabel: '最小二乗法・常微分方程式',
        lecture: '課題10-6',
        tag: '減衰系',
        question:
          '質量-バネ-ダンパ系（$m=1, k=1$）の課題10-6で、減衰係数 $c = 2$（臨界減衰）の運動の特徴として正しいものはどれか。',
        options: [
          '減衰せず振幅一定で永久に振動する',
          '振動（オーバーシュート）せずに最も速く平衡位置へ収束する',
          '激しく振動しながら非常にゆっくり収束する',
          '発散して位置が無限大へ向かう',
        ],
        answer: 1,
        explanation:
          '判別式 $c^2 - 4mk = 0$ となる臨界減衰（$c=2$）は、不足減衰（$c=0.5$）のような振動を起こさず、過減衰（$c=4$）よりも速く平衡位置に戻るためドアクローザーに最適。',
      },

      // === Category 4: pde-stability (6問) ===
      {
        id: 'p2-q19',
        no: 'Q19',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題11-2',
        tag: 'ポアソン符号',
        question:
          '課題11-2の2次元静電ポアソン方程式 $\\Delta\\phi = -\\rho/\\varepsilon_0$（$\\Delta x = \\Delta y = h$）のヤコビ法更新式として正しいものはどれか。',
        options: [
          '`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] - h*h*rho[i][j]/eps0) / 4.0`',
          '`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*rho[i][j]/eps0) / 4.0`',
          '`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*h*rho[i][j]/eps0) / 4.0`',
          '`(phi0[i+1][j] + phi0[i-1][j] + phi0[i][j+1] + phi0[i][j-1] + h*h*rho[i][j]/eps0) / 2.0`',
        ],
        answer: 2,
        explanation:
          '一般形 $\\Delta u = f$ では $-h^2 f$ だが、静電ポアソンでは $f = -\\rho/\\varepsilon_0$ なので符号が反転し **`+ h*h*rho[i][j]/eps0`** となる。また2次元なので `4.0` で割る。',
      },
      {
        id: 'p2-q20',
        no: 'Q20',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題11-3・11-4',
        tag: 'SOR法',
        question:
          '課題11-4のSOR法における加速パラメータ $\\omega$ の収束保証範囲と、$\\omega = 1$ のときに一致する手法の組み合わせとして正しいものはどれか。',
        options: [
          '$0 \\lt \\omega \\lt 1$、ヤコビ法',
          '$1 \\lt \\omega \\lt 2$、ヤコビ法',
          '$0 \\lt \\omega \\lt 4$、ガウスの消去法',
          '$0 \\lt \\omega \\lt 2$、ガウス-ザイデル法',
        ],
        answer: 3,
        explanation:
          'SOR法は $0 \\lt \\omega \\lt 2$ でなければ収束性が保証されない。$\\omega = 1$ のときガウス-ザイデル法と一致し、$1 \\lt \\omega \\lt 2$ で加速される（課題11-4最適値は `1.94`）。',
      },
      {
        id: 'p2-q21',
        no: 'Q21',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題12-4',
        tag: '安定性条件',
        question:
          '課題12-4（1次元拡散方程式、$L=10, N=100, D=1$）のFTCS法におけるフォン・ノイマンの安定性上限 $\\Delta t_{\\max}$ と、発散する条件はどれか。',
        options: [
          '上限 `0.005`、`DT = 0.006` で発散',
          '上限 `0.0025`、`DT = 0.004` で発散',
          '上限 `0.01`、`DT = 0.006` は安定',
          '上限 `0.005`、`DT = 0.004` で発散',
        ],
        answer: 0,
        explanation:
          '$\\Delta x = 10/100 = 0.1$ より、1次元の安定性上限は $\\Delta x^2/(2D) = 0.01/2 = 0.005$。よって `DT = 0.006` では $r = 0.6 \\gt 0.5$ となり発散する。',
      },
      {
        id: 'p2-q22',
        no: 'Q22',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題12-5',
        tag: '2次元安定性',
        question:
          '課題12-5（2次元拡散方程式、$L=10, N=100, D=1$）をFTCS法で解くときのタイムステップ安定性条件 $\\Delta t \\le \\Delta t_{\\max}$ はどれか。',
        options: ['`0.005`', '`0.0025`', '`0.01`', '`0.00125`'],
        answer: 1,
        explanation:
          '2次元では上下左右4点を使うため中心係数が $1 - 4r$ になり、安定条件は $\\Delta t \\le \\Delta x^2/(4D) = 0.01/4 = 0.0025$ と1次元の半分になる。',
      },
      {
        id: 'p2-q23',
        no: 'Q23',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題13-1',
        tag: 'ゴーストセル',
        question:
          '課題13-1の1次元反応拡散方程式でゴーストセル配列 `double u[N+2]`（有効領域は `u[1]..u[N]`）を用いるとき、毎ステップ適用すべき周期境界条件はどれか。',
        options: [
          '`u[0] = u[N-1]; u[N+1] = u[1];`',
          '`u[0] = 0.0; u[N+1] = 0.0;`',
          '`u[0] = u[N]; u[N+1] = u[1];`',
          '`u[0] = u[1]; u[N+1] = u[N];`',
        ],
        answer: 2,
        explanation:
          '左端ゴーストセル `u[0]` には右端の内部セル `u[N]` を、右端ゴーストセル `u[N+1]` には左端の内部セル `u[1]` を毎ステップ代入する。`u[N-1]` を使うのは `[N+1]` 方式（課題12-3）。',
      },
      {
        id: 'p2-q24',
        no: 'Q24',
        category: 'pde-stability',
        categoryLabel: '偏微分方程式・境界・安定性',
        lecture: '課題13-5',
        tag: 'Gray-Scott',
        question:
          '課題13-5（Gray-Scottモデル）の初期条件にノイズを加える際の仕様として正しいものはどれか。',
        options: [
          '平衡値に $\\pm 1\\%$ のノイズ（`0.01*(2*urand()-1)`）を掛ける',
          '標準正規乱数 `grand()` をそのまま加える',
          'ノイズは一切加えず境界条件だけでパターンを生じさせる',
          '非負の一様乱数 `+0.1 * urand()` を加える（`u, v` が負にならない）',
        ],
        answer: 3,
        explanation:
          '$\\pm 1\\%$ のノイズを掛けるのは課題13-4（2D BZ反応）。Gray-Scott（課題13-5）では `u, v` が負にならないようパーセントではない `+0.1 * urand()` を全グリッドに加える。',
      },
    ],
  },
};
