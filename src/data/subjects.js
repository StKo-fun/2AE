export const SUBJECTS = [
  {
    id: 'electromagnetics',
    code: '01',
    name: '電磁気工学',
    enName: 'ELECTROMAGNETICS',
    accent: '#7dd3fc',
    shortDesc: '電場・磁場の性質と法則を整理し、数式の物理的な意味をわかりやすく補足します。',
    overview:
      '静電界・静磁界から電磁誘導、マクスウェル方程式まで、目に見えない電磁気現象を直感的なイメージと数式の両面から丁寧に解説・補足するページです。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: 'クーロンの法則と電場の考え方',
        summary: '電荷同士に働く力と「場（フィールド）」という視点の基本を整理します。',
        supplement:
          '授業で扱ったベクトル表記の意味や、点電荷が複数あるときの重ね合わせの原理について、図解イメージとともに今後ここへ追記していきます。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: 'ベクトル解析（発散・回転）の直感イメージ',
        summary: 'ガウスの法則やアンペールの法則で登場する div・rot の意味を補足します。',
        supplement:
          '数式を暗記するのではなく、「湧き出し（div）」と「渦（rot）」として捉えると、電磁気の基本法則が一気に整理しやすくなります。',
      },
    ],
    glossary: [
      { term: '電場（電界） E', desc: '単位正電荷あたりに働く静電気力の大きさ・向きを表すベクトル量。' },
      { term: 'ガウスの法則', desc: '閉曲面を貫く電気力線の総数が、内部の総電荷量に比例するという基本法則。' },
      { term: '電磁誘導', desc: '回路を貫く磁束の時間変化によって起電力が生じる現象（ファラデーの法則）。' },
    ],
  },
  {
    id: 'electronics',
    code: '02',
    name: 'エレクトロニクスの基礎',
    enName: 'FUNDAMENTALS OF ELECTRONICS',
    accent: '#93c5fd',
    shortDesc: '半導体・ダイオード・トランジスタなど、電子デバイスの動作原理を基礎から補足します。',
    overview:
      'キャリア（電子・正孔）の振る舞いから、pn接合、ダイオード、トランジスタの増幅・スイッチング動作まで、電子回路の土台となる原理をまとめます。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: '半導体とキャリア（電子・正孔）の基礎',
        summary: '真性半導体と n型・p型半導体の違い、ドーピングの役割を整理します。',
        supplement:
          '価電子帯・伝導帯のエネルギーバンド図の見方や、なぜ不純物をわずかに混ぜるだけで電気伝導度が大きく変わるのかを補足していきます。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: 'pn接合と空乏層のしくみ',
        summary: 'ダイオードが電流を一方向だけに流す理由をステップごとに確認します。',
        supplement:
          '順方向バイアスと逆方向バイアスをかけたときの空乏層の幅の変化を、電流-電圧（I-V）特性と結びつけて理解するのがポイントです。',
      },
    ],
    glossary: [
      { term: '正孔（ホール）', desc: '電子が抜けた穴を正の電荷を持つ粒子のようにみなしたもの。' },
      { term: '空乏層', desc: 'pn接合の界面付近で自由キャリアがほとんど存在しなくなった領域。' },
      { term: 'トランジスタ', desc: '微小な入力信号で大きな電流を制御し、増幅やスイッチングを行う能動素子。' },
    ],
  },
  {
    id: 'circuits',
    code: '03',
    name: '電気回路2',
    enName: 'ELECTRIC CIRCUITS 2',
    accent: '#a5f3fc',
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
    shortDesc: '2進数・論理回路・CPUの動作原理など、コンピュータが動くしくみを基礎から解説します。',
    overview:
      '情報の数値表現（2進数・補数・浮動小数点）から、論理ゲート・組み合わせ回路・順序回路、CPUの命令実行サイクルまでを段階的に解説・補足します。',
    lectures: [
      {
        number: '第1回',
        category: 'explanation',
        categoryLabel: '本編解説',
        title: '2進数・16進数と負の数の表現（2の補数）',
        summary: 'コンピュータ内部で数値がどのようにビット列として表現されるかを整理します。',
        supplement:
          'なぜ「2の補数」を使うと減算を加算回路だけで計算できるのか、桁あふれ（オーバーフロー）の判定方法と合わせて補足します。',
      },
      {
        number: '補足',
        category: 'supplement',
        categoryLabel: '発展・補足',
        title: '論理回路とブール代数・カルノー図',
        summary: 'AND・OR・NOT の組み合わせから加算器を設計する流れと論理式の簡単化を補足します。',
        supplement:
          '半加算器と全加算器の真理値表を比較し、複数ビットの計算がどのように構成されるかを追いやすくまとめていきます。',
      },
    ],
    glossary: [
      { term: '2の補数', desc: 'ビット反転して1を加えることで負の整数を表現する標準的な方式。' },
      { term: '真理値表', desc: '論理回路のすべての入力パターンに対する出力値を一覧にした表。' },
      { term: '命令サイクル', desc: 'CPUが命令の取り出し（フェッチ）・解読・実行を繰り返す基本動作。' },
    ],
  },
  {
    id: 'programming-practice-2',
    code: '07',
    name: 'プログラミング実習2',
    enName: 'PROGRAMMING PRACTICE 2',
    accent: '#86efac',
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
];

export function getSubjectById(id) {
  return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
}
