# 株式会社TERM - コーポレートサイト

株式会社TERM（TERM Inc.）のバイリンガル対応コーポレートサイト。静的HTML/CSS/JSで構築し、GitHub Pagesへのデプロイに対応しています。

## ✨ 特徴

- **完全静的サイト** — フレームワーク不要、依存関係ゼロ
- **日英バイリンガル対応** — JavaScriptによるリアルタイム言語切替（localStorage保存）
- **レスポンシブデザイン** — PC・タブレット・スマホに最適化
- **Noto Serif JP + Noto Sans JP** — 美しい日本語タイポグラフィ
- **SEO対応** — 各ページに適切なメタタグ
- **アクセシビリティ** — セマンティックHTML、キーボード操作対応

## 📁 ディレクトリ構成

```
term-website/
├── index.html                    # トップページ
├── trade-business.html           # 貿易事業
├── e-commerce-business.html      # EC通販事業
├── export-business.html          # 輸出事業
├── hotel-business.html           # 宿泊事業
├── real-estate-business.html     # 不動産事業
├── about.html                    # 会社概要
├── message.html                  # 社長挨拶
├── contact.html                  # お問い合わせ
├── css/
│   └── style.css                 # スタイル
├── js/
│   ├── i18n.js                   # 翻訳データ & 言語切替
│   └── main.js                   # UIインタラクション
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Pages自動デプロイ
├── .nojekyll                     # Jekyll処理を無効化
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 ローカルでの動作確認

静的HTMLなのでビルド不要です。任意の静的サーバーで動作します。

```bash
# Python
python3 -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code Live Server拡張でもOK
```

ブラウザで `http://localhost:8000` を開いてください。

## 🌐 GitHub Pagesへのデプロイ

### 手順 1: リポジトリを作成

```bash
cd term-website
git init
git add .
git commit -m "Initial commit: TERM Inc. corporate site"
git branch -M main
git remote add origin https://github.com/<your-username>/term-website.git
git push -u origin main
```

### 手順 2: GitHub Pages を有効化

GitHub上のリポジトリページで：

1. **Settings** → **Pages** を開く
2. **Source** で「**GitHub Actions**」を選択

以降、`main` ブランチへのpushごとに自動デプロイされます（`.github/workflows/deploy.yml` による）。

### 手順 3: 公開URLを確認

デプロイ完了後、以下のURLで閲覧できます：

```
https://<your-username>.github.io/term-website/
```

## 🛠 コンテンツの更新方法

### テキストを変更する

翻訳データは `js/i18n.js` に全て集約されています。例えば、会社のキャッチコピーを変更する場合：

```javascript
// js/i18n.js の ja セクション
"hero.title.line1": "世界の「面白い」を",   // ← ここを編集
"hero.title.line2": "日本の市場へ。",       // ← ここを編集

// en セクション
"hero.title.line1": "Bringing the World's", // ← 英語版
"hero.title.line2": "Best to Japan.",
```

HTML側では `data-i18n="hero.title.line1"` のように翻訳キーを指定しています。

### お知らせ（News）を追加する

`index.html` の `.news-list` セクションに `.news-item` を追加し、対応する翻訳キーを `js/i18n.js` に追加します。

### 新しいページを追加する

1. 既存の下層ページ（例: `about.html`）をコピーして新しいHTMLファイルを作成
2. `page-hero` セクションのタイトル・メタ情報を更新
3. コンテンツ部分を書き換え
4. `js/i18n.js` に対応する翻訳キーを追加
5. `index.html` とすべてのページのナビゲーションにリンクを追加

## 📧 お問い合わせフォームについて

静的サイトのためサーバーサイド処理はありません。現在のフォームは `mailto:` リンクを生成し、ユーザーのメールソフトを起動する仕組みです。

バックエンド連携が必要な場合は、以下のいずれかの導入を推奨：

- [Formspree](https://formspree.io/) — 無料枠あり、設置がシンプル
- [Netlify Forms](https://www.netlify.com/products/forms/) — Netlifyデプロイ時に利用可能
- [EmailJS](https://www.emailjs.com/) — クライアントサイドで完結
- Google Forms埋め込み

## 🎨 カラーパレット

| 用途 | 値 |
|---|---|
| Primary (navy) | `#0f2540` |
| Accent (gold) | `#b8935a` |
| Background | `#faf8f5` |
| Text | `#1a1a1a` |

カラーは `css/style.css` の `:root` セクションのCSS変数で一元管理されています。

## 📄 ライセンス

本コードはMITライセンスで提供されます（`LICENSE` 参照）。
コンテンツ（テキスト・画像等）の著作権は株式会社TERMに帰属します。

## 📮 連絡先

**株式会社TERM**
〒787-0304 高知県土佐清水市市場町5-5
Email: info@term.co.jp
