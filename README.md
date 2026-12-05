# ねこづれの ぼうけんのしょ(ポートフォリオ)

Vite + Vue 3 + SCSS で作ったポートフォリオサイト。

## コマンド

```bash
npm install      # 最初の1回だけ(依存パッケージを入れる)
npm run dev      # 開発サーバー起動 → http://localhost:5173
npm run build    # 公開用ファイルを dist/ に書き出す
npm run preview  # build したものをローカルで確認
```

## 内容の書きかえ

`[ ]` のプレースホルダーは、ほぼすべて `src/data/` にまとまっている。

本番用のテキストは `src/data/local/`(`.gitignore` 済みで GitHub には上がらない)に書く。
`src/data/local/profile.js` などで export したものが、`src/data/` のプレースホルダーより優先される。
`src/data/local/` がなければ(クローンした直後など)プレースホルダーのまま表示される。

名前・メール・GitHub のユーザー名・経歴は個人情報なので、`src/data/` ではなく
`.env.local` に書く(`.gitignore` 済みで GitHub には上がらない)。
書く項目は `.env` を参照。`.env.local` に書いた値が `.env` のプレースホルダーより優先される。

公開するときは、`.env.local` と作品画像がある手元で `npm run build` して、`dist/` をサーバーにアップロードする。

| ファイル              | 中身                                 |
| --------------------- | ------------------------------------ |
| `src/data/profile.js` | 名前、自己紹介、About、連絡先リンク  |
| `src/data/works.js`   | 作品一覧・モーダルの中身・バナー一覧 |
| `src/data/status.js`  | スキル、実績、ステータス、Making of  |

画像を使うときは `src/assets/` に置いて import し、
`works.js` の `thumb`(カード画像)や `shots: { pc, sp, lp }`(モーダル内のスクロール画像)、
バナーの `src` に入れると、ダミー表示が画像に切りかわる。

## フォルダ構成

```
src/
  components/
    layout/     ヘッダー(SPメニュー含む)・フッター
    sections/   トップページの各セクション
    ui/         ゲーム風ウィンドウ、見出し、ゲージなどの部品
    pixel/      ドット絵(SVG)の部品
    WorkModal.vue  作品詳細モーダル
  composables/  1文字ずつ表示するロジック
  data/         テキスト・作品データ
  styles/       色・フォント・ブレークポイント、共通アニメーション
design/         Claude で作ったデザインカンプの元データ(参考用・GitHub には上げていない)
```

ブレークポイントは 767px(`src/styles/_tokens.scss` の `$bp-sp`)。
