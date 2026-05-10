# Design System & Coding Rules

このプロジェクトの2ページ目以降を作成する際は、本書のルールに従うこと。
TOPページ（`index.html` / `style.css` / `script.js`）と一貫性のあるトーンを保つことが目的。

---

## 1. カラーパレット

すべて `style.css` の `:root` に CSS 変数で定義済み。新規ページでも同じ変数名で参照する。

| 用途 | 変数 | 値 |
|---|---|---|
| ベース背景（最暗） | `--bg-0` | `#050505` |
| ベース背景（標準） | `--bg-1` | `#080808` |
| セクション交互背景 | `--bg-2` | `#0d0d0d` |
| カード背景 | `--bg-card` | `#131313` |
| カードホバー時 | `--bg-card-h` | `#1a1a1a` |
| 罫線（標準） | `--border` | `#232323` |
| 罫線（明るめ） | `--border-l` | `#2e2e2e` |
| 文字（メイン） | `--text-1` | `#f0f0f0` |
| 文字（サブ） | `--text-2` | `#999999` |
| 文字（弱） | `--text-3` | `#555555` |
| 純白 | `--white` | `#ffffff` |
| **アクセント（シャンパンゴールド）** | `--accent` | `#d4b896` |
| アクセント（薄塗り） | `--accent-soft` | `rgba(212,184,150,0.12)` |
| アクセント線 | `--accent-line` | `rgba(212,184,150,0.35)` |

### グラデーショントークン
| 用途 | 変数 |
|---|---|
| カード背景グラデ | `--gradient-card` … `linear-gradient(160deg, #161616 0%, #0d0d0d 100%)` |
| カード hover グラデ | `--gradient-card-h` … `linear-gradient(160deg, #1c1c1c 0%, #131313 100%)` |
| 見出し用テキストグラデ | `--gradient-text` … 白→グレー→白の3stop |

### 使用ルール
- セクションは `--bg-1` ⇄ `--bg-2` を交互に当てる（リズム作り）
- ヒーロー直下や差別化したいセクションのみ `--bg-0` を使用
- ボタン以外で純白 `--white` をベタ塗りに使うのは原則NG（`--text-1` を使う）
- アクセントゴールドは「視線を集めたい1〜2要素／セクション」に絞る

---

## 2. タイポグラフィ

### フォントファミリー

```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700;900&family=Inter:wght@300;400;500;600;700;900&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
```

| ファミリー | 用途 |
|---|---|
| `'Inter', 'Noto Sans JP', sans-serif` | **本文・UI のデフォルト**（body 全体） |
| `'Noto Sans JP', sans-serif` | **日本語の見出し／日本語の金色テロップ**（weight 900 で使用） |
| `'Playfair Display', serif` | **数字・英語の装飾**（01〜10 のステップ番号、Approach / Process / Analytics、Shuichi Ishida など） |

### 重要ルール
- **日本語の金色アクセント**（例: 「りくるる」「ふくのわ」「きっかけ」など）は **必ず Noto Sans JP weight 900** を使う。Playfair Display イタリックは日本語に使用しない（過去にこの不整合があり是正済み）
- **数字・英単語の装飾**には `font-family: 'Playfair Display', serif; font-style: italic;` を許容
- 標準本文は `line-height: 1.7`、`-webkit-font-smoothing: antialiased`

### サイズ階層（既存値）
| 要素 | サイズ |
|---|---|
| `.section-title` | `clamp(2rem, 4.2vw, 3.2rem)` / weight 700 / letter-spacing -0.025em |
| `.section-label` | `0.7rem` / weight 500 / letter-spacing 0.3em / アクセント色 |
| カード見出し（`h3`） | `1.2〜1.45rem` / weight 600 |
| カード本文（`p`） | `0.85〜0.9rem` / `line-height 1.85〜1.95` / `--text-2` |
| 小キャプション | `0.7rem` / letter-spacing 0.2em / uppercase |

### 文字色の使い分け
- 見出し: `--text-1`（または `--gradient-text` で背景クリップ）
- 本文: `--text-2`
- キャプション・薄い情報: `--text-3`
- アクセント・強調: `--accent`

---

