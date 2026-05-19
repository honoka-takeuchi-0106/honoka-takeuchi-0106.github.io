# ✦ Night Sky Soft Portfolio

青基調の"夜空 × かわいい × ミニマル"ポートフォリオテンプレートです。  
HTML / CSS / Vanilla JS のみで構成されており、GitHub Pages にそのままデプロイできます。

---

## 📁 ファイル構成

```
.
├── index.html   # マークアップ・コンテンツ
├── style.css    # Night Sky Soft テーマ・レスポンシブ
├── script.js    # テーマ切替・言語切替・スクロールアニメーション
└── README.md    # このファイル
```

---

## 🔧 プレースホルダー一覧

`index.html` 内の `{{...}}` をすべて自分の情報に置き換えてください。

| プレースホルダー | 説明 | 例 |
|---|---|---|
| `{{YOUR_NAME}}` | フルネーム（meta・footer用） | `山田 太郎` |
| `{{YOUR_NAME_SHORT}}` | ナビロゴ用の短い名前 | `Taro` |
| `{{YOUR_NAME_JP}}` | Hero 見出し（日本語） | `山田 太郎` |
| `{{YOUR_NAME_EN}}` | Hero 見出し（英語） | `Taro Yamada` |
| `{{AVATAR_URL}}` | プロフィール画像 URL | `./assets/avatar.jpg` |
| `{{CATCHCOPY_JP}}` | キャッチコピー（日本語） | `フルスタックエンジニア ✦ デザイン好き` |
| `{{CATCHCOPY_EN}}` | キャッチコピー（英語） | `Full-Stack Engineer ✦ Design Lover` |
| `{{ABOUT_JP}}` | 自己紹介文（日本語） | `東京在住のエンジニアです...` |
| `{{ABOUT_EN}}` | 自己紹介文（英語） | `I'm an engineer based in Tokyo...` |
| `{{SKILL_LANG_1〜3}}` | 言語スキルバッジ | `TypeScript`, `Python`, `Rust` |
| `{{SKILL_TOOL_1〜3}}` | ツール・FWバッジ | `React`, `Docker`, `Terraform` |
| `{{SKILL_OTHER_1〜3}}` | その他スキルバッジ | `Figma`, `AWS`, `Git` |
| `{{PROJECT_N_NAME}}` | プロジェクト名（N=1〜3） | `My App` |
| `{{PROJECT_N_DESC_JP}}` | プロジェクト説明（日本語） | `〇〇を解決するWebアプリ` |
| `{{PROJECT_N_DESC_EN}}` | プロジェクト説明（英語） | `A web app that solves...` |
| `{{PROJECT_N_TECH_1〜2}}` | 使用技術バッジ | `Next.js`, `Supabase` |
| `{{PROJECT_N_GITHUB}}` | GitHub リポジトリ URL | `https://github.com/you/repo` |
| `{{PROJECT_N_LIVE}}` | Live デモ URL | `https://your-app.vercel.app` |
| `{{EXP_N_YEAR}}` | 経歴の年（N=1〜3） | `2023` |
| `{{EXP_N_ROLE_JP}}` | 役職・学位（日本語） | `ソフトウェアエンジニア` |
| `{{EXP_N_ROLE_EN}}` | 役職・学位（英語） | `Software Engineer` |
| `{{EXP_N_ORG}}` | 組織名 | `株式会社〇〇` |
| `{{CONTACT_SUB_JP}}` | Contact サブテキスト（日本語） | `お気軽にご連絡ください！` |
| `{{CONTACT_SUB_EN}}` | Contact サブテキスト（英語） | `Feel free to reach out!` |
| `{{GITHUB_USERNAME}}` | GitHub ユーザー名 | `your-username` |
| `{{EMAIL}}` | メールアドレス | `you@example.com` |
| `{{X_USERNAME}}` | X (Twitter) ユーザー名 | `your_handle` |
| `{{REPO_NAME}}` | このリポジトリ名 | `portfolio` |

---

## 🎨 カスタマイズ方法

### テーマカラーの変更

`style.css` の CSS 変数を編集します。

```css
[data-theme="dark"] {
  --accent:  #60a5fa;  /* メインアクセント（青） */
  --accent2: #f9a8d4;  /* 補助カラー（ピンク） */
  --accent3: #a5f3fc;  /* 補助カラー（シアン） */
}
```

### プロジェクトカードの追加

`index.html` の `#projects` セクション内の `<article class="card project-card">` ブロックをコピーして追加してください。

### スキルバッジの追加

`<span class="badge badge-lang">` などのバッジ要素を `<div class="badges">` 内に追加してください。  
カラークラスは `badge-lang`（青）/ `badge-tool`（ピンク）/ `badge-other`（シアン）/ `badge-tech`（グレー）。

### プロフィール画像

`assets/` フォルダを作成して画像を配置し、`{{AVATAR_URL}}` を `./assets/avatar.jpg` などに変更してください。

---

## 🚀 GitHub Pages デプロイ手順

### 1. リポジトリを作成

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/{{GITHUB_USERNAME}}/{{REPO_NAME}}.git
git push -u origin main
```

### 2. GitHub Pages を有効化

1. リポジトリの **Settings** → **Pages** を開く
2. **Source** を `Deploy from a branch` に設定
3. **Branch** を `main` / `/ (root)` に設定して **Save**

### 3. 公開 URL を確認

数分後に `https://{{GITHUB_USERNAME}}.github.io/{{REPO_NAME}}/` でアクセスできます。

> **Tip:** リポジトリ名を `{{GITHUB_USERNAME}}.github.io` にすると  
> `https://{{GITHUB_USERNAME}}.github.io/` がそのまま URL になります。

---

## ✨ 機能一覧

| 機能 | 説明 |
|---|---|
| ダーク / ライトモード | ボタンで切替、`localStorage` に保存、OS設定をフォールバック |
| 日本語 / 英語切替 | ボタンで切替、`localStorage` に保存、ブラウザ言語をフォールバック |
| スムーススクロール | ナビリンクで各セクションへ |
| スクロールリビール | `IntersectionObserver` でフェードイン |
| レスポンシブ | モバイル〜デスクトップ対応、ハンバーガーメニュー |
| アクセシビリティ | スキップリンク、ARIA属性、`:focus-visible`、`prefers-reduced-motion` |
