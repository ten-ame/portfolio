// ===== スキル・実績・ステータス =====

// 本番用テキストは src/data/local/status.js に書く(GitHub に上げない)
// そこで export したものがあれば、このファイルのプレースホルダーより優先される
const local = Object.values(import.meta.glob('./local/status.js', { eager: true }))[0] ?? {}

export const skills = local.skills ?? [
  { name: 'Vue', pct: 70, level: '[実務]', color: '#78bfe3' },
  { name: 'JavaScript', pct: 60, level: '[実務]', color: '#78bfe3' },
  { name: 'HTML / SCSS', pct: 90, level: '[実務]', color: '#78bfe3' },
  { name: 'XD', pct: 70, level: '[実務]', color: '#ddd2f5' },
  { name: 'Photoshop', pct: 70, level: '[実務]', color: '#ddd2f5' },
  { name: 'Git / GitHub', pct: 40, level: '[実務]', color: '#f7f0a0' },
  { name: 'Figma', pct: 20, level: '[個人制作]', color: '#ddd2f5' },
]

export const skillNote =
  local.skillNote ??
  '[スキルの説明を2〜3行。現場でVueを使っていること、デザインツールも実務で使えること]'
export const focusTags = local.focusTags ?? ['デザイン再現', '操作感', 'アニメーション']

// MV のステータス画面
export const heroStatus = local.heroStatus ?? {
  rows: [
    { label: 'しょくぎょう', value: 'フロントエンド' },
    { label: 'そうび', value: 'ねこ' },
  ],
  bars: [
    { label: 'デザイン', pct: 50, color: '#ddd2f5' },
    { label: 'コーディング', pct: 80, color: '#78bfe3' },
  ],
  specials: ['デザインさいげん', 'そうさかん', 'アニメーション'],
}

// Achievements 左の「ステータス」
export const statusCard = local.statusCard ?? {
  nextLevelPct: 68,
  counts: [
    { label: 'Vue じつむ', value: '[X] ねん' },
    { label: 'せいさくサイト', value: '[XX] けん' },
    { label: 'LPデザイン', value: '[XX] けん' },
    { label: 'バナー', value: '[XX] てん' },
  ],
}

// locked: true は「まだとっていない実績」(？？？？？で表示)
export const achievements = local.achievements ?? [
  { title: '[実績名 1: Vueで実務開発]', note: '[補足: 担当した機能や期間]' },
  { title: '[実績名 2: 制作サイト XX件]', note: '[補足: 規模や種類]' },
  { title: '[実績名 3: LP制作 XX件]', note: '[補足: 成果や改善率]' },
  { title: '[実績名 4: バナー XX点]', note: '[補足: 媒体など]' },
  { title: '[実績名 5: 資格 / 受賞]', note: '[補足: 取得年]' },
  { title: '[実績名 6: チーム開発]', note: '[補足: 役割や人数]' },
  { locked: true, note: '[これから取りたい実績 1]' },
  { locked: true, note: '[これから取りたい実績 2]' },
]

// Making of
export const makingSteps = local.makingSteps ?? [
  {
    step: 'STEP 1 ・ DESIGN',
    chip: '#ddd2f5',
    tint: '#efeaf9',
    shot: 'Figmaのデザイン画面',
    title: 'Figmaでデザイン',
    body: '[配色やドット絵の方針、レイアウトを決めた過程を2行で]',
    tags: ['Figma'],
  },
  {
    step: 'STEP 2 ・ CODE',
    chip: '#78bfe3',
    tint: '#dcecf5',
    shot: 'エディタのコード',
    title: 'Vueで実装',
    body: '[コンポーネント設計やアニメーションの実装で工夫したことを2行で]',
    tags: ['Vue', 'Vite', 'SCSS'],
  },
  {
    step: 'STEP 3 ・ RELEASE',
    chip: '#f7f0a0',
    tint: '#fcf9dc',
    shot: '表示速度のスコアなど',
    title: 'GitHubで公開',
    body: '[ホスティングや表示速度のチェックなど、公開までにやったことを2行で]',
    tags: ['GitHub', '[ホスティング先]'],
  },
]

export const makingLead =
  local.makingLead ??
  '[このポートフォリオサイトを、デザインから公開まで一人で作った流れを紹介します]'

export const makingPoints = local.makingPoints ?? [
  '[ほかの こだわりを ここに]',
  '[ほかの こだわりを ここに]',
  '[ほかの こだわりを ここに]',
  '[ほかの こだわりを ここに]',
]