## 3. 余白・レイアウトルール

### コンテナ
```css
.container {
  max-width: 1180px;       /* var(--max-w) */
  margin: 0 auto;
  padding: 0 32px;          /* mobile では 24px / 480px↓は 20px */
}
```

### セクション縦余白
```css
section { padding: 120px 0; }                        /* デスクトップ */
@media (max-width: 768px) { padding: 88px 0; }       /* モバイル */
```

### 見出しから本文までの余白
- `.section-label` → `margin-bottom: 16px`
- `.section-title` → `margin-bottom: 64px`（モバイル `44px`）

### グリッドのギャップ
- カードグリッド標準: `gap: 24px`
- セルが「枠線で連結」したいタイトデザイン: `gap: 2px` または `gap: 16px`

### ブレークポイント
| 範囲 | 主な対応 |
|---|---|
| `> 980px` | デスクトップ。多カラムレイアウト |
| `≤ 980px` | タブレット。多くの2カラム → 1カラム化、`service-grid` を 4col→2col |
| `≤ 768px` | モバイル。ハンバーガー有効化、各セクション縦積み |
| `≤ 480px` | 小型スマホ。コンテナ余白 20px、サービスグリッド 1col |

### 孤立セル回避（重要）
グリッドで奇数アイテム → 最終アイテムが空セルを残すケースは `:last-child:nth-child(...)` で span 拡張する。先例:
- 7 アイテム / 4col: `> :last-child:nth-child(4n - 1) { grid-column: span 2 }`
- 3 アイテム / 2col: `> :last-child:nth-child(odd) { grid-column: span 2 }`

---

## 4. ボタン・UI 部品

### Primary ボタン
```html
<a href="..." class="btn-primary">
  ラベル
  <svg class="btn-icon" width="18" height="18" aria-hidden="true"><use href="#i-arrow-right"/></svg>
</a>
```
- 白背景 + 黒文字、`padding: 16px 38px`
- ホバーで `translateY(-3px)` ＋ 光沢スイープアニメーション
- `disabled` で 55% 透過

### ソーシャル/サブボタン
- `.social-btn` … 罫線 + 透過背景、ホバーでアクセント色に変化
- `.nav-cta` … ヘッダー右の CONTACT。`accent-soft` 背景にゴールド枠

### カード共通ふるまい
- 背景: `var(--gradient-card)`
- 罫線: `1px solid var(--border)`
- ホバー: `transform: translateY(-4〜-6px)` + `border-color: var(--accent-line)`
- 多くは `::before` または `::after` でゴールドのライン/グローを差し込む

### セクションラベル装飾
```html
<div class="section-label">SERVICE</div>
<h2 class="section-title" id="..-title">タイトル</h2>
```
`.section-label::before` で 24px のゴールド水平線が自動付与される（CSS で実装済み）。

---

## 5. アニメーションルール

| 用途 | 値 |
|---|---|
| 標準 ease | `var(--ease)` … `0.3s ease` |
| ソフト ease | `var(--ease-soft)` … `0.45s cubic-bezier(.22,.61,.36,1)` |
| スクロールリビール | `transition: opacity 0.7s ease, transform 0.7s cubic-bezier(.22,.61,.36,1)` |

### Reveal パターン（必須踏襲）
1. 表示時にフェードインさせたい要素に `class="reveal"` を付ける
2. CSS で `html.js .reveal { opacity: 0; transform: translateY(28px); }` の hidden state を仕掛ける
3. `script.js` 冒頭で `document.documentElement.classList.add('js')` し、IntersectionObserver で `is-visible` を付与
4. **JSが動かない環境でも要素が表示される（Progressive Enhancement）**ように、`opacity:0` は必ず `html.js` 配下に隔離

### ホバー時の物理感
- カードは `translateY(-4〜-6px)` で軽く浮く
- ボタンは `translateY(-2〜-3px)` ＋ シャドウ強化
- `transform-origin` を意識（特にローテート系）

### 背景アニメ（HEROなど）
- グラデーションオーブ＋幾何学SVGで構成
- `mix-blend-mode: screen` で発光感を出す
- `filter: blur(60〜90px)` で光のぼかし

