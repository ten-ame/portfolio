// ===== 制作実績 =====
// kind: 'code'(コーディング) / 'lp'(LPデザイン) / 'banner'(バナー)
// 画像を用意したら src/assets/works/ に置いて import し、thumb / ogp(コーディング) / shots.lp(LP) / src(バナー) に入れる
// 白っぽい画像は thumbBorder: true で、一覧のカード画像に薄い枠線を付けられる

// 本番用テキストは src/data/local/works.js に書く(GitHub に上げない)
// そこで export したものがあれば、このファイルのプレースホルダーより優先される
const local = Object.values(import.meta.glob('./local/works.js', { eager: true }))[0] ?? {}

export const kinds = local.kinds ?? {
  code: { tag: 'コーディング', chip: '#78bfe3', tint: '#dcecf5' },
  lp: { tag: 'LPデザイン', chip: '#ddd2f5', tint: '#efeaf9' },
  banner: { tag: 'バナー', chip: '#f7f0a0', tint: '#fcf9dc' },
}

export const filterTabs = local.filterTabs ?? [
  { id: 'all', label: 'すべて' },
  { id: 'code', label: 'コーディング' },
  { id: 'lp', label: 'LPデザイン' },
  { id: 'banner', label: 'バナー' },
]

const codePoints = [
  { title: '[実装の工夫]', body: '[コンポーネント設計やアニメーションなど。理由もセットで]' },
  { title: '[表示速度 / レスポンシブ]', body: '[画像の最適化やブレークポイントの考え方など]' },
  { title: '[アクセシビリティ / SEO]', body: '[意識したことを具体的に]' },
]
const lpPoints = [
  { title: '[情報の順番]', body: '[読み手の疑問に答える順に、セクションを並べた理由]' },
  { title: '[配色・トーン]', body: '[ターゲットに合わせた色やフォントの選び方]' },
  { title: '[CTAの見せ方]', body: '[ボタンの位置や文言で意識したこと]' },
]

export const banners = local.banners ?? [
  {
    size: '1200×628',
    media: 'SNS広告(フィード)',
    ratio: '1200 / 628',
    bg: '#dcecf5',
    purpose: '[例: 新商品の告知。スクロール中でも目に止まる配色に]',
  },
  {
    size: '1080×1080',
    media: 'Instagram 投稿',
    ratio: '1 / 1',
    bg: '#efeaf9',
    purpose: '[例: キャンペーン告知。文字は大きく少なめに]',
  },
  {
    size: '1080×1920',
    media: 'ストーリーズ',
    ratio: '9 / 16',
    bg: '#fcf9dc',
    purpose: '[例: 期間限定セール。上下の UI に隠れない配置]',
  },
  {
    size: '300×250',
    media: 'ディスプレイ広告',
    ratio: '300 / 250',
    bg: '#dcecf5',
    purpose: '[例: 資料請求の誘導。小さくても読める文字サイズ]',
  },
  {
    size: '728×90',
    media: 'Webサイト ヘッダー',
    ratio: '728 / 90',
    bg: '#efeaf9',
    purpose: '[例: イベント告知。横長でも要点が伝わる構成]',
  },
  {
    size: '640×200',
    media: 'メールマガジン',
    ratio: '640 / 200',
    bg: '#fcf9dc',
    purpose: '[例: 会員向けのお知らせ。ブランドの色を統一]',
  },
]

export const works = (
  local.works ?? [
    {
      kind: 'code',
      title: '[作品名 1]',
      role: 'デザイン + コーディング',
      tech: '[Vue / SCSS]',
      period: '[2週間]',
      shot: 'スクリーンショット',
      purpose: '[誰のどんな課題を解決するためのサイトか、2〜3行で]',
      points: codePoints,
      url: '#',
    },
    {
      kind: 'code',
      title: '[作品名 2]',
      role: 'コーディング',
      tech: '[JavaScript / SCSS]',
      period: '[2週間]',
      shot: 'スクリーンショット',
      purpose: '[誰のどんな課題を解決するためのサイトか、2〜3行で]',
      points: codePoints,
      url: '#',
    },
    {
      kind: 'code',
      title: '[作品名 3]',
      role: 'コーディング',
      tech: '[HTML / CSS / JS]',
      period: '[2週間]',
      shot: 'スクリーンショット',
      purpose: '[誰のどんな課題を解決するためのサイトか、2〜3行で]',
      points: codePoints,
      url: '#',
    },
    {
      kind: 'lp',
      title: '[作品名 4]',
      role: 'デザイン',
      tech: '[Figma / Photoshop]',
      period: '[1週間]',
      shot: 'LP全体イメージ',
      purpose: '[誰のどんな課題を解決するためのサイトか、2〜3行で]',
      points: lpPoints,
    },
    {
      kind: 'lp',
      title: '[作品名 5]',
      role: 'デザイン + コーディング',
      tech: '[Figma / Vue]',
      period: '[1週間]',
      shot: 'LP全体イメージ',
      purpose: '[誰のどんな課題を解決するためのサイトか、2〜3行で]',
      points: lpPoints,
    },
    {
      kind: 'banner',
      title: 'バナー制作まとめ',
      role: 'デザイン',
      tech: '[Photoshop / Illustrator]',
      shot: 'バナー一覧',
      purpose: '[どんな媒体・目的のバナーか、2〜3行で]',
      points: [
        { title: '[ひと目で伝わる文字量]', body: '[一瞬で読める情報量にしぼった工夫]' },
        { title: '[サイズごとの調整]', body: '[縦長・横長でレイアウトを組みかえたこと]' },
        { title: '[ブランドの統一感]', body: '[色やフォントをそろえて、シリーズに見せたこと]' },
      ],
    },
  ]
).map((w, i) => ({ ...w, id: i, ...kinds[w.kind] }))
