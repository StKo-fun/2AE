import { ELECTROMAGNETICS_CONTENT } from './electromagneticsContent.js';
import { ELECTRONICS_2_CONTENT } from './electronics2Content.js';
import { COMPUTER_SYSTEM_1_CONTENT } from './computerSystem1Content.js';

export const SUBJECTS = [
  {
    id: 'electromagnetics',
    code: '01',
    name: '電磁気工学',
    enName: 'ELECTROMAGNETICS',
    accent: '#7dd3fc',
    statusBadge: 'EXAM READY · 過去問2年分 & ◎6大必出 & 4択12問',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/></svg>`,
    shortDesc: '過去問2年分（2025・2024）× ノート全18ページ完全統合！0点・減点回避ルール、同軸回路L、◎波動方程式導出と4択12問で高得点を狙えます。',
    overview:
      '2025年度・2024年度 期末テスト過去問（生野先生）と授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09・#11）を完全統合した試験得点特化ページです。2年連続出題の「マクスウェル4式・波動方程式導出・同軸往復回路 $L$・交流コンデンサ・太陽光/レーザ」を中心に、0点/減点回避ルールと全問途中式つき解説・直前4択12問を収録しています。',
    richContent: ELECTROMAGNETICS_CONTENT,
    lectures: [],
    glossary: [
      { term: 'レンツの法則', desc: '誘導起電力（誘導電流）は、それを引き起こす磁束の変化を妨げる向きに生じるという法則（式の負号に対応）。' },
      { term: 'ローレンツ力 F = q(E + v × B)', desc: '電場と磁場の中で運動する電荷に働く力。単極誘導やスイッチ付き回路の論述の出発点。' },
      { term: '自己・相互インダクタンス（L, M）', desc: '電流変化に対して自身または他方のコイルに生じる誘導起電力の比例定数。単位はヘンリー [H]。' },
      { term: '時定数 τ = L / R', desc: 'RL回路の過渡現象で電流が定常値の約63.2%（1 - 1/e）に達する、または約36.8%（1/e）に減衰する時間。' },
      { term: 'うず電流・表皮効果', desc: '変化磁場により導体内部に渦状に流れる誘導電流。高周波では内部で打ち消し合い表面付近に集中する。' },
      { term: '変位電流 I_d = ε₀ dΦ_E/dt', desc: 'コンデンサ極板間など伝導電流のない空間で、電場の時間変化が磁場を生む働きを電流とみなしたもの。' },
      { term: '電磁波の波動方程式と光速 c = 1/√(ε₀μ₀)', desc: '真空中のマクスウェル方程式から導かれる波動方程式。有効数字4桁で 2.998×10⁸ m/s となり光速と一致。過去問では途中式が必須。' },
      { term: 'ポインティング・ベクトル S = (E × B)/μ₀', desc: '電磁場が単位時間に単位面積を通って運ぶエネルギーの流れ [W/m²]。向きは電磁波の進行方向に一致する。' },
      { term: '電磁場のエネルギー保存則（連続の方程式）', desc: 'ジュール熱がない空間で dU_em/dt + ∫ S·n dS = 0（微分形 ∂u_em/∂t + ∇·S = 0）が成り立つという法則。' },
      { term: '偏光と偏光板（U_e = U₀ cos²θ）', desc: '電磁波の電場振動方向の偏り。偏りのない自然光を偏光板に通すと透過エネルギー（強度）は半分（U₀/2）になる。' },
      { term: '同軸往復回路の内部インダクタンス（μ₁l / 8π）', desc: '内円柱導体（0 < r < a）では磁束が内側電流 r²/a² としか鎖交しないため部分鎖交磁束 Φ₁ = μ₁Il/(8π)（磁気エネルギーからは L₁ = μ₁l/(8π)）となる。' },
      { term: 'ビオ・サバールの法則と磁気双極子磁場', desc: '軸上磁場 B = μ₀N₁Ia² / [2(a²+r²)^(3/2)] や、xz平面遠方点での Bx = (μ₀Ia²/4r³)(3xz/r²), Bz = (μ₀Ia²/4r³)(2 - 3x²/r²) の導出に用いる基礎法則。' },
    ],
  },
  {
    id: 'electronics',
    code: '02',
    name: 'エレクトロニクスの基礎2',
    enName: 'FUNDAMENTALS OF ELECTRONICS 2',
    accent: '#93c5fd',
    statusBadge: 'EXAM READY · 全13回 & 過去問/レポート & 4択20問',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h5l3-5v10l-3-5"/><path d="M12 12h8"/><path d="M16 8v8"/></svg>`,
    shortDesc: '統計力学（常盤先生・全13回）と過去問・レポート1全5題を完全収録！証明ドリル4題と4択20問で高得点を狙えます。',
    overview:
      '講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）をもとに、熱力学の復習・マクスウェルの関係式・3大統計集団・固体比熱（デバイの T³ 則）・格子欠陥・ラングミューア吸着・ボース/フェルミ統計・理想フェルミ気体の低温電子比熱までを体系化。2019年度過去問・レポート1公式解答例（全5題）・4択問題演習（全20問）を収録しています。',
    richContent: ELECTRONICS_2_CONTENT,
    lectures: [],
    glossary: [
      { term: 'エルゴード仮説', desc: '熱平衡状態である物理量の長時間平均が、位相空間における母集団に対する位相平均に等しいという考え方。' },
      { term: '等確率の原理', desc: 'エネルギー一定の孤立系において、実現可能なすべての微視状態が等しい出現確率を持つという統計力学の根本仮定。' },
      { term: 'ボルツマンの関係式 S = k_B ln W(E)', desc: '熱力学的重率（微視状態数）W(E) とエントロピー S を結びつける基本式。スターリングの公式と組んで用いる。' },
      { term: 'マクスウェルの関係式', desc: 'U, H, F, G が完全微分であることから導かれる偏微分関係式4式。特に (∂S/∂V)_T = (∂p/∂T)_V は証明問題で最頻出。' },
      { term: '正準集団（カノニカル）と分配関数 Z', desc: '温度 T・体積 V・粒子数 N 一定の平衡系。Z = Σ g_j e^(−βE_j) から F = −k_B T ln Z, ⟨E⟩ = −∂lnZ/∂β, p = k_B T(∂lnZ/∂V)_T,N を導く。' },
      { term: '大正準集団（グランドカノニカル）と Z_G', desc: 'T, V, 化学ポテンシャル μ 一定（粒子数も変動）の系。Ω = −pV = −k_B T ln Z_G、⟨N⟩ = k_B T(∂lnZ_G/∂μ)_V,T。' },
      { term: 'アインシュタインモデルとデバイの T³ 則', desc: '単一振動数モデルでは低温で指数減衰しすぎるが、デバイモデル（g(ω) ∝ ω²）は低温で C_V ∝ T³ を再現する。' },
      { term: 'フレンケル欠陥の平衡濃度', desc: '原子が格子点から隙間へ移動する欠陥。生成エネルギーを ε とすると平衡数は n ≅ √(NN\') exp(−ε / 2k_B T)。' },
      { term: 'ラングミューアの等温吸着式', desc: '固体表面サイトへの分子吸着率を大正準集団で導いた式。低温・高圧ほど吸着が進み高圧極限で1に近づく。' },
      { term: 'ボース粒子とフェルミ粒子', desc: '同種粒子の交換で波動関数が対称ならボース粒子（光子・フォノン・⁴He）、反対称ならフェルミ粒子（電子・陽子・中性子・³He）。' },
      { term: 'パウリの排他原理', desc: '反対称波動関数を持つフェルミ粒子は、同じ1粒子量子状態を2個以上占有できない（最大1個）という原理。' },
      { term: '熱的ド・ブロイ波長 λ_T とフェルミ縮退', desc: 'λ_T = h / √(2πmk_B T)。粒子平均間隔が λ_T より長いと古典近似が成立。低温フェルミ気体では自由度が凍結し C_V = γT となる。' },
    ],
  },
  {
    id: 'circuits',
    code: '03',
    name: '電気回路2',
    enName: 'ELECTRIC CIRCUITS 2',
    accent: '#a5f3fc',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-5 3 10 3-10 2 5h7"/><circle cx="19" cy="12" r="2"/></svg>`,
    shortDesc: '直流・交流回路の解析手法、フェーザ表示、過渡現象の解き方をステップ別に解説します。',
    overview:
      'オームの法則・キルヒホッフの法則を出発点に、テブナンの定理、複素数を用いた交流回路計算、RLC回路の過渡応答や周波数特性までを体系的に補足します。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: 'キルヒホッフの法則と回路方程式',
        summary: '節点電流則（KCL）と閉路電圧則（KVL）の立て方のコツを整理します。',
        supplement:
          '複雑な回路でも迷わず立式できるように、基準節点の選び方やループ電流法の使い分けを具体例つきでまとめていきます。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: '交流回路とフェーザ表示のメリット',
        summary: '三角関数の微分・積分を複素数の四則演算に置き換える考え方を補足します。',
        supplement:
          'インダクタ（jωL）とキャパシタ（1/jωC）の位相の進み・遅れを複素平面上で視覚化すると、インピーダンス計算がスムーズになります。',
      },
    ],
    glossary: [
      { term: 'インピーダンス Z', desc: '交流回路における電流の流れにくさを複素数で表した量。' },
      { term: 'フェーザ表示', desc: '正弦波交流の振幅と位相を複素ベクトルとして表現する手法。' },
      { term: '共振周波数', desc: '誘導性リアクタンスと容量性リアクタンスが打ち消し合う周波数。' },
    ],
  },
  {
    id: 'electrical-statistics',
    code: '04',
    name: '電気統計学',
    enName: 'ELECTRICAL STATISTICS',
    accent: '#c4b5fd',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="M4 17c3 0 4.5-11 8-11s5 11 8 11"/><line x1="12" y1="6" x2="12" y2="19" stroke-dasharray="2 2"/></svg>`,
    shortDesc: '確率分布・データ解析・推定や検定など、工学データの扱い方をわかりやすく補足します。',
    overview:
      '測定誤差の扱いや確率変数、正規分布・ポアソン分布などの主要分布、統計的推定・仮説検定まで、電気・電子工学で活きる統計の考え方を整理します。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: '記述統計とデータのばらつき',
        summary: '平均・分散・標準偏差の意味と、測定データの整理方法を確認します。',
        supplement:
          '標本分散で n ではなく n-1 で割る理由（不偏分散）など、授業中につまずきやすいポイントを具体例で補足していきます。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: '正規分布と標準化の考え方',
        summary: '異なる尺度のデータを標準正規分布へ変換して確率を読み取る手順を補足します。',
        supplement:
          'ノイズ解析や品質管理で頻繁に登場する「±1σ・±2σ・±3σ」の区間確率の感覚を身につけておくと実践で役立ちます。',
      },
    ],
    glossary: [
      { term: '期待値・分散', desc: '確率変数の中心的な値（平均）と、そこからの散らばり具合を表す指標。' },
      { term: '中心極限定理', desc: '独立な確率変数の和が、サンプル数の増加に伴い正規分布に近づく定理。' },
      { term: '信頼区間', desc: '標本データから母集団の真のパラメータが含まれると推定される範囲。' },
    ],
  },
  {
    id: 'precision-machining',
    code: '05',
    name: '精密加工法',
    enName: 'PRECISION MACHINING',
    accent: '#bae6fd',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1"/></svg>`,
    shortDesc: '切削・研削・微細加工の原理と、高精度なものづくりを支える計測・誤差要因を補足します。',
    overview:
      '機械加工の基礎から、研削・研磨・放電加工・レーザー加工などの精密・微細加工技術、加工精度を左右する熱変形や振動要因までをわかりやすく整理します。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: '精密加工の分類と加工精度の指標',
        summary: '除去加工・付加加工・変形加工の違いと、寸法公差・表面粗さの基本を整理します。',
        supplement:
          'マイクロメートル（μm）やナノメートル（nm）オーダーの精度を実現するために、機械剛性や温度管理がなぜ重要なのかを補足します。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: '切削加工と研削・特殊加工の使い分け',
        summary: '加工対象（難削材・微細形状など）に応じた最適な加工法の選び方を補足します。',
        supplement:
          '工具摩耗やバリの発生メカニズム、放電加工・化学研磨などの非接触・微細加工の特徴を比較表で整理していく予定です。',
      },
    ],
    glossary: [
      { term: '表面粗さ（Ra / Rz）', desc: '加工面の微細な凹凸の大きさを定量的に表す評価指標。' },
      { term: '寸法公差', desc: '設計寸法に対して許容される誤差の上限・下限の範囲。' },
      { term: '放電加工（EDM）', desc: '電極と工作物の間に微小な放電を発生させ、硬い金属も高精度に加工する手法。' },
    ],
  },
  {
    id: 'computer-system-1',
    code: '06',
    name: 'コンピュータシステム1',
    enName: 'COMPUTER SYSTEMS 1',
    accent: '#99f6e4',
    statusBadge: 'EXAM READY · 全14回 & 4択32問',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>`,
    shortDesc: '数値表現・論理回路・ISA・パイプライン・キャッシュ/仮想記憶・OoO・入出力まで、全14回資料と4択32問を完全収録。',
    overview:
      '第1回〜第14回の授業資料（全444スライド）をもとに、2の補数・IEEE 754・論理回路・命令セット（R/I/A型）・4段パイプライン・キャッシュと仮想記憶（TLB）・スーパスカラ/アウトオブオーダ処理・入出力（HDD計算・DMA・例外処理）までを体系的に解説し、即座に理解度を確認できる4択問題演習（全32問）を備えた試験対策ページです。',
    richContent: COMPUTER_SYSTEM_1_CONTENT,
    lectures: [],
    glossary: [
      { term: '2の補数とオーバーフロー判定', desc: '全ビット反転＋1で負数を表す方式（8bitで -128〜+127）。MSBからの桁上がりは無視し、同符号加算でMSBが反転したときのみオーバーフロー。' },
      { term: 'IEEE 754 と非正規化数', desc: '単精度は符号1・指数8（バイアス127）・仮数23bit。exp=0 の非正規化数は (-1)^s × 2^(-126) × (0.0 + frac) で表す。' },
      { term: '情報落ち・桁落ち', desc: '大小差が極端な加減算で小さい数が失われるのが「情報落ち」、ほぼ等しい数の減算で有効桁が激減するのが「桁落ち」。' },
      { term: 'SRAM・DRAM と3ポートレジスタ', desc: 'SRAM（4〜6Tr FF・高速・キャッシュ/レジスタ用）に対し、DRAM（1Tr+1C・要リフレッシュ・主記憶用）。レジスタファイルは読出2＋書込1の3ポート構成。' },
      { term: 'R型・I型・A型命令とエンディアン', desc: '本講義の32bit命令3形式（j/jalはA型でR31に戻り番地保存、jrはR型）。Bigは上位バイトから、Littleは下位バイトから若い番地へ格納。' },
      { term: '4段パイプライン（F・D・E・W）', desc: '本講義独自の4段構成。Dステージにメモリアドレス加算があるため add 直後の lw（ベース参照）はフォワーディングのみでは間に合わず命令スケジューリングを併用。' },
      { term: 'ライトスルーとライトバック', desc: '毎回主記憶へも書くライトスルー（ライトバッファ併用）と、ライン追出し時のみまとめて書戻すライトバック。命令キャッシュは書戻し機構不要。' },
      { term: '連想度（L = S × A）とLRU', desc: '総ライン数 L = セット数 S × 連想度 A（A=1がダイレクトマップ、S=1がフルアソシアティブ）。追出しには最も長く未使用のラインを選ぶLRU等を使う。' },
      { term: 'TLB と並列形物理アドレスキャッシュ', desc: 'TLBはページテーブル専用のフルアソシアティブキャッシュ。ページ内オフセットでキャッシュをTLBと並列探索することで高速かつエイリアスなしを実現。' },
      { term: 'VLIW とスーパスカラ', desc: 'コンパイラが静的に複数演算を長大命令へ束ねるVLIW（互換性×・ハード簡単）と、ハードがプリデコードで動的に並列発行するスーパスカラ（互換性○・ハード複雑）。' },
      { term: 'レジスタリネーミングとROB', desc: '逆依存（WAR）と出力依存（WAW）を解消しRAWのみにする技術。リオーダバッファ（ROB）はOoO完了した結果をリタイア時に元の順序でコミットする。' },
      { term: 'DMA とマスクレジスタ', desc: 'DMACがCPUを介さず主記憶⇔周辺装置間を直接転送（1語ごとにMAR+1, C-1）。マスクレジスタはビット1で該当優先度の例外受付を禁止する（特権命令のみ変更可）。' },
    ],
  },
  {
    id: 'programming-practice-2',
    code: '07',
    name: 'プログラミング実習2',
    enName: 'PROGRAMMING PRACTICE 2',
    accent: '#86efac',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13.5" y1="6" x2="10.5" y2="18"/></svg>`,
    shortDesc: '実践的なプログラム設計・データ構造・デバッグの進め方をコード例とともに補足します。',
    overview:
      '関数分割や構造体・ポインタ・配列処理、アルゴリズムの実装、エラー原因の切り分け方まで、実習課題を進めるうえで役立つ実践的なポイントを解説・補足するページです。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: 'プログラム設計と関数分割の基本',
        summary: '処理を小さな関数に整理し、読みやすく再利用しやすいコードを書くコツを整理します。',
        supplement:
          '引数と戻り値の設計方法や、変数のスコープ（有効範囲）を意識することで、バグの少ない実装ができるようになります。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: 'つまずきやすいエラーとデバッグの進め方',
        summary: 'コンパイルエラー・実行時エラーの読み取り方と、原因を特定する手順を補足します。',
        supplement:
          'エラーメッセージの行番号を確認する習慣や、途中経過の変数を出力して期待値と比較する切り分け手法をまとめていきます。',
      },
    ],
    glossary: [
      { term: 'スコープ（有効範囲）', desc: '変数や関数を参照できる範囲のこと。ローカル変数とグローバル変数の違いに注意。' },
      { term: 'デバッグ', desc: 'プログラムの不具合（バグ）の原因を特定し、正しく動作するように修正する作業。' },
      { term: 'アルゴリズム', desc: 'ある問題を解決するための計算手順や処理の流れを体系化したもの。' },
    ],
  },
  {
    id: 'information-theory',
    code: '08',
    name: '情報理論',
    enName: 'INFORMATION THEORY',
    accent: '#f9a8d4',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="7" height="14" rx="1.5"/><path d="M14 7h7M14 12h7M14 17h5"/><path d="M6.5 9v6"/></svg>`,
    shortDesc: '情報量・エントロピー・情報源符号化（ハフマン符号等）・通信路容量と誤り訂正符号の基礎を整理します。',
    overview:
      'シャノンの情報理論を出発点に、自己情報量・エントロピー・相互情報量の定義から、クラフトの不等式やハフマン符号などの情報源符号化、通信路容量と誤り訂正符号の基礎までを体系的にまとめるページです。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: '自己情報量とエントロピー（平均情報量）の基礎',
        summary: '事象の生起確率から情報量を定義し、情報源の不確かさを表すエントロピーの性質を整理します。',
        supplement:
          '対数の底に 2 を用いるビット（bit）単位の扱いと、条件付きエントロピー・結合エントロピー・相互情報量の関係を図式（ベン図）で直観的に理解するのがポイントです。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: '情報源符号化と通信路符号化の考え方',
        summary: 'データ圧縮（ハフマン符号・シャノン-ファノ符号）と雑音下での信頼性向上（通信路容量・誤り訂正）の違いを補足します。',
        supplement:
          '平均符号長の下限を与えるシャノンの情報源符号化定理と、誤り確率を任意に小さくできる通信路符号化定理の対比を押さえておくと全体像がつかめます。',
      },
    ],
    glossary: [
      { term: 'エントロピー H(X)', desc: '情報源が出力する記号1個あたりの平均情報量。確率分布が一様なときに最大となる。' },
      { term: '相互情報量 I(X; Y)', desc: '一方の確率変数 Y を観測することで得られる、もう一方 X に関する情報量。通信路容量の定義に用いる。' },
      { term: 'ハフマン符号', desc: '出現確率の高い記号に短い符号語を割り当てることで平均符号長を最小化する代表的な最適接頭符号。' },
    ],
  },
];

export function getSubjectById(id) {
  return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
}