---

## 6. コーディング規約

### CSS 命名（BEM ライト）
- ブロック: `.aida-step`、`.service-card`、`.flow-node`
- 要素: `__` 区切り（`.aida-step__head`、`.aida-step__jp`、`.flow-node__circle`）
- 修飾子: `--` 区切り（`.aida-step--awareness`、`.service-grid--2col`、`.btn-primary`）

### CSS 構造
1. ファイル冒頭に `:root` の変数定義
2. `*, *::before, *::after` のリセット → `html`、`body` の基本設定
3. `.skip-link` などのアクセシビリティユーティリティ
4. 共通レイアウト（`.container`、`section`）
5. 共通タイポ（`.section-label`、`.section-title`）
6. 共通 UI（`.btn-primary`、`.reveal`）
7. ヘッダー → ヒーロー → 各セクション の順
8. ファイル末尾にレスポンシブ `@media`（`≤980` → `≤768` → `≤480` の3段階）

セクションごとに長いコメントブロック（`/* === SECTION NAME === */`）で区切る。

### HTML 構造（必須）
- `<html lang="ja">`
- `<head>` には title / description / canonical / og:* / twitter:* / favicon / theme-color / robots / JSON-LD（Organization）
- ボディ最上部に **Skip link**：`<a href="#main" class="skip-link">本文へスキップ</a>`
- `<header role="banner">` → `<main id="main">` → `<footer role="contentinfo">`
- 各 `<section>` に `id` と `aria-labelledby="<id>-title"` を付与し、内部の `<h2>` に同じ `id` を持たせる
- 1ページに `<h1>` は1つだけ。階層は `h1 → h2 → h3 → h4` を厳守

### SVG アイコン
- ページ最上部に `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>...</defs></svg>` のスプライトを置き、`<use href="#i-xxx"/>` で参照
- 装飾用アイコンには `aria-hidden="true"`、機能アイコン単独のリンク/ボタンには `aria-label` を付与
- ストロークアイコンは `stroke-width: 1.5` を基本値とする

### 画像
- `<img>` には必ず `alt`、`width`、`height`、`loading="lazy"`、`decoding="async"` を指定（HEROのアイキャッチを除く）
- 配置先は `assets/` 直下、形式は `.png` / `.jpg` / `.webp` を推奨

### 外部リンク
```html
<a href="..." target="_blank" rel="noopener noreferrer" aria-label="〇〇を開く（新しいタブ）">...</a>
```

### フォーム
- 各 `<input>` に対応する `<label for="...">` を必ず置く
- `placeholder` は補助情報のみ（label 代わりにしない）
- `autocomplete` 属性を設定（name / email / tel など）
- 必須マークは `<span class="required">*</span>`

### JavaScript
- `script.js` 冒頭で必ず `document.documentElement.classList.add('js')`
- DOM 取得は ID または明示的なクラスで行い、querySelector のチェーンを長くしない
- IntersectionObserver は1度限りの発火（`unobserve(entry.target)`）でパフォーマンス担保

### 句読点改行（日本語本文）
- 本文セレクタ群は `script.js` の `PUNCT_TARGETS` に追記して JS 側で `<br>` 自動挿入する
- **「。」のみで改行したい要素**は `.why-sub-card p` と同パターンで別個に処理する

---

## 7. アクセシビリティ チェックリスト

新規ページ作成時に必ず確認：

- [ ] `<html lang="ja">` 指定
- [ ] Skip link を最上部に配置
- [ ] `<main>` ランドマーク存在
- [ ] 各 `<section>` に `aria-labelledby`
- [ ] 全 `<img>` に意味のある `alt`（装飾画像は `alt=""`）
- [ ] 装飾 SVG に `aria-hidden="true"`
- [ ] フォーム `<input>` にラベル紐付け
- [ ] ボタン/リンクの `target="_blank"` には `rel="noopener noreferrer"`
- [ ] `<h1>` は1ページ1つ、階層は順番通り
- [ ] アコーディオン等のトグルには `aria-expanded`、`aria-controls`

---

## 8. SEO チェックリスト

