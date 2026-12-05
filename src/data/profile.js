// ===== プロフィール =====
// [ ] の部分を自分の内容に書きかえてね
// 名前・メール・GitHub・経歴は個人情報なので、ここではなく .env.local に書く(GitHub に上げない)

// 本番用テキストは src/data/local/profile.js に書く(GitHub に上げない)
// そこで export したものがあれば、このファイルのプレースホルダーより優先される
const local = Object.values(import.meta.glob('./local/profile.js', { eager: true }))[0] ?? {}

const env = import.meta.env
// .env の "\n" を改行にする
const lines = (v) => (v ?? '').replace(/\\n/g, '\n')
const github = env.VITE_GITHUB

export const profile = local.profile ?? {
  name: env.VITE_NAME,
  nameJa: env.VITE_NAME_JA,
  year: '[YEAR]',
  level: '[XX]',
  job: 'デザインがわかるフロントエンドエンジニア',
  catchCopy: 'ドット1つまで、デザインどおりに。',
  intro: '[1〜2行の自己紹介]',
  roleEn: 'Front-end Engineer /\nWeb Designer', // SP だけ \n の位置で改行(PC は1行)
  about: '[自己紹介文。どんな経緯でデザインとコーディングの両方をやるようになったか、3〜4行]',
  // 経歴は .env.local の VITE_CAREER(\n の位置で表示も改行される)
  career: lines(env.VITE_CAREER),
  values: '[仕事の進め方や価値観を2〜3行]',
  copyrightName: github, // フッターの © に出る名前(GitHub のユーザー名)
  catNames: 'くろ・グレー', // フッターの STAFF に出る ねこの名前
  likes: {
    cats: 'タキシードの黒ねこと グレーのもふもふねこ。[2ひきのエピソードを1行]',
    games: '[好きなジャンルや、遊び方を1〜2行]',
  },
  contactLead: '[お話しできるのを楽しみにしています、など一言]',
  links: {
    email: `mailto:${env.VITE_EMAIL}`,
    resume: '#contact', // 職務経歴書の PDF を public/ に置いたら '/resume.pdf' に
    github: `https://github.com/${github}`,
    repo: `https://github.com/${github}/portfolio`,
    figma: '#making',
  },
}

export const navItems = local.navItems ?? [
  { id: 'works', en: 'Works', ja: 'さくひん' },
  { id: 'achievements', en: 'Achievements', ja: 'じっせき' },
  { id: 'skills', en: 'Skills', ja: 'つよさ' },
  { id: 'making', en: 'Making of', ja: 'つくりかた' },
  { id: 'about', en: 'About', ja: 'わたしについて' },
  { id: 'contact', en: 'Contact', ja: 'れんらく' },
]
