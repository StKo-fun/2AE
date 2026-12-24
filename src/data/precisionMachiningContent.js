/**
 * 精密加工法（Precision Machining）専用のリッチ学習コンテンツ
 * 参照元：レポート課題1（問題・解答tex：問0〜問6）、レポート課題2（問題・解答tex：問1〜問4）、
 *        期末試験過去問（2024年度・2025年度）、講義資料 第1回〜第13回、板書ノート
 */

export const PRECISION_MACHINING_CONTENT = {
  notice:
    '**レポート課題1（問0〜問6）・レポート課題2（問1〜問4）**と**過去問2年分（2024・2025年度）**、全13回講義資料・板書ノートを完全統合しました。**過去問のほぼ全問がレポート課題1・2からの直接出題**であり、試験では「**図を描いて＋括弧内の指定キーワードをすべて用いて説明する**」ことが必須です。本ページではレポート頻出テーマを最重点で対策できます。',

  examFocusTocLabel: '◎ レポート直結 6大必出',
  examFocusKicker: 'EXAM PRIORITY — REPORTS 1 & 2 × 2024 & 2025 PAST EXAMS',
  examFocusHeading: '◎ 期末試験 6大必出テーマ（レポート課題直結）',

  essayTocLabel: '◎ 図解＆キーワード論述ドリル（全6題）',
  essayKicker: 'DIAGRAM & KEYWORD ESSAY DRILL — EXAM FORMAT',
  essayHeading: '◎ 図を描いて答える論述ドリル（全6題：指定キーワード完全網羅）',

  unitsTocLabel: '単元別・全13回講義解説',
  unitsKicker: 'LECTURE NOTES #01 – #13 & BLACKBOARD NOTES',
  unitsHeading: '単元別・授業資料＆板書 詳細解説（第1回〜第13回）',

  quizTocLabel: '4択問題演習（全20問）',

  exercisesTocLabel: 'レポート1・2＆過去問全解答',
  exercisesHeading: 'レポート課題1・2 ＆ 過去問2年分（2025・2024）完全解答',

  // ◎ 期末試験 6大必出テーマ（レポート課題1・2直結：3×2グリッド）
  examHighlights: [
    {
      tag: '必出 1（レポート1 問1 / 2024・2025 問1【2年連続】）',
      title: '工作機械の母性の原理と創成加工 vs 成形加工',
      targetAnchor: '#drill-mother-principle',
      summary:
        '「部品精度は工作機械自身の機械精度で決まる」母性の原理と、単刃バイトの点接触による**創成加工**が、広幅接触の総型バイトによる**成形加工**より高精度な理由（切削抵抗・たわみ・振動・工具製作誤差）を図解で説明。',
      keyFormula: '$$\\text{精度：創成加工（単刃バイト・点接触）} \\gt \\text{成形加工（総型バイト・広幅接触）}$$',
    },
    {
      tag: '必出 2（レポート1 問0・2・6 / 2024・2025 問2【2年連続】）',
      title: '表面粗さ（$R_a, R_z/R_{\\max}$）・理論粗さ式・3加工比較',
      targetAnchor: '#drill-surface-roughness',
      summary:
        '粗さ曲線・平均線・基準長さ $L$ による $R_a$ と $R_z$（旧 $R_{\\max}$）の定義図、円弧刃先の $R_{\\max} \\approx f^2/(8R)$、直線切れ刃の (3.3) 式、および切削・研削・研磨の $R_a$ と加工速度のトレードオフを押さえる。',
      keyFormula: '$$R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx, \\quad R_{\\max} = R_p + R_v \\approx \\frac{f^2}{8R}$$',
    },
    {
      tag: '必出 3（レポート1 問3 / 2024・2025 問3【2年連続】）',
      title: '鏡面切削加工（単結晶ダイヤモンドバイト・Al・光学応用）',
      targetAnchor: '#drill-mirror-cutting',
      summary:
        '粒界のない単結晶ダイヤモンドバイトによる軟質非鉄金属（アルミニウム・無酸素銅等）の直接鏡面加工。研磨不要による高能率・高形状自由度の利点と、ピックアップレンズ・ポリゴンミラー等の応用例（鉄系不向きの理由も重要）。',
      keyFormula: '$$\\text{単結晶ダイヤモンド} + \\text{Al/Cu} \\implies R_a\\text{ 数 nm（数十 nm }R_{\\max}\\text{ 未満）}$$',
    },
    {
      tag: '必出 4（レポート1 問4 / 2024・2025 問4【2年連続】）',
      title: '研削砥石の自生作用（摩耗・脱落・新切れ刃露出）',
      targetAnchor: '#drill-self-sharpening',
      summary:
        '砥石（固定砥粒＋結合剤/バインダ＋気孔）において、砥粒の摩耗（目つぶれ）→研削抵抗増→脱落→結合剤後退→新しい鋭利な砥粒露出のサイクルを図示し、目直しなしで切れ味を維持できる利点を述べる。',
      keyFormula: '$$\\text{初期鋭利} \\to \\text{摩耗(目つぶれ)} \\to \\text{抵抗増} \\to \\text{脱落} \\to \\text{新切れ刃出現}$$',
    },
    {
      tag: '必出 5（レポート1 問5 / 2024・2025 問5【2年連続】）',
      title: '特殊研磨加工（遊離砥粒・滞留時間制御・単位除去形状）',
      targetAnchor: '#drill-special-polishing',
      summary:
        '小径研磨パッドと遊離砥粒（スラリー）を用い、プレストンの法則と**単位除去形状**に基づく**滞留時間制御**でガラス等の非球面形状を高精度創成する仕組み。なぜ研磨が必要か（硬脆材・鏡面・レイリー散乱低減）まで網羅。',
      keyFormula: '$$\\frac{dh}{dt} = k P V \\;\\text{（プレストンの法則）}, \\quad h(x,y) = (f * g)(x,y)$$',
    },
    {
      tag: '必出 6（レポート2 問1〜4 / 2024 問6・7 / 2025 問6）',
      title: '半導体前工程・露光（ポジ/ネガ）・解像度式・ドライエッチング',
      targetAnchor: '#drill-semiconductor-litho',
      summary:
        '前工程5工程（洗浄・成膜・露光・エッチング・不純物注入）のループ、フォトマスクとネガ/ポジ型レジストの現像比較、解像度 $R=k_1\\lambda/NA$ と光源変遷（i線→KrF→ArF→液浸→EUV）、平行平板 RIE の異方性加工を完全整理。',
      keyFormula: '$$R = k_1\\frac{\\lambda}{NA}, \\quad DOF = k_2\\frac{\\lambda}{(NA)^2}, \\quad A_f = 1 - \\frac{R_l}{R_v}$$',
    },
  ],

  // 過去問2年分 × レポート1・2 出題分析と高得点4大ルール
  examStrategy: {
    tocLabel: '過去問2年分×レポート分析',
    kicker: 'PAST EXAM (2024 & 2025) × REPORTS 1 & 2 MAPPING',
    heading: '過去問2年分 × レポート課題 出題分析 ＆ 満点獲得4大ルール',
    rules: [
      {
        badge: '最重点 ①',
        severity: 'danger',
        title: '過去問のほぼ100%がレポート課題1・2からの直接出題',
        detail:
          '2024年度（全7問）・2025年度（全6問）の期末試験は、**全設問がレポート課題1（問1〜6）とレポート課題2（問1・2）と完全一致**しています。レポート課題の内容を図とセットで完璧に再現できれば高得点が確定します。',
      },
      {
        badge: '必須条件 ②',
        severity: 'danger',
        title: '「図を描いて説明」を1問も落とさない',
        detail:
          '過去問冒頭に「**各設問では、図を描いて説明しなさい**」と明記されています。文章だけでは大幅減点になるため、本ページの論述ドリル6題の模式図（バイト/総型バイト、$R_a/R_z$、ダイヤモンド切削、自生作用5段階、滞留時間研磨、露光ポジ/ネガ・RIE）を白紙に素早く描けるように練習しましょう。',
      },
      {
        badge: '必須条件 ③',
        severity: 'danger',
        title: '括弧内の指定キーワードを全語句もれなく使う',
        detail:
          '各設問末尾の括弧内キーワードは**全て使用必須**。2025年度では過去問に新たに「**ポリゴンミラー**」「**ガラス**」「**単位除去形状**」が追加されています。解答後に括弧内の語句にチェックを入れて抜け漏れゼロを確認してください。',
      },
      {
        badge: '次回最有力 ④',
        severity: 'warn',
        title: 'レポート2 問3（解像度式）・問4（RIE）とレポート1 問0も要警戒',
        detail:
          '2024・2025年では未出題ながらレポート課題に含まれている **直線切れ刃の(3.3)式導出**、**解像度の式 $R=k_1\\lambda/NA$ と光源変遷（i線・KrF・ArF）**、**ドライエッチング（RIE・等方性/異方性）** は次回の新規出題最有力候補です。',
      },
    ],
    trendTable: {
      headers: ['テーマ（レポート出典）', '2024年度 期末 (2025.1.23)', '2025年度 期末 (2026.1.15)', '指定キーワード ＆ 満点ポイント'],
      rows: [
        [
          '**母性の原理・創成 vs 成形**<br/>（レポート1 問1）',
          '**問1**（図＋理由説明）',
          '**問1**（図1穴埋め①創成②成形＋説明）',
          '創成加工, 成形加工, バイト, 総型バイト, 機械精度（切削抵抗・たわみ・振動・工具誤差）',
        ],
        [
          '**表面粗さ定義・理論粗さ・3加工比較**<br/>（レポート1 問0・2・6）',
          '**問2**（$R_a, R_{\\max}$＋円弧ノーズ $f^2/(8R)$）',
          '**問2**（図2/3 $R_a, R_z$ 名称・意味＋3加工の $R_a$ 傾向）',
          '粗さ曲線, $R_a$, $R_z$($R_{\\max}$), 平均線, 基準長さ $L$, $f^2/(8R)$, 切削/研削/研磨の傾向',
        ],
        [
          '**鏡面切削加工**<br/>（レポート1 問3）',
          '**問3**（図＋利点・応用例）',
          '**問3**（図＋利点・応用例：ポリゴンミラー追加）',
          '表面粗さ, アルミニウム, 鏡面切削, ダイヤモンドバイト, ピックアップレンズ, **ポリゴンミラー**（鉄系不可も加点）',
        ],
        [
          '**砥石の自生作用**<br/>（レポート1 問4）',
          '**問4**（図示＋利点）',
          '**問4**（図示＋利点）',
          '砥石, 固定砥粒, 結合剤(バインダ), 脱落, 摩耗（5段階図＋目直し不要で切れ味維持）',
        ],
        [
          '**特殊研磨加工**<br/>（レポート1 問5）',
          '**問5**（用途・必要性含む）',
          '**問5**（同左：**ガラス**追加）',
          '遊離砥粒, 滞留時間制御, **単位除去形状**, 研磨工具(パッド), 表面粗さ, **ガラス**, 非球面形状',
        ],
        [
          '**半導体前工程フロー**<br/>（レポート2 問1）',
          '**問6**（フローチャート＋説明）',
          '—（再出題有力）',
          '洗浄, 成膜, リソグラフィ(露光), エッチング, 不純物注入（繰り返し積層＋露光が $1/2\\sim 2/3$）',
        ],
        [
          '**露光（ポジ/ネガ）**<br/>（レポート2 問2）',
          '**問7**（説明＋露光の役割）',
          '**問6**（説明＋露光の役割・2年連続）',
          'フォトマスク, ネガ型レジスト, ポジ型レジスト, 現像, 光照射（役割＝デザインルール決定・保護マスク形成）',
        ],
        [
          '**解像度式・光源変遷 / RIE**<br/>（レポート2 問3・問4）',
          '—',
          '—（**今年度新規出題最有力**）',
          '開口数 $NA$, 波長 $\\lambda$, i線/KrF/ArF / RIE, レジストマスク, イオン, 等方性, 異方性（直進イオン＋側壁保護膜）',
        ],
      ],
    },
  },

  // ◎ 図を描いて答える論述ドリル（全6題：レポート1・2＆過去問完全対応）
  essayDrills: [
    {
      id: 'mother-principle',
      badge: '◎ 最頻出 ①（レポート1 問1 / 2024・2025 問1【2年連続】）',
      title: '① 工作機械の母性の原理と創成加工・成形加工の精度比較',
      situation:
        '必須キーワード：**創成加工・成形加工・バイト・総型バイト・機械精度**。母性の原理を定義し、創成加工と成形加工のどちらが高精度な加工を行えるか、図を描いて理由まで論述する。',
      svg: `
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="創成加工（単刃バイトの点接触送り）と成形加工（総型バイトの広幅転写）の比較模式図">
          <defs>
            <pattern id="pmGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#pmGrid1)" />

          <!-- Left: 創成加工 -->
          <text x="118" y="22" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="600">① 創成加工（高精度）</text>
          <line x1="26" y1="78" x2="210" y2="78" stroke="rgba(226,232,240,0.4)" stroke-dasharray="6 3 2 3" />
          <path d="M 46 52 L 82 52 Q 118 28 154 52 L 190 52 L 190 104 L 154 104 Q 118 128 82 104 L 46 104 Z" fill="rgba(186,230,253,0.12)" stroke="#bae6fd" stroke-width="1.5" />
          <path d="M 46 104 L 82 104 Q 118 128 154 104 L 190 104" fill="none" stroke="#e5c88e" stroke-width="1.6" stroke-dasharray="4 3" />
          <!-- Single point tool -->
          <polygon points="134,114 124,136 124,166 146,166 146,136" fill="rgba(148,163,184,0.35)" stroke="#e2e8f0" stroke-width="1.4" />
          <circle cx="134" cy="114" r="3.2" fill="#f87171" />
          <text x="152" y="132" fill="#fca5a5" font-size="9.5">微小な点接触</text>
          <text x="135" y="156" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="600">バイト</text>
          <path d="M 78 180 Q 118 192 158 180" fill="none" stroke="#7dd3fc" stroke-width="1.6" />
          <polygon points="162,179 154,177 156,184" fill="#7dd3fc" />
          <text x="118" y="203" text-anchor="middle" fill="#bae6fd" font-size="9.5">送り（NC運動軌跡で創成）</text>

          <line x1="240" y1="20" x2="240" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: 成形加工 -->
          <text x="362" y="22" text-anchor="middle" fill="#f5e3bc" font-size="11.5" font-weight="600">② 成形加工（能率重視）</text>
          <line x1="270" y1="78" x2="454" y2="78" stroke="rgba(226,232,240,0.4)" stroke-dasharray="6 3 2 3" />
          <path d="M 290 52 L 326 52 Q 362 28 398 52 L 434 52 L 434 104 L 398 104 Q 362 128 326 104 L 290 104 Z" fill="rgba(186,230,253,0.12)" stroke="#bae6fd" stroke-width="1.5" />
          <!-- Form tool -->
          <path d="M 294 118 L 326 118 Q 362 142 398 118 L 430 118 L 430 166 L 294 166 Z" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.5" />
          <text x="362" y="154" text-anchor="middle" fill="#f5e3bc" font-size="9.8" font-weight="600">総型バイト（広幅接触）</text>
          <!-- Force arrows -->
          <line x1="362" y1="192" x2="362" y2="170" stroke="#f87171" stroke-width="1.8" />
          <polygon points="362,166 358,173 366,173" fill="#f87171" />
          <text x="362" y="204" text-anchor="middle" fill="#fca5a5" font-size="9.5">送り（大抵抗・たわみ・振動大）</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：工作機械の母性の原理を正確に定義する',
          detail:
            '工作機械によって加工される部品の寸法精度・形状精度・面精度は、その部品を加工する工作機械自身が持つ運動精度や剛性などの**機械精度**が転写されて決まり、**母なる工作機械の機械精度を超える精度の部品は通常の機械加工では作れない**という原理。',
        },
        {
          step: 'ステップ 2：結論を明示する（創成加工の方が高精度）',
          detail:
            '2025年問1のように「左図＝**創成加工**（単刃**バイト**）、右図＝**成形加工**（**総型バイト**）」を正確に答え、**創成加工の方が精度の高い加工を行える**と明言する。',
        },
        {
          step: 'ステップ 3：高精度になる2つの理由を述べる',
          detail:
            '① **切削抵抗・たわみ・振動・熱変形の差**：**成形加工**は**総型バイト**の広い刃幅全体が一度に接触するため切削抵抗が大きく、工具・工作物のたわみやびびり振動・発熱で実効的な**機械精度**が低下する。対して**創成加工**は単刃**バイト**が微小な点で接触しながら送られるため抵抗が小さく、高い**機械精度**をそのまま転写できる。<br/>② **工具製作誤差の差**：複雑な輪郭をもつ**総型バイト**は高精度製作が難しく工具誤差・偏摩耗がそのまま転写されるが、単純形状の**バイト**は高精度に仕上げやすい。',
        },
      ],
      modelAnswer:
        '**工作機械の母性の原理**とは、加工される部品の精度はそれを加工する工作機械自身の**機械精度**（運動精度・位置決め精度・剛性）が転写されて決まり、母なる機械の精度以上の部品は通常の加工では得られないという原理である。**創成加工**と**成形加工**では**創成加工**の方が高精度な加工が行える。**成形加工**は目的形状の反転輪郭をもつ**総型バイト**を全面に押し当てるため接触幅が広く切削抵抗が増大し、たわみ・振動・熱変形や**総型バイト**自身の製作誤差が形状に転写される。一方、**創成加工**は単刃**バイト**が微小な点で接触して送られるため切削抵抗や発熱が小さく、工作機械本来の高い**機械精度**を最大限に発揮して高精度な輪郭を創成できる。',
    },
    {
      id: 'surface-roughness',
      badge: '◎ 最頻出 ②（レポート1 問0・2・6 / 2024・2025 問2【2年連続】）',
      title: '② 表面粗さの定義（$R_a, R_z/R_{\\max}$）と切削理論粗さ $R_{\\max} \\approx f^2/(8R)$',
      situation:
        '必須キーワード：**表面粗さ・粗さ曲線・算術平均粗さ $R_a$・最大高さ $R_{\\max}$（現行JIS $R_z$）・平均線・基準長さ $L$・送り量 $f$・工具先端半径 $R$**。2種類の定義を図解し、円弧刃先での $R_{\\max} \\approx f^2/(8R)$ の導出と切削・研削・研磨の $R_a$ 傾向まで押さえる。',
      svg: `
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="算術平均粗さRa・最大高さRz(Rmax)の定義と円弧刃先による理論仕上げ面粗さf^2/(8R)の幾何モデル">
          <defs>
            <pattern id="pmGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#pmGrid2)" />

          <!-- Left: Ra and Rz -->
          <text x="122" y="21" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">粗さ曲線：R_a と R_z (R_max)</text>
          <line x1="28" y1="96" x2="216" y2="96" stroke="#94a3b8" stroke-width="1.2" />
          <text x="219" y="99" fill="#94a3b8" font-size="9">平均線</text>
          <!-- Roughness curve -->
          <path d="M 32 96 Q 46 58 60 96 Q 74 132 88 96 Q 102 48 116 96 Q 130 142 144 96 Q 158 66 172 96 Q 186 126 200 96" fill="none" stroke="#7dd3fc" stroke-width="1.8" />
          <!-- Rp and Rv lines -->
          <line x1="32" y1="48" x2="210" y2="48" stroke="#f87171" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="32" y1="142" x2="210" y2="142" stroke="#86efac" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="102" y1="96" x2="102" y2="48" stroke="#f87171" stroke-width="1.4" />
          <text x="108" y="72" fill="#fca5a5" font-size="9">R_p</text>
          <line x1="130" y1="96" x2="130" y2="142" stroke="#86efac" stroke-width="1.4" />
          <text x="136" y="124" fill="#86efac" font-size="9">R_v</text>
          <!-- Rz bracket -->
          <line x1="205" y1="48" x2="205" y2="142" stroke="#e5c88e" stroke-width="1.8" />
          <text x="198" y="64" text-anchor="end" fill="#f5e3bc" font-size="9.5" font-weight="600">R_z(R_max)</text>
          <!-- Baseline L -->
          <line x1="32" y1="162" x2="200" y2="162" stroke="#e2e8f0" stroke-width="1.3" />
          <text x="116" y="177" text-anchor="middle" fill="#e2e8f0" font-size="9.5">基準長さ L</text>
          <text x="116" y="198" text-anchor="middle" fill="#bae6fd" font-size="9.2">Ra = (1/L)∫|f(x)|dx ／ Rz = Rp + Rv</text>

          <line x1="252" y1="20" x2="252" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Circular tool nose f^2/(8R) -->
          <text x="366" y="21" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">円弧刃先（半径 R・送り f）</text>
          <!-- Scallop profile -->
          <path d="M 278 134 A 52 52 0 0 1 358 134 A 52 52 0 0 1 438 134" fill="none" stroke="#7dd3fc" stroke-width="2" />
          <!-- Center O -->
          <circle cx="318" cy="172" r="2.6" fill="#e5c88e" />
          <text x="307" y="178" fill="#f5e3bc" font-size="9.5">O</text>
          <!-- Triangle OAB -->
          <line x1="318" y1="172" x2="358" y2="134" stroke="#e5c88e" stroke-width="1.4" />
          <line x1="318" y1="172" x2="318" y2="120" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2" />
          <line x1="318" y1="134" x2="358" y2="134" stroke="#99f6e4" stroke-width="1.4" />
          <text x="342" y="160" fill="#f5e3bc" font-size="9.5">R</text>
          <text x="338" y="129" fill="#ccfbf1" font-size="9">f/2</text>
          <!-- Peak to valley Ry -->
          <line x1="318" y1="120" x2="358" y2="120" stroke="#f87171" stroke-width="1" stroke-dasharray="3 2" />
          <line x1="372" y1="120" x2="372" y2="134" stroke="#f87171" stroke-width="1.8" />
          <text x="378" y="131" fill="#fca5a5" font-size="9.5">R_max(Ry)</text>
          <!-- Feed f -->
          <line x1="318" y1="92" x2="398" y2="92" stroke="#bae6fd" stroke-width="1.4" />
          <text x="358" y="86" text-anchor="middle" fill="#bae6fd" font-size="9.5">送り量 f</text>
          <text x="366" y="198" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="600">R² = (R−Ry)² + (f/2)² → Ry ≈ f²/(8R)</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：Ra（算術平均粗さ）と Rz / Rmax（最大高さ）の定義',
          detail:
            '断面曲線からうねり成分を除いた**粗さ曲線**から**基準長さ $L$** を抜き取り、偏差二乗和最小の直線（**平均線**）を $x$ 軸、高さを $f(x)$ とする。<br/>・**算術平均粗さ $R_a$**：平均線からの偏差の絶対値を平均した値 $R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$（突発傷に左右されにくく面全体を安定評価）。<br/>・**最大高さ $R_z$（旧 JIS $R_{\\max}, R_y$）**：基準長さ内の最高山頂高さ $R_p$ と最深谷底深さ $R_v$ の和 $R_z = R_p + R_v$（局所的な最大凹凸が重要な光学面・密着面評価に適する）。',
        },
        {
          step: 'ステップ 2：円弧刃先（半径 R・送り f）の理論最大高さ R_max ≈ f²/(8R) を導出',
          detail:
            'ノーズ半径 $R$ の工具を1回転あたり送り量 $f$ で送ると、加工面には円弧の送りマーク（カスパ）が周期 $f$ で転写される。直角三角形に三平方の定理を適用すると $R^2 = (R - R_{\\max})^2 + (f/2)^2 \\implies 2R R_{\\max} - R_{\\max}^2 = f^2/4$。$R \\gg R_{\\max}$ より $R_{\\max}^2 \\approx 0$ と近似して **$R_{\\max} \\approx \\dfrac{f^2}{8R}$** を得る（$f$ を小さく、$R$ を大きくすると面粗さが向上）。',
        },
        {
          step: 'ステップ 3：切削・研削・研磨における Ra の傾向（2025 問2(3)）',
          detail:
            '除去単位が微小になる順に **$R_a$ は「切削（約 $0.8\\sim 12.5\\,\\mu\\text{m}$）＞ 研削（約 $0.05\\sim 1.6\\,\\mu\\text{m}$）＞ 研磨（数 $\\text{nm}$〜サブ $\\text{nm}$）」と大幅に小さく（滑らかに）なる**。一方、加工速度は逆に「切削 ＞ 研削 ＞ 研磨」と低下するトレードオフがある。',
        },
      ],
      modelAnswer:
        '断面曲線からうねりを除いた**粗さ曲線**の**基準長さ $L$** において、**平均線**からの高さ偏差の絶対値平均が**算術平均粗さ $R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$**（面全体の平均的な粗さ）、平均線から最高山頂までの高さ $R_p$ と最深谷底までの深さ $R_v$ の和が**最大高さ $R_z$（旧 JIS $R_{\\max}$）$= R_p + R_v$**（局所的な最大凹凸）である。円弧状ノーズ半径 $R$・**送り量 $f$** の切削では工具先端円弧が周期 $f$ で転写され、三平方の定理 $R^2 = (R-R_{\\max})^2 + (f/2)^2$ に $R \\gg R_{\\max}$ の近似を施すと **$R_{\\max} \\approx \\frac{f^2}{8R}$** が得られる。また一般の $R_a$ は **切削 ＞ 研削 ＞ 研磨** の順に小さくなる。',
    },
    {
      id: 'mirror-cutting',
      badge: '◎ 最頻出 ③（レポート1 問3 / 2024・2025 問3【2年連続】）',
      title: '③ 鏡面切削加工（原理・利点・応用例・鉄系不向きの理由）',
      situation:
        '必須キーワード：**表面粗さ・アルミニウム・鏡面切削・ダイヤモンドバイト・ピックアップレンズ・ポリゴンミラー**。図を描いて原理・利点・応用例を論述する。',
      svg: `
        <svg viewBox="0 0 480 205" class="diagram-svg" role="img" aria-label="単結晶ダイヤモンドバイトによるアルミニウム鏡面切削とピックアップレンズ・ポリゴンミラー応用の模式図">
          <defs>
            <pattern id="pmGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="205" rx="10" fill="url(#pmGrid3)" />

          <!-- Left: Mirror cutting -->
          <text x="134" y="21" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">単結晶ダイヤモンドバイトによる鏡面切削</text>
          <rect x="24" y="58" width="58" height="72" rx="4" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.3" />
          <text x="53" y="92" text-anchor="middle" fill="#cbd5e1" font-size="8.8">空気静圧</text>
          <text x="53" y="105" text-anchor="middle" fill="#cbd5e1" font-size="8.8">スピンドル</text>
          <rect x="82" y="46" width="66" height="96" rx="3" fill="rgba(186,230,253,0.18)" stroke="#7dd3fc" stroke-width="1.6" />
          <text x="115" y="88" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="600">アルミニウム</text>
          <text x="115" y="103" text-anchor="middle" fill="#bae6fd" font-size="8.8">(軟質非鉄金属)</text>
          <!-- Mirror reflection -->
          <line x1="148" y1="46" x2="148" y2="142" stroke="#99f6e4" stroke-width="2.6" />
          <line x1="196" y1="54" x2="150" y2="74" stroke="#e5c88e" stroke-width="1.4" />
          <line x1="150" y1="74" x2="196" y2="94" stroke="#e5c88e" stroke-width="1.4" />
          <text x="200" y="64" fill="#f5e3bc" font-size="9">鏡面反射</text>
          <!-- Diamond tool -->
          <polygon points="150,114 176,105 176,125" fill="rgba(153,246,228,0.45)" stroke="#99f6e4" stroke-width="1.5" />
          <rect x="176" y="103" width="54" height="24" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" stroke-width="1.2" />
          <text x="203" y="119" text-anchor="middle" fill="#f8fafc" font-size="8.8">ホルダ</text>
          <text x="150" y="160" text-anchor="middle" fill="#ccfbf1" font-size="9.5" font-weight="600">単結晶ダイヤモンドバイト</text>
          <text x="150" y="176" text-anchor="middle" fill="#cbd5e1" font-size="8.8">（粒界なし・微小切込み＆微小送りf）</text>
          <text x="150" y="193" text-anchor="middle" fill="#fde68a" font-size="9">→ 数 nm Ra（数十 nm Rmax 未満）</text>

          <line x1="274" y1="20" x2="274" y2="190" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Applications -->
          <text x="376" y="21" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">主な利点 ＆ 応用例</text>
          <!-- Polygon mirror -->
          <polygon points="328,44 352,44 364,64 352,84 328,84 316,64" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" stroke-width="1.6" />
          <circle cx="340" cy="64" r="6" fill="#080e1c" stroke="#7dd3fc" stroke-width="1.2" />
          <text x="415" y="60" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="600">ポリゴンミラー</text>
          <text x="415" y="74" text-anchor="middle" fill="#cbd5e1" font-size="8.5">(Al製・レーザプリンタ)</text>
          <!-- Aspheric pickup lens -->
          <path d="M 326 106 Q 354 106 354 128 Q 354 150 326 150 Q 312 128 326 106 Z" fill="rgba(153,246,228,0.22)" stroke="#99f6e4" stroke-width="1.6" />
          <text x="415" y="124" text-anchor="middle" fill="#ccfbf1" font-size="9.5" font-weight="600">ピックアップレンズ</text>
          <text x="415" y="138" text-anchor="middle" fill="#cbd5e1" font-size="8.5">(非球面レンズ・成形金型)</text>
          <text x="376" y="168" text-anchor="middle" fill="#fde68a" font-size="9">利点：研磨不要で高速＋高い形状自由度</text>
          <text x="376" y="185" text-anchor="middle" fill="#fca5a5" font-size="8.8">※鉄系はC拡散で工具摩耗するため不向き</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：なぜ単結晶ダイヤモンドバイトで鏡面切削ができるか',
          detail:
            '超硬や焼結工具は結晶粒界による刃先の微小欠けがあるため微小切込みに限界がある。**単結晶ダイヤモンドバイト**は結晶粒界を持たず原子レベルで鋭利・平滑な切れ刃を作れるため、空気静圧スピンドル等の超精密旋盤で微小切込み・微小送り $f$ の切削を行っても刃先が破損せず、**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）とサブミクロン形状精度の**鏡面切削**が実現できる。',
        },
        {
          step: 'ステップ 2：利点と対象材料（鉄系が不向きな理由）',
          detail:
            '・**利点**：本来、鏡面は加工速度の遅い研磨で得るものだが、加工の速い切削で直接鏡面を得られるため、**生産性（加工速度）と非球面などの形状自由度が大幅に向上**する。<br/>・**対象材料**：**アルミニウム**・無酸素銅・無電解ニッケル・光学プラスチックなどの軟質非鉄材料（※鉄系材料はダイヤモンドの炭素が鉄へ熱化学的に拡散して激しく工具摩耗するため不向き）。',
        },
        {
          step: 'ステップ 3：代表的な応用例（2025年追加キーワード含む）',
          detail:
            'レーザプリンタ用の**アルミニウム**製**ポリゴンミラー**、HDD磁気ディスク基板・感光ドラム、軸はずし放物面鏡・凹球面ミラー、光ディスク用非球面**ピックアップレンズ**（およびその射出成形金型・グレーティングレンズ原版）。',
        },
      ],
      modelAnswer:
        '**鏡面切削**とは、高精度な空気静圧スピンドルを備えた超精密旋盤と、結晶粒界がなく極めて鋭利な切れ刃を形成できる単結晶**ダイヤモンドバイト**を用い、微小切込み・微小送りで**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）の鏡面を直接削り出す加工法である。通常は加工速度の遅い研磨を要する鏡面を高速な切削で得られるため、**生産性が高く、非球面など複雑な3次元形状の自由度に優れる**という利点がある。鉄系はダイヤモンドの炭素拡散により工具摩耗するため不向きだが、**アルミニウム**や無酸素銅・樹脂に最適であり、**アルミニウム**製の**ポリゴンミラー**、HDD基板、光ディスク用非球面**ピックアップレンズ**（および成形金型）の加工に応用される。',
    },
    {
      id: 'self-sharpening',
      badge: '◎ 最頻出 ④（レポート1 問4 / 2024・2025 問4【2年連続】）',
      title: '④ 砥石の自生作用（5段階サイクルと利点）',
      situation:
        '必須キーワード：**砥石・固定砥粒・結合剤（固定剤／バインダ）・脱落・（砥粒の）摩耗**。5段階の図を描いて自生作用のメカニズムと利点を論述する。',
      svg: `
        <svg viewBox="0 0 480 180" class="diagram-svg" role="img" aria-label="砥石の自生作用の5段階（初期状態・摩耗・抵抗増・脱落・新切れ刃露出）模式図">
          <defs>
            <pattern id="pmGrid4" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="180" rx="10" fill="url(#pmGrid4)" />
          <text x="240" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">砥石の自生作用サイクル（5ステップ）</text>

          <!-- 5 boxes -->
          <g font-size="8.6" text-anchor="middle">
            <!-- 1 -->
            <rect x="12" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(125,211,252,0.4)" />
            <text x="52" y="46" fill="#7dd3fc" font-weight="600">(1) 初期状態</text>
            <rect x="18" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="40,70 64,76 42,84" fill="#7dd3fc" />
            <polygon points="40,100 64,106 42,114" fill="#7dd3fc" />
            <polygon points="24,86 38,91 26,97" fill="#99f6e4" />
            <text x="68" y="96" fill="#bae6fd" font-size="7.5">鋭利な</text>
            <text x="68" y="106" fill="#bae6fd" font-size="7.5">固定砥粒</text>

            <!-- 2 -->
            <rect x="106" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(229,200,142,0.4)" />
            <text x="146" y="46" fill="#f5e3bc" font-weight="600">(2) 砥粒の摩耗</text>
            <rect x="112" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="134,70 150,73 150,81 136,84" fill="#e5c88e" />
            <polygon points="134,100 150,103 150,111 136,114" fill="#e5c88e" />
            <polygon points="118,86 132,91 120,97" fill="#99f6e4" />
            <text x="165" y="96" fill="#fde68a" font-size="7.5">先端平坦</text>
            <text x="165" y="106" fill="#fde68a" font-size="7.5">(目つぶれ)</text>

            <!-- 3 -->
            <rect x="200" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(248,113,113,0.45)" />
            <text x="240" y="46" fill="#fca5a5" font-weight="600">(3) 抵抗増大</text>
            <rect x="206" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="228,70 242,73 242,81 230,84" fill="#f87171" />
            <polygon points="228,100 242,103 242,111 230,114" fill="#f87171" />
            <line x1="270" y1="77" x2="246" y2="77" stroke="#f87171" stroke-width="1.6" />
            <polygon points="243,77 249,74 249,80" fill="#f87171" />
            <line x1="270" y1="107" x2="246" y2="107" stroke="#f87171" stroke-width="1.6" />
            <polygon points="243,107 249,104 249,110" fill="#f87171" />
            <text x="256" y="96" fill="#fca5a5" font-size="7.5">研削抵抗</text>

            <!-- 4 -->
            <rect x="294" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(248,113,113,0.45)" />
            <text x="334" y="46" fill="#fca5a5" font-weight="600">(4) 砥粒脱落</text>
            <rect x="300" y="54" width="28" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="346,74 358,77 358,85 348,87" fill="#fca5a5" />
            <line x1="330" y1="77" x2="344" y2="80" stroke="#f87171" stroke-width="1.3" />
            <polygon points="346,104 358,107 358,115 348,117" fill="#fca5a5" />
            <line x1="330" y1="107" x2="344" y2="110" stroke="#f87171" stroke-width="1.3" />
            <polygon points="306,86 320,91 308,97" fill="#99f6e4" />
            <text x="352" y="66" fill="#fca5a5" font-size="7.5">破砕・脱落</text>

            <!-- 5 -->
            <rect x="388" y="32" width="80" height="110" rx="6" fill="rgba(15,23,42,0.7)" stroke="rgba(153,246,228,0.5)" />
            <text x="428" y="46" fill="#99f6e4" font-weight="600">(5) 新刃露出</text>
            <rect x="394" y="54" width="20" height="78" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
            <polygon points="408,84 432,90 410,98" fill="#99f6e4" />
            <polygon points="408,112 430,117 410,124" fill="#99f6e4" />
            <text x="444" y="75" fill="#ccfbf1" font-size="7.5">結合剤後退</text>
            <text x="444" y="106" fill="#ccfbf1" font-size="7.5">新しい刃!</text>
          </g>

          <!-- Arrows between boxes -->
          <g stroke="#7dd3fc" stroke-width="1.5">
            <line x1="92" y1="88" x2="104" y2="88" />
            <line x1="186" y1="88" x2="198" y2="88" />
            <line x1="280" y1="88" x2="292" y2="88" />
            <line x1="374" y1="88" x2="386" y2="88" />
          </g>
          <text x="240" y="164" text-anchor="middle" fill="#f5e3bc" font-size="9.5">利点：頻繁な目直し（ドレッシング）なしで鋭い切れ味を自動維持し、高硬度材を連続研削できる</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：砥石の3要素と自生作用の定義',
          detail:
            '研削用**砥石**は、微小切れ刃である**固定砥粒**、それを保持する**結合剤（固定剤／バインダ）**、および切りくずポケットとなる**気孔**の3要素からなる。加工進行に伴い鈍化した砥粒が自動的に更新され、切れ味が保たれる現象を**自生作用**という。',
        },
        {
          step: 'ステップ 2：5段階の進行メカニズム（板書＆レポート1対応）',
          detail:
            '(1) 初期状態：鋭利な**固定砥粒**が加工。<br/>(2) **砥粒の摩耗**：加工に伴い刃先が平坦化（目つぶれ）。<br/>(3) 抵抗増大：切れ味低下により砥粒1個に働く研削抵抗が増大。<br/>(4) **脱落**：抵抗が**結合剤（バインダ）**の保持力を超えると摩耗砥粒が破砕・**脱落**。<br/>(5) 新切れ刃出現：表層の**結合剤**も除去されて後退し、内部から新しい鋭利な**固定砥粒**が露出する。',
        },
        {
          step: 'ステップ 3：自生作用の利点と注意点',
          detail:
            '・**利点**：高硬度材（焼入れ鋼・セラミックス等）の研削でも、頻繁な工具交換や目直し（ドレッシング）なしに鋭い切れ味と研削精度を長時間維持し、連続加工できる。<br/>・**注意**：結合力が強すぎると目つぶれ（研削焼け）、弱すぎると早期**脱落**（目こぼれ）を招くため結合度選定が重要。',
        },
      ],
      modelAnswer:
        '**砥石**は硬質な**固定砥粒**を**結合剤（バインダ）**で固めた工具である。研削を続けると表面の**固定砥粒**の先端が平坦化する**摩耗**（目つぶれ）が起こり、切れ味が落ちて研削抵抗が増大する。抵抗が**結合剤（バインダ）**の保持力を超えると摩耗した古い砥粒が破砕・**脱落**し、同時に表層の**結合剤（バインダ）**も削れて後退することで内部から新しい鋭利な**固定砥粒**が露出する。これを**砥石の自生作用**という。この作用により、頻繁な目直しや工具交換を行わなくても自動的に鋭い切れ味を維持でき、高硬度材料の安定した連続精密研削が可能になる利点がある。',
    },
    {
      id: 'special-polishing',
      badge: '◎ 最頻出 ⑤（レポート1 問5 / 2024・2025 問5【2年連続】）',
      title: '⑤ 特殊研磨加工（滞留時間制御・単位除去形状・なぜ研磨が必要か）',
      situation:
        '必須キーワード：**遊離砥粒・滞留時間制御・単位除去形状・研磨工具（研磨パッド）・表面粗さ・ガラス・非球面形状・加工速度**。用途・必要性・仕組みを図解して論述する。',
      svg: `
        <svg viewBox="0 0 480 210" class="diagram-svg" role="img" aria-label="遊離砥粒による凸部トップ除去と小径研磨工具・単位除去形状・滞留時間制御による非球面創成模式図">
          <defs>
            <pattern id="pmGrid5" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="210" rx="10" fill="url(#pmGrid5)" />

          <!-- Left: Free abrasive polishing -->
          <text x="115" y="21" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">遊離砥粒による凸部除去</text>
          <rect x="28" y="48" width="174" height="26" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.4" />
          <text x="115" y="65" text-anchor="middle" fill="#f5e3bc" font-size="9.5" font-weight="600">研磨工具（研磨パッド）</text>
          <line x1="115" y1="30" x2="115" y2="46" stroke="#f87171" stroke-width="1.6" />
          <polygon points="115,48 111,42 119,42" fill="#f87171" />
          <text x="128" y="41" fill="#fca5a5" font-size="8.8">圧力 P</text>
          <!-- Slurry and grains -->
          <rect x="28" y="74" width="174" height="24" fill="rgba(125,211,252,0.12)" />
          <g fill="#ffffff" stroke="#7dd3fc" stroke-width="1.1">
            <circle cx="54" cy="86" r="4" /><circle cx="92" cy="88" r="4" /><circle cx="132" cy="85" r="4" /><circle cx="172" cy="87" r="4" />
          </g>
          <!-- Workpiece wavy top -->
          <path d="M 28 102 Q 46 92 64 102 Q 82 91 100 102 Q 118 92 136 102 Q 154 91 172 102 L 202 102 L 202 142 L 28 142 Z" fill="rgba(186,230,253,0.14)" stroke="#bae6fd" stroke-width="1.4" />
          <line x1="28" y1="97" x2="202" y2="97" stroke="#f87171" stroke-width="1.2" stroke-dasharray="4 2" />
          <text x="115" y="126" text-anchor="middle" fill="#e2e8f0" font-size="9.5">ガラス・光学素子等</text>
          <text x="115" y="160" text-anchor="middle" fill="#fca5a5" font-size="9">凸部のトップを選択除去 → 平坦化</text>
          <text x="115" y="177" text-anchor="middle" fill="#cbd5e1" font-size="8.8">プレストンの法則：dh/dt = kPV</text>
          <text x="115" y="194" text-anchor="middle" fill="#99f6e4" font-size="8.8">表面粗さ：数 nm〜サブ nm Ra</text>

          <line x1="236" y1="20" x2="236" y2="196" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Dwell-time control and unit removal function -->
          <text x="358" y="21" text-anchor="middle" fill="#99f6e4" font-size="10.8" font-weight="600">小径工具による滞留時間制御</text>
          <!-- Small tool -->
          <rect x="342" y="42" width="32" height="22" rx="3" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" />
          <rect x="336" y="64" width="44" height="10" rx="2" fill="rgba(229,200,142,0.35)" stroke="#e5c88e" />
          <text x="424" y="62" text-anchor="middle" fill="#f5e3bc" font-size="8.5">小径研磨工具</text>
          <!-- Unit removal shape -->
          <path d="M 336 86 Q 358 102 380 86" fill="rgba(153,246,228,0.22)" stroke="#99f6e4" stroke-width="1.5" />
          <text x="358" y="110" text-anchor="middle" fill="#ccfbf1" font-size="8.5">単位除去形状 f(x,y)</text>
          <!-- Pre-surface vs Target asphere -->
          <path d="M 262 134 Q 310 124 358 138 Q 406 124 454 134" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
          <path d="M 262 146 Q 358 182 454 146" fill="none" stroke="#7dd3fc" stroke-width="2" />
          <line x1="358" y1="138" x2="358" y2="164" stroke="#f87171" stroke-width="1.6" />
          <text x="398" y="156" fill="#fca5a5" font-size="8.5">加工代 Z₂−Z₁</text>
          <text x="292" y="124" fill="#94a3b8" font-size="8.3">前加工面 Z₁</text>
          <text x="358" y="180" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="600">目標：非球面形状 Z₂</text>
          <text x="358" y="196" text-anchor="middle" fill="#fde68a" font-size="8.5">多く削る箇所ほど送り遅く(滞留時間大)</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：特殊研磨加工（滞留時間制御研磨）の仕組み',
          detail:
            '従来の大径定盤では平面・球面しか磨けない。そこで小径の**研磨工具（研磨パッド）**と微細な**遊離砥粒**（スラリー）を用い、工具を所定時間静止させたときの**単位除去形状** $f(x,y)$ をあらかじめ測定しておく。前加工面 $Z_1$ と目標の**非球面形状** $Z_2$ の偏差（加工代 $Z_2 - Z_1$）を、単位除去形状と工具滞留時間 $g(x,y)$ の畳み込み（コンボリューション）から逆算し、**多く削る場所ほど工具送りを遅くする（滞留時間制御）**NC制御によって高精度な**非球面形状**を創成する。',
        },
        {
          step: 'ステップ 2：用途と「なぜ研磨が必要なのか」を明記する（過去問重要！）',
          detail:
            '・**主な用途**：天体望遠鏡・半導体露光装置・カメラ等の**ガラス**製**非球面形状**レンズ・反射鏡、シリコンウエハなど。<br/>・**なぜ研磨が必要か**：①**ガラス**などの硬脆材料はダイヤモンド切削では脆性破壊を起こし鏡面が得られない、②切削・研削では加工変質層やマイクロクラックが残る、③光学素子では**表面粗さ**が大きいと**レイリー散乱**（波長の4乗に反比例）による光損失が激増するため、ナノ〜サブナノメートルの鏡面と無歪み面を得る最終仕上げとして研磨が不可欠である。',
        },
        {
          step: 'ステップ 3：加工速度と表面粗さの特性',
          detail:
            '除去量は**プレストンの法則**（$dh/dt = kPV$）に従う。ナノ単位の微小除去のため**加工速度**は切削・研削より極めて遅いが、**表面粗さ**は数 $\\text{nm}$〜サブ $\\text{nm}\\,R_a$（PV $0.5\\,\\text{nm}$ 級）と全加工法中で最良となる。',
        },
      ],
      modelAnswer:
        '特殊研磨加工とは、小径の**研磨工具（研磨パッド）**と**遊離砥粒**（スラリー）を用い、工具が単位時間に削り取る**単位除去形状**をもとに、前加工面と目標の**非球面形状**との差（加工代）に応じて各点の送り速度を変える**滞留時間制御**（多く削る箇所ほど遅く送り滞留時間を長くする）によって高精度な自由曲面・**非球面形状**を創成する研磨法である。主にカメラ・露光装置・望遠鏡用の**ガラス**レンズや光学ミラー等の仕上げに用いられる。**ガラス**等の硬脆材料は切削では割れやすく、また研削のままでは加工変質層や粗さが残って光散乱（レイリー散乱）が生じるため、**加工速度**は遅いものの、加工変質層を除去しつつ数 $\\text{nm}$〜サブ $\\text{nm}$ 級の極小の**表面粗さ**を得るために研磨が必要である。',
    },
    {
      id: 'semiconductor-litho',
      badge: '◎ 最頻出 ⑥（レポート2 問1〜4 / 2024 問6・7 / 2025 問6）',
      title: '⑥ 半導体前工程・露光（ポジ/ネガ）・解像度式・ドライエッチング（RIE）',
      situation:
        '必須キーワード：**洗浄・成膜・露光（リソグラフィ）・エッチング・不純物注入**／**フォトマスク・ネガ型レジスト・ポジ型レジスト・現像・光照射**／**開口数・波長・i線・KrF・ArF**／**RIE・レジストマスク・イオン・等方性・異方性**。',
      svg: `
        <svg viewBox="0 0 480 225" class="diagram-svg" role="img" aria-label="露光のポジ型・ネガ型レジスト現像比較と平行平板型RIEによる異方性エッチングの模式図">
          <defs>
            <pattern id="pmGrid6" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(186,230,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="225" rx="10" fill="url(#pmGrid6)" />

          <!-- Left: Lithography Positive vs Negative -->
          <text x="122" y="20" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">露光（光照射 → 現像）</text>
          <!-- Light rays -->
          <g stroke="#c4b5fd" stroke-width="1.3">
            <line x1="50" y1="28" x2="50" y2="72" /><line x1="72" y1="28" x2="72" y2="72" />
            <line x1="172" y1="28" x2="172" y2="72" /><line x1="194" y1="28" x2="194" y2="72" />
            <line x1="104" y1="28" x2="104" y2="50" /><line x1="140" y1="28" x2="140" y2="50" />
          </g>
          <text x="122" y="39" text-anchor="middle" fill="#ddd6fe" font-size="8.5">光照射</text>
          <!-- Photomask -->
          <rect x="34" y="50" width="176" height="8" fill="rgba(186,230,253,0.22)" stroke="#94a3b8" />
          <rect x="88" y="54" width="68" height="6" fill="#f8fafc" />
          <text x="122" y="69" text-anchor="middle" fill="#f5e3bc" font-size="8.5">フォトマスク（中央遮光）</text>

          <!-- Negative resist result -->
          <text x="64" y="92" text-anchor="middle" fill="#f9a8d4" font-size="9" font-weight="600">ネガ型（反転）</text>
          <rect x="20" y="122" width="88" height="16" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
          <rect x="20" y="102" width="26" height="20" fill="rgba(196,181,253,0.45)" stroke="#c4b5fd" />
          <rect x="82" y="102" width="26" height="20" fill="rgba(196,181,253,0.45)" stroke="#c4b5fd" />
          <text x="64" y="116" text-anchor="middle" fill="#fca5a5" font-size="8">未露光溶解</text>
          <text x="64" y="152" text-anchor="middle" fill="#cbd5e1" font-size="7.8">光照射部が硬化残留</text>

          <!-- Positive resist result -->
          <text x="180" y="92" text-anchor="middle" fill="#99f6e4" font-size="9" font-weight="600">ポジ型（同一）</text>
          <rect x="136" y="122" width="88" height="16" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" />
          <rect x="162" y="102" width="36" height="20" fill="rgba(153,246,228,0.4)" stroke="#99f6e4" />
          <text x="148" y="116" text-anchor="middle" fill="#fca5a5" font-size="7.8">溶解</text>
          <text x="211" y="116" text-anchor="middle" fill="#fca5a5" font-size="7.8">溶解</text>
          <text x="180" y="152" text-anchor="middle" fill="#cbd5e1" font-size="7.8">光照射部が可溶除去</text>

          <text x="122" y="177" text-anchor="middle" fill="#fde68a" font-size="8.6">前工程：①洗浄→②成膜→③露光</text>
          <text x="122" y="191" text-anchor="middle" fill="#fde68a" font-size="8.6">→④エッチング→⑤不純物注入（繰返）</text>
          <text x="122" y="210" text-anchor="middle" fill="#bae6fd" font-size="8.5">R = k₁λ/NA （i線→KrF→ArF→液浸→EUV）</text>

          <line x1="242" y1="20" x2="242" y2="212" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: RIE Isotropic vs Anisotropic -->
          <text x="362" y="20" text-anchor="middle" fill="#f5e3bc" font-size="10.8" font-weight="600">ドライエッチング（RIE・異方性）</text>
          <!-- Anisotropic schematic -->
          <rect x="266" y="146" width="192" height="18" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" />
          <text x="362" y="159" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Si 基板</text>
          <!-- Left and Right film + resist -->
          <rect x="266" y="106" width="54" height="40" fill="rgba(125,211,252,0.2)" stroke="#7dd3fc" />
          <rect x="266" y="74" width="54" height="32" fill="rgba(196,181,253,0.4)" stroke="#c4b5fd" />
          <rect x="404" y="106" width="54" height="40" fill="rgba(125,211,252,0.2)" stroke="#7dd3fc" />
          <rect x="404" y="74" width="54" height="32" fill="rgba(196,181,253,0.4)" stroke="#c4b5fd" />
          <text x="293" y="93" text-anchor="middle" fill="#f8fafc" font-size="8">レジスト</text>
          <text x="431" y="93" text-anchor="middle" fill="#f8fafc" font-size="8">マスク</text>
          <!-- Sidewall protection -->
          <rect x="320" y="106" width="5" height="40" fill="#e5c88e" />
          <rect x="399" y="106" width="5" height="40" fill="#e5c88e" />
          <!-- Straight ions -->
          <g stroke="#f87171" stroke-width="1.8">
            <line x1="344" y1="42" x2="344" y2="140" />
            <line x1="362" y1="42" x2="362" y2="140" />
            <line x1="380" y1="42" x2="380" y2="140" />
          </g>
          <polygon points="344,144 340,137 348,137" fill="#f87171" />
          <polygon points="362,144 358,137 366,137" fill="#f87171" />
          <polygon points="380,144 376,137 384,137" fill="#f87171" />
          <text x="362" y="36" text-anchor="middle" fill="#fca5a5" font-size="8.8" font-weight="600">① 垂直加速イオン（カソード負バイアス）</text>
          <text x="362" y="182" text-anchor="middle" fill="#f5e3bc" font-size="8.5">② 側壁保護膜で横方向（サイドエッチ）抑制</text>
          <text x="362" y="198" text-anchor="middle" fill="#99f6e4" font-size="8.6">→ マスク通りの垂直加工（異方性 A_f ≈ 1）</text>
        </svg>
      `,
      logicSteps: [
        {
          step: 'ステップ 1：露光の仕組みとポジ型／ネガ型レジスト（2024 問7・2025 問6）',
          detail:
            'ウエハ上にフォトレジストを塗布し、回路パターンを描いた**フォトマスク**越しに紫外光等で**光照射**して潜像を形成した後、**現像**により不要部を除去する。<br/>・**ネガ型レジスト**：**光照射**された部分が硬化して不溶となり、未露光部が**現像**で溶解除去される（反転パターン）。<br/>・**ポジ型レジスト**：**光照射**された部分が可溶化して**現像**で除去され、未露光部が残る（マスクと同一パターン・高解像度化に有利）。',
        },
        {
          step: 'ステップ 2：露光の役割（過去問で必ず問われる！）',
          detail:
            '① 次工程のエッチングや不純物注入において、加工領域と保護領域を正確に区切る**レジストマスクパターンを形成すること**。<br/>② 半導体前工程の **$1/2\\sim 2/3$** を占め、最小加工寸法（**デザインルール**）すなわち LSI の集積度・動作速度を決定する最重要工程であること。',
        },
        {
          step: 'ステップ 3：解像度式・光源変遷 ＆ RIE（レポート2 問3・4）',
          detail:
            '・解像度 $R = k_1\\frac{\\lambda}{NA}$（$NA = n\\sin\\theta$）、焦点深度 $DOF = k_2\\frac{\\lambda}{(NA)^2}$。高 $NA$ 化は $DOF$ を急減させるため、光源は **g線（436 nm）→ i線（365 nm）→ KrF（248 nm）→ ArF（193 nm）→ ArF液浸（純水 $n\\approx 1.44$）→ EUV（13.5 nm）** へと短波長化した。<br/>・**RIE（反応性イオンエッチング）**：カソードに RF（$13.56\\,\\text{MHz}$）を印加し負の自己バイアス $V_{\\text{DC}}$ で**イオン**を垂直加速。①**イオンの直進性**と②**側壁保護膜**により、全方向に削る**等方性**ではなくマスク通りの垂直な**異方性**加工（$A_f = 1 - R_l/R_v \\approx 1$）を実現する。',
        },
      ],
      modelAnswer:
        '露光（リソグラフィ）とは、フォトレジストを塗布したウエハに回路パターンを描いた**フォトマスク**越しに**光照射**し、光化学反応で潜像を形成した後、**現像**によって不要部を溶解除去してレジストパターンを形成する工程である。**ネガ型レジスト**は**光照射**部が硬化して残り未露光部が**現像**で溶ける反転パターンとなる一方、**ポジ型レジスト**は**光照射**部が可溶化して除去されマスクと同一パターンが得られ高解像度化に適する。露光の役割は、次工程のエッチングや不純物注入で基板を選択的に保護する精密なマスクパターンを形成することであり、前工程の $1/2\\sim 2/3$ を占め LSI の最小加工寸法（デザインルール）と性能を決める最重要工程である。',
    },
  ],

  // 単元別・授業資料＆板書 詳細解説（全6章：第1回〜第13回）
  units: [
    {
      id: 'unit-guidance-mother',
      chapter: 'CHAPTER 01 · 第1回〜第3回（精密加工の基礎と母性の原理）',
      category: 'explanation',
      defaultOpen: true,
      title: '精密加工の分類・加工精度の3要素・母性の原理と創成/成形加工',
      summary:
        '機械加工から半導体プロセスまでの位置づけ、加工精度3要素（寸法・形状・面精度）、工作機械の母性の原理、創成加工と成形加工の違い、数値制御（NC）の基礎を整理。',
      blocks: [
        {
          heading: '1. 授業全体像と加工精度の3要素（第1〜3回・第5回）',
          body: '本講義は、従来の機械的除去加工（**切削・研削・研磨**）から最新の ULSI 製造技術である**半導体プロセス**（前工程・リソグラフィ・ドライエッチング）までを体系的に学ぶ（成績評価：試験60%・レポート20%・学習態度20%）。<br/>・**加工精度の3要素**：①**寸法精度**（長さ・幅・直径）、②**形状精度**（真直度・平行度・直角度・平面度・真円度・円筒度）、③**面精度**（表面粗さ・表面うねり・表面品位/光沢）。',
        },
        {
          heading: '2. 工作機械の母性の原理と創成加工 vs 成形加工（第3回 / レポート1 問1）',
          body: '**工作機械の母性の原理**：「加工される部品の精度は、その部品を加工する工作機械の精度によって決まる」。<br/>・**創成加工**：単刃**バイト**の微小な点接触と工作機械の精密な送り軌跡（NC制御）により形状を作り出す。切削抵抗・発熱・たわみ・振動が小さく、高い**機械精度**を実現できる。<br/>・**成形加工**：目的形状の反転輪郭をもつ**総型バイト**を押し当て一括転写する。量産能率は高いが、広幅接触による大抵抗・たわみ・びびり振動および工具製作誤差の転写により精度は創成加工に劣る。',
        },
      ],
    },
    {
      id: 'unit-cutting-mirror',
      chapter: 'CHAPTER 02 · 第4回〜第6回（切削機構・理論面粗さ・鏡面切削）',
      category: 'explanation',
      title: '切削加工機構・せん断角・構成刃先・理論粗さ式と鏡面切削',
      summary:
        '2次元切削モデル（切削比・せん断角・せん断ひずみ）、構成刃先、切削条件3要素、円弧/直線切れ刃の理論表面粗さ式、単結晶ダイヤモンド鏡面切削と超精密ナノ加工機（FANUC ROBOnano）を整理。',
      blocks: [
        {
          heading: '1. 切削機構・せん断ひずみ γ・構成刃先と切削条件（第4〜5回）',
          body: '金属切削の基本はせん断力によるせん断変形である。切込量 $t_1$・切りくず厚さ $t_2$ の比を**切削比** $r_c = \\frac{t_1}{t_2}$、工具すくい角を $\\alpha$、せん断角を $\\phi$ とすると、**せん断ひずみ**は $\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha)$ となる。<br/>・**切れ味の法則**：せん断角 $\\phi$ が大きいほど（またすくい角 $\\alpha$ が大きいほど）せん断ひずみ $\\gamma$ は小さくなり、切削仕事が減って**切れ味が良くなる**（高速度・軽切削では $\\phi$ が大きく、低速度・重切削では小さい）。また黄銅は $\\phi$ が大きく切れ味が良い。<br/>・**構成刃先**：軟鋼等の切削時に切りくずの一部が工具刃先に溶着・硬化して成長・脱落を繰り返し、仕上げ面粗さを悪化させる現象（高速切削や適切なすくい角・切削油剤で抑制）。<br/>・**切削3条件**：切削速度 $V = \\frac{\\pi D N}{1000}\\,[\\text{m/min}]$、切込量 $a$（$2.5\\,\\text{mm}$ 以上＝荒加工、$0.5\\,\\text{mm}$ 以下＝仕上げ加工）、1回転あたり送り量 $f = \\frac{l}{N}\\,[\\text{mm/rev}]$。',
          formula: '$$\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha), \\quad \\tan\\phi = \\frac{r_c\\cos\\alpha}{1 - r_c\\sin\\alpha}, \\quad V = \\frac{\\pi D N}{1000}$$',
        },
        {
          heading: '2. 理論仕上げ面粗さの2公式（第5回 / レポート1 問0・問2）',
          body: '工具刃先形状が理想的に転写されたときの理論最大高さ $H$（$R_{\\max}, R_y$）は次の2式で与えられる：<br/>・**円弧切れ刃工具（ノーズ半径 $R$）**：厳密式 $H = R - \\sqrt{R^2 - f^2/4}$、近似式（$R \\gg H$）**$R_{\\max} \\approx \\dfrac{f^2}{8R}$**。送り量 $f$ を減らすと加工速度が低下し、$R$ を大きくしすぎると微細形状が削れないトレードオフがある。<br/>・**直線切れ刃工具（刃先角 $\\varepsilon$・前切れ刃角 $\\theta$）**：レポート1 問0 の (3.3) 式 **$H = \\dfrac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)}$**。',
          formula: '$$R_{\\max} \\approx \\frac{f^2}{8R} \\;\\text{（円弧切れ刃）}, \\qquad H = \\frac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)} \\;\\text{（直線切れ刃 (3.3)式）}$$',
        },
        {
          heading: '3. 単結晶ダイヤモンド鏡面切削と超精密ナノ加工機（第6回 / レポート1 問3）',
          body: '**単結晶ダイヤモンド工具**のみが粒界欠けなしに微小切込み・微小送りで切削でき、アルミニウムや無酸素銅（$2\\sim 4\\,\\text{nm}\\,R_{\\max}$）・光学プラスチックに数 $\\text{nm}\\,R_a$ の鏡面とサブミクロン形状精度を直接付与できる。<br/>・**弱点**：鉄系材料は鉄と炭素の親和性によりダイヤモンドの炭素が鉄へ拡散して著しく摩耗するため不向き。<br/>・**応用例**：Al製ポリゴンミラー、凹球面・軸はずし放物面ミラー、グレーティングレンズ原版、非球面ピックアップレンズおよび成形金型。<br/>・**超精密ナノ加工機の例（FANUC ROBOnano UiA）**：全空気静圧式「摩擦なしサーボ・振動なし空気軸受」により $1\\,\\text{nm}$ 分解能・$0.3\\,\\text{nm}$ フィードバックを実現し、マイクロ自由形状金型や ELID 研削にも対応。',
        },
      ],
    },
    {
      id: 'unit-grinding-polishing',
      chapter: 'CHAPTER 03 · 第7回〜第9回（研削・研磨・特殊研磨・3加工比較）',
      category: 'explanation',
      defaultOpen: true,
      title: '研削（砥石の自生作用）・研磨（プレストンの法則・滞留時間制御）・3加工比較',
      summary:
        '固定砥粒と遊離砥粒の違い、砥石の自生作用、ラッピングとポリッシング、プレストンの法則、レイリー散乱、小径工具のコンボリューション＆滞留時間制御、切削/研削/研磨の完全比較表。',
      blocks: [
        {
          heading: '1. 砥粒加工（固定砥粒 vs 遊離砥粒）と砥石の自生作用（第7回・板書 / レポート1 問4）',
          body: '・**固定砥粒（研削加工）**：砥粒を**結合剤（バインダ）**で固めた**砥石**を使用。加工速度が高く寸法精度に優れる。**自生作用**（初期状態 → 砥粒摩耗/目つぶれ → 研削抵抗増 → 脱落 → 結合剤後退 → 新切れ刃露出）により鋭い切れ味を自動維持する。<br/>・**遊離砥粒（研磨加工・ラッピング）**：砥粒を液体に分散させた**スラリー**（冷却・発熱防止も兼ねる）を介在させて加工。加工速度は遅いが表面粗さ $R_a, R_{\\max}$ が最も小さく良好。',
        },
        {
          heading: '2. ラッピング vs ポリッシング・プレストンの法則・レイリー散乱（第8〜9回・板書）',
          body: '・**ラッピング**：硬質定盤と遊離砥粒（転動・引っかき）により高い形状・平面度を得るが加工変質層が生じる。<br/>・**ポリッシング**：軟質・弾性的な**研磨パッド**（発泡ポリウレタン・不織布等）と微細砥粒（$\\text{CeO}_2, \\text{SiO}_2$ 等）で表面**凸部のトップのみを選択除去**し、メカノケミカル作用により加工変質層極小の鏡面（Siウエハで $R_{\\max}\\,1\\sim 2\\,\\text{nm}$〜PV $0.5\\,\\text{nm}$）を得る。<br/>・**プレストンの法則（研磨の原理）**：加工速度（単位時間除去深さ）は**圧力 $P$・相対運動速度 $V$・加工時間 $t$** に比例する（$dh/dt = kPV$）。<br/>・**表面粗さが重要な理由**：光学面では微小凹凸による**レイリー散乱**（散乱強度は**波長の4乗に反比例** $\\propto \\lambda^{-4}$）が透過率・結像性能を劣化させるため、波長より十分小さいナノオーダの鏡面（ガラス・金属）が不可欠。',
        },
        {
          heading: '3. 小径工具による特殊研磨（単位除去形状と滞留時間制御）（第9回 / レポート1 問5）',
          body: '大径定盤では曲面（特に非球面）の研磨が難しい。そこで小径の**研磨パッド**をトロイダル・N字・矩形交差パターン等で走査する。単位時間あたりの除去プロフィルである**単位除去形状 $f(x,y)$** と各座標の**工具滞留時間 $g(x,y)$** の畳み込み（コンボリューション）で研磨面形状 $h(x,y)$ が決まるため、目標非球面形状 $Z_2$ と前加工面 $Z_1$ の偏差（加工代 $Z_2 - Z_1$）からデコンボリューションにより滞留時間（送り速度）を逆算して NC 制御する（NCEEM 等）。',
        },
        {
          heading: '4. 切削・研削・研磨の完全比較表（レポート1 問6 / 2025 問2(3)）',
          body: '3加工法は除去単位の微小化に伴い「**表面粗さの向上**」と「**加工速度の低下**」がトレードオフの関係にある。',
          table: {
            headers: ['比較項目', '切削加工', '研削加工', '研磨加工'],
            rows: [
              ['工具・砥粒', '定形切れ刃（バイト・フライス等）', '固定砥粒＋結合剤（砥石）', '軟質研磨パッド＋遊離砥粒（スラリー）'],
              ['加工速度', '**高い（速い）**（大量除去向き）', '**中程度**（切削より遅く研磨より速い）', '**低い（極めて遅い）**（nm単位除去）'],
              ['表面粗さ $R_a / R_{\\max}$', '一般：$R_a\\,0.8\\sim 12.5\\,\\mu\\text{m}$<br/>※鏡面切削は数 $\\text{nm}\\,R_a$', '$R_a\\,0.05\\sim 1.6\\,\\mu\\text{m}$<br/>（精密研削 $0.4\\,\\mu\\text{m}$ 以下）', '$R_a\\le 0.1\\,\\mu\\text{m}$〜**数 $\\text{nm}$・サブ $\\text{nm}$**<br/>（PV $0.5\\,\\text{nm}$ 級・最良）'],
              ['主な用途・材料', '一般金属・樹脂（Al等は鏡面切削で光学部品）', '焼入れ鋼・超硬・セラミックス等高硬度材', 'ガラスレンズ・Siウエハ・光学ミラー最終鏡面'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-semiconductor-device',
      chapter: 'CHAPTER 04 · 第10回〜第11回（半導体歴史・MOSFET・スケーリング則）',
      category: 'explanation',
      title: '半導体の歴史・ITRS・MOSFET動作式・CMOS動作速度とスケーリング則',
      summary:
        'トランジスタ・IC発明の歴史、ムーアの法則、MOSFETのドレイン電流・チャネル変調効果・オン抵抗と利得係数、CMOS遅延時定数とデナードのスケーリング則を整理。',
      blocks: [
        {
          heading: '1. 半導体の歴史・ムーアの法則・ITRSロードマップ（第10回）',
          body: '・**1946年**：世界初の真空管式電子計算機 **ENIAC**（ペンシルバニア大）。<br/>・**1947年**：ベル研のショックレー、バーディーン、ブラッテンが**点接触型トランジスタ**発明（1956年ノーベル物理学賞）。<br/>・**1959年**：TI の **ジャック・キルビー** が集積回路特許（Ge・ワイヤボンディング、2000年ノーベル物理学賞）、同年フェアチャイルド社の **ロバート・ノイス** が Si の**プレーナートランジスタ**発明（後にゴードン・ムーアと Intel 設立）。<br/>・**ムーアの法則（1965年）**：「半導体の集積度は3年で4倍（約1.5〜2年で2倍）の割合で増加する」。これを産業界で体系化したのが **ITRS**（国際半導体技術ロードマップ）。',
        },
        {
          heading: '2. MOSFET の動作式・オン抵抗・CMOS スケーリング則（第11回）',
          body: '・**MOSFET電流式**：線形領域 $I_D = \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}\\{2(V_G-V_{\\text{th}})V_D - V_D^2\\}$、ピンチオフ電圧 $V_P = V_G - V_{\\text{th}}$、飽和領域 $I_{D\\max} = \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}V_P^2$（飽和領域で $V_D$ 増に伴い実効チャネル長 $L_{\\text{eff}}$ が短くなり $I_D$ が微増する現象を**チャネル変調効果**：$I_D \\approx \\frac{1}{2}\\frac{W}{L}\\mu C_{\\text{ox}}V_P^2(1 + \\lambda V_D)$）。デジタル回路ではノーマリオフの**エンハンスメント型**を主に用いる。<br/>・**オン抵抗と利得係数**：$r_{\\text{ON}} = \\frac{1}{\\beta(V_G - V_{\\text{th}})}$、利得係数 $\\beta = \\mu C_{\\text{ox}}\\frac{W}{L}$。$W$ を広げると面積が増えるため、**ゲート長 $L$ を短くして $\\beta$ を高め $r_{\\text{ON}}$ を下げる**のが重要。<br/>・**CMOS 動作速度とスケーリング則（1974年 Dennard）**：ゲート遅延の時定数は $\\tau_p = r_{p\\text{on}}C = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$ と **$L^2$ に比例**する。ゆえにゲート長 $L$ の微細化（デザインルール $\\lambda$ 縮小、通常ゲート長 $2\\lambda$）により高速化・高集積化・低消費電力化を同時達成できる。',
          formula: '$$r_{\\text{ON}} = \\frac{1}{\\beta(V_G - V_{\\text{th}})}, \\quad \\beta = \\mu C_{\\text{ox}}\\frac{W}{L}, \\quad \\tau_p = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$$',
        },
      ],
    },
    {
      id: 'unit-semiconductor-process',
      chapter: 'CHAPTER 05 · 第12回（半導体前工程・露光・解像度式・光源変遷）',
      category: 'supplement',
      defaultOpen: true,
      title: '◎ 半導体製造プロセス（前工程）・露光（ポジ/ネガ）・解像度式と光源変遷',
      summary:
        '前工程5工程（洗浄・成膜・リソグラフィ・エッチング・不純物注入）と後工程、露光装置変遷、ネガ/ポジ型レジスト、解像度 R と焦点深度 DOF の式、光源短波長化の歴史を完全整理。',
      blocks: [
        {
          heading: '1. 半導体製造プロセス：前工程（ウエハプロセス）と後工程（第12回 / レポート2 問1 / 2024 問6）',
          body: '**前工程**では、①**洗浄**（$1\\,\\mu\\text{m}$ 以下のごみ・金属・油脂を各工程ごとに除去し歩留まり向上）→ ②**成膜**（**熱酸化**：良質な $\\text{SiO}_2$ 絶縁膜、**スパッタ**：Al等の金属配線膜、**CVD**：$\\text{SiH}_4$ 等からポリSiゲート電極膜）→ ③**露光（リソグラフィ）**（レジスト塗布・露光・現像。全工程の **$1/2\\sim 2/3$** を占めデザインルールを決める最重要工程）→ ④**エッチング**（レジストをマスクに不要膜除去）→ ⑤**不純物注入**（B, P等を**イオン注入**または熱拡散で導入し p/n 領域形成）を数十回繰り返して多層配線構造を作る。<br/>その後、**後工程**（ダイシング → マウント → ボンディング → 封止 → 仕上げ → 検査）でチップをパッケージングして完成する。',
        },
        {
          heading: '2. 露光方式・レジスト・解像度 R と焦点深度 DOF・光源変遷（第12回 / レポート2 問2・3）',
          body: '・**露光装置の変遷**：コンタクトアライナー（安価・MEMS向きだがマスク汚れが欠点）→ ミラープロジェクション（液晶テレビ用・解像度が課題）→ **縮小投影露光（ステッパ・スキャナ）**（LSI量産主流）。<br/>・**解像度と焦点深度**：$R = k_1\\frac{\\lambda}{NA}$、$NA = n\\sin\\theta$、$DOF = k_2\\frac{\\lambda}{(NA)^2}$。$NA$ を大きくすると $R$ は良くなるが $DOF$ が $(NA)^2$ に反比例して急減するため、**短波長化（$\\lambda$ 低減）**が不可欠。<br/>・**光源波長の変遷**：水銀ランプ **g線（$436\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）** → エキシマレーザ **KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）** → 純水（$n\\approx 1.44$）で $NA \\gt 1$ を実現する **ArF液浸露光**（$10\\,\\text{nm}$ 世代まで対応）→ 極端紫外光 **EUV（$13.5\\,\\text{nm}$）**。',
          table: {
            headers: ['露光光源', '波長 $\\lambda$ [nm]', '光源種別・特徴'],
            rows: [
              ['g線', '$436$', '高圧水銀ランプ（1980年代・$\\mu\\text{m}$ 世代）'],
              ['**i線**', '$365$', '高圧水銀ランプ（$0.5\\sim 0.35\\,\\mu\\text{m}$ 世代）'],
              ['**KrF**', '$248$', '深紫外エキシマレーザ（$250\\sim 130\\,\\text{nm}$ 世代）'],
              ['**ArF** / ArF液浸', '$193$', '深紫外エキシマレーザ＋純水液浸（$n\\approx 1.44$ で $NA\\gt 1$、$10\\,\\text{nm}$ 世代まで）'],
              ['EUV', '$13.5$', '極端紫外光・反射光学系（最先端ノード）'],
            ],
          },
        },
      ],
    },
    {
      id: 'unit-dry-etching',
      chapter: 'CHAPTER 06 · 第13回（ドライエッチングと平行平板型 RIE）',
      category: 'supplement',
      title: '◎ ドライエッチングの概要・平行平板型 RIE・等方性と異方性',
      summary:
        'プラズマ発生・カソードシースと負の自己バイアス、気相中の平均自由工程とガス圧力、異方性ファクター、等方性 vs 異方性エッチングの2大メカニズム（イオン直進性＋側壁保護膜）を整理。',
      blocks: [
        {
          heading: '1. プラズマ発生・平均自由工程と平行平板型 RIE（第13回 / レポート2 問4）',
          body: '減圧チャンバ内に反応性ガスを導入し、ウエハを載せた**カソード（陰極）**側へ高周波（**RF $13.56\\,\\text{MHz}$**）を印加する（カソードカップル型）。電子とイオンの移動度差によりカソード近傍の**シース**に大きな**負の自己バイアス電位（$V_{\\text{DC}}$）**が発生し、プラズマ中の正**イオン**がウエハへ垂直に強く加速される。<br/>・**平均自由工程**：粒子が他の粒子と衝突してから次の衝突までに飛行する距離で、**ガス圧力に反比例**する。減圧にすることで平均自由工程を長くし、イオンが衝突散乱せず基板へ垂直入射できるようにする。',
        },
        {
          heading: '2. 等方性 vs 異方性エッチングと2大メカニズム（第13回 / レポート2 問4）',
          body: '横方向エッチレート $R_l$、縦方向エッチレート $R_v$ に対し、**異方性ファクター $A_f = 1 - \\dfrac{R_l}{R_v}$** を定義する。<br/>・**等方性エッチング（$A_f \\approx 0$）**：化学反応のみで全方向に等しく削れ、レジストマスク下へ回り込む**サイドエッチ**が生じる。<br/>・**異方性エッチング（$A_f \\approx 1$）**：**RIE** によりマスク通りの垂直断面を得る。実現の**2大メカニズム**は、①**イオンの直進性**（垂直加速イオンが底面の反応・生成物脱離を選択的に促進）、②**側壁保護膜**（プラズマ中の堆積物が側壁を覆い横方向エッチングを抑制）である（※微細・深掘りには $\\text{SiO}_2$ や窒化膜の**ハードマスク**も用いる）。',
          formula: '$$A_f = 1 - \\frac{R_l}{R_v} \\quad (\\text{等方性：}A_f \\approx 0,\\; \\text{異方性：}A_f \\approx 1)$$',
        },
      ],
    },
  ],

  // レポート課題1・2 ＆ 過去問2年分 完全解答
  exercises: [
    {
      id: 'report-1',
      set: '★ レポート課題1 全7問（問0〜問6）完全解答【テスト最頻出】',
      items: [
        {
          no: 'レポート1 問0',
          badge: '幾何学的導出・直線切れ刃の(3.3)式',
          question:
            '直線切れ刃工具（刃先角 $\\varepsilon$、作用前切れ刃角 $\\theta$、1回転あたり送り量 $f$）の形状が理想的に加工面へ転写されるとき、理論仕上げ面粗さ $H$ の式 $H = \\dfrac{f}{\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}}$（(3.3)式）を導出せよ。',
          hint: '隣り合う2つの加工面山頂 $A, B$（$AB=f$）と谷底 $C$ で構成される三角形 $\\triangle ABC$ を考え、$C$ から $AB$ へ垂線 $CD=H$ を下ろして2つの直角三角形に分割する。',
          solution:
            '谷底 $C$ における水平基準線（平角 $\\pi$）に対する角度の和より、前切れ刃と水平線のなす角が $\\theta$、刃先角が $\\varepsilon$ なので、横切れ刃と水平線のなす角は $\\pi - \\varepsilon - \\theta$。平行移動により $\\triangle ABC$ の底角は $\\angle CAB = \\theta$、$\\angle CBA = \\pi - \\varepsilon - \\theta$。<br/>$C$ から $AB$ へ下ろした垂線 $CD = H$ により分けられた直角三角形 $\\triangle ADC, \\triangle BDC$ より、$$AD = H\\cot\\theta, \\qquad DB = H\\cot(\\pi - \\varepsilon - \\theta)$$ $AB = AD + DB = f$ に代入すると $f = H\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}$ となるため、$$H = \\mathbf{\\frac{f}{\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}}}$$（※$\\pi - \\varepsilon - \\theta \\gt \\pi/2$ で足 $D$ が $B$ の外に出る鈍角三角形でも $\\cot(\\pi-x)=-\\cot x$ より同式が成立）。',
        },
        {
          no: 'レポート1 問1',
          badge: '2024 問1・2025 問1 に2年連続出題',
          question:
            '工作機械の母性の原理について説明せよ。また、創成加工の方が成形加工より精度が高い加工が行えることを図を用いて説明せよ。（創成加工, 成形加工, バイト, 総型バイト, 機械精度）',
          hint: '母性の原理の定義＋①切削抵抗・たわみ・振動・熱変形の違い、②工具製作誤差の転写の違い、の2本柱で記述する。',
          solution:
            '上掲「論述ドリル ①」の模式図および模範解答と完全同一。**母性の原理**＝部品精度は母なる工作機械の**機械精度**で決まる原理。**創成加工**（単刃**バイト**・点接触）は**成形加工**（**総型バイト**・広幅接触）より切削抵抗・振動・熱変形と工具誤差の転写が小さいため高精度になる。',
        },
        {
          no: 'レポート1 問2',
          badge: '2024 問2・2025 問2 に2年連続出題',
          question:
            '表面粗さの定義について図を用いて説明せよ。（粗さ曲線、算術平均粗さ $R_a$、最大高さ $R_{\\max}$、平均線、基準長さ $L$）',
          hint: '絶対値折り返し平均の $R_a$ 図と、最高山頂 $R_p$＋最深谷底 $R_v$ の $R_{\\max}$（現行JIS $R_z$）図の2つを描く。',
          solution:
            '断面曲線から長波長のうねりを除いた**粗さ曲線**から**基準長さ $L$** を抜き取り、偏差二乗和最小の**平均線**を $x$ 軸、高さ変位を $f(x)$ とする。<br/>・**算術平均粗さ $R_a$**：$R_a = \\dfrac{1}{L}\\int_0^L |f(x)|\\,dx$（面全体の平均的な粗さを安定評価）。<br/>・**最大高さ $R_{\\max}$**（現行JIS $R_z$）：基準長さ内の平均線からの最高山頂高さ $R_p$ と最深谷底深さ $R_v$ の和 $R_{\\max} = R_p + R_v$（局所的な最大凹凸を評価）。',
        },
        {
          no: 'レポート1 問3',
          badge: '2024 問3・2025 問3 に2年連続出題',
          question:
            '鏡面切削加工について図を用いて説明せよ。（表面粗さ、アルミニウム、鏡面切削、ダイヤモンドバイト、ピックアップレンズ）',
          hint: '単結晶ダイヤモンドの無粒界・鋭利刃先 → 研磨不要で数 nm Ra（高能率＋形状自由度）→ Al・ポリゴンミラー・ピックアップレンズへの応用をまとめる。',
          solution:
            '空気静圧スピンドルの超精密旋盤と、粒界がなく原子レベルで鋭利な単結晶**ダイヤモンドバイト**を用い、微小切込み・微小送りで**表面粗さ**数 $\\text{nm}\\,R_a$（数十 $\\text{nm}\\,R_{\\max}$ 未満）の鏡面を直接削り出すのが**鏡面切削**である。鉄系は炭素拡散で摩耗するため不向きだが、**アルミニウム**・無酸素銅・光学樹脂に最適で、研磨に比べ高速かつ高い形状自由度で、Al製ポリゴンミラーや光ディスク用非球面**ピックアップレンズ**（および成形金型）の加工に応用される。',
        },
        {
          no: 'レポート1 問4',
          badge: '2024 問4・2025 問4 に2年連続出題',
          question:
            '砥石の自生作用について図を用いて説明せよ。（砥石、固定砥粒、固定剤（バインダ）、脱落、砥粒の摩耗）',
          hint: '①初期状態 → ②砥粒の摩耗（目つぶれ）→ ③抵抗増 → ④脱落 → ⑤結合剤後退・新切れ刃露出 の5段階図を描く。',
          solution:
            '**砥石**は**固定砥粒**を**固定剤（バインダ）**で保持した工具である。加工が進むと刃先が平坦化する**砥粒の摩耗**（目つぶれ）が生じ研削抵抗が増大する。抵抗が**固定剤（バインダ）**の保持力を超えると摩耗砥粒が破砕・**脱落**し、表層バインダも後退して内部から新しい鋭利な**固定砥粒**が露出する。このサイクル（自生作用）により頻繁な目直しなしに切れ味を維持できる（結合力が強すぎると目つぶれ・研削焼け、弱すぎると目こぼれを起こす）。',
        },
        {
          no: 'レポート1 問5',
          badge: '2024 問5・2025 問5 に2年連続出題',
          question:
            '研磨加工について図を用いて説明せよ。また、研磨後の表面粗さについても述べよ。（研磨パッド、遊離砥粒、滞留時間制御、非球面形状、加工速度）',
          hint: '①研磨パッド＋遊離砥粒の凸部トップ除去（プレストンの法則）、②小径パッドの滞留時間制御による非球面創成、③研磨後の表面粗さ（数 nm〜サブ nm Ra）の3点を書く。',
          solution:
            '弾性的な**研磨パッド**と工作物の間に微細な**遊離砥粒**（スラリー）を供給して圧力 $P$・速度 $V$ を与えると、表面凸部のトップが選択的に微小除去される（プレストンの法則 $dh/dt = kPV$）。ナノ単位除去のため**加工速度**は極めて遅い。小径**研磨パッド**を用い、前加工面と目標の**非球面形状**との差（加工代）に応じて送り速度を変える**滞留時間制御**（多く削る所ほど遅く送る）により高精度な**非球面形状**を創成できる。**研磨後の表面粗さ**は全加工法中で最良の $R_a$ 数 $\\text{nm}$〜サブ $\\text{nm}$（$0.1\\sim$ 数 $\\text{nm}$、PV $0.5\\,\\text{nm}$ 級）に達する。',
        },
        {
          no: 'レポート1 問6',
          badge: '2025 問2(3) の基礎知識',
          question:
            '切削加工、研削加工、および研磨加工の特徴と表面粗さについて、表にまとめよ。（切削、研削、研磨、表面粗さ、加工速度）',
          hint: '表面粗さは「切削 ＞ 研削 ＞ 研磨」の順に良くなり、加工速度は逆に「切削 ＞ 研削 ＞ 研磨」と遅くなるトレードオフを軸に整理する。',
          solution:
            '・**切削**：定形切れ刃。**加工速度**は最も高いが、一般の**表面粗さ**は $R_a\\,0.8\\sim 12.5\\,\\mu\\text{m}$（単結晶ダイヤモンド鏡面切削のみ数 $\\text{nm}\\,R_a$）。形状自由度が極めて高い。<br/>・**研削**：固定砥粒（砥石・自生作用）。**加工速度**は中程度、**表面粗さ**は $R_a\\,0.05\\sim 1.6\\,\\mu\\text{m}$（精密研削 $0.4\\,\\mu\\text{m}$ 以下）。高硬度材に適する。<br/>・**研磨**：研磨パッド＋遊離砥粒。**加工速度**は極めて遅いが、**表面粗さ**は $R_a$ 数 $\\text{nm}$〜サブ $\\text{nm}$ と最良で加工変質層が極小。ガラス光学部品やSiウエハの最終仕上げに用いる。',
        },
      ],
    },
    {
      id: 'report-2',
      set: '★ レポート課題2 全4問（半導体プロセス・露光・解像度・RIE）完全解答【テスト頻出】',
      items: [
        {
          no: 'レポート2 問1',
          badge: '2024 問6 に出題・前工程5工程',
          question:
            '半導体製造プロセスの前工程（ウエハプロセス）について、プロセスフローを示し説明せよ。（洗浄、成膜、露光、エッチング、不純物注入）',
          hint: '①洗浄 → ②成膜 → ③露光 → ④エッチング → ⑤不純物注入 の5工程が繰り返し積層されるループ図を描く。',
          solution:
            'Siウエハ上で **①洗浄 → ②成膜 → ③露光 → ④エッチング → ⑤不純物注入** の5工程を数十回繰り返し積層してトランジスタと多層配線を形成する。<br/>・**洗浄**：$1\\,\\mu\\text{m}$ 以下の微細ごみ・金属・油脂を各工程ごとに除去し歩留まりを向上。<br/>・**成膜**：熱酸化（良質な $\\text{SiO}_2$ 絶縁膜）、スパッタ（Al等金属配線）、CVD（ポリSiゲート電極等）。<br/>・**露光**：レジストへマスクパターンを転写・現像（全工程の $1/2\\sim 2/3$ を占めデザインルールを決める最重要工程）。<br/>・**エッチング**：レジストをマスクに不要膜を選択除去。<br/>・**不純物注入**：BやP等をイオン注入（または熱拡散）で導入し p型・n型領域を形成。',
        },
        {
          no: 'レポート2 問2',
          badge: '2024 問7・2025 問6 に2年連続出題',
          question:
            '露光について図を用いて説明せよ。（フォトマスク、ネガ型レジスト、ポジ型レジスト、現像、光照射）',
          hint: '光照射→フォトマスク→レジスト→現像の流れをネガ型（光照射部が硬化残留）とポジ型（光照射部が可溶除去）の2列図で対比する。',
          solution:
            'フォトレジストを塗布したウエハに回路パターンを描いた**フォトマスク**越しに**光照射**し、潜像を作った後、**現像**液で不要部を除去する工程。<br/>・**ネガ型レジスト**：**光照射**部が硬化して不溶となり、未露光部が**現像**で溶解除去される（遮光部と反転したパターン）。<br/>・**ポジ型レジスト**：**光照射**部が可溶化して**現像**で除去され、未露光部が残る（遮光部と同一パターン・高解像度化に有利）。',
        },
        {
          no: 'レポート2 問3',
          badge: '次回新規出題最有力・レイリーの式＆光源変遷',
          question:
            '露光における解像度の式と、光源波長の変遷について図を用いて説明せよ。（開口数、波長、i線、KrF、ArF）',
          hint: '$R = k_1\\frac{\\lambda}{NA}$、$NA = n\\sin\\theta$、$DOF = k_2\\frac{\\lambda}{(NA)^2}$ と、投影レンズ光学系＋横軸年代・縦軸波長の階段推移図を描く。',
          solution:
            '解像度 $R$、**開口数** $NA$、焦点深度 $DOF$ は $$R = k_1\\frac{\\lambda}{NA}, \\qquad NA = n\\sin\\theta, \\qquad DOF = k_2\\frac{\\lambda}{(NA)^2}$$ で与えられる。微細化（$R$ 低減）には短**波長**化・高 $NA$ 化が有効だが、高 $NA$ 化は $DOF$ を $(NA)^2$ に反比例して急減させるため短**波長**化が不可欠となった。光源は水銀ランプの g線（$436\\,\\text{nm}$）→ **i線（$365\\,\\text{nm}$）** → 深紫外エキシマレーザ **KrF（$248\\,\\text{nm}$）** → **ArF（$193\\,\\text{nm}$）** へと短波長化し、さらに純水（$n\\approx 1.44$）による **ArF液浸露光**（$NA \\gt 1$）を経て、現在は極端紫外光 EUV（$13.5\\,\\text{nm}$）へ移行している。',
        },
        {
          no: 'レポート2 問4',
          badge: '次回新規出題最有力・平行平板型 RIE',
          question:
            'ドライエッチングの概要について図を用いて説明せよ。（RIE、レジストマスク、イオン、等方性、異方性）',
          hint: '平行平板型 RIE 装置（RF 13.56MHz・カソード負バイアス）と、等方性（サイドエッチ）vs 異方性（直進イオン＋側壁保護膜）の断面図を描く。',
          solution:
            '減圧反応槽内で反応性ガスを RF（$13.56\\,\\text{MHz}$）でプラズマ化し、**レジストマスク**開口部の薄膜を除去する加工法。平行平板型 **RIE**（反応性イオンエッチング）ではウエハ側カソードに RF を印加してシースに負の自己バイアスを生じさせ、正**イオン**を基板へ垂直加速する（減圧により平均自由工程を長く保つ）。全方向へ進みサイドエッチが生じる**等方性**（$A_f = 1 - R_l/R_v \\approx 0$）に対し、**RIE** は ①垂直加速**イオン**の直進性による底面反応・脱離促進、②堆積物による**側壁保護膜**での横方向反応抑制、の2作用で**レジストマスク**に忠実な垂直**異方性**加工（$A_f \\approx 1$）を実現する。',
        },
      ],
    },
    {
      id: 'past-2025',
      set: '★ 令和7年度（2025年度）期末試験 過去問（2026.1.15・全6問）解答ポイント',
      items: [
        {
          no: '2025 問1',
          badge: '図1穴埋め＋母性の原理説明',
          question:
            '図1の左側のバイトを用いた加工方法を【①】加工、右側の総型バイトを用いた加工方法を【②】加工という。(1) ①と②を答えよ。(2) どちらが精度の高い加工ができるか、工作機械の母性の原理を用いて説明し、母性の原理の意味も述べよ。',
          hint: '①＝創成、②＝成形。左図（単刃バイト）と右図（総型バイト）の取り違えに注意！',
          solution:
            '(1) **① 創成（加工）、② 成形（加工）**。<br/>(2) **① 創成加工**の方が高精度。母性の原理（部品精度は母なる工作機械の機械精度で決まる）と、創成加工は点接触で抵抗・たわみ・振動が小さく工具誤差も少ない点を述べる（レポート1 問1 と同一）。',
        },
        {
          no: '2025 問2',
          badge: '図2/3 Ra・Rz 名称＆意味＋3加工の Ra 傾向',
          question:
            '(1) 図2の $R_a$、図3の $R_z$（旧JISでは $R_{\\max}$）はそれぞれ何というか記載せよ。(2) $R_a, R_z$ のそれぞれの粗さの意味を説明せよ。(3) 切削加工、研削加工、および研磨加工において $R_a$ の傾向を説明せよ。',
          hint: '図2には $R_a = \\frac{1}{l}\\int_0^l |f(x)|dx$、図3には $R_z = R_p + R_v$ が描かれている。',
          solution:
            '(1) **$R_a$：算術平均粗さ**、**$R_z$（旧 $R_{\\max}$）：最大高さ**。<br/>(2) $R_a$ は基準長さ内の平均線から粗さ曲線までの偏差絶対値の平均（面全体の平均的な粗さ）、$R_z$ は平均線から最高山頂までの高さ $R_p$ と最深谷底までの深さ $R_v$ の和（局所的な最大凹凸）。<br/>(3) 1刃/1砥粒あたりの除去単位が小さくなる順に **$R_a$ は「切削 ＞ 研削 ＞ 研磨」の順に小さく（滑らかに）なる**（一般切削 $\\sim\\mu\\text{m}$ 級 → 研削サブ〜$1\\,\\mu\\text{m}$ 級 → 研磨数 $\\text{nm}$〜サブ $\\text{nm}$ 級。ただし単結晶ダイヤモンド鏡面切削は例外的に数 $\\text{nm}$ 級）。',
        },
        {
          no: '2025 問3〜問6',
          badge: '図＋全キーワード必須（ポリゴンミラー・ガラス・単位除去形状追加）',
          question:
            '問3：鏡面切削加工（図＋利点・応用例：アルミニウム、鏡面切削、ダイヤモンドバイト、ピックアップレンズ、**ポリゴンミラー**）<br/>問4：砥石の自生作用（図＋利点：砥石、固定砥粒、結合剤(バインダ)、脱落、摩耗）<br/>問5：特殊研磨加工（用途・必要性：遊離砥粒、滞留時間制御、**単位除去形状**、研磨工具、表面粗さ、**ガラス**、非球面形状）<br/>問6：露光と露光の役割（フォトマスク、ネガ型レジスト、ポジ型レジスト、現像、光照射）',
          hint: 'レポート課題1（問3〜5）とレポート課題2（問2）の解答に、2025年追加キーワード（ポリゴンミラー、単位除去形状、ガラス）と「利点・用途・必要性・役割」を漏れなく組み込む。',
          solution:
            '・**問3**：論述ドリル ③ の図・解答をそのまま記述（Al製**ポリゴンミラー**と非球面**ピックアップレンズ**を明記）。<br/>・**問4**：論述ドリル ④ の5段階図・解答をそのまま記述（利点＝目直し不要で切れ味維持）。<br/>・**問5**：論述ドリル ⑤ の図・解答をそのまま記述（**単位除去形状**＋**滞留時間制御**、用途＝**ガラス**製非球面レンズ等、必要性＝硬脆材割れ防止・変質層除去・光散乱低減）。<br/>・**問6**：論述ドリル ⑥ の図・解答をそのまま記述（役割＝次工程の保護マスク形成・デザインルール決定）。',
        },
      ],
    },
    {
      id: 'past-2024',
      set: '★ 令和6年度（2024年度）期末試験 過去問（2025.1.23・全7問）差分チェック',
      items: [
        {
          no: '2024 問2（重要差分）',
          badge: '円弧状ノーズの理論粗さ f²/(8R) 導出',
          question:
            '表面粗さの定義を2種類説明しなさい。また、切削加工における表面粗さについて、切削加工後の形状を用いて説明し、最大高さで表しなさい。（表面粗さ、算術平均粗さ $R_a$、最大高さ $R_{\\max}$、送り量 $f$、工具先端半径 $R$（円弧状ノーズの場合））',
          hint: '2025年には出なかったが2024年に出題された「円弧刃先 $R_{\\max} \\approx f^2/(8R)$」の図と三平方の定理による導出。',
          solution:
            '2種類の定義（$R_a, R_{\\max}$）に加え、円弧状ノーズ（半径 $R$）の工具を1回転あたり**送り量 $f$** で送ると加工面に周期 $f$ の円弧溝（カスパ）が連続転写される図を描く。三平方の定理 $R^2 = (R - R_{\\max})^2 + (f/2)^2$ を展開し、$R \\gg R_{\\max}$ として $R_{\\max}^2 \\approx 0$ を無視すると、$$2R R_{\\max} \\approx \\frac{f^2}{4} \\implies R_{\\max} \\approx \\mathbf{\\frac{f^2}{8R}}$$',
        },
        {
          no: '2024 問1・3〜7',
          badge: 'レポート1（問1・3〜5）＆ レポート2（問1・2）と完全一致',
          question:
            '問1：母性の原理・創成 vs 成形 ／ 問3：鏡面切削 ／ 問4：砥石の自生作用 ／ 問5：特殊研磨加工（単位除去形状あり） ／ **問6：半導体プロセスの流れ（フローチャート：洗浄・成膜・リソグラフィ・エッチング・不純物注入）** ／ 問7：露光と役割',
          hint: '2024年問6は「リソグラフィ」表記（レポート2問1の「露光」と同義）。全問で図と括弧内キーワード全使用が必須。',
          solution:
            '問1・3・4・5・7 は 2025年度および論述ドリル ①・③・④・⑤・⑥ と共通。問6（半導体プロセスフロー）はレポート2 問1 と同一で、**洗浄 → 成膜 → リソグラフィ → エッチング → 不純物注入** の繰り返しループ図を描き各工程の役割を簡潔に記述する。',
        },
      ],
    },
  ],

  // 理解度チェック 4択問題演習（全20問・4カテゴリ・レポート＆過去問重点）
  quiz: {
    kicker: 'INTERACTIVE 4-CHOICE DRILL — REPORTS 1 & 2 × PAST EXAMS',
    heading: '精密加工法 理解度チェック 4択問題（全20問）',
    lead: 'レポート課題1・2および2024・2025年度過去問の頻出ポイントと講義1〜13回の重要事項から厳選した20問です。直前チェックに活用してください。',
    items: [
      // --- Category 1: machining-basics (Q01 - Q05) ---
      {
        id: 'pm-q01',
        no: 'Q01',
        category: 'machining-basics',
        categoryLabel: '母性の原理・切削・鏡面切削',
        lecture: 'レポート1 問1 / 過去問問1',
        tag: '2年連続必出',
        question: '工作機械の母性の原理および**創成加工**・**成形加工**に関する記述として**正しいもの**はどれか。',
        options: [
          '単刃バイトの微小な点接触と精密な送り軌跡による**創成加工**の方が、広幅接触の総型バイトによる**成形加工**より切削抵抗・たわみが小さく高精度な加工ができる。',
          '総型バイトを用いる**成形加工**の方が、接触面積が広いため振動が生じにくく母性の原理を超えた精度が得られる。',
          '工作機械の母性の原理とは、工具の硬さが工作物の硬さを超えていれば任意の加工精度が得られるという原理である。',
          '創成加工では目的形状の反転輪郭をもつ総型バイトを1方向に押し当てて輪郭を一括転写する。',
        ],
        answer: 0,
        explanation:
          '母性の原理＝「部品精度は工作機械の機械精度で決まる」。単刃バイトの点接触で削る**創成加工**の方が、抵抗・振動・熱変形や工具製作誤差の転写が少なく高精度です。',
      },
      {
        id: 'pm-q02',
        no: 'Q02',
        category: 'machining-basics',
        categoryLabel: '母性の原理・切削・鏡面切削',
        lecture: 'レポート1 問2 / 過去問問2',
        tag: '2年連続必出',
        question: '表面粗さの定義である**算術平均粗さ $R_a$** と**最大高さ $R_z$（旧JIS $R_{\\max}$）**の説明として**正しいもの**はどれか。',
        options: [
          '$R_a$ は基準長さ内の最高山頂から最深谷底までの距離であり、突発的な1か所の傷に大きく影響される。',
          '$R_a = \\frac{1}{L}\\int_0^L |f(x)|\\,dx$ は平均線からの偏差絶対値の平均であり、$R_z = R_p + R_v$ は基準長さ内の最高山頂高さと最深谷底深さの和である。',
          '粗さ曲線は断面曲線から短波長の微細凹凸を除去して長波長のうねり成分だけを残した曲線である。',
          '$R_z$ は常に $R_a$ より小さい値をとる。',
        ],
        answer: 1,
        explanation:
          '粗さ曲線は断面曲線から「長波長のうねり」を除いた曲線です。$R_a$ は絶対値平均（安定評価）、$R_z = R_p + R_v$ は山頂と谷底の最大高低差（$R_z \\ge R_a$）です。',
      },
      {
        id: 'pm-q03',
        no: 'Q03',
        category: 'machining-basics',
        categoryLabel: '母性の原理・切削・鏡面切削',
        lecture: 'レポート1 問0 / 2024 問2',
        tag: '理論粗さ式',
        question: '円弧切れ刃工具（ノーズ半径 $R$、送り量 $f$）および直線切れ刃工具（刃先角 $\\varepsilon$、前切れ刃角 $\\theta$）の理論仕上げ面粗さの正しい組み合わせはどれか。',
        options: [
          '円弧：$R_{\\max} \\approx \\dfrac{f}{8R}$ ／ 直線：$H = \\dfrac{f}{\\tan\\theta + \\tan(\\pi - \\varepsilon - \\theta)}$',
          '円弧：$R_{\\max} \\approx \\dfrac{8R}{f^2}$ ／ 直線：$H = f\\{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)\\}$',
          '円弧：$R_{\\max} \\approx \\dfrac{f^2}{8R}$ ／ 直線：$H = \\dfrac{f}{\\cot\\theta + \\cot(\\pi - \\varepsilon - \\theta)}$',
          '円弧：$R_{\\max} \\approx \\dfrac{f^2}{4R}$ ／ 直線：$H = \\dfrac{f}{\\sin\\theta + \\sin(\\pi - \\varepsilon - \\theta)}$',
        ],
        answer: 2,
        explanation:
          '円弧刃先は $R^2 = (R-R_{\\max})^2 + (f/2)^2 \\implies R_{\\max} \\approx \\frac{f^2}{8R}$、直線刃先は $f = H\\cot\\theta + H\\cot(\\pi-\\varepsilon-\\theta)$ より (3.3) 式となります。',
      },
      {
        id: 'pm-q04',
        no: 'Q04',
        category: 'machining-basics',
        categoryLabel: '母性の原理・切削・鏡面切削',
        lecture: '第4回・第5回',
        tag: '切削機構',
        question: '金属切削における**せん断角 $\\phi$・せん断ひずみ $\\gamma = \\cot\\phi + \\tan(\\phi - \\alpha)$** に関する記述として**正しいもの**はどれか。',
        options: [
          'せん断角 $\\phi$ が小さいほどせん断ひずみ $\\gamma$ が小さくなり、切れ味が良くなる。',
          '低速度・重切削の方が高速度・軽切削よりもせん断角 $\\phi$ が大きくなる。',
          '構成刃先が生成・脱落を繰り返すと、仕上げ面粗さは自動的に鏡面へ改善される。',
          'せん断角 $\\phi$（およびすくい角 $\\alpha$）が大きいほどせん断ひずみ $\\gamma$ が小さくなり、切削仕事が減って切れ味が良くなる。',
        ],
        answer: 3,
        explanation:
          '講義4回目スライドの通り、$\\phi$ が大きいほど $\\gamma$ が小さくなり切れ味が向上します（高速度・軽切削ほど $\\phi$ は大きい）。また構成刃先は面粗さを悪化させます。',
      },
      {
        id: 'pm-q05',
        no: 'Q05',
        category: 'machining-basics',
        categoryLabel: '母性の原理・切削・鏡面切削',
        lecture: 'レポート1 問3 / 過去問問3',
        tag: '2年連続必出',
        question: '単結晶ダイヤモンドバイトを用いた**鏡面切削加工**について、鉄系材料の加工に不向きな理由および代表的な応用例の正しい組はどれか。',
        options: [
          '鉄系はダイヤモンドの炭素が鉄へ拡散して工具摩耗が激しいため不向き。応用例は Al製ポリゴンミラーや非球面ピックアップレンズ。',
          '鉄系はダイヤモンドより硬く刃先が欠けるため不向き。応用例は焼入れ鋼ギアの荒削り。',
          '鉄系は熱伝導率が低すぎるため不向き。応用例はシリコンウエハの最終CMP。',
          '鉄系は非磁性体であり空気静圧スピンドルで把持できないため不向き。応用例はガラス製望遠鏡主鏡。',
        ],
        answer: 0,
        explanation:
          '鉄と炭素は親和性が高く炭素鋼を作るため、ダイヤモンドの炭素が鉄へ熱化学的に拡散して激しく摩耗します。軟質非鉄金属（Al, 無酸素銅）や樹脂の鏡面加工に最適です。',
      },

      // --- Category 2: abrasive-polishing (Q06 - Q10) ---
      {
        id: 'pm-q06',
        no: 'Q06',
        category: 'abrasive-polishing',
        categoryLabel: '研削・自生作用・研磨',
        lecture: 'レポート1 問4 / 過去問問4',
        tag: '2年連続必出',
        question: '研削砥石の**自生作用**の正しい進行順序と、結合剤（バインダ）の保持力が強すぎる場合に生じる現象はどれか。',
        options: [
          '砥粒脱落 → 砥粒摩耗 → 抵抗減少 → 新刃出現 ／ 保持力が強すぎると目こぼれが生じる',
          '初期鋭利 → 砥粒の摩耗（目つぶれ）→ 研削抵抗増 → 摩耗砥粒の脱落 → 新しい鋭利な切れ刃露出 ／ 保持力が強すぎると目つぶれ・研削焼けが生じる',
          '初期鋭利 → 結合剤先行脱落 → 砥粒摩耗 → 抵抗増 ／ 保持力が強すぎると加工速度が無限に上がる',
          '遊離砥粒の供給 → 凸部トップ除去 → 砥粒摩耗 → 新刃出現 ／ 保持力は自生作用に関係しない',
        ],
        answer: 1,
        explanation:
          '摩耗した砥粒が適度に脱落して新切れ刃が出るのが自生作用です。結合力が強すぎると摩耗砥粒が脱落できず目つぶれ・研削焼け、弱すぎると早期脱落（目こぼれ）が起きます。',
      },
      {
        id: 'pm-q07',
        no: 'Q07',
        category: 'abrasive-polishing',
        categoryLabel: '研削・自生作用・研磨',
        lecture: '第7回・第8回・板書',
        tag: '砥粒加工',
        question: '砥粒加工における**固定砥粒**（研削）と**遊離砥粒**（研磨・ラッピング）の比較として**正しいもの**はどれか。',
        options: [
          '遊離砥粒はバインダで強固に固定されているため研削加工に用いられ、加工速度が高い。',
          '固定砥粒はスラリー中に浮遊させて用いるため、研磨後の表面粗さがサブ nm になる。',
          '固定砥粒（砥石）を用いる研削は加工速度が高い一方、遊離砥粒を用いる研磨は加工速度が遅いものの表面粗さ $R_a, R_{\\max}$ が最も小さくなる。',
          '固定砥粒・遊離砥粒ともに加工速度と表面粗さに違いはない。',
        ],
        answer: 2,
        explanation:
          '板書ノートの通り、固定砥粒＝研削（加工速度が高い）、遊離砥粒＝研磨・ラッピング（スラリー使用、加工速度は遅いが表面粗さが最良）と明確に区別します。',
      },
      {
        id: 'pm-q08',
        no: 'Q08',
        category: 'abrasive-polishing',
        categoryLabel: '研削・自生作用・研磨',
        lecture: '第8回・第9回 / レポート1 問5',
        tag: 'プレストンの法則',
        question: '研磨加工の基本原理である**プレストンの法則**によると、研磨の加工量（除去深さ）は何に比例するか。',
        options: [
          '加工圧力 $P$ の2乗のみに比例し、運動速度 $V$ には依存しない',
          '光の波長の4乗に反比例する',
          '送り量 $f$ の2乗に比例し、ノーズ半径 $R$ に反比例する',
          '加工圧力 $P$、相対運動速度 $V$、および加工時間 $t$ に比例する（$dh/dt = kPV$）',
        ],
        answer: 3,
        explanation:
          'プレストンの法則は $dh/dt = kPV$（総除去量 $\\propto P \\cdot V \\cdot t$）です。滞留時間制御は、この「時間に比例する」性質を使って各点の送り速度で除去量を制御します。',
      },
      {
        id: 'pm-q09',
        no: 'Q09',
        category: 'abrasive-polishing',
        categoryLabel: '研削・自生作用・研磨',
        lecture: 'レポート1 問5 / 過去問問5',
        tag: '2年連続必出',
        question: '小径研磨工具を用いた**特殊研磨加工（滞留時間制御）**によってガラスの**非球面形状**を創成する際、前加工面より**多く削りたい箇所**では工具をどう制御するか。',
        options: [
          '工具の送り速度を遅くしてその箇所での滞留時間を長くする（単位除去形状と滞留時間の畳み込みから算出）。',
          '工具の送り速度を速くして摩擦熱による溶融を促進する。',
          '研磨パッドを外して単結晶ダイヤモンドバイトへ交換して切削する。',
          '大径定盤を全面に押し当てて一括で球面転写する。',
        ],
        answer: 0,
        explanation:
          'プレストンの法則より除去量は滞留時間に比例するため、加工代 $Z_2 - Z_1$ が大きい箇所ほど送り速度を遅く（滞留時間を長く）制御します。',
      },
      {
        id: 'pm-q10',
        no: 'Q10',
        category: 'abrasive-polishing',
        categoryLabel: '研削・自生作用・研磨',
        lecture: '第9回・レポート1 問6',
        tag: '表面粗さ・3加工',
        question: '光学素子でナノオーダの表面粗さが重要な理由（レイリー散乱）および、一般の切削・研削・研磨の比較として**正しいもの**はどれか。',
        options: [
          'レイリー散乱は波長の2乗に比例し、一般の表面粗さ $R_a$ は「研磨 ＞ 研削 ＞ 切削」の順に大きい。',
          'レイリー散乱は波長の4乗に反比例し、一般の表面粗さ $R_a$ および加工速度はいずれも「切削 ＞ 研削 ＞ 研磨」の傾向を示す。',
          '研磨は最も加工速度が速く、切削は最も加工速度が遅い。',
          '研削加工は遊離砥粒を用いるため、研磨加工より表面粗さ $R_a$ が小さくなる。',
        ],
        answer: 1,
        explanation:
          'レイリー散乱は $\\propto \\lambda^{-4}$（短波長ほど散乱が激しい）。また3加工法は $R_a$ も加工速度も「切削 ＞ 研削 ＞ 研磨」の順（滑らかさと能率のトレードオフ）です。',
      },

      // --- Category 3: semiconductor-device (Q11 - Q15) ---
      {
        id: 'pm-q11',
        no: 'Q11',
        category: 'semiconductor-device',
        categoryLabel: '半導体基礎・前工程',
        lecture: '第10回',
        tag: '半導体歴史',
        question: '半導体の歴史および**ムーアの法則**に関する記述として**正しいもの**はどれか。',
        options: [
          '1959年にショックレーが世界初の真空管式電子計算機 ENIAC を開発した。',
          'ゴードン・ムーアは「半導体の集積度は10年で2倍になる」と予言した。',
          '1959年にジャック・キルビーが集積回路特許を出願し、同年ロバート・ノイスが Si のプレーナートランジスタを発明した。ムーアの法則（1965年）は「集積度は3年で4倍」と述べた。',
          'ITRS とは機械切削工具の国際標準規格のことである。',
        ],
        answer: 2,
        explanation:
          '講義10回目スライドの通り：1946年 ENIAC、1947年点接触型トランジスタ（ショックレーら）、1959年キルビー（IC）・ノイス（プレーナーSi）、1965年ムーアの法則（3年で4倍）。',
      },
      {
        id: 'pm-q12',
        no: 'Q12',
        category: 'semiconductor-device',
        categoryLabel: '半導体基礎・前工程',
        lecture: '第11回',
        tag: 'MOSFET・スケーリング',
        question: 'CMOS 論理ゲートの動作速度（時定数 $\\tau_p = r_{p\\text{on}}C = \\frac{L^2}{\\mu_p(V_G - V_{\\text{th}})}$）および**スケーリング則**に関する記述として**正しいもの**はどれか。',
        options: [
          'ゲート長 $L$ を長くするほど利得係数 $\\beta$ が大きくなり高速動作する。',
          'オン抵抗 $r_{\\text{ON}}$ が大きいほど大電流が流せてスイッチングが高速になる。',
          'デジタル集積回路ではノーマリオンのデプレッション型 MOSFET が主に用いられる。',
          '時定数 $\\tau_p$ はゲート長 $L$ の2乗に比例するため、ゲート長 $L$ を微細化することで高速化と高集積化を同時に達成できる（デナードのスケーリング則）。',
        ],
        answer: 3,
        explanation:
          '$\\beta = \\mu C_{\\text{ox}}(W/L)$、$r_{\\text{ON}} = 1/(\\beta(V_G-V_{\\text{th}}))$、$\\tau_p \\propto L^2$。$L$ を短くすることが高速・高集積の鍵であり、デジタル回路ではエンハンスメント型を用います。',
      },
      {
        id: 'pm-q13',
        no: 'Q13',
        category: 'semiconductor-device',
        categoryLabel: '半導体基礎・前工程',
        lecture: 'レポート2 問1 / 2024 問6',
        tag: '頻出・前工程',
        question: '半導体製造プロセスの**前工程（ウエハプロセス）**を構成する5つの基本工程の正しい組み合わせはどれか。',
        options: [
          '洗浄、成膜、露光（リソグラフィ）、エッチング、不純物注入',
          'ダイシング、マウント、ボンディング、封止、検査',
          '切削、研削、ラッピング、ポリッシング、検査',
          '熱酸化、ダイシング、封止、露光、洗浄',
        ],
        answer: 0,
        explanation:
          'ダイシング・マウント・ボンディング・封止・検査は**後工程**です。前工程は「洗浄・成膜・露光（リソグラフィ）・エッチング・不純物注入」の5工程の繰り返しです。',
      },
      {
        id: 'pm-q14',
        no: 'Q14',
        category: 'semiconductor-device',
        categoryLabel: '半導体基礎・前工程',
        lecture: '第12回 / レポート2 問1',
        tag: '成膜・不純物注入',
        question: '前工程における**成膜**および**不純物注入**の手法と用途の対応として**正しいもの**はどれか。',
        options: [
          'スパッタ法は Si 表面を高温酸素で酸化させて絶縁膜 $\\text{SiO}_2$ を形成する手法である。',
          '熱酸化法は良質な $\\text{SiO}_2$ 絶縁膜、スパッタ法は Al 等の金属配線膜、CVD 法は $\\text{SiH}_4$ 等からポリSi ゲート電極膜を形成し、イオン注入法はマスク通りに B・P 等を導入する。',
          'CVD 法は Ar イオンを Al ターゲットに物理衝突させて金属膜を飛ばす手法である。',
          'イオン注入法はウエハ上の微細なごみ・油脂を洗い流す洗浄手法である。',
        ],
        answer: 1,
        explanation:
          '熱酸化＝$\\text{SiO}_2$ 絶縁膜、スパッタ＝物理的衝突による金属配線膜、CVD（化学気相成長）＝ガス反応によるポリSi膜等、イオン注入＝マスク通りの p/n 不純物導入です。',
      },
      {
        id: 'pm-q15',
        no: 'Q15',
        category: 'semiconductor-device',
        categoryLabel: '半導体基礎・前工程',
        lecture: '第12回 / 過去問問6・7',
        tag: '露光の重要性',
        question: '半導体前工程において**露光（リソグラフィ）工程**が最も重要とされる理由として講義資料に明記されているものはどれか。',
        options: [
          'ウエハをチップごとに切り分ける最終工程だから',
          'Si ウエハ表面に酸化膜を成長させる唯一の工程だから',
          '全工程の $1/2\\sim 2/3$ を占め、最小加工寸法（デザインルール）すなわち LSI の性能を決める工程だから',
          '金属配線のボンディング強度を決める工程だから',
        ],
        answer: 2,
        explanation:
          '講義12回目スライドの強調ポイント：「リソ工程が $1/2$ から $2/3$ の工程を占める。またデザインルールを決めるので LSI の性能を決める一番重要な工程」。',
      },

      // --- Category 4: litho-etch (Q16 - Q20) ---
      {
        id: 'pm-q16',
        no: 'Q16',
        category: 'litho-etch',
        categoryLabel: '露光・解像度・RIE',
        lecture: 'レポート2 問2 / 過去問問6・7',
        tag: '2年連続必出',
        question: '露光に用いる**ネガ型レジスト**と**ポジ型レジスト**の現像後の振る舞いとして**正しいもの**はどれか。',
        options: [
          'ネガ型は光照射部が可溶化して除去され、ポジ型は光照射部が硬化して残る。',
          'ネガ型・ポジ型ともに光照射部が現像で溶解除去される。',
          'ポジ型はフォトマスクの遮光部と反転したパターンが残り、ネガ型は同一パターンが残る。',
          'ネガ型は光照射部が硬化して残り未露光部が現像で溶解する（反転パターン）一方、ポジ型は光照射部が可溶化して除去されマスクと同一パターンが残る。',
        ],
        answer: 3,
        explanation:
          '2024 問7・2025 問6 で2年連続出題の超頻出知識。ポジ型は遮光部と同一パターンが残り、高解像度化に有利です。',
      },
      {
        id: 'pm-q17',
        no: 'Q17',
        category: 'litho-etch',
        categoryLabel: '露光・解像度・RIE',
        lecture: 'レポート2 問3 / 第12回',
        tag: '解像度・DOF',
        question: '縮小投影露光における解像度 $R = k_1\\frac{\\lambda}{NA}$ および焦点深度 $DOF = k_2\\frac{\\lambda}{(NA)^2}$ に関する記述として**正しいもの**はどれか。',
        options: [
          '開口数 $NA$ を大きくすると解像度 $R$ は向上（小さく）するが、焦点深度 $DOF$ は $(NA)^2$ に反比例して急激に浅くなるため、短波長化が不可欠となる。',
          '開口数 $NA$ を大きくすると解像度 $R$ も焦点深度 $DOF$ も両方大きく改善する。',
          '波長 $\\lambda$ を長くするほど解像度 $R$ は小さくなり微細化に有利である。',
          '液浸露光ではレンズとウエハの間を真空（$n=1$）にすることで $NA$ を下げている。',
        ],
        answer: 0,
        explanation:
          '$NA = n\\sin\\theta$ を上げると $DOF \\propto \\lambda/(NA)^2$ が急減するため短波長化が必須。また ArF 液浸露光は純水（$n\\approx 1.44$）で $NA \\gt 1$ を実現します。',
      },
      {
        id: 'pm-q18',
        no: 'Q18',
        category: 'litho-etch',
        categoryLabel: '露光・解像度・RIE',
        lecture: 'レポート2 問3 / 第12回',
        tag: '光源波長変遷',
        question: '半導体露光装置の光源波長の変遷を**長波長から短波長へ**正しく並べたものはどれか。',
        options: [
          'i線（$365\\,\\text{nm}$）→ g線（$436\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ KrF（$248\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）',
          'g線（$436\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）→ KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）',
          'KrF（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ i線（$365\\,\\text{nm}$）→ g線（$436\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）',
          'g線（$436\\,\\text{nm}$）→ KrF（$365\\,\\text{nm}$）→ i線（$248\\,\\text{nm}$）→ ArF（$193\\,\\text{nm}$）→ EUV（$13.5\\,\\text{nm}$）',
        ],
        answer: 1,
        explanation:
          '水銀ランプの g線（436）→ i線（365）から、エキシマレーザの KrF（248）→ ArF（193・＋液浸）→ 極端紫外光 EUV（13.5 nm）へと短波長化してきました。',
      },
      {
        id: 'pm-q19',
        no: 'Q19',
        category: 'litho-etch',
        categoryLabel: '露光・解像度・RIE',
        lecture: 'レポート2 問4 / 第13回',
        tag: 'RIE装置原理',
        question: '平行平板型 **RIE（反応性イオンエッチング）** 装置において、減圧下でカソード側に高周波（RF $13.56\\,\\text{MHz}$）を印加する目的として**正しいもの**はどれか。',
        options: [
          'ガス圧力を高くして平均自由工程を短くし、イオンを全方向へランダム衝突させるため。',
          'カソードを正電位にして正イオンをウエハから遠ざけるため。',
          'カソードシースに大きな負の自己バイアスを生じさせて正イオンをウエハへ垂直加速するとともに、減圧で平均自由工程を長く保ち衝突散乱を抑えるため。',
          'レジストマスクを熱で溶融させて等方性エッチングを起こすため。',
        ],
        answer: 2,
        explanation:
          '平均自由工程はガス圧力に反比例するため減圧が必須。またカソードカップル RF 印加により負の自己バイアス $V_{\\text{DC}}$ が生じ、正イオンが垂直加速されます。',
      },
      {
        id: 'pm-q20',
        no: 'Q20',
        category: 'litho-etch',
        categoryLabel: '露光・解像度・RIE',
        lecture: 'レポート2 問4 / 第13回',
        tag: '異方性メカニズム',
        question: 'ドライエッチング（RIE）において、サイドエッチを抑えてレジストマスク通りに垂直加工する**異方性エッチング**（$A_f = 1 - R_l/R_v \\approx 1$）を実現する2大メカニズムはどれか。',
        options: [
          '液体薬液の撹拌と超音波振動',
          '砥石の自生作用とプレストンの法則',
          '高温炉での熱酸化とワイヤボンディング',
          '①垂直加速されたイオンの直進性（底面反応・生成物脱離の促進）と、②堆積物等による側壁保護膜（横方向反応の抑制）',
        ],
        answer: 3,
        explanation:
          '講義13回目スライド＆レポート2 問4 の核心：「異方性のメカニズム＝①イオンの直進性、②側壁保護膜」。この2作用で $R_l \\ll R_v$（$A_f \\approx 1$）を達成します。',
      },
    ],
  },
};