- [ ] `title` … 30〜60字、主要キーワード前方寄せ
- [ ] `meta name="description"` … 80〜120字、自然な文章で訴求点を含める
- [ ] `link rel="canonical"` … 本番URLを指定
- [ ] OGP（og:title / og:description / og:url / og:image / og:locale=ja_JP / og:type）
- [ ] Twitter Card（summary_large_image）
- [ ] `theme-color` 指定（`#080808`）
- [ ] `robots` 指定（公開ページは `index, follow, max-image-preview:large`）
- [ ] favicon（SVGインラインで OK、または `assets/favicon.svg`）
- [ ] JSON-LD 構造化データ（Organization / Article / FAQPage 等、ページに合ったスキーマ）

---

## 9. ファイル・フォルダ構成

```
01_HP制作/
├── CLAUDE.md            ← 本書
├── index.html           ← TOPページ
├── style.css            ← 全ページ共通スタイル
├── script.js            ← 全ページ共通スクリプト
├── assets/              ← 画像・OG画像・favicon・PDFなど
│   ├── profile.png
│   ├── fukunowa-mock.png
│   └── og-image.jpg
├── pages/               ← 2ページ目以降を追加するときはここに格納
│   └── about.html       ← 例
└── .claude/
    └── launch.json      ← プレビューサーバ設定
```

### 規約
- **CSS / JS は単一ファイルで全ページ共有**。ページ固有のスタイルが必要な場合は body に固有 class（`.page-about` など）を付けてスコープする
- 画像ファイル名はケバブケース小文字（`fukunowa-mock.png`）
- HTMLファイル名もケバブケース小文字（`company-info.html`）
- 新規セクションを追加するときは `style.css` の末尾近く（レスポンシブの直前）に追記し、責務単位でコメントブロック区切る

---

## 10. プレビュー / ローカルサーバ

`.claude/launch.json` で Ruby WEBrick を `/tmp/orca-hp` から配信中。
プロジェクトを編集したら以下で同期：

```bash
cp "/Users/s_d_ishi/Documents/07_Claude code/01_HP制作/"{index.html,style.css,script.js} /tmp/orca-hp/
# 画像も追加・更新したらまとめて
cp -R "/Users/s_d_ishi/Documents/07_Claude code/01_HP制作/assets/" /tmp/orca-hp/assets/
```

日本語ディレクトリ名のため、Ruby は `-E UTF-8` 付き、配信元は `/tmp/orca-hp` の symlink/コピー先を使う必要がある（直接 Documents 配下を指すと WEBrick がエンコーディングエラーまたは TCC 権限エラーで落ちる）。

---

## 11. 既存セクション一覧（流用パターン）

新規ページで似た要素を作るときは、以下のクラス構造をそのまま再利用できる：

| 用途 | 参照ブロック |
|---|---|
| 2カード並列（Mission / For whom 風） | `.about-grid` + `.about-card` |
| 4カラム → 2カラムのカードグリッド | `.service-grid` + `.service-card` |
| 縦タイムライン（番号付き） | `.flow-timeline` + `.flow-node` |
| 大カード2枚 + サブカード3枚 | `.why-main` + `.why-card-large` / `.why-sub-grid` + `.why-sub-card` |
| アコーディオン | `.faq-item` + `.faq-question` + `.faq-answer` |
| 写真＋情報テーブル | `.company-layout` + `.company-photo` + `.company-table` |
| 左タイトル + 右コンテンツ（2カラム） | `.faq-layout` / `.contact-layout` |
| AIDA 風フローダイアグラム | `.aida-flow` + `.aida-step` |
| iPhone モック表示 | `.phone-mock` + `.phone-mock__screen` |

---

## 12. 修正・追加時の優先順位

1. **既存の CSS 変数・ユーティリティで再現できないか** を最初に検討
2. 新しい色・余白を加える前に、既存トークンで代用できないか確認
3. JS で DOM 操作する場合は `revealObserver` や `PUNCT_TARGETS` の既存パターンに沿う
4. レスポンシブは PC 基準で書き、`≤980 → ≤768 → ≤480` の段階で打ち消し or 上書き
5. アクセシビリティ・SEO チェックリストは新規ページごとに必ずレビュー
