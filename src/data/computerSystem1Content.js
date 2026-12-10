/**
 * コンピュータシステム1（Computer Systems 1）専用のリッチ学習コンテンツ
 * 参照元：コンピュータシステム1授業資料.pdf（第1回〜第14回・全444スライド完全対応）
 * ※ 例題集はフォルダへ追加され次第、exercises セクションとして追記可能。
 */

export const COMPUTER_SYSTEM_1_CONTENT = {
  notice:
    '更新された「コンピュータシステム1授業資料.pdf」（第1回〜第14回・全444スライド）をもとに構成しています。期末試験に向け、講義固有の定義・計算式・比較表と、全単元から作成したインタラクティブ4択問題（全32問）で理解度を確認できます（例題集は後日追加予定）。',

  examFocusTocLabel: '◎ 試験重点 6大テーマ',
  examFocusKicker: 'EXAM PRIORITY — COMPLETE 14 LECTURES',
  examFocusHeading: '◎ 期末試験 最頻出6大ポイント',

  unitsTocLabel: '単元別・講義解説（全14回）',
  unitsKicker: 'LECTURE SLIDES #01 – #14 (444 PAGES)',
  unitsHeading: '単元別・授業資料 詳細解説',

  quizTocLabel: '4択問題演習（全32問）',

  // ◎ 期末試験 重点6大テーマ（3×2 グリッド）
  examHighlights: [
    {
      tag: '重点 1（第1〜3回）',
      title: '2の補数・IEEE 754浮動小数点・6つの数値誤差',
      targetAnchor: '#unit-data-rep',
      summary:
        '8bit 2の補数表現の範囲（$-128 \\sim +127$）と同符号オーバーフロー則、IEEE 754 単精度/倍精度（非正規化数 $2^{-126}$・$\\pm\\infty$・NaN）、情報落ちと桁落ちの厳密な区別を整理。',
      keyFormula:
        '$$(-1)^s \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}), \\quad B = 2^n - A$$',
    },
    {
      tag: '重点 2（第4〜5回）',
      title: 'ExOR加減算回路・FFとSRAM/DRAM・3ポートレジスタ',
      targetAnchor: '#unit-logic-memory',
      summary:
        '半加算器2個＋ORによる全加算器、$S/\\overline{A}$ 信号とExORによる加減算器、エッジトリガJK/D-FF、ROM分類、SRAM/DRAMと3ポートレジスタファイルの違いを押さえる。',
      keyFormula:
        '$$X - Y = X + \\overline{Y} + 1 \\quad (S/\\overline{A} = 1,\\; C_{\\text{in}} = 1)$$',
    },
    {
      tag: '重点 3（第6〜8回）',
      title: 'R/I/A型フォーマット・エンディアン・本講義のスタック',
      targetAnchor: '#unit-isa',
      summary:
        'R型・I型・本講義のA型フォーマットのビット幅計算、算術/論理右シフト（`sra`/`srl`）、ビッグ/リトルエンディアン、本講義固有のスタック操作（Pushで`+4`、Popで`-4`）、RISC/CISC比較。',
      keyFormula:
        '$$\\text{op}=\\log_2(\\text{命令数}), \\quad \\text{reg}=\\log_2(\\text{レジスタ数})$$',
    },
    {
      tag: '重点 4（第9回）',
      title: '4段パイプライン（F・D・E・W）とハザード・2bit分岐予測',
      targetAnchor: '#unit-pipeline',
      summary:
        '本講義特有の4ステージ構成とスループット向上（$N$倍）、連続データ依存（16クロック）とフォワーディングのDステージ例外（`add → lw`）、2ビット飽和カウンタBHT（`01`→T1回で即`10`）を完全理解。',
      keyFormula:
        '$$\\text{Throughput}=\\frac{1}{T}, \\quad T_{\\text{total}}=(N+K-1)T$$',
    },
    {
      tag: '重点 5（第10〜11回）',
      title: 'キャッシュ連想度（$L=S\\times A$）・性能式と仮想記憶・TLB',
      targetAnchor: '#unit-cache-vm',
      summary:
        'ライトスルー vs ライトバック、ダイレクトマップ／セットアソシアティブ／フルアソシアティブのビット分割と実行時間式 $T_p$、ページフォールト、TLB並列参照とエイリアス問題・表8.1を網羅。',
      keyFormula:
        '$$T_p = N\\frac{1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall}}{C}, \\quad L = S \\times A$$',
    },
    {
      tag: '重点 6（第12〜14回）',
      title: 'VLIW/スーパスカラ・OoO（ROB）とHDD計算・DMA・例外',
      targetAnchor: '#unit-ilp-ooo',
      summary:
        '並列度 $P$ の資源要件（$3P$ポート・$P^2$配線）、トレーススケジューリング、WAR/WAWを解消するレジスタリネーミング（ROB）、HDDアクセス時間計算、アービタ/デイジーチェイン、DMA・マスクレジスタを整理。',
      keyFormula:
        '$$T_{\\text{HDD}} = T_{\\text{seek}} + \\frac{0.5}{R/60} + T_{\\text{transfer}}, \\quad \\text{Perf} = \\text{IPC}\\times f$$',
    },
  ],

  // 単元別詳細解説（第1回〜第14回：全8章）
  units: [
    {
      id: 'unit-intro-structure',
      chapter: 'CHAPTER 01 · 第1回〜第2回（P.1–77）',
      category: 'explanation',
      defaultOpen: true,
      title: '半導体・AIの潮流とノイマン型コンピュータの構造',
      summary:
        'ISAとマイクロアーキテクチャの違い、ムーアの法則・SoC・水平分業・富岳（A64FX）・GPGPU、初期電子計算機の比較、5大装置とCPU 6要素、ハーバードアーキテクチャを整理。',
      blocks: [
        {
          heading: '1. ISAとマイクロアーキテクチャ、ムーアの法則とSoC（第1回）',
          body: '本講義の4本柱は「①コンピュータの構造」「②**命令セットアーキテクチャ（ISA）**＝プロセッサの働き（ソフトウェアから見た仕様）」「③**マイクロアーキテクチャ**＝具体的な中身のハードウェア構造」「④高速化手法」。<br/>**ムーアの法則**（1965年）は「**半導体の性能と集積は2年毎に2倍になる**」という経験則である。近年は汎用CPUの限界・AI等専用処理（アクセラレータ）の増加・垂直統合の強みから、CPU/GPU/メモリ等を1チップに統合する **SoC（System-on-a-Chip）** 独自設計（Apple Mシリーズ、Google Tensor、AWS Graviton）が主流となった。',
        },
        {
          heading: '2. 半導体産業の水平分業と日本の先端企業・スーパーコンピュータ「富岳」（第1回）',
          body: '・**ファブレス**：工場を持たず設計に特化（Apple, NVIDIA, Qualcomm, AMD, **ソシオネクスト**）。<br/>・**IP/EDAベンダー**：基本設計図（IP）や設計ツール提供（**Arm**, Synopsys, Cadence）。<br/>・**ファウンドリ**：受託製造専門（**TSMC**, Samsung, **Rapidus**＝IBM等と連携し北海道千歳市で2nm GAA量産を2027年度目標）。<br/>・**キオクシア**：NAND型フラッシュメモリ（ストレージ）製造。**富士通**：「富岳」（ARMベース **A64FX**、約41.6京回/秒、TOP500・HPCG・HPL-AI・Graph500の**4冠**）に続き、2027年投入予定の2nm省電力CPU **FUJITSU-MONAKA**（日程上TSMC製造予定、1.4nmのMONAKA-XでRapidus検討）を開発。',
        },
        {
          heading: '3. GPGPU・ディープラーニング・シンギュラリティ（第1回）',
          body: '**GPGPU** とは GPU を画像処理以外の汎用計算（深層学習など）に最適化したもので、NVIDIA社が牽引している。ディープラーニングは入力層・中間層・出力層からなるニューラルネットワークのうち**中間層（隠れ層）を多層にしたもの**であり、活性化関数として滑らかな単調増加関数である**シグモイド関数**などが用いられる。未来科学者 **レイ・カーツワイル** は2029年にAIが人間の知能を超え、**2045年にシンギュラリティ（技術的特異点）**が到来すると予測した。',
          formula: '$$f(x) = \\frac{1}{1 + e^{-x}} \\quad \\text{（シグモイド関数：} f(0)=0.5\\text{）}$$',
        },
        {
          heading: '4. 計算機の歴史と初期電子式コンピュータの比較（第2回）',
          body: '・**ジョン・ネイピア**：乗算補助具「ネイピアの骨」、対数、小数点を発案。**バベッジ**：階差機関。<br/>・**ABC**：2進法採用・コンデンサメモリ（DRAM原型）分離の最初期電子計算機だが、連立一次方程式専用（**汎用でもプログラム内蔵式でもない**）。<br/>・**ENIAC（1946）**：**世界初の電子式汎用コンピュータ**（真空管17,468本、10進方式）。ただし**プログラム内蔵式ではなく**手動で配線を繋ぎ変えていた。<br/>・**EDVAC**：ノイマンが関与した**プログラム内蔵式**コンピュータ。**FUJIC（1956）**：岡崎文次らによる**日本初の電子式コンピュータ**（レンズ設計計算用）。<br/>・**素子世代**：第1世代（真空管）→ 第2世代（トランジスタ）→ 第3世代（IC/LSI）→ 第4世代（VLSI：世界初商用マイクロプロセッサ `Intel 4004`）。',
        },
        {
          heading: '5. ノイマン型・5大装置・CPU 6要素とハーバードアーキテクチャ（第2回）',
          body: '**ノイマン型の3大特徴**：①プログラム可変内蔵方式、②逐次処理方式、③単一メモリ方式（命令とデータが同一メモリに共存）。<br/>**5大装置**：演算装置・制御装置（合わせて **CPU / プロセッサ**）・記憶装置（主記憶＋補助記憶）・入力・出力装置。入出力や補助記憶のデータは**主記憶装置を経由**して演算装置とやり取りされる。<br/>**CPU 6要素**：演算側の **ALU・汎用レジスタ（GR）・フラグレジスタ（FR）** と、制御側の **プログラムカウンタ（PC：次に実行する命令アドレス）**・**命令レジスタ（IR：取り出した命令 `OP + opr`）**・**デコーダ（DEC：$n$ビットを$2^n$出力に変換する組み合わせ回路）**。<br/>単一メモリ・単一バスで命令フェッチとデータアクセスが競合する問題を**フォン・ノイマンのボトルネック**といい、命令メモリとデータメモリ（およびバス）を分離する**ハーバードアーキテクチャ**で解消できる（**広義にはノイマン型に分類**）。現代のCPUはメインメモリを単一にしつつ**CPU内部のキャッシュを命令用とデータ用に分離**する構成をとる。',
        },
      ],
    },
    {
      id: 'unit-data-rep',
      chapter: 'CHAPTER 02 · 第3回（P.78–111）',
      category: 'explanation',
      title: 'データの表現・2の補数・IEEE 754浮動小数点と6つの誤差',
      summary:
        '基数変換アルゴリズム、絶対値／1の補数／2の補数の表現範囲とオーバーフロー判定、IEEE 754（単精度・倍精度・非正規化数）、そして数値計算における6種類の誤差を解説。',
      blocks: [
        {
          heading: '1. 基数変換と負の数の表現（絶対値・1の補数・2の補数）',
          body: '10進→2進変換は、**整数部**を2で繰り返し割り**余りを下から上へ**並べ、**小数部**は2を繰り返し掛け**整数部を上から順**に並べる。<br/>$n$ bit の負数表現（MSBが `1` で負）：<br/>・**絶対値表現 / 1の補数表現**：範囲は共に $-(2^{n-1}-1) \\sim +(2^{n-1}-1)$（8bitで **$-127 \\sim +127$**）。ゼロが **`+0` と `-0` の2通り**存在する（総数 $2^n - 1$ 個）。1の補数は $C=(2^n-1)-A$（全ビット反転）。<br/>・**2の補数表現**：$B = 2^n - A = C + 1$（**全ビット反転＋1**）。範囲は **$-2^{n-1} \\sim +(2^{n-1}-1)$**（8bitで **$-128 \\sim +127$**、`10000000` が **$-128$**、`11111111` が **$-1$**）。ゼロは**1通り**のみで $2^n$ 個を表せる。<br/>・**オーバーフロー判定**：MSBからの桁上がりは無視し、**同じ符号同士を加算して結果の符号ビット（MSB）が反転したとき**にオーバーフローが発生する（異符号加算では起きない）。',
          formula:
            '$$\\text{C言語整数：}\\texttt{short}\\,(16\\text{bit})=\\text{10進5桁}, \\quad \\texttt{int}\\,(32\\text{bit})=\\text{10進10桁}$$',
        },
        {
          heading: '2. IEEE 754 浮動小数点表示（単精度32bit・倍精度64bit）',
          body: '固定小数点は高速・小回路だがダイナミックレンジが狭い。浮動小数点（IEEE 754）は広いダイナミックレンジを持つ。<br/>・**単精度（32bit / `float`）**：符号 **1** bit ｜ 指数部 **8** bit（バイアス **127**）｜ 仮数部 **23** bit。10進有効桁数 **7桁**。<br/>・**倍精度（64bit / `double`）**：符号 **1** bit ｜ 指数部 **11** bit（バイアス **1023**）｜ 仮数部 **52** bit。10進有効桁数 **15桁**。<br/>・**特殊値の規約（単精度の例）**：<br/>　- $\\text{exp} = 0$（**非正規化数・ゼロ**）：指数は $-127$ ではなく **$2^{-126}$**、隠れビットが `0.0` になる（`frac = 0` で $\\pm 0$）。<br/>　- $\\text{exp} = 255,\\, \\text{frac} = 0$：**無限大（$\\pm\\infty$）**。<br/>　- $\\text{exp} = 255,\\, \\text{frac} \\neq 0$：**非数（NaN）**。',
          formula:
            '$$(-1)^{\\text{sign}} \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}) \\quad (1 \\le \\text{exp} \\le 254)$$',
          svg: `
            <svg viewBox="0 0 640 235" class="diagram-svg" role="img" aria-label="IEEE 754 単精度32bitフォーマットとオーバーフロー・アンダーフローの数直線">
              <defs>
                <pattern id="csGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="235" rx="10" fill="url(#csGrid1)" />
              <text x="320" y="24" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="600">IEEE 754 単精度浮動小数点（32 bit）構造</text>

              <rect x="44" y="42" width="48" height="40" rx="5" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
              <text x="68" y="61" text-anchor="middle" fill="#f5e3bc" font-size="11.5" font-weight="600">S (1)</text>
              <text x="68" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">bit 31</text>

              <rect x="98" y="42" width="168" height="40" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" stroke-width="1.5" />
              <text x="182" y="61" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">Exponent 指数部 (8 bit)</text>
              <text x="182" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">バイアス 127（bit 30〜23）</text>

              <rect x="272" y="42" width="324" height="40" rx="5" fill="rgba(147,197,253,0.12)" stroke="#93c5fd" stroke-width="1.5" />
              <text x="434" y="61" text-anchor="middle" fill="#e0f2fe" font-size="11.5" font-weight="600">Fraction 仮数部 (23 bit)</text>
              <text x="434" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">正規化数は先頭 1.0 を省略（bit 22〜0）</text>

              <text x="320" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">exp=0 → 非正規化数: 2^(-126)×(0.0+frac) ／ exp=255, frac=0 → ±∞ ／ exp=255, frac≠0 → NaN</text>

              <line x1="40" y1="130" x2="600" y2="130" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
              <text x="320" y="150" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">オーバーフローとアンダーフローの領域（数直線イメージ）</text>

              <line x1="50" y1="184" x2="590" y2="184" stroke="#cbd5e1" stroke-width="1.6" />
              <polygon points="595,184 588,180 588,188" fill="#cbd5e1" />
              <rect x="52" y="176" width="66" height="16" rx="3" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1" />
              <text x="85" y="210" text-anchor="middle" fill="#fca5a5" font-size="10">負のオーバーフロー</text>
              <rect x="518" y="176" width="66" height="16" rx="3" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1" />
              <text x="551" y="210" text-anchor="middle" fill="#fca5a5" font-size="10">正のオーバーフロー</text>
              <rect x="296" y="175" width="48" height="18" rx="3" fill="rgba(229,200,142,0.26)" stroke="#e5c88e" stroke-width="1.2" />
              <circle cx="320" cy="184" r="2.8" fill="#ffffff" />
              <text x="320" y="168" text-anchor="middle" fill="#f5e3bc" font-size="10" font-weight="600">0</text>
              <text x="320" y="210" text-anchor="middle" fill="#f5e3bc" font-size="10">アンダーフロー（0付近の微小絶対値）</text>
            </svg>
          `,
        },
        {
          heading: '3. 数値計算における6つの誤差・異常',
          body: '・**丸め誤差**：有限桁への切り捨て・四捨五入等で生じる誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$ は無限循環小数となり正確には表せない）。<br/>・**情報落ち**：**絶対値の差が極めて大きい2数の加減算**で、小さい数の有効桁がはみ出して失われる誤差。<br/>・**桁落ち**：**値がほぼ等しい2数の減算**で上位の有効数字が打ち消し合い、有効桁数が激減する誤差。<br/>・**打ち切り誤差**：無限級数や無理数計算を有限回・有限桁で打ち切る誤差。<br/>・**オーバーフロー**：絶対値が大きすぎて表現範囲を超える現象。<br/>・**アンダーフロー**：絶対値が0に近すぎて（小さすぎて）0以外の最小表現可能絶対値を下回る現象。',
        },
      ],
    },
    {
      id: 'unit-logic-memory',
      chapter: 'CHAPTER 03 · 第4回〜第5回（P.112–162）',
      category: 'explanation',
      title: '論理回路・ALU・順序回路とメモリアーキテクチャ',
      summary:
        '組み合わせ回路と順序回路、半加算器・全加算器・ExOR加減算器、ALU 74181とFF、デコーダを含むメモリ構造、ROM分類、SRAM/DRAM比較および3ポートレジスタファイルを整理。',
      blocks: [
        {
          heading: '1. 加算器・加減算器とALU（第4回）',
          body: '現在の入力のみで出力が決まるのが**組み合わせ回路**（基本ゲート、加算器、デコーダ、ALU）、過去の内部状態も使う記憶付き回路が**順序回路**（フリップフロップ、カウンタ、レジスタ）。<br/>・**半加算器（HA）**：桁上げ $C = X \\cdot Y$（AND）、和 $S = X \\oplus Y$（ExOR）。<br/>・**全加算器（FA）**：下位からの桁上げ $C_n$ を含めた3入力加算。**半加算器2個 ＋ ORゲート1個**で構成する。<br/>・**$n$ビット加減算器**：$Y$ の各入力に **ExORゲート** を置き、制御信号 $S/\\overline{A}$ を全ExORと最下位 $C_{\\text{in}}$ へ同時入力（`0`＝加算 $X+Y$、`1`＝全ビット反転＋1で減算 $X+\\overline{Y}+1$）。<br/>・**浮動小数点加算**：①指数部を**大きい方**に合わせて仮数の小数点を揃え（右シフト）、②仮数を加算し正規化、③シフト分だけ指数を補正。<br/>・**ALU（74181等）**：4bit選択信号 $S_0\\text{--}S_3$ で16種の演算を選択し、**$M=1$ で論理演算、$M=0$ で算術演算**。なお**一般的なALUでは浮動小数点演算は出来ない**（専用FPUが担当）。',
        },
        {
          heading: '2. エッジトリガ型フリップフロップとレジスタ（第4回）',
          body: 'クロックがHighの期間ずっと動作すると $J=K=1$ で発振するため、立ち上がりエッジ `↑`（$0 \\to 1$）の瞬間のみ取り込む。<br/>・**JK-FF（`↑`時）**：`(J,K) = (0,0)` 保持 $Q_n$ ／ `(0,1)` リセット `0` ／ `(1,0)` セット `1` ／ `(1,1)` 反転 $\\overline{Q_n}$。<br/>・**D-FF**：`↑` の瞬間の $D$ をそのまま保持。JK-FFの **$J=D,\\, K=\\overline{D}$**（NOTで反転）と接続して構成できる。D-FFを $n$ 個並列に並べると $n$ bit レジスタになる。',
        },
        {
          heading: '3. メモリ構成・ROM/RAMの分類・SRAM vs DRAM（第5回）',
          body: 'メモリは $n$ 本のアドレス線を **$n\\text{-}2^n$ デコーダ** で展開し、$2^n$ 語 $\\times$ $p$ ビットのセル群から1語を選択して「チップ選択信号」と「読出し／書込み選択信号」で入出力する。<br/>・**ROM（不揮発性）**：**マスクROM**（製造時固定・書換不可）、**ヒューズROM**（1回のみ書込可）、**UVEPROM**（紫外線で消去）、**EEPROM**（電気的消去）、**フラッシュメモリ**（電気的に**ブロック単位**で高速消去・書込）。<br/>・**RAM（揮発性）**：<br/>　- **SRAM**：**4〜6トランジスタ**（フリップフロップ）。リフレッシュ不要・高速・高価 → **レジスタ、キャッシュ**。<br/>　- **DRAM**：**1トランジスタ＋1コンデンサ**。自然放電するため**リフレッシュ必要**・高集積・大容量・安価 → **主記憶装置**。<br/>・**レジスタファイルと主記憶の2大相違点**：①構成素子（SRAM vs DRAM）、②同時アクセス性能（**レジスタファイルは読出し2ポート＋書込み1ポートの計3ポート**を持つのに対し、主記憶は原則1回に1語）。',
        },
      ],
    },
    {
      id: 'unit-isa',
      chapter: 'CHAPTER 04 · 第6回〜第8回（P.163–251）',
      category: 'explanation',
      title: '命令セット（R/I/A型）・アドレシング・エンディアン・スタック・RISC/CISC',
      summary:
        '命令実行の4段階とシーケンサ、R/I/A型フォーマットのビット計算と機械語フィールド順、シフト命令（sra/srl）、7種のアドレシング、エンディアン、本講義固有のスタック操作、RISC/CISC比較を詳説。',
      blocks: [
        {
          heading: '1. 命令実行の4段階とシーケンサ（第6回）',
          body: '命令実行の基本4ステージは「**①命令フェッチ → ②命令デコード → ③演算実行 → ④結果の格納**」。算術演算命令とメモリ操作命令では④でレジスタファイルに結果を書き込むが、**条件分岐命令では③で直前の命令の演算結果フラグを参照して分岐判定し、④でレジスタファイルではなくPCに新しいアドレスをセットする**。<br/>次に実行する命令アドレスを生成する回路（PC ＋ `+1`加算器 ＋ 選択回路MUX）を**シーケンサ**と呼び、プログラム格納形（ノイマン型）コンピュータの核となる。',
        },
        {
          heading: '2. 命令フォーマット（R型・I型・A型）とシフト・分岐命令（第7回）',
          body: 'アセンブリ命令の1命令は機械語（32bit固定長）の1命令と **1対1対応** する。本講義では3形式（特にジャンプ形式を **A型** と呼ぶ）を扱う：<br/>・**R型**：`op | rs | rt | rd | aux`（標準 `6 | 5 | 5 | 5 | 11` bit）。注意：`add r1, r2, r3`（`r1 ← r2 + r3`）の機械語フィールドは **`rs(r2), rt(r3), rd(r1)` の順**に並ぶ！<br/>・**I型**：`op | rs | rt | imm/dpl`（標準 `6 | 5 | 5 | 16` bit）。`addi`, ロード/ストア（64b `ld/sd`, 32b `lw/sw`, 16b `lh/sh`, 8b `lb/sb`）, 条件分岐（`beq/bne/blt/ble`）。<br/>・**A型**：`op | addr`（標準 `6 | 26` bit）。`j addr`, `jal addr`（**`R31 <- (pc) + 4; pc <- addr`**）。※ただし `jr rs` は **R型**！<br/>・**ビット幅公式**：`#op = log2(命令数)`、`#reg = log2(レジスタ数)`、残余フィールド `= 命令長 - 他の和`。<br/>・**シフト命令**：`sla`/`sll` は右端に `0` 挿入。**`sra`（算術右シフト）は左端に符号ビット（MSB）を複製挿入**、**`srl`（論理右シフト）は左端に常に `0` を挿入**。<br/>・**条件分岐先アドレス**：条件成立時は **`pc <- (pc) + 4 + dpl`**（`dpl` のまま加算）。',
        },
        {
          heading: '3. 7つのアドレシング方式・エンディアン・ゼロレジスタ（第8回）',
          body: '最終的に参照されるアドレスを**有効アドレス**という。直接（`opr`）、即値（定数そのまま＝メモリ参照不要で高速）、ベース相対（`(rs) + dpl`）、レジスタ（`(rs)`）、PC相対（`(pc) + 4 + dpl`）、間接（2段階メモリ参照：命令変更なしで対象変更可）、指標（`指標レジスタ + opr`：連続領域処理向き）の7種がある。<br/>・**エンディアン**：バイトアドレシングで32bit値 `1A 3B 44 C1` を $A_{00}\\sim A_{03}$ に置くとき、**ビッグエンディアン**は上位バイトから `1A, 3B, 44, C1`、**リトルエンディアン**は下位バイトから `C1, 44, 3B, 1A`。<br/>・**ゼロレジスタ `r0`（常に0）の応用**：レジスタ間移動は `addi r1, r2, 0`、32bit定数生成は `addi`（上位16）→ `sla 16` → `ori`（下位16）、**ビット反転**は `0` との同値演算 **`eq r1, r0, r1`** で行う。',
          svg: `
            <svg viewBox="0 0 640 230" class="diagram-svg" role="img" aria-label="R/I/A型命令フォーマットとビッグ・リトルエンディアン配置図">
              <defs>
                <pattern id="csGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="230" rx="10" fill="url(#csGrid2)" />

              <text x="178" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">32bit 命令フォーマット（標準: 命令64種・レジスタ32個）</text>

              <text x="24" y="59" fill="#f5e3bc" font-size="11" font-weight="600">R型</text>
              <rect x="52" y="42" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="59" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="133" y="59" text-anchor="middle" fill="#bae6fd" font-size="10">rs (5)</text>
              <rect x="160" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="183" y="59" text-anchor="middle" fill="#bae6fd" font-size="10">rt (5)</text>
              <rect x="210" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.22)" stroke="#bae6fd" stroke-width="1.2" />
              <text x="233" y="59" text-anchor="middle" fill="#ffffff" font-size="10">rd (5)</text>
              <rect x="260" y="42" width="76" height="26" rx="4" fill="rgba(148,163,184,0.12)" stroke="#94a3b8" stroke-width="1.2" />
              <text x="298" y="59" text-anchor="middle" fill="#cbd5e1" font-size="10">aux (11)</text>

              <text x="24" y="103" fill="#f5e3bc" font-size="11" font-weight="600">I型</text>
              <rect x="52" y="86" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="103" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="86" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="133" y="103" text-anchor="middle" fill="#bae6fd" font-size="10">rs (5)</text>
              <rect x="160" y="86" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="183" y="103" text-anchor="middle" fill="#bae6fd" font-size="10">rt (5)</text>
              <rect x="210" y="86" width="126" height="26" rx="4" fill="rgba(147,197,253,0.16)" stroke="#93c5fd" stroke-width="1.2" />
              <text x="273" y="103" text-anchor="middle" fill="#e0f2fe" font-size="10">imm / dpl (16)</text>

              <text x="24" y="147" fill="#f5e3bc" font-size="11" font-weight="600">A型</text>
              <rect x="52" y="130" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="147" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="130" width="226" height="26" rx="4" fill="rgba(153,246,228,0.14)" stroke="#99f6e4" stroke-width="1.2" />
              <text x="223" y="147" text-anchor="middle" fill="#ccfbf1" font-size="10">addr (26)</text>

              <text x="194" y="182" text-anchor="middle" fill="#94a3b8" font-size="10">注意：add r1, r2, r3 は機械語では rs(r2) | rt(r3) | rd(r1) の順</text>
              <text x="194" y="198" text-anchor="middle" fill="#f5e3bc" font-size="10">j, jal は A型（jalはR31にpc+4保存）／ jr rs は R型</text>

              <line x1="354" y1="20" x2="354" y2="210" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="498" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">エンディアン（データ 1A 3B 44 C1）</text>
              <text x="498" y="46" text-anchor="middle" fill="#94a3b8" font-size="10">MSB = 1A　／　LSB = C1（A₀₀が最小番地）</text>

              <g fill="#94a3b8" font-size="10" text-anchor="middle">
                <text x="422" y="72">A₀₀</text>
                <text x="472" y="72">A₀₁</text>
                <text x="522" y="72">A₀₂</text>
                <text x="572" y="72">A₀₃</text>
              </g>

              <text x="366" y="100" fill="#bae6fd" font-size="10.5" font-weight="600">Big</text>
              <g font-size="11.5" font-weight="600" text-anchor="middle">
                <rect x="400" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="422" y="100" fill="#ffffff">1A</text>
                <rect x="450" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" /><text x="472" y="100" fill="#e2e8f0">3B</text>
                <rect x="500" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" /><text x="522" y="100" fill="#e2e8f0">44</text>
                <rect x="550" y="82" width="44" height="28" rx="4" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" /><text x="572" y="100" fill="#f5e3bc">C1</text>
              </g>

              <text x="364" y="144" fill="#f5e3bc" font-size="10.5" font-weight="600">Little</text>
              <g font-size="11.5" font-weight="600" text-anchor="middle">
                <rect x="400" y="126" width="44" height="28" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" /><text x="422" y="144" fill="#ffffff">C1</text>
                <rect x="450" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" /><text x="472" y="144" fill="#e2e8f0">44</text>
                <rect x="500" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" /><text x="522" y="144" fill="#e2e8f0">3B</text>
                <rect x="550" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="572" y="144" fill="#bae6fd">1A</text>
              </g>

              <text x="498" y="182" text-anchor="middle" fill="#cbd5e1" font-size="10">Big：上位バイト(MSB)から若い番地へ格納</text>
              <text x="498" y="198" text-anchor="middle" fill="#f5e3bc" font-size="10">Little：下位バイト(LSB)から若い番地へ格納</text>
            </svg>
          `,
        },
        {
          heading: '4. サブルーチンとスタック（本講義のSP増減に超注意）および RISC vs CISC（第8回）',
          body: 'サブルーチン待避は、呼出し側が退避する**コーラセーブ方式**と、呼ばれた側が退避する**コーリセーブ方式**がある。データ待避に使う**スタック**は **LIFO**（Last In First Out）方式で、**本講義のスライドでは赤字で以下の通り上位番地へ積む定義**となっている：<br/>・**プッシュ（Push）**：`sw r1, 0(sp)` → **`addi sp, sp, 4`**（書込み後に `+4`）<br/>・**ポップ（Pop）**：**`subi sp, sp, 4`** → `lw r1, 0(sp)`（読出し前に `-4`）<br/>・**RISC vs CISC**：<br/>　- **RISC**（ARM, MIPS, RISC-V, PowerPC）：**ワイヤードロジック制御**・固定長命令・演算対象はレジスタのみ・メモリアクセスは **LOAD/STORE命令のみ**・パイプライン化が容易。<br/>　- **CISC**（Intel x86, AMD）：**マイクロプログラム制御**・可変長命令・メモリ直接演算可・ハード複雑・パイプライン化が難しい。',
        },
      ],
    },
    {
      id: 'unit-pipeline',
      chapter: 'CHAPTER 05 · 第9回（P.252–289）',
      category: 'explanation',
      title: '4段パイプライン処理（F・D・E・W）とハザード解消・分岐予測',
      summary:
        '本講義独自の4ステージ構成（F・D・E・W）と性能式、3種類のハザードと計算例（16/10クロック）、フォワーディングの適用範囲とDステージ例外、2ビット/2レベル分岐予測を徹底解説。',
      blocks: [
        {
          heading: '1. パイプラインの基本公式と4ステージ構成（F・D・E・W）',
          body: '$N$ 段・1ステージ時間 $T$ のパイプラインでも、**1命令単体の実行時間は $N \\times T$ のままで短くならない**。向上するのは単位時間あたり完了数である**スループット（$1/T$＝$N$ 倍）**であり、ハザードなしで $K$ 命令を実行する総時間は $(N + K - 1)T$ となる。もっとも遅いステージ時間 $T_{\\max}$ とパイプラインレジスタ（FF）遅延がボトルネックとなる。<br/>**本講義の4ステージモデル**（5段モデルと混同注意！）：<br/>・**F（命令フェッチ）**：命令メモリから命令読込み → **FDレジスタ**（IR含む）<br/>・**D（命令デコード）**：制御信号生成＋レジスタ読出し＋**`+4`加算＆データメモリアドレス加算（ベース＋変位）** → **DEレジスタ**（MAR含む）<br/>・**E（演算実行）**：ALU演算 **または データメモリの読書き** → **EWレジスタ**（フラグ含む）<br/>・**W（結果の格納）**：レジスタ書込み **および PC値の更新確定**',
        },
        {
          heading: '2. 3種類のハザードと解決策（フォワーディング・遅延分岐・命令スケジューリング）',
          body: '命令を毎クロック進められない状態を**ハザード**、止まる状態を**ストール**という。<br/>① **構造ハザード**：同一ハード資源の競合（例：`ld` のEステージと後続命令のFステージが単一メモリで衝突）→ **資源の多重化（命令メモリとデータメモリの分離）**で解決。<br/>② **データハザード（RAW依存）**：フォワーディング無しで5命令すべてが直前命令に依存すると各2クロックストールで計 **16クロック**（1つおき依存なら計 **10クロック**）。**フォワーディング**はEステージ結果を**直後と2つ後の命令のEステージへ直接転送**（データ/アドレスバッファ＋アドレス比較器）して解消する。ただし **`add r1, ...` の直後に `lw r4, dpl(r1)` が来る場合、アドレス加算がDステージにあるため間に合わず2クロックストール**する → コンパイラによるソフトウェア的手法である**命令スケジューリング**（依存命令どうしを離して配置。**構造ハザード解消への効果も大きい**）で解消する。<br/>③ **制御ハザード**：分岐命令でPC確定がWステージだと **3クロックストール**（無条件分岐 `j` をDステージ確定に早めると **1クロック** に削減）。**遅延分岐**（分岐有無によらず実行する共通命令を遅延スロットに充填）、ループ本体拡大による分岐生起間隔の拡大、**投機実行＋予測ミス時の `F, D, E` フラッシュ**で対処する。',
        },
        {
          heading: '3. 動的分岐予測（2ビット予測器 & 2レベル適応形予測器）',
          body: '静的予測には「命令アドレスが小さくなる方（後方分岐＝ループ）を分岐と予測」などがある。動的予測では **分岐履歴テーブル（BHT）** を用いる：<br/>・**2ビット飽和カウンタ（BHT）**：`00`/`01`＝予測「分岐せず(NT)」、`10`/`11`＝予測「分岐(T)」。講義スライドの遷移規則では **`01` の状態で1回分岐(T)すると直ちに `10` へ遷移し、`10` で1回非分岐(NT)すると直ちに `01` へ遷移する**（`00` や `11` にいるときだけ予測が裏返るのに2回かかる）。<br/>・**2レベル適応形予測器**：「分岐命令ごとの履歴」と「全分岐の過去2回分の大域分岐レジスタ（2bit：`00,01,10,11` で4つのBHTを選択）」の両方を使い、**平均90%を超える成功率**を達成する。',
          svg: `
            <svg viewBox="0 0 640 230" class="diagram-svg" role="img" aria-label="4段パイプライン(F-D-E-W)と2ビット飽和カウンタBHT状態遷移図">
              <defs>
                <pattern id="csGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="230" rx="10" fill="url(#csGrid3)" />

              <text x="154" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">4段パイプライン（F・D・E・W）と実行時間</text>
              <g font-size="10" fill="#94a3b8" text-anchor="middle">
                <text x="86" y="46">t1</text><text x="118" y="46">t2</text><text x="150" y="46">t3</text>
                <text x="182" y="46">t4</text><text x="214" y="46">t5</text><text x="246" y="46">t6</text><text x="278" y="46">t7</text>
              </g>
              <g font-size="10.5" font-weight="600" text-anchor="middle">
                <text x="38" y="72" fill="#cbd5e1">命令1</text>
                <rect x="72" y="56" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="86" y="71" fill="#ffffff">F</text>
                <rect x="104" y="56" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="118" y="71" fill="#ffffff">D</text>
                <rect x="136" y="56" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="150" y="71" fill="#f5e3bc">E</text>
                <rect x="168" y="56" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="182" y="71" fill="#dcfce7">W</text>

                <text x="38" y="104" fill="#cbd5e1">命令2</text>
                <rect x="104" y="88" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="118" y="103" fill="#ffffff">F</text>
                <rect x="136" y="88" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="150" y="103" fill="#ffffff">D</text>
                <rect x="168" y="88" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="182" y="103" fill="#f5e3bc">E</text>
                <rect x="200" y="88" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="214" y="103" fill="#dcfce7">W</text>

                <text x="38" y="136" fill="#cbd5e1">命令3</text>
                <rect x="136" y="120" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="150" y="135" fill="#ffffff">F</text>
                <rect x="168" y="120" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="182" y="135" fill="#ffffff">D</text>
                <rect x="200" y="120" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="214" y="135" fill="#f5e3bc">E</text>
                <rect x="232" y="120" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="246" y="135" fill="#dcfce7">W</text>

                <text x="38" y="168" fill="#cbd5e1">命令4</text>
                <rect x="168" y="152" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="182" y="167" fill="#ffffff">F</text>
                <rect x="200" y="152" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="214" y="167" fill="#ffffff">D</text>
                <rect x="232" y="152" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="246" y="167" fill="#f5e3bc">E</text>
                <rect x="264" y="152" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="278" y="167" fill="#dcfce7">W</text>
              </g>
              <text x="154" y="196" text-anchor="middle" fill="#94a3b8" font-size="10">D：レジスタ読出 &amp; メモリアドレス加算 ／ E：ALU or データメモリ</text>
              <text x="154" y="212" text-anchor="middle" fill="#f5e3bc" font-size="10">W：レジスタ書込 &amp; PC更新（総時間 = (N+K-1)T）</text>

              <line x1="312" y1="20" x2="312" y2="212" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="476" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">2ビット予測器（BHT）状態遷移</text>

              <g font-size="12" font-weight="600" text-anchor="middle">
                <circle cx="362" cy="116" r="22" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.5" />
                <text x="362" y="120" fill="#bae6fd">00</text>
                <circle cx="438" cy="116" r="22" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.5" />
                <text x="438" y="120" fill="#bae6fd">01</text>

                <circle cx="514" cy="116" r="22" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
                <text x="514" y="120" fill="#f5e3bc">10</text>
                <circle cx="590" cy="116" r="22" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
                <text x="590" y="120" fill="#f5e3bc">11</text>
              </g>

              <text x="400" y="160" text-anchor="middle" fill="#7dd3fc" font-size="10.5">予測：分岐せず (NT)</text>
              <text x="552" y="160" text-anchor="middle" fill="#f5e3bc" font-size="10.5">予測：分岐する (T)</text>

              <g stroke="#e5c88e" stroke-width="1.3" fill="none">
                <path d="M 380 100 Q 400 84 420 100" />
                <polygon points="422,102 415,100 419,95" fill="#e5c88e" stroke="none" />
                <path d="M 456 100 Q 476 84 496 100" />
                <polygon points="498,102 491,100 495,95" fill="#e5c88e" stroke="none" />
                <path d="M 532 100 Q 552 84 572 100" />
                <polygon points="574,102 567,100 571,95" fill="#e5c88e" stroke="none" />
              </g>
              <text x="476" y="76" text-anchor="middle" fill="#f5e3bc" font-size="10">T (分岐した)</text>

              <g stroke="#7dd3fc" stroke-width="1.3" fill="none">
                <path d="M 572 132 Q 552 146 532 132" />
                <polygon points="530,130 537,132 533,137" fill="#7dd3fc" stroke="none" />
                <path d="M 496 132 Q 476 146 456 132" />
                <polygon points="454,130 461,132 457,137" fill="#7dd3fc" stroke="none" />
                <path d="M 420 132 Q 400 146 380 132" />
                <polygon points="378,130 385,132 381,137" fill="#7dd3fc" stroke="none" />
              </g>
              <text x="476" y="188" text-anchor="middle" fill="#bae6fd" font-size="10">NT (分岐せず)：01→T1回で即10へ遷移する点に注意</text>
              <text x="476" y="208" text-anchor="middle" fill="#94a3b8" font-size="9.5">2レベル適応形：大域履歴(過去2回)で4つのBHTを選択 → 成功率90%超</text>
            </svg>
          `,
        },
      ],
    },
    {
      id: 'unit-cache-vm',
      chapter: 'CHAPTER 06 · 第10回〜第11回（P.290–351）',
      category: 'explanation',
      defaultOpen: true,
      title: 'キャッシュメモリと仮想記憶・TLB・メモリアクセス機構',
      summary:
        '空間的/時間的局所性と透過性、ライトスルー vs ライトバック、3種のマッピング（L = S × A）と性能式、ページング仮想記憶・ページフォールト・TLB、3種のキャッシュ参照方式と表8.1比較を詳説。',
      blocks: [
        {
          heading: '1. 記憶階層と2つの局所性・透過性、ライトスルー vs ライトバック（第10回）',
          body: 'LSI外部の主記憶は1クロック動作が困難なため、LSI内部に高速小容量の**キャッシュ**を置く記憶階層を構成する。これが機能する根拠はプログラムの2つの局所性にある：<br/>・**① 空間的局所性**：参照されたメモリ語の**近くの語**が引き続き参照される性質（→ **キャッシュライン／ブロック**単位でまとめてコピー）。<br/>・**② 時間的局所性**：参照されたメモリ語が**時間をおかずに再び**参照される性質。<br/>・**透過性**：プログラマが記憶階層を区別せず「1つのメモリだけがある」として記述でき、ハードウェアが自動で階層を制御する性質。<br/>・**命令キャッシュ**は書き換えが起きないため**書き戻し機構が不要**である一方、**データキャッシュ**のストア動作には以下の2方式がある：',
          table: {
            headers: ['比較項目', 'ライトスルー方式', 'ライトバック方式'],
            rows: [
              ['主記憶への書き込み', 'ストア命令の実行時（キャッシュと両方へ書込）', 'キャッシュライン追い出しの時のみ（ライン全体を書戻し）'],
              ['ストア命令の実行速度', '**ライトバッファ**（別途実装する高速メモリ）の速度', '**キャッシュの速度**（高速だが追出し頻発でボトルネック）'],
              ['ライン追出し時の書戻し', '不要', '必要（変更されたキャッシュラインを主記憶へ書戻す）'],
              ['ハードウェア実装', '単純', '複雑'],
            ],
          },
        },
        {
          heading: '2. キャッシュの3方式（L = S × A）・キャッシュミス3分類・性能式（第10回）',
          body: 'キャッシュ内の総ライン数を $L$、セット数を $S$、連想度（1セット内のライン数）を $A$ とすると **$L = S \\times A$** が成り立つ。<br/>**講義スライドの設計例**（32bitアドレス、容量 **32KB** $= 2^{15}\\text{ B}$、ラインサイズ **4語＝16B**［スライド表記の16bitは16B相当：オフセット **4bit** `bit 3..0`、うち語選択2bit］、総ライン数 $L = 2048 = 2^{11}$）：<br/>・**ダイレクトマップ形**（$A=1,\\, S=L$）：オフセット **4bit** ｜ インデックス **11bit**（`bit 14..4`）｜ タグ **17bit**（`bit 31..15`）。ハード規模・ゲート遅延は **◎** だが、同じインデックスへの**競合性ミスが多い（×）**。<br/>・**フルアソシアティブ形**（$A=L,\\, S=1$）：オフセット **4bit** ｜ インデックス **なし（0bit）** ｜ タグ **28bit**（`bit 31..4`）。任意の空きラインへ格納でき**競合性ミスがない（◎）**が、全タグ比較で回路大・遅延大（×）のため小規模キャッシュ向き。<br/>・**$A$ウェイ・セットアソシアティブ形**（2ウェイ $A=2,\\, S=1024$ の例）：オフセット **4bit** ｜ インデックス **10bit**（`bit 13..4`）｜ タグ **18bit**（`bit 31..14`）。ハード規模・遅延・ミス率のバランスが良く **2ウェイ・4ウェイ**が多用される。追出し選択にはランダムまたは **LRU（Least Recently Used：最も長く使われていないライン）**を用いる。<br/>・**キャッシュミス3分類**：①**初期参照ミス**（最初のアクセス）、②**競合性ミス**（同一インデックスへの衝突）、③**容量性ミス**（対象ライン数が容量超過）。ミス時は**パイプライン全体を停止**してライン交換後に再開する。<br/>・**キャッシュの性能式**（クロック速度 $C\\,[\\text{Hz}]$、総命令数 $N$、ロード/ストア命令割合 $r_{ls}$、キャッシュミス率 $r_{miss}$、ミスペナルティ $t_{mstall}$ クロック、理想スループット $1\\text{ 命令/クロック}$）：',
          formula:
            '$$T_p = T_{cpu} + T_{mstall} = N \\frac{1 + r_{ls} \\cdot r_{miss} \\cdot t_{mstall}}{C}$$',
        },
        {
          heading: '3. 仮想記憶（ページング方式）・ページフォールト・TLB（第11回）',
          body: '**仮想記憶（仮想メモリ）**は主記憶と二次記憶（HDD等）に透過性を持たせ、①**主記憶より大きなメモリ空間**があるものとしてプログラムを書け、②**複数プログラムが1つの物理記憶を安全に共有**（各プロセスが独立した仮想アドレス空間を保持）できるようにする技術である。<br/>・**ページとページテーブル**：空間を固定長の**ページ**（4KB〜16MB、表8.1では512〜8192B程度）に分割。二次記憶が低速なため**フルアソシアティブ形・ライトバック方式**を採る。**ページテーブルレジスタ**（プロセスごとに決定）が主記憶上のページテーブル先頭物理アドレスを指し、仮想ページアドレスをインデックスとして引く（**OSが管理しユーザプログラムからの書換え不可**）。<br/>・**ページフォールト**：エントリの**有効ビットが `0`**（主記憶にページ不在）のとき発生。CPU処理を中断し、非常に時間がかかるため**例外処理（OSの特権命令＝ソフトウェア介入）**によって二次記憶から空き物理ページへコピー（満杯ならページアウト後にページイン）し、有効ビットを `1` にする。<br/>・**TLB（Translation Lookaside Buffer）**：毎回主記憶上のページテーブルを引くと遅すぎてパイプラインが動かないため設ける**ページテーブル専用のフルアソシアティブ形キャッシュ**（タグの大きさ ＝ **仮想ページアドレスの大きさ**）。',
        },
        {
          heading: '4. キャッシュ＋TLBの3つのアクセス機構・エイリアス問題と表8.1比較（第11回）',
          body: '仮想アドレスからキャッシュデータを取得する構成には以下の3方式がある：<br/>・**〔1〕直列形物理アドレスキャッシュ**：先にTLBで物理アドレスを得てからキャッシュを引く。容量制限なし・エイリアスなしだが**遅い**。<br/>・**〔2〕並列形物理アドレスキャッシュ**：TLB参照と並行して、変換で変化しない**ページ内オフセットをキャッシュのインデックスとして同時アクセス**し、後でTLB物理ページアドレスとタグを照合する。**高速かつエイリアスなし**だが、インデックスがページ内オフセットに縛られるため**キャッシュサイズが限定される**（容量に問題なければ標準採用）。<br/>・**〔3〕仮想アドレスキャッシュ**：TLB変換前に仮想アドレスで直接キャッシュを引く。高速・容量制限なしだが、異なる仮想アドレスが同一物理アドレスを指す**エイリアス（別名）問題**（古いコピー読出し・データ不整合）が発生する。',
          table: {
            headers: ['比較項目（表8.1）', '仮想メモリ', 'キャッシュメモリ'],
            rows: [
              ['目的', '**主記憶領域の増大化（空間的）**', '**アクセスの高速化（時間的）**'],
              ['ブロックサイズ', '大きい：512 〜 8192 B 程度（**ページ**）', '小さい：4 〜 128 B 程度（**キャッシュライン**）'],
              ['主記憶との転送速度', '対象が補助記憶装置であるため **低速**', '対象がキャッシュメモリであるため **高速**'],
              ['制御方法', '**OS主体**（高速性をさほど重視しない）', '**ハードウェア主体**（高速性を重視）'],
            ],
          },
          svg: `
            <svg viewBox="0 0 640 225" class="diagram-svg" role="img" aria-label="32KBキャッシュのアドレス分割比較と並列形物理アドレスキャッシュ(TLB並列参照)の構成図">
              <defs>
                <pattern id="csGrid4" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="225" rx="10" fill="url(#csGrid4)" />

              <!-- Left: 32-bit Cache Address Split (32KB, 16B line) -->
              <text x="166" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">32KB・16Bラインの32bitアドレス分割 (L=2048)</text>

              <text x="18" y="58" fill="#cbd5e1" font-size="10">Direct</text>
              <rect x="64" y="42" width="122" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="125" y="58" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (17b)</text>
              <rect x="190" y="42" width="76" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="228" y="58" text-anchor="middle" fill="#bae6fd" font-size="9.8">Index (11b)</text>
              <rect x="270" y="42" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="58" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="18" y="96" fill="#cbd5e1" font-size="10">2-Way</text>
              <rect x="64" y="80" width="130" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="129" y="96" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (18b)</text>
              <rect x="198" y="80" width="68" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="232" y="96" text-anchor="middle" fill="#bae6fd" font-size="9.8">Index (10b)</text>
              <rect x="270" y="80" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="96" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="18" y="134" fill="#cbd5e1" font-size="10">Full</text>
              <rect x="64" y="118" width="202" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="165" y="134" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (28b) ※Indexなし</text>
              <rect x="270" y="118" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="134" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="166" y="170" text-anchor="middle" fill="#f5e3bc" font-size="10">L = S × A（A=1: Direct ／ A=L, S=1: Full）</text>
              <text x="166" y="190" text-anchor="middle" fill="#94a3b8" font-size="9.5">置換：ランダム または LRU（最も長く未使用のライン）</text>

              <line x1="332" y1="20" x2="332" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: Parallel Physically-Tagged Cache + TLB -->
              <text x="486" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">並列形物理アドレスキャッシュ（TLB並列参照）</text>

              <rect x="354" y="42" width="132" height="24" rx="4" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="420" y="58" text-anchor="middle" fill="#f5e3bc" font-size="10">仮想ページアドレス</text>
              <rect x="490" y="42" width="126" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="553" y="58" text-anchor="middle" fill="#bae6fd" font-size="10">ページ内オフセット</text>

              <line x1="420" y1="66" x2="420" y2="94" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="553" y1="66" x2="553" y2="94" stroke="#7dd3fc" stroke-width="1.3" />

              <rect x="366" y="94" width="108" height="32" rx="5" fill="rgba(229,200,142,0.14)" stroke="#e5c88e" />
              <text x="420" y="114" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">TLB (Full連想)</text>

              <rect x="496" y="94" width="114" height="32" rx="5" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" />
              <text x="553" y="114" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-weight="600">キャッシュ探索</text>

              <line x1="420" y1="126" x2="486" y2="152" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="553" y1="126" x2="486" y2="152" stroke="#7dd3fc" stroke-width="1.3" />

              <rect x="424" y="150" width="124" height="26" rx="13" fill="rgba(134,239,172,0.16)" stroke="#86efac" />
              <text x="486" y="167" text-anchor="middle" fill="#dcfce7" font-size="10.5" font-weight="600">物理タグ照合 → 語出力</text>

              <text x="486" y="196" text-anchor="middle" fill="#94a3b8" font-size="9.5">利点：高速＆エイリアスなし ／ 欠点：容量がページサイズに制限</text>
            </svg>
          `,
        },
      ],
    },
    {
      id: 'unit-ilp-ooo',
      chapter: 'CHAPTER 07 · 第12回〜第13回（P.352–412）',
      category: 'explanation',
      defaultOpen: true,
      title: '命令レベル並列処理（VLIW・スーパスカラ）とアウトオブオーダ処理',
      summary:
        '並列度Pの資源要件（3Pポート・P²配線）、VLIW vs スーパスカラ、3つの静的最適化、3種のデータ依存（RAW/WAR/WAW）とレジスタリネーミング（ROB）、性能式とMIPSを整理。',
      blocks: [
        {
          heading: '1. 並列度 P のパイプライン要件と VLIW vs スーパスカラ（第12回）',
          body: '$N$ 段パイプライン（理論 $N$ 倍）に加え、複数演算器で $P$ 命令を同時処理すると理論スループットは **$P$ 倍**になる。並列度 $P$ のハードウェア要件は：<br/>① 命令キャッシュのバス幅・パイプラインレジスタ・デコーダ・演算フラグは **$P$ に比例**して増加。<br/>② **レジスタファイルのポート数**：読出し用 **$2P$** ＋ 書込み用 **$P$** ＝ **合計 $3P$ ポート**が必要。<br/>③ **フォワーディング機構**：全出力を全入力へ転送するためデータ線とマルチプレクサが **$P \\times P = P^2$** に増大し遅延要因となる。<br/>④ 同時実行命令間の依存チェック（およびデータキャッシュ1ポート時のロード/ストア同時実行不可＝構造ハザード制御）が必要。',
          table: {
            headers: ['比較項目', 'VLIW', 'スーパスカラ'],
            rows: [
              ['基本構成', '並列実行する複数演算を**1つの長大命令語（100bit以上、IRは1つ）**に格納', 'RISCと同じ逐次形機械語から**プリデコード**で依存のない複数命令を発行'],
              ['ハザード検出・並列化', '**静的（コンパイラ**／機械語プログラマが事前解決）', '**動的（ハードウェア**が実行時にプリデコードで検出）'],
              ['透過性・互換性', '**×（なし）**：演算器構成が命令形式に直結し固定化', '**○（維持される）**：従来の機械語プログラムがそのまま動く'],
              ['ハードウェア・制御遅延', '簡単 ／ 制御遅延 **小**（高クロック化に有利）', '複雑 ／ 制御遅延 **大**'],
              ['命令フィールドの無駄', '**有**（並列化できない空き領域が発生 → メモリ上で圧縮し解凍）', '**無**'],
            ],
          },
        },
        {
          heading: '2. コンパイラによる3つの静的最適化手法（第12回）',
          body: '・**ループアンローリング**：小さなループを複数周（例：4周）まとめて1つのループに展開し、**分岐命令の削減（4個→1個）とデータハザード解消**を行う手法（講義例：4周で16クロック→8クロックに半減）。<br/>・**ソフトウェアパイプライニング**：**ループ反復（イテレーション）をまたいで命令を移動**し（例：1回のループ内に「次周用のロード」「今周の加算」「前周結果のストア」を配置）、依存命令どうしの距離を離して並列度を高める技術。<br/>・**トレーススケジューリング**：ある分岐直後から次の分岐までの命令列を**基本ブロック**、その依存グラフを**制御フローグラフ**と呼ぶ。①実行履歴等から**最も実行確率の高い分岐パスの基本ブロック群を統合して「トレース」**を作り、②**分岐命令を超えた命令移動**を含むスケジューリングを施し、③トレース外へ分岐した際の不都合を補正するコード（**ブックキーピング**）を分岐先入口に挿入する。',
        },
        {
          heading: '3. アウトオブオーダ処理・3種のデータ依存・命令ウィンドウ（第13回）',
          body: 'プログラムの意味を変えない範囲で実行時に命令の順番を動的に入れ替える処理を**アウトオブオーダ（OoO）処理**（動的スケジューリング）、入れ替えない処理を**インオーダ処理**という（Eステージ投入順を変える**OoO実行**と、レジスタ格納順を変える**OoO終了/完了**があり、講義例6.1では In/In 11クロック → In/OoO 10 → OoO/In 9 → OoO/OoO 8クロックへ短縮）。<br/>OoO処理では以下の**3種のデータ依存**が問題となる：<br/>① **フロー依存（RAW: Read After Write）**：命令Aが書いた値を後続Bが読む**真の依存関係**（フォワーディングと待ち合わせが必須）。<br/>② **逆依存（WAR: Write After Read）**：命令Aが読んだレジスタに後続Bが書き込む依存（レジスタ数不足が原因）。<br/>③ **出力依存（WAW: Write After Write）**：命令Aが書いたレジスタに後続Bが再度書き込む依存（レジスタ数不足が原因）。<br/>デコード済み命令を蓄え、依存と資源競合が解消した命令から発行するバッファを**命令ウィンドウ**と呼び、**集中形**（メモリ少・回路複雑で遅延大）と、各演算器ごとに置く**分散形（リザベーションステーション）**（高速動作可能・全体の回路規模大）がある。',
        },
        {
          heading: '4. レジスタリネーミング（マッピングテーブル・ROB）とプロセッサ性能指数（第13回）',
          body: '**逆依存（WAR）と出力依存（WAW）はレジスタリネーミングで完全に解消でき、ハザードはRAWだけになる**。静的リネーミングは命令フィールドのレジスタ数上限（5bit=32個等）や互換性喪失の問題があるため、ハードウェアで動的に行う（**エントリ作成まではインオーダ処理**）：<br/>・**（1）マッピングテーブル方式**：命令中の**論理レジスタ**（少数の名前）を実装上の多数の**物理レジスタ**へ対応付ける。ハード機構は簡単だが**パイプラインステージが1段増える**。<br/>・**（2）リオーダバッファ（ROB）方式**：フェッチ順にROBエントリ（書込先レジスタ番号＋値または `wait` タグ）を確保し、**エントリ番号をレジスタ番号の代わりに使う**ことで WAR/WAW を解消する。さらに順不同で完了した命令の結果を、**リタイア（コミット）時に元のプログラム順序通りにROBからレジスタファイルへ移すことで、例外や実行順の乱れを回復**する（パイプライン段数は少ないが機構が複雑）。<br/>・**プロセッサの性能式と性能指数**：性能は実行時間の逆数であり、**MIPS（Mega Instructions Per Second）**は1秒間に実行される命令数を**百万（$10^6$）単位**で表す指標である（平均命令実行時間と対で用いる）。',
          formula:
            '$$\\text{プロセッサの性能} = (\\text{クロックあたりの平均実行命令数}) \\times (\\text{クロック周波数})$$',
          svg: `
            <svg viewBox="0 0 640 225" class="diagram-svg" role="img" aria-label="3種のデータ依存(RAW/WAR/WAW)と分散形リザベーションステーション＋リオーダバッファ(ROB)構成図">
              <defs>
                <pattern id="csGrid5" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="225" rx="10" fill="url(#csGrid5)" />

              <!-- Left: 3 Data Dependencies -->
              <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">3種のデータ依存とリネーミング効果</text>

              <rect x="22" y="42" width="256" height="44" rx="6" fill="rgba(248,113,113,0.12)" stroke="#f87171" />
              <text x="34" y="60" fill="#fca5a5" font-size="10.5" font-weight="600">① フロー依存 (RAW) ＝ 真の依存</text>
              <text x="34" y="76" fill="#cbd5e1" font-size="9.5">Aが書込 → Bが読出：リネーミングでも残る（待ち合わせ）</text>

              <rect x="22" y="96" width="256" height="44" rx="6" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" />
              <text x="34" y="114" fill="#bae6fd" font-size="10.5" font-weight="600">② 逆依存 (WAR)：Aが読出 → Bが書込</text>
              <text x="34" y="130" fill="#86efac" font-size="9.5">レジスタ不足が原因 → リネーミングで完全解消！</text>

              <rect x="22" y="150" width="256" height="44" rx="6" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" />
              <text x="34" y="168" fill="#bae6fd" font-size="10.5" font-weight="600">③ 出力依存 (WAW)：Aが書込 → Bが書込</text>
              <text x="34" y="184" fill="#86efac" font-size="9.5">レジスタ不足が原因 → リネーミングで完全解消！</text>

              <line x1="298" y1="20" x2="298" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: OoO Pipeline with Reservation Stations & ROB -->
              <text x="468" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">分散形ウィンドウ＋リオーダバッファ（ROB）</text>

              <rect x="330" y="42" width="136" height="28" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="398" y="60" text-anchor="middle" fill="#ffffff" font-size="10">フェッチ &amp; デコード (In-Order)</text>

              <rect x="492" y="42" width="126" height="72" rx="6" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="555" y="62" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">ROB (順序保持)</text>
              <text x="555" y="79" text-anchor="middle" fill="#cbd5e1" font-size="9">エントリ番号でリネーム</text>
              <text x="555" y="94" text-anchor="middle" fill="#cbd5e1" font-size="9">リタイア時に元の順番で</text>
              <text x="555" y="107" text-anchor="middle" fill="#fde68a" font-size="9">レジスタファイルへ反映</text>

              <line x1="466" y1="56" x2="492" y2="56" stroke="#e5c88e" stroke-width="1.2" />
              <line x1="398" y1="70" x2="398" y2="92" stroke="#7dd3fc" stroke-width="1.2" />

              <rect x="316" y="92" width="164" height="36" rx="5" fill="rgba(147,197,253,0.14)" stroke="#93c5fd" />
              <text x="398" y="108" text-anchor="middle" fill="#e0f2fe" font-size="9.8" font-weight="600">リザベーションステーション</text>
              <text x="398" y="121" text-anchor="middle" fill="#94a3b8" font-size="8.8">オペランド揃い次第 OoO 発行</text>

              <line x1="398" y1="128" x2="398" y2="148" stroke="#93c5fd" stroke-width="1.2" />

              <g font-size="9.5" text-anchor="middle" font-weight="600">
                <rect x="316" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="341" y="164" fill="#ccfbf1">ALU</text>
                <rect x="373" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="398" y="164" fill="#ccfbf1">MUL</text>
                <rect x="430" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="455" y="164" fill="#ccfbf1">LD/ST</text>
              </g>
              <path d="M 480 160 L 555 160 L 555 114" fill="none" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="3 2" />
              <text x="470" y="196" text-anchor="middle" fill="#94a3b8" font-size="9.5">完了は順不同（OoO）→ ROBコミットでプログラム順序・例外整合性を回復</text>
            </svg>
          `,
        },
      ],
    },
    {
      id: 'unit-io-exception',
      chapter: 'CHAPTER 08 · 第14回（P.413–444）',
      category: 'explanation',
      defaultOpen: true,
      title: '入出力と周辺機器・磁気ディスク計算・DMA・例外処理',
      summary:
        '周辺装置分類とTN型液晶のシャッター原理、ハードディスクの構造・容量計算・アクセス時間計算、バスとポーリング/割込み、アービタ vs デイジーチェイン、DMA転送、例外処理とマスクレジスタを詳説。',
      blocks: [
        {
          heading: '1. 周辺装置の分類とTN型液晶ディスプレイの原理（第14回）',
          body: '周辺装置は対人間（入力：キーボード＝文字・マウス＝移動距離、出力：ディスプレイ＝静止画/動画・プリンタ＝記号/静止画）と対機械（入出力：DVD-RAM・磁気ディスク・LAN）に分類される。<br/>・**TN型液晶ディスプレイの動作原理**：配向膜の微細な溝によって液晶分子が**90度ねじれて配列**した層を、**偏光方向を直交させた2枚の偏光フィルター**で挟む。<br/>　- **電圧OFF**：入射光が液晶分子の隙間に沿って90度ねじれて進むため、下の偏光フィルターを**通過できる（明）**。<br/>　- **電圧ON**：液晶分子が電界に沿って**垂直に直立してねじれが取れる**ため、光がそのまま直進して下の偏光フィルターで**遮断される（暗／黒）**。つまり電圧を引き金に液晶が**光のシャッター**として機能する。',
        },
        {
          heading: '2. ハードディスク（HDD）の構造・容量計算・アクセス時間計算（第14回）',
          body: '磁性体ディスクを磁気ヘッドの電流磁界で磁化して記録し、電磁誘導で再生する。<br/>・**トラック**：同心円状の記録領域（外周のトラック0から内側へ番号付け）。<br/>・**シリンダ**：複数記録面のアクセスアームが同時に指す**同一半径のトラックの集合**（ヘッド移動なしで同時アクセス可能）。<br/>・**セクタとクラスタ**：トラックを放射状に等分した単位が**セクタ**（外周ほど分割数を増やして高密度化する改良が**ゾーンビット記録方式**）。読み書きはセクタまたは複数セクタをまとめた**クラスタ**単位で行い、余り領域に他データは書けない。書込み・消去の反復で空きセクタが断片化し速度低下する現象を**フラグメンテーション**、連続領域へ再整理する作業を**デフラグ**と呼ぶ。<br/>・**記憶容量公式**（講義例：$256\\text{ B/セクタ} \\times 40\\text{ セクタ/トラック} \\times 19\\text{ トラック/シリンダ} \\times 400\\text{ シリンダ} = 77,824,000\\text{ B}$）。<br/>・**アクセス時間公式**（講義例：シーク $20\\text{ ms}$、$20,000\\text{ B/トラック}$、$3,000\\text{ rpm} = 50\\text{ 回/秒} \\Rightarrow 1\\text{回転 }20\\text{ ms}$ で $4,000\\text{ B}$ 読取り）：<br/>　① **シーク時間**（ヘッド移動）$= 20\\text{ ms}$ ＋ ② **サーチ時間**（平均回転待ち＝**0.5回転分** $= 10\\text{ ms}$）＋ ③ **データ伝送時間**（$4,000 / (20,000/20) = 4\\text{ ms}$）$= \\mathbf{34\\text{ ms}}$（＋オーバーヘッド時間）。',
          formula:
            '$$T_{\\text{access}} = T_{\\text{seek}} + \\underbrace{\\frac{0.5}{R / 60}}_{\\text{平均サーチ時間（半回転）}} + \\underbrace{\\frac{\\text{読取バイト数}}{\\text{1トラック容量} \\times (R / 60)}}_{\\text{データ伝送時間}}$$',
        },
        {
          heading: '3. バス・ポーリング vs 割込み・割込み調停・DMA（Direct Memory Access）',
          body: 'CPUと周辺装置は共有信号線である**バス**（**複数回路の同時出力は不可**）で結ばれ、**CPUクロックとは非同期**に通信する（最速はCPU–主記憶、次いでCPU–画像処理回路）。<br/>・**ポーリング**（CPUが定期的に順番に見回る：実装簡単・前後処理軽い／即時対応不可・無駄時間大）vs **割込み**（周辺装置が割込み信号で例外要求：無駄時間なし／ハード複雑・前後処理重い）。<br/>・**割込みの調停**：①**アービタ（調停器）方式**は同一優先度内を**ランダムアービタ**（乱数）で選び、異なる優先度間を**プライオリティエンコーダ**で優先度順に選択する。②**デイジーチェイン方式**はアービタを使わず要求線をワイヤードOR接続し、**割込み許可信号をCPUに近い装置から直列に順送り**する（要求中の装置が権利を獲得し下流への許可信号をオフにするため、上流装置が独占する場合がある）。<br/>・**データ転送3方式**：①入出力専用命令、②**メモリマップドI/O**（周辺装置にメモリアドレスを割当てロード/ストア命令でアクセス：①②はどちらもCPU介入）、③**DMA（Direct Memory Access）**（CPUを介さず専用ハード **DMAC** が主記憶⇔周辺装置間を直接転送）。<br/>・**DMAの手順**：①CPUがDMACの**MAR（開始アドレス）**と**カウンタC（転送量）**を設定し指示 → ②CPUはバスを手放しDMACがバス主導権を握って主記憶へ書込み、**1回ごとに `MAR` を `+1`、`C` を `-1`** → ③**`C = 0`** で転送を終了しバスの制御をCPUへ返す（汎用プロセッサで実現したものを入出力プロセッサ／チャネルプロセッサと呼ぶ）。',
          svg: `
            <svg viewBox="0 0 640 215" class="diagram-svg" role="img" aria-label="デイジーチェイン割込み調停とDMAC(MAR・カウンタC)によるDMA直接転送の動作図">
              <defs>
                <pattern id="csGrid6" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="215" rx="10" fill="url(#csGrid6)" />

              <!-- Left: Daisy Chain vs Arbiter -->
              <text x="158" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">割込み調停：デイジーチェイン方式</text>

              <rect x="20" y="64" width="56" height="44" rx="6" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="48" y="90" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">CPU</text>

              <rect x="104" y="64" width="60" height="44" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="134" y="84" text-anchor="middle" fill="#ffffff" font-size="9.5">装置1</text>
              <text x="134" y="98" text-anchor="middle" fill="#99f6e4" font-size="8.5">(高優先)</text>

              <rect x="184" y="64" width="60" height="44" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="214" y="84" text-anchor="middle" fill="#ffffff" font-size="9.5">装置2</text>
              <text x="214" y="98" text-anchor="middle" fill="#f5e3bc" font-size="8.5">要求中→獲得</text>

              <rect x="258" y="64" width="52" height="44" rx="5" fill="rgba(148,163,184,0.12)" stroke="#64748b" />
              <text x="284" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">装置3</text>
              <text x="284" y="98" text-anchor="middle" fill="#fca5a5" font-size="8.5">許可OFF</text>

              <!-- Grant line (serial) -->
              <line x1="76" y1="76" x2="104" y2="76" stroke="#86efac" stroke-width="1.5" />
              <line x1="164" y1="76" x2="184" y2="76" stroke="#86efac" stroke-width="1.5" />
              <line x1="244" y1="76" x2="258" y2="76" stroke="#f87171" stroke-width="1.5" stroke-dasharray="3 2" />
              <text x="158" y="52" text-anchor="middle" fill="#86efac" font-size="9.5">割込み許可信号：CPUに近い順へ直列伝達 →</text>

              <!-- Wired-OR request line -->
              <line x1="76" y1="130" x2="284" y2="130" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="134" y1="108" x2="134" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="214" y1="108" x2="214" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="284" y1="108" x2="284" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="76" y1="130" x2="54" y2="108" stroke="#e5c88e" stroke-width="1.3" />
              <text x="166" y="147" text-anchor="middle" fill="#f5e3bc" font-size="9.5">← 割込み要求線（ワイヤードOR接続）</text>
              <text x="160" y="182" text-anchor="middle" fill="#94a3b8" font-size="9.2">※アービタ方式：同優先度＝ランダムアービタ</text>
              <text x="160" y="197" text-anchor="middle" fill="#94a3b8" font-size="9.2">異優先度＝プライオリティエンコーダで選択</text>

              <line x1="322" y1="20" x2="322" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: DMA Controller -->
              <text x="480" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">DMA（Direct Memory Access）転送機構</text>

              <rect x="342" y="48" width="76" height="40" rx="6" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" />
              <text x="380" y="66" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="600">CPU</text>
              <text x="380" y="80" text-anchor="middle" fill="#94a3b8" font-size="8.5">②バス開放</text>

              <rect x="436" y="44" width="182" height="58" rx="6" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="527" y="61" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">DMAC（DMAコントローラ）</text>
              <rect x="446" y="69" width="80" height="24" rx="4" fill="rgba(2,5,14,0.65)" stroke="#7dd3fc" />
              <text x="486" y="85" text-anchor="middle" fill="#bae6fd" font-size="9.2">MAR (+1/語)</text>
              <rect x="532" y="69" width="76" height="24" rx="4" fill="rgba(2,5,14,0.65)" stroke="#99f6e4" />
              <text x="570" y="85" text-anchor="middle" fill="#ccfbf1" font-size="9.2">C (-1/語→0)</text>

              <line x1="418" y1="64" x2="436" y2="64" stroke="#e5c88e" stroke-width="1.3" />

              <rect x="352" y="132" width="106" height="38" rx="6" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="405" y="155" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">主記憶 (DRAM)</text>

              <rect x="504" y="132" width="110" height="38" rx="6" fill="rgba(153,246,228,0.14)" stroke="#99f6e4" />
              <text x="559" y="155" text-anchor="middle" fill="#ccfbf1" font-size="10" font-weight="600">周辺装置バッファ</text>

              <line x1="458" y1="151" x2="504" y2="151" stroke="#86efac" stroke-width="2" />
              <line x1="527" y1="102" x2="481" y2="151" stroke="#e5c88e" stroke-width="1.3" stroke-dasharray="3 2" />
              <text x="482" y="192" text-anchor="middle" fill="#f5e3bc" font-size="9.5">①CPUがMAR・C初期設定 → ②DMACが直接転送 → ③C=0でバス返却</text>
            </svg>
          `,
        },
        {
          heading: '4. 例外処理の3分類・手順・マスクレジスタと割込みベクタ（第14回）',
          body: '通常のプログラムにはない処理が必要な状態を**例外**という。処理手順は以下の4段階：<br/>① **受付判定**：**マスクレジスタ**（各ビットが優先度に対応し、**`1` のときは受け付けない**。カーネルのみ**特権命令**で設定可能）を確認し、複数要因が重なった場合は**最も高い優先度の要因を1つ選択**する。<br/>② **状態の退避**：実行中プログラムの**データレジスタ・PC・状態レジスタ**などを主記憶の適切な場所へ退避する。<br/>③ **カーネル起動**：状態レジスタの要因や**割込みベクタ**（例外処理ルーチンの先頭番地）に基づき、OSの中核である**カーネルプログラム**を起動して要因別の処理を実行する。<br/>④ **復帰**：処理完了後、必要に応じてPC等を復帰し元のプログラム実行へ戻る。',
          table: {
            headers: ['例外の分類（表7.2）', '主な発生要因', 'カーネルによる処理内容'],
            rows: [
              ['ハードウェアエラー', '電源エラー、バスエラー', 'プログラムの終了'],
              ['命令実行による例外', 'オーバフロー、アドレスエラー、メモリ保護違反 ／ **ページフォルト** ／ **TLBミス** ／ 未定義命令 ／ **システムコール（トラップ）**', '終了等 ／ **ページスワップ** ／ **TLBエントリ読込** ／ 専用ルーチン ／ **カーネルプログラム実行**'],
              ['プログラム外割込み', '**入出力要求** ／ **タイマ割込み**', 'データ転送後に復帰 ／ **プロセススイッチ**など'],
            ],
          },
        },
      ],
    },
  ],

  // 4択問題演習（授業資料 第1回〜第14回に基づく全32問）
  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL',
    heading: '4択問題演習（全14回スライド完全対応・全32問）',
    lead: '第1回〜第14回（全444スライド）の定義・計算式・比較表・赤字強調ポイントから作成した4択問題です。選択肢をクリックすると即座に正誤判定と詳しい解説が表示されます（例題集は準備でき次第追加予定）。',
    items: [
      // --- Category 1: structure (Q01 - Q04) ---
      {
        id: 'cs-q01',
        no: 'Q01',
        category: 'structure',
        categoryLabel: '構造・歴史・半導体',
        lecture: '第1回',
        tag: '定義確認',
        question: '命令セットアーキテクチャ（ISA）とマイクロアーキテクチャ、および半導体分業に関する記述として**正しいもの**はどれか。',
        options: [
          'ISAは具体的な内部ハードウェア構造そのものを指し、マイクロアーキテクチャはソフトウェアから見た命令仕様を指す。',
          'AppleやNVIDIA、ソシオネクストは製造工場を持たずに独自設計に特化する「ファブレス」企業に分類される。',
          'スーパーコンピュータ「富岳」に搭載されたA64FXは、Intel x86アーキテクチャをベースに設計されている。',
          'GPGPUとは、CPUとGPUを1つの半導体チップ上に統合したSoCを指す用語である。',
        ],
        answer: 1,
        explanation:
          'Apple・NVIDIA・ソシオネクストはファブレス企業です（ArmはIPベンダー、TSMCやRapidusはファウンドリ）。ISA＝「プロセッサの働き（仕様）」・マイクロアーキテクチャ＝「具体的ハードウェア構造」でAは逆。「富岳」のA64FXはARMベースであり、GPGPUはGPUを汎用計算（深層学習など）に最適化した技術です。',
      },
      {
        id: 'cs-q02',
        no: 'Q02',
        category: 'structure',
        categoryLabel: '構造・歴史・半導体',
        lecture: '第2回',
        tag: 'ひっかけ注意',
        question: '初期の電子式コンピュータ（ABC・ENIAC・EDVAC・FUJIC）に関する説明として**最も適切なもの**はどれか。',
        options: [
          'ENIACは世界初の電子式汎用コンピュータであり、当初からプログラム内蔵式として動作した。',
          'ABCは2進法を採用しメモリと演算機能を分離した最初期の電子計算機だが、プログラム内蔵式の汎用機ではなかった。',
          'FUJICは日本で最初に開発されたトランジスタ式コンピュータであり、数値制御工作機械の制御に使われた。',
          'EDVACは第3世代（IC/LSI）素子を用いて設計された世界初のプログラム内蔵式コンピュータである。',
        ],
        answer: 1,
        explanation:
          'ABCは2進法・コンデンサメモリ分離を備えた最初期の電子計算機ですが、連立一次方程式専用の非汎用機かつプログラム内蔵式ではありません。ENIACは世界初の電子式「汎用」機ですがプログラム内蔵式ではなく配線繋ぎ変えが必要でした。FUJIC（1956）は日本初の電子式（真空管式）コンピュータでレンズ設計用、EDVACも第1世代（真空管）です。',
      },
      {
        id: 'cs-q03',
        no: 'Q03',
        category: 'structure',
        categoryLabel: '構造・歴史・半導体',
        lecture: '第2回',
        tag: '重要概念',
        question: 'CPU内部の構成要素およびデコーダの定義に関する組み合わせとして**正しいもの**はどれか。',
        options: [
          'プログラムカウンタ（PC）：主記憶から取り出した命令コードとオペランドそのものを一時記憶するレジスタ',
          '命令レジスタ（IR）：次に実行すべき命令が格納されているメモリの番地を保持するレジスタ',
          'デコーダ（DEC）：$n$ ビットの入力信号を $2^n$ 本の一意の出力に変換し、制御信号を生成する組み合わせ論理回路',
          'フラグレジスタ（FR）：入力装置から送られたデータを演算装置へ直接中継するための専用バス制御レジスタ',
        ],
        answer: 2,
        explanation:
          'デコーダは $n$ ビット入力を $2^n$ の一意の出力に変換する組み合わせ論理回路です。選択肢Aは命令レジスタ（IR）の説明、Bはプログラムカウンタ（PC）の説明で役割が逆になっています。またFRはALUの演算結果によるCPU状態（ゼロ・負・桁上がり等）を保持するステータスレジスタです。',
      },
      {
        id: 'cs-q04',
        no: 'Q04',
        category: 'structure',
        categoryLabel: '構造・歴史・半導体',
        lecture: '第2回',
        tag: '赤字重要',
        question: 'フォン・ノイマンのボトルネックとハーバードアーキテクチャに関する説明として**誤っているもの**はどれか。',
        options: [
          'フォン・ノイマンのボトルネックは、単一メモリ上の命令とデータが同一のデータバスで競合し速度が制限される問題である。',
          'ハーバードアーキテクチャは命令メモリとデータメモリ（およびバス）を分離し、命令取出しとデータアクセスを並列化する。',
          'ハーバードアーキテクチャは広義にはノイマン型コンピュータには分類されず、全く別の非ノイマン型体系である。',
          '現代の多くのプロセッサは、メインメモリを単一にしつつCPU内部のキャッシュを命令用とデータ用に分離して高速化している。',
        ],
        answer: 2,
        explanation:
          '講義スライド（P.71）に明記されている通り、ハーバードアーキテクチャはプログラム内蔵・逐次処理などの基本特徴を備えているため、**広義にはノイマン型コンピュータに分類されます**。現代CPUがL1命令キャッシュとL1データキャッシュを分離している点も正しい記述です。',
      },

      // --- Category 2: data (Q05 - Q08) ---
      {
        id: 'cs-q05',
        no: 'Q05',
        category: 'data',
        categoryLabel: '数値表現・IEEE754・誤差',
        lecture: '第3回',
        tag: '計算',
        question: '10進数 $21.625_{(10)}$ を2進数に変換し、さらに「符号付き8ビット・2の補数表現」における `-1` を2進数で表した組み合わせとして**正しいもの**はどれか。',
        options: [
          '$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `11111111`',
          '$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `10000001`',
          '$21.625_{(10)} = 10110.011_{(2)}$、8ビット2の補数の `-1` = `11111111`',
          '$21.625_{(10)} = 10101.011_{(2)}$、8ビット2の補数の `-1` = `11111110`',
        ],
        answer: 0,
        explanation:
          '$21 = 16 + 4 + 1 = 10101_{(2)}$、小数部 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = 0.101_{(2)}$ です。また8bitの `+1`（`00000001`）を全ビット反転して `1` を足すと `11111110 + 1 = 11111111` になります（`10000001` は絶対値表現の `-1`、`11111110` は1の補数の `-1`）。',
      },
      {
        id: 'cs-q06',
        no: 'Q06',
        category: 'data',
        categoryLabel: '数値表現・IEEE754・誤差',
        lecture: '第3回',
        tag: 'ひっかけ注意',
        question: '8ビット2の補数表現とオーバーフローに関する記述として**正しいもの**はどれか。',
        options: [
          '8ビット2の補数表現では `+0` と `-0` の2つのゼロが存在し、表現範囲は $-127 \\sim +127$ である。',
          'ビット列 `10000000` は 10進数で $-127$ を表し、`+128` は8ビット2の補数で表せる最大値である。',
          '2の補数加算では、異符号の2数を加算したときに最上位ビットからの桁上がりが発生するとオーバーフローになる。',
          '2の補数加算では最上位からの桁上がりは無視し、同じ符号の数を加えて結果の符号ビットが変化したときにオーバーフローとなる。',
        ],
        answer: 3,
        explanation:
          '8bit 2の補数表現はゼロが `00000000` の1通りのみで、範囲は $-128 \\sim +127$（`10000000` $= -128$）です。加算時はMSBからのキャリーアウトを無視し、**同符号同士を加えて結果の符号ビット（MSB）が反転したとき**にのみオーバーフローが発生します（異符号加算ではオーバーフローしません）。',
      },
      {
        id: 'cs-q07',
        no: 'Q07',
        category: 'data',
        categoryLabel: '数値表現・IEEE754・誤差',
        lecture: '第3回',
        tag: '規格詳細',
        question: 'IEEE 754 単精度浮動小数点（32ビット）規格に関する記述として**誤っているもの**はどれか。',
        options: [
          '符号部 1ビット、指数部 8ビット（バイアス 127）、仮数部 23ビットで構成され、10進有効桁数は約7桁である。',
          '指数部が `0`（`00000000`）の非正規化数では、値式は $(-1)^{\\text{sign}} \\times 2^{-127} \\times (1.0 + \\text{frac})$ で計算される。',
          '指数部が `255`（`11111111`）かつ仮数部がすべて `0` のとき、符号に応じて $+\\infty$ または $-\\infty$ を表す。',
          '指数部が `255`（`11111111`）かつ仮数部が `0` でないとき、非数（NaN）を表す。',
        ],
        answer: 1,
        explanation:
          '重要な規約として、指数部 `exp = 0` の非正規化数では指数は $-127$ ではなく **`-126`** となり、隠れビット `1.0` も外れて **`(0.0 + frac)`** で計算されます（よって $(-1)^{\\text{sign}} \\times 2^{-126} \\times (0.0 + \\text{frac})$）。これにより `0` 周辺へ滑らかに接続できます。',
      },
      {
        id: 'cs-q08',
        no: 'Q08',
        category: 'data',
        categoryLabel: '数値表現・IEEE754・誤差',
        lecture: '第3回',
        tag: '定義区別',
        question: '数値計算における誤差の名称と原因の組み合わせとして**正しいもの**はどれか。',
        options: [
          '情報落ち：値がほぼ等しい2つの数の減算を行い、上位の有効数字が打ち消し合って有効桁数が急減する誤差',
          '桁落ち：絶対値が極めて大きい数と小さい数を加減算し、小さい数の有効桁が仮数部からはみ出して失われる誤差',
          '丸め誤差：10進の `0.1` のように2進で無限循環小数となる値を有限ビットに収める際などに生じる誤差',
          'アンダーフロー：負の方向に絶対値が大きくなりすぎて最小表現可能数（例：$-10^{400}$）を下回ること',
        ],
        answer: 2,
        explanation:
          '選択肢AとBは「情報落ち（大小差が激しい加減算）」と「桁落ち（ほぼ等しい数の減算）」の定義が入れ替わっています。Dは「負のオーバーフロー」であり、アンダーフローは **0付近の微小な絶対値** が小さすぎて表せなくなる現象です。Cの丸め誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$）が正解です。',
      },

      // --- Category 3: logic-mem (Q09 - Q12) ---
      {
        id: 'cs-q09',
        no: 'Q09',
        category: 'logic-mem',
        categoryLabel: '論理回路・ROM/RAM',
        lecture: '第4回',
        tag: '回路構成',
        question: '全加算器・$n$ビット加減算器およびALUに関する説明として**正しいもの**はどれか。',
        options: [
          '全加算器（FA）は、半加算器（HA）2個と、それぞれの桁上げ出力を結合する ANDゲート 1個で構成される。',
          '$n$ビット加減算器では、減数の各ビットに ExORゲート を接続し、制御信号 $S/\\overline{A}=1$ を全ExORと最下位 $C_{\\text{in}}$ に同時入力して減算を実現する。',
          '浮動小数点数の加算では、仮数部の桁合わせを行う際に指数部を「小さい方」に合わせて仮数を左シフトする。',
          '一般的なALU（74181など）は、整数の四則演算・論理演算だけでなく IEEE 754 浮動小数点演算も直接実行できる。',
        ],
        answer: 1,
        explanation:
          'Aは誤りで、2つの半加算器の桁上げは **ORゲート** で結合します。Cは「大きい方」の指数に合わせて小さい方の仮数を右シフトします。Dは誤りで、スライド（P.128）に「※一般的にALUでは浮動小数点演算は出来ない」と明記されています。BのExORと $C_{\\text{in}}=1$ による2の補数減算が正解です。',
      },
      {
        id: 'cs-q10',
        no: 'Q10',
        category: 'logic-mem',
        categoryLabel: '論理回路・ROM/RAM',
        lecture: '第4回',
        tag: '順序回路',
        question: '立ち上がりエッジトリガ型 JKフリップフロップ（`↑` の瞬間に同期）と Dフリップフロップに関する記述として**誤っているもの**はどれか。',
        options: [
          'クロックが High（`1`）に保たれている定常状態の間に入力 $J, K$ が変化すると、その瞬間に即座に出力 $Q$ が切り替わる。',
          '立ち上がりエッジ `↑` の瞬間に $J=1,\\, K=1$ であれば、出力は直前状態の反転（$\\overline{Q_n}$）となる。',
          '立ち上がりエッジ `↑` の瞬間に $J=0,\\, K=1$ であればリセット（$Q_{n+1}=0$）、$J=1,\\, K=0$ であればセット（$Q_{n+1}=1$）となる。',
          'JKフリップフロップの $J$ に信号 $D$ を入れ、NOTゲートで反転した $\\overline{D}$ を $K$ に入力すると Dフリップフロップを構成できる。',
        ],
        answer: 0,
        explanation:
          'エッジトリガ方式では、出力の発振・意図しない反転を防ぐため、**クロックが立ち上がる瞬間（`↑`）にだけ**入力を取り込みます。クロックが High や Low で一定の期間中に入力が変化しても出力 $Q$ は変化しません。',
      },
      {
        id: 'cs-q11',
        no: 'Q11',
        category: 'logic-mem',
        categoryLabel: '論理回路・ROM/RAM',
        lecture: '第5回',
        tag: '分類整理',
        question: '不揮発性メモリ（ROM）の分類と消去・書込み特性の組み合わせとして**正しいもの**はどれか。',
        options: [
          'ヒューズROM：紫外線を用いて何度でも消去・書込みが可能である。',
          'UVEPROM：電気的に1バイト単位で消去・書込みが行われる。',
          'フラッシュメモリ：電気的に消去・書込みができ、ブロック単位での消去と高速書込みが可能である。',
          'マスクROM：電源を切ると内容が消える揮発性メモリであり、ユーザが自由に書き換えられる。',
        ],
        answer: 2,
        explanation:
          'ROMはいずれも不揮発性です。ヒューズROM＝1回のみ書込可、UVEPROM＝紫外線で消去、EEPROM＝電気的に消去、フラッシュメモリ＝電気的に**ブロック単位**の消去・高速書込みが可能、マスクROM＝設計時固定で書換不可です。',
      },
      {
        id: 'cs-q12',
        no: 'Q12',
        category: 'logic-mem',
        categoryLabel: '論理回路・ROM/RAM',
        lecture: '第5回',
        tag: '赤字重要',
        question: 'SRAM・DRAM・レジスタファイルおよび主記憶装置の比較として**誤っているもの**はどれか。',
        options: [
          'DRAMセルは「1トランジスタ＋1コンデンサ」で構成され、自然放電を防ぐため定期的なリフレッシュ操作が必要である。',
          'SRAMセルは「4〜6トランジスタ」のフリップフロップで構成され、リフレッシュ不要で高速なためキャッシュやレジスタに使われる。',
          '主記憶装置とレジスタファイルの相違点の1つは、構成素子が前者はDRAM、後者はSRAMである点である。',
          'レジスタファイルは主記憶装置と同様に、1回のアクセスで原則1語の読出しまたは書込みしか行えない（1ポート構成）。',
        ],
        answer: 3,
        explanation:
          'レジスタファイルは演算サイクル（`レジスタ ⇒ ALU ⇒ レジスタ`）を1回で回すため、**2語の読出し＋1語の書込みを同時に行える3ポート構成**（読出しポート×2、書込みポート×1）を持っています。主記憶装置が原則1回に1語アクセスです。',
      },

      // --- Category 4: isa (Q13 - Q16) ---
      {
        id: 'cs-q13',
        no: 'Q13',
        category: 'isa',
        categoryLabel: '命令セット・スタック',
        lecture: '第7回',
        tag: '計算',
        question: '命令語長が **32ビット**、命令の種類数（命令セットの大きさ）が **128種類**、汎用レジスタ数が **64個** のプロセッサを考える。R型（`op | rs | rt | rd | aux`）および I型（`op | rs | rt | imm`）における `aux` と `imm` のビット数として**正しいもの**はどれか。',
        options: [
          '`aux` = 7ビット、`imm` = 13ビット',
          '`aux` = 8ビット、`imm` = 14ビット',
          '`aux` = 11ビット、`imm` = 16ビット',
          '`aux` = 6ビット、`imm` = 12ビット',
        ],
        answer: 0,
        explanation:
          '公式より `op` $= \\log_2(128) = 7$ bit、各レジスタ番号（`rs`, `rt`, `rd`）$= \\log_2(64) = 6$ bit となります。よって R型の `aux` $= 32 - (7 + 6 \\times 3) = 32 - 25 =$ **7ビット**、I型の `imm` $= 32 - (7 + 6 \\times 2) = 32 - 19 =$ **13ビット** です。',
      },
      {
        id: 'cs-q14',
        no: 'Q14',
        category: 'isa',
        categoryLabel: '命令セット・スタック',
        lecture: '第7回',
        tag: 'ビット操作',
        question: '8ビットの2進数 `10110100` に対し、2ビットの**算術右シフト（`sra`）**を行った結果と、2ビットの**論理右シフト（`srl`）**を行った結果の組み合わせとして**正しいもの**はどれか。',
        options: [
          '`sra` = `00101101`、`srl` = `11101101`',
          '`sra` = `11101101`、`srl` = `00101101`',
          '`sra` = `10101101`、`srl` = `00101101`',
          '`sra` = `11101101`、`srl` = `11101101`',
        ],
        answer: 1,
        explanation:
          '`sra`（算術右シフト）は右に2ビットずらして空いた左端2ビットに**元の符号ビット（MSB = `1`）と同じ値**を詰めるため **`11101101`** となります。一方 `srl`（論理右シフト）は空いた左端2ビットに**常に `0`** を詰めるため **`00101101`** となります。',
      },
      {
        id: 'cs-q15',
        no: 'Q15',
        category: 'isa',
        categoryLabel: '命令セット・スタック',
        lecture: '第8回',
        tag: '赤字重要',
        question: '本講義（第8回）で定義されているスタック操作（プッシュ／ポップ）、エンディアン、およびゼロレジスタ `r0` に関する記述として**正しいもの**はどれか。',
        options: [
          'プッシュは `subi sp, sp, 4` の後に `sw r1, 0(sp)` を行い、ポップは `lw r1, 0(sp)` の後に `addi sp, sp, 4` を行う。',
          'ビッグエンディアンでは、32ビットデータ `1A 3B 44 C1` を若い番地 $A_{00}$ から順に `C1, 44, 3B, 1A` と格納する。',
          'プッシュは `sw r1, 0(sp)` の後に `addi sp, sp, 4` を行い、ポップは `subi sp, sp, 4` の後に `lw r1, 0(sp)` を行う。',
          'ゼロレジスタ `r0` を用いて `r1` の全ビット反転を行う命令は `xor r1, r0, r1` である。',
        ],
        answer: 2,
        explanation:
          '第8回スライド（P.247）で赤字強調されている通り、本講義のスタックはプッシュで `sw r1, 0(sp)` → **`addi sp, sp, 4`**、ポップで **`subi sp, sp, 4`** → `lw r1, 0(sp)` と定義されています。ビッグエンディアンは上位から `1A, 3B, 44, C1`、ビット反転は `0` との同値演算 **`eq r1, r0, r1`**（`xor` では不変）です。',
      },
      {
        id: 'cs-q16',
        no: 'Q16',
        category: 'isa',
        categoryLabel: '命令セット・スタック',
        lecture: '第7・8回',
        tag: '比較整理',
        question: 'RISC と CISC の設計手法、および命令形式の分類に関する記述として**誤っているもの**はどれか。',
        options: [
          'RISCではメモリアクセスを LOAD/STORE 命令のみに限定し、演算対象はレジスタのみとするためパイプライン処理が容易である。',
          'RISCの制御方式には主にワイヤードロジック制御が用いられ、CISCには主にマイクロプログラム制御が用いられる。',
          '代表例として ARM・MIPS・RISC-V は RISC に分類され、Intel x86 や AMD の多くのアーキテクチャは CISC に分類される。',
          '`j` 命令および `jal` 命令は R型、`jr` 命令は A型に分類され、`jal` は戻り番地をレジスタ `R0` に保存する。',
        ],
        answer: 3,
        explanation:
          '`j` と `jal` は **A型**、`jr` は **R型** に分類されます。さらに `jal` が戻り番地 `(pc)+4` を保存するレジスタは `R0`（ゼロレジスタ）ではなく **`R31`** です。A・B・CのRISC/CISC対比はいずれも正しい記述です。',
      },

      // --- Category 5: pipeline (Q17 - Q20) ---
      {
        id: 'cs-q17',
        no: 'Q17',
        category: 'pipeline',
        categoryLabel: 'パイプライン・分岐予測',
        lecture: '第9回',
        tag: '基本公式',
        question: '1ステージの処理時間が $T$ の $N$ 段パイプライン（ハザードなし・オーバーヘッド無視）の性能に関する説明として**正しいもの**はどれか。',
        options: [
          'パイプライン化によって 1命令あたりの実行時間（レイテンシ）が $T$ へと $1/N$ に短縮される。',
          'パイプライン化により 1命令の実行時間は $N \\times T$ のままだが、スループットが $1/T$（非パイプライン時の $N$ 倍）に向上する。',
          '$K$ 個の命令を $N$ 段パイプラインで実行完了するまでの総時間は $(N \\times K) \\times T$ となる。',
          '各ステージの処理時間が不均一な場合、パイプライン全体のスループットは「全ステージの平均時間」で決まる。',
        ],
        answer: 1,
        explanation:
          'パイプライン化しても1命令単体の実行時間は $N \\times T$ のまま短縮されず、向上するのは**スループット（$1/T$＝$N$ 倍）**です。$K$ 命令の総実行時間は $(N + K - 1)T$、ボトルネックは平均ではなく**もっとも遅いステージの処理時間 $T_{\\max}$** で決まります。',
      },
      {
        id: 'cs-q18',
        no: 'Q18',
        category: 'pipeline',
        categoryLabel: 'パイプライン・分岐予測',
        lecture: '第9回',
        tag: '計算',
        question: '本講義の 4ステージ構成（F・D・E・W）のパイプラインで、**フォワーディングなし**の場合、5つの命令が**毎回すぐ直前の命令の結果レジスタを参照する（データ依存が連続する）**とき、5命令すべての完了までに何クロックかかるか。',
        options: [
          '8 クロック',
          '10 クロック',
          '16 クロック',
          '20 クロック',
        ],
        answer: 2,
        explanation:
          '第9回スライド（P.267）の計算例そのものです。直前命令の Wステージ終了後にレジスタ値が確定するため、第2〜第5命令はそれぞれ F のあと **2クロックずつストール** します。よって第1命令の4クロック＋後続4命令 $\\times$ 3クロックずつ $= 4 + 12 =$ **16クロック** です（1つおきに依存する場合は10クロック）。',
      },
      {
        id: 'cs-q19',
        no: 'Q19',
        category: 'pipeline',
        categoryLabel: 'パイプライン・分岐予測',
        lecture: '第9回',
        tag: 'ひっかけ注意',
        question: '本講義の 4段パイプライン（F・D・E・W）におけるハザード解消法に関する記述として**誤っているもの**はどれか。',
        options: [
          'Eステージの演算結果を転送するフォワーディングは、直後の命令だけでなく「2つ後の命令」にも適用する必要がある。',
          'メモリアドレス加算器がDステージにある構成では、`add r1, r2, r3` の直後に `lw r4, dpl(r1)` が来ても E→E フォワーディングだけでは間に合わずストールする。',
          'コンパイラが行う「命令スケジューリング」は、構造ハザードの解消に対しても効果が大きいソフトウェア的手法である。',
          '4段パイプラインにおいて無条件分岐命令の分岐先決定を Wステージから Dステージに早めると、制御ハザードのストールが 3クロックから 0クロックになる。',
        ],
        answer: 3,
        explanation:
          '無条件分岐命令のアドレス確定を Dステージに早めても、Dステージ実行中に次の命令を誤ってF（フェッチ）してしまっているため、**1クロック分のストール**が残ります（3クロック → 1クロックに削減）。0クロックにするには「遅延分岐」や「完全一致する分岐予測」が必要です。A・B・Cはすべてスライドに明記された重要事項です。',
      },
      {
        id: 'cs-q20',
        no: 'Q20',
        category: 'pipeline',
        categoryLabel: 'パイプライン・分岐予測',
        lecture: '第9回',
        tag: '分岐予測',
        question: '動的な分岐予測（2ビット予測器および2レベル適応形予測器）の動作として**正しいもの**はどれか。',
        options: [
          'BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合でも BHT値は `01` のまま変化しない。',
          'BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合はパイプラインをフラッシュし、BHT値は `10`（予測：分岐する）へ更新される。',
          '2レベル適応形予測器では、各分岐命令ごとの個別履歴のみを用い、他の分岐命令の履歴（大域履歴）は一切参照しない。',
          '投機実行で分岐予測が外れた場合、Wステージの完了まで待ってからレジスタファイル上の計算結果を上書きして破棄する。',
        ],
        answer: 1,
        explanation:
          '本講義の2ビット飽和カウンタ（P.284–286）では、`01` で「分岐した（T）」場合は1回で即座に **`10`** へ遷移し、誤って実行中だった `F, D, E` の命令を**フラッシュ**します。また2レベル適応形予測器は「分岐命令ごとの履歴」と「全分岐の大域履歴」の**両方**を利用して90%超の成功率を出します。',
      },

      // --- Category 6: cache-vm (Q21 - Q24) ---
      {
        id: 'cs-q21',
        no: 'Q21',
        category: 'cache-vm',
        categoryLabel: 'キャッシュ・仮想記憶',
        lecture: '第10回',
        tag: '方式比較',
        question: 'キャッシュの書き込み方式（ライトスルー・ライトバック）および命令キャッシュに関する記述として**正しいもの**はどれか。',
        options: [
          'ライトスルー方式ではストア命令実行のたびにキャッシュと主記憶の両方へ書き込むため高速なライトバッファを別途実装するが、命令キャッシュには書き戻し機構自体が不要である。',
          'ライトバック方式ではストア命令の実行時に毎回主記憶へ書き込むため、キャッシュライン追い出し時の主記憶への書き戻しは不要である。',
          'ライトスルー方式の方がライトバック方式よりもハードウェア実装が複雑であり、ライン追い出しが頻発した際にボトルネックとなりやすい。',
          'データキャッシュでキャッシュミスが発生した場合でも、CPUはパイプラインを止めずに後続命令の実行を継続する。',
        ],
        answer: 0,
        explanation:
          'ライトスルー方式は毎回主記憶へもストアするため**ライトバッファ**を実装し、追出し時の書戻しは不要で実装が単純です（ライトバック方式は追出し時のみライン全体を書戻し、実装が複雑）。また**命令キャッシュは書込みが発生しないため書き戻し機構は不要**（P.318）であり、キャッシュミス時はパイプライン全体を止めてライン交換を行います。',
      },
      {
        id: 'cs-q22',
        no: 'Q22',
        category: 'cache-vm',
        categoryLabel: 'キャッシュ・仮想記憶',
        lecture: '第10回',
        tag: '計算・公式',
        question: '32ビットアドレス、容量 **32KB**（$2^{15}\\text{ B}$）、ラインサイズ **16B（4語）** の **2ウェイ・セットアソシアティブ形キャッシュ**における「タグ」と「インデックス」のビット数、および総命令数 $N$・クロック速度 $C$・ロード/ストア割合 $r_{ls}=0.3$・ミス率 $r_{miss}=0.05$・ストール時間 $t_{mstall}=20$ クロックのときの実行時間 $T_p$ の組み合わせとして**正しいもの**はどれか。',
        options: [
          'タグ = 17ビット・インデックス = 11ビット、$T_p = 1.3 N / C$',
          'タグ = 18ビット・インデックス = 10ビット、$T_p = 1.15 N / C$',
          'タグ = 28ビット・インデックス = 0ビット、$T_p = 2.0 N / C$',
          'タグ = 18ビット・インデックス = 10ビット、$T_p = 1.3 N / C$',
        ],
        answer: 3,
        explanation:
          'ライン内オフセットは $\\log_2(16) = 4$ bit、総ライン数 $L = 2^{15}/2^4 = 2^{11} = 2048$ です。2ウェイ（$A=2$）では $S = L/A = 1024 = 2^{10}$ より**インデックス 10ビット**、**タグ $= 32 - 10 - 4 =$ 18ビット**（P.313）となります（17/11はダイレクトマップ、28/0はフルアソシアティブ）。実行時間は $T_p = N(1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall})/C = N(1 + 0.3\\times 0.05\\times 20)/C =$ **$1.3 N / C$**（P.321）です。',
      },
      {
        id: 'cs-q23',
        no: 'Q23',
        category: 'cache-vm',
        categoryLabel: 'キャッシュ・仮想記憶',
        lecture: '第11回',
        tag: 'ひっかけ注意',
        question: 'ページング方式の仮想記憶・ページフォールト・TLB（Translation Lookaside Buffer）に関する記述として**誤っているもの**はどれか。',
        options: [
          'ページテーブルの先頭物理アドレスを保持するページテーブルレジスタの値はプログラム（プロセス）ごとに決まり、ページテーブルはOSが管理するためユーザプログラムからの書き換えはできない。',
          '二次記憶へのアクセス速度は極めて遅いため、仮想記憶の構成にはフルアソシアティブ形かつライトバック方式が用いられる。',
          'ページテーブルの有効ビットが `0` のときに起こるページフォールトは、数クロックで完了するためOSを介さずCPUの専用ハードウェア回路のみで処理される。',
          'TLBはページテーブル専用のフルアソシアティブ形キャッシュであり、そのタグの大きさは仮想ページアドレスの大きさに等しい。',
        ],
        answer: 2,
        explanation:
          '有効ビットが `0`（対象ページが主記憶に不在）で発生する**ページフォールト**は二次記憶アクセスを伴い非常に時間がかかるため、ハードウェアだけでなく**例外を発生させてOSの特権命令（ソフトウェア）でページイン／ページアウトとページテーブル更新を行います**（P.332）。A・B・Dはいずれも講義スライド通りの重要事項です。',
      },
      {
        id: 'cs-q24',
        no: 'Q24',
        category: 'cache-vm',
        categoryLabel: 'キャッシュ・仮想記憶',
        lecture: '第11回',
        tag: '表8.1・比較',
        question: 'キャッシュとTLBを組み合わせたメモリアクセス機構、および「仮想メモリとキャッシュメモリの比較（表8.1）」に関する記述として**正しいもの**はどれか。',
        options: [
          '並列形物理アドレスキャッシュは、TLB参照と同時にページ内オフセットをインデックスとしてキャッシュを引くため高速でエイリアスも生じないが、キャッシュサイズが制限される。',
          '仮想アドレスキャッシュは、高速かつキャッシュサイズの制限がなく、複数の仮想アドレスが同一物理アドレスを指すエイリアス（別名）問題も一切発生しない。',
          '直列形物理アドレスキャッシュは、3方式の中で語アクセスまでの時間が最も短いが、インデックスがページ内オフセットに制限される。',
          '表8.1において、仮想メモリの制御方法は「ハードウェア主体（高速性を重視）」であり、キャッシュメモリの制御方法は「OS主体」である。',
        ],
        answer: 0,
        explanation:
          '**並列形物理アドレスキャッシュ**はページ内オフセットでキャッシュ探索をTLBと並列化するため高速・エイリアスなしですが、インデックス幅がページ内オフセットに縛られ容量制限があります（P.343）。仮想アドレスキャッシュは**エイリアスが発生**し、直列形は制限なしですが**遅い**です。また表8.1（P.351）の通り、仮想メモリ＝空間的増大・**OS主体**、キャッシュメモリ＝時間的高速化・**ハードウェア主体**です。',
      },

      // --- Category 7: ilp-ooo (Q25 - Q28) ---
      {
        id: 'cs-q25',
        no: 'Q25',
        category: 'ilp-ooo',
        categoryLabel: '並列処理・OoO',
        lecture: '第12回',
        tag: '比較・資源計算',
        question: '並列度 $P$ の並列パイプラインにおけるハードウェア要件、および VLIW とスーパスカラの比較として**誤っているもの**はどれか。',
        options: [
          '並列度 $P$ のパイプラインでは、レジスタファイルに「読み出し用 $2P$ 個・書き込み用 $P$ 個」の合計 $3P$ ポートが必要となり、フォワーディングのマルチプレクサ規模は $P^2$ に増大する。',
          'VLIWは1命令（100ビット以上）中に複数演算を詰め込みコンパイラが静的にハザードを解決するため制御ロジックが簡単になるが、プロセッサ構成に固定化され互換性・透過性が失われる。',
          'スーパスカラは逐次形の機械語プログラムを入力とし、命令プリデコード段階でハードウェアが動的に依存関係を検出して並列実行するため、透過性と互換性が維持される。',
          'VLIWは命令フィールドの無駄が一切生じず高いバイナリ互換性を持つのに対し、スーパスカラはコンパイラのみでハザードを検出するためハードウェアが極めて単純である。',
        ],
        answer: 3,
        explanation:
          'P.366の比較表の通り、**VLIW**は透過性・互換性が `×`・静的（コンパイラ）並列化・ハード簡単・制御遅延小・**命令フィールドの無駄「有」**（メモリ上で圧縮し解凍）、**スーパスカラ**は透過性・互換性が `○`・動的（ハードウェアのプリデコード）並列化・ハード複雑・制御遅延大・命令フィールドの無駄「無」であり、Dはすべて逆です。',
      },
      {
        id: 'cs-q26',
        no: 'Q26',
        category: 'ilp-ooo',
        categoryLabel: '並列処理・OoO',
        lecture: '第12回',
        tag: '静的最適化',
        question: 'コンパイラが行う静的最適化（ループアンローリング・ソフトウェアパイプライニング・トレーススケジューリング）に関する説明として**正しいもの**はどれか。',
        options: [
          'トレーススケジューリングでは、実行確率の最も高い分岐パス上の基本ブロックを「トレース」として統合し分岐命令を超えた命令移動を行うが、トレース外へ分岐する入口には補正コード（ブックキーピング）を入れる。',
          'ループアンローリングは、1周分のループ本体を細かく分割して分岐命令の数を増やすことで、制御ハザードの影響を軽減する手法である。',
          'ソフトウェアパイプライニングは、同一ループ反復（イテレーション）の内部だけで命令を並べ替え、ループ間をまたぐ命令移動は一切行わない手法である。',
          '基本ブロックとは、サブルーチンの先頭から終了命令まですべての分岐命令を内部に含んだプログラム単位のことである。',
        ],
        answer: 0,
        explanation:
          '**トレーススケジューリング**（P.375–377）は最頻パスの基本ブロック（ある分岐直後から次の分岐までの命令列）を統合して**トレース**とし、分岐を超えた命令移動とトレース外入口への補正コード（**ブックキーピング**）挿入を行います。ループアンローリングは複数周を1つにまとめて分岐命令を削減する手法、ソフトウェアパイプライニングは**ループ反復間にまたがって命令を移動**する手法です。',
      },
      {
        id: 'cs-q27',
        no: 'Q27',
        category: 'ilp-ooo',
        categoryLabel: '並列処理・OoO',
        lecture: '第13回',
        tag: '依存関係',
        question: 'アウトオブオーダ処理における3種類のデータ依存関係（フロー依存・逆依存・出力依存）と命令ウィンドウに関する記述として**正しいもの**はどれか。',
        options: [
          '逆依存（WAR）および出力依存（WAW）は「真の依存関係」と呼ばれ、レジスタリネーミングを行っても解消できない。',
          'レジスタリネーミングを行うことでレジスタ数不足に起因する逆依存（WAR）と出力依存（WAW）を解消でき、残るデータハザードは真の依存関係であるフロー依存（RAW）のみとなる。',
          '命令Aが書き込んだ値を後続の命令Bが読み出す関係を「逆依存（WAR）」といい、命令Aが読み出したレジスタに後続の命令Bが書き込む関係を「フロー依存（RAW）」という。',
          '各演算ユニットごとに配置する分散形命令ウィンドウ（リザベーションステーション）は、集中形に比べて動作が遅くなる代わりに全体の回路規模を小さくできる。',
        ],
        answer: 1,
        explanation:
          '命令Aが書いた値をBが読む**フロー依存（RAW）**が真の依存関係です。Aが読んだ後にBが書く**逆依存（WAR）**と、Aが書いた後にBがまた書く**出力依存（WAW）**はレジスタ不足による見かけ上の依存であり、**レジスタリネーミングで解消されてハザードはRAWだけになります**（P.392–393）。分散形（リザベーションステーション）は高速動作できる反面、全体の回路規模が大きくなります。',
      },
      {
        id: 'cs-q28',
        no: 'Q28',
        category: 'ilp-ooo',
        categoryLabel: '並列処理・OoO',
        lecture: '第13回',
        tag: 'リネーミング・性能',
        question: 'ハードウェアによる動的レジスタリネーミング（マッピングテーブル・リオーダバッファ）およびプロセッサ性能指標に関する記述として**誤っているもの**はどれか。',
        options: [
          'マッピングテーブル方式は、命令中の論理レジスタアドレスを多数の物理レジスタアドレスへ動的に対応付ける方式で、エントリ作成まではインオーダで処理されパイプラインステージが1つ増える。',
          'リオーダバッファ（ROB）方式は、命令ごとのエントリ番号をレジスタアドレスの代わりに使ってWAR/WAWを防ぎ、リタイア（コミット）時に元のプログラム順通りにレジスタファイルへ移すことで実行順の乱れを回復する。',
          'プロセッサの性能は「クロックあたりの平均実行命令数 $\\times$ クロック周波数」で表され、MIPSは1秒間に実行される命令数を百万（$10^6$）単位で表した指標である。',
          'リオーダバッファ（ROB）方式では、演算が完了した命令から順不同のまま即座にレジスタファイル本体を上書きするため、例外発生時のプログラム順序整合性は失われる。',
        ],
        answer: 3,
        explanation:
          'リオーダバッファ（ROB）の核心は、演算完了がアウトオブオーダ（順不同）であっても、**リタイア（コミット）時に元のプログラム順番通りにROBからレジスタファイルへ書き戻すことで、例外やプログラムの見かけ上の整合性（実行順の乱れ）を回復する**点にあります（P.401, P.404）。',
      },

      // --- Category 8: io-exc (Q29 - Q32) ---
      {
        id: 'cs-q29',
        no: 'Q29',
        category: 'io-exc',
        categoryLabel: '入出力・HDD・例外',
        lecture: '第14回',
        tag: '計算',
        question: 'シーク時間が **$15\\text{ ms}$**、1トラックあたりの記憶容量が **$25,000\\text{ バイト}$**、回転数が **$6,000\\text{ rpm}$**（回／分）のハードディスクにおいて、**$5,000\\text{ バイト}$** のデータを読み取る場合の平均アクセス時間（オーバーヘッド無視）として**正しいもの**はどれか。',
        options: [
          '$17\\text{ ms}$',
          '$20\\text{ ms}$',
          '$22\\text{ ms}$',
          '$27\\text{ ms}$',
        ],
        answer: 2,
        explanation:
          '講義スライド（P.427–428）と同じ3ステップで求めます。①**シーク時間** $= 15\\text{ ms}$。②**サーチ時間（平均0.5回転）**：$6,000\\text{ rpm} = 100\\text{ 回/秒}$ より1回転は $10\\text{ ms}$、よって平均半回転は **$5\\text{ ms}$**。③**データ伝送時間**：転送速度 $= 25,000\\text{ B} / 10\\text{ ms} = 2,500\\text{ B/ms}$ より、$5,000\\text{ B}$ の転送は $5,000 / 2,500 =$ **$2\\text{ ms}$**。合計 $= 15 + 5 + 2 =$ **$22\\text{ ms}$** です。',
      },
      {
        id: 'cs-q30',
        no: 'Q30',
        category: 'io-exc',
        categoryLabel: '入出力・HDD・例外',
        lecture: '第14回',
        tag: '周辺機器・バス',
        question: '周辺機器（TN型液晶ディスプレイ・磁気ディスク）およびバス・入出力起動方式に関する記述として**正しいもの**はどれか。',
        options: [
          'TN型液晶ディスプレイでは、偏光方向を直交させた2枚の偏光フィルター間に90度ねじれた液晶を挟み、電圧OFFで光が通過し、電圧ONで液晶分子が直立して光を遮断するシャッター機能を利用する。',
          '複数のアクセスアームが同時に指す同一半径トラックの集合を「クラスタ」と呼び、外周ほど分割数を減らす改良方式を「ゾーンビット記録方式」と呼ぶ。',
          'CPUと周辺装置を接続するバスは複数回路からの同時出力が可能であり、周辺装置との通信はすべてCPUクロックに完全同期して行われる。',
          'ポーリング方式は周辺装置からCPUへ割込み信号を送るため無駄な時間が一切なく、割込み方式はCPUが定期的に見回るため前処理と後処理が非常に軽い。',
        ],
        answer: 0,
        explanation:
          'TN型液晶は直交偏光板＋90度ねじれ液晶により「電圧OFF＝光通過、電圧ON＝分子直立で光遮断」のシャッター動作を行います（P.419）。同一半径トラックの集合は**シリンダ**（ゾーンビット記録は外周ほど分割数を増やし高密度化）、バスは**同時出力不可かつCPUクロックと非同期**（P.430）、Dはポーリングと割込みの説明が逆です。',
      },
      {
        id: 'cs-q31',
        no: 'Q31',
        category: 'io-exc',
        categoryLabel: '入出力・HDD・例外',
        lecture: '第14回',
        tag: '割込み調停・DMA',
        question: '割込みの調停方式（アービタ・デイジーチェイン）およびデータ転送方式（メモリマップドI/O・DMA）に関する記述として**誤っているもの**はどれか。',
        options: [
          'アービタ方式では、同一優先度の複数装置からの割込みをランダムアービタが乱数で選び、異なる優先度間はプライオリティエンコーダが優先度順に選択する。',
          'デイジーチェイン方式はアービタを用いず、CPUからの割込み許可信号をCPUに近い装置から直列に順送りするため、優先度の高い装置が独占する場合がある。',
          'メモリマップドI/Oは周辺装置にメモリアドレスを割り振ってロード／ストア命令で読み書きする方式であり、入出力専用命令方式と同様にCPUを利用したデータ転送である。',
          'DMA転送では、1語を書き込むたびにCPUが介入してDMAC内のMARを1減らし、カウンタ（C）が最大値に達したところで転送を終了する。',
        ],
        answer: 3,
        explanation:
          'DMA転送（P.441）では、最初にCPUがDMACの **MAR（開始アドレス）** と **カウンタC（転送量）** を設定した後はCPUがバスアクセスをやめ、DMACがバス主導権を握って主記憶へ書き込むたびに **`MAR` を1増やし、`C` を1減らし、`C = 0` になったところで転送を終了**してバス制御をCPUへ返します。',
      },
      {
        id: 'cs-q32',
        no: 'Q32',
        category: 'io-exc',
        categoryLabel: '入出力・HDD・例外',
        lecture: '第14回',
        tag: '例外処理',
        question: '例外処理の分類・マスクレジスタ・処理手順に関する記述として**正しいもの**はどれか。',
        options: [
          'マスクレジスタの各ビットは例外の優先度に対応しており、ビットが `1` のときはその例外を受け付けず、そのセットはカーネルプログラムの特権命令でのみ可能である。',
          'システムコール（トラップ）やページフォルトは「プログラム外割込み」に分類され、タイマ割込みや入出力要求は「命令実行による例外」に分類される。',
          'CPUが例外を受け付けた際、実行中プログラムのPCやデータレジスタの退避は行わず、ユーザプログラム自身が直接例外処理を実行する。',
          '複数の例外要因が重なって発生した場合、CPUは最も優先度の低い要因から順番にすべて同時に受け付ける。',
        ],
        answer: 0,
        explanation:
          'マスクレジスタ（P.444）は各ビットが優先度に対応し、**`1` のときは受け付けず、カーネルの特権命令のみセット可能**です。システムコールやページフォルトは「命令実行による例外」、タイマ割込み（プロセススイッチ等）や入出力要求は「プログラム外割込み」です。受付時は最高優先度を1つ選び、データレジスタ・PC・状態レジスタ等を退避してから割込みベクタ経由でカーネルを起動します。',
      },
    ],
  },
};
