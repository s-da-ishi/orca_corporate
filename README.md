# 合同会社ORCA コーポレートサイト

SNS運用代行・採用支援サービス「りくるる」、地域PR事業「ふくのわ」を提供する合同会社ORCAのコーポレートサイト。

## 構成

- 静的サイト（HTML / CSS / Vanilla JavaScript）
- ビルドツールなし
- フォント: Inter / Noto Sans JP / Playfair Display（Google Fonts）
- フォーム送信: [Formspree](https://formspree.io/)

## ファイル構成

```
.
├── index.html              # TOPページ
├── style.css               # 全ページ共通スタイル
├── script.js               # 全ページ共通スクリプト
├── pages/
│   └── contact-finish.html # お問い合わせ完了ページ
├── assets/                 # 画像（profile.png / fukunowa-mock.png など）
├── CLAUDE.md               # 設計ルール・コーディング規約
└── README.md
```

## ローカル開発

ビルド不要。任意の静的サーバで配信できます。

```bash
# Ruby が入っていれば
ruby -E UTF-8 -run -e httpd -- -p 3333 .

# Python 3
python3 -m http.server 3333

# Node (npx)
npx serve -l 3333 .
```

ブラウザで `http://localhost:3333/` を開いて確認。

## デプロイ前のチェック項目

公開URLが決まったら以下を本番ドメインに差し替え:

- [ ] `index.html` の `<link rel="canonical">`
- [ ] `index.html` の `<meta property="og:url">`
- [ ] `index.html` の `<meta property="og:image">` / `<meta name="twitter:image">`
- [ ] `index.html` の JSON-LD 内 `"url"`

### 画像差し替え

- [ ] `assets/profile.png` … 代表者写真
- [ ] `assets/fukunowa-mock.png` … ふくのわ Instagram モック
- [ ] `assets/og-image.jpg` … OGP用画像（1200×630推奨）

未配置の場合は `placehold.co` のフォールバックが自動表示されます。

### Formspree

`script.js` の `<form action>`（`index.html` 側）が `https://formspree.io/f/xaqvdkrn` を指しています。送信先は Formspree ダッシュボードで `info.orca1990@gmail.com` に設定済み。

## 設計ルール

新規ページや変更を加える際は **`CLAUDE.md`** を参照のこと。カラー、フォント、UIルール、コーディング規約、SEO/アクセシビリティチェックリストをまとめています。

## ライセンス

社内利用。無断転載・複製を禁じます。
