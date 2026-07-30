# Claude 101 日本語学習版

Anthropic Academyの登録済み講座「Claude 101」を、内容を保ちながら日本語の学習教材として再構成したローカルHTMLです。外部CDNやオンラインAPIを使わず、教材の基本機能はオフラインで動作します。

## 対象講座

- 講座: Claude 101
- 章: 5章
- レッスン: 14件
- 原教材取得日: 2026-07-30

登録されていない他のAnthropic Academy講座は、登録操作を行わず対象外としました。

## GitHubで読む（Markdown版）

ブラウザやローカルサーバーを使わずに、GitHub上でそのまま教材を読めます。

- 目次: [`docs/README.md`](docs/README.md)
- 各レッスン: [`docs/`](docs) 配下に講座順の番号付きMarkdown（14件）

Markdownは `lessons.js` の教材データから生成しています。教材を更新したときは次を実行し、生成物をコミットしてください。

```powershell
node tools/generate-markdown.js
```

`docs/*.md` を直接編集すると再生成時に上書きされます。本文を直すときは `lessons.js` を編集してください。

## 起動方法

PowerShellでこのフォルダへ移動し、同梱のローカルサーバーを起動します。Node.js以外の追加パッケージは不要です。

```powershell
cd C:\00_PG\AnthropicAcademy
node serve-local.js
```

ブラウザで次を開きます。

```text
http://127.0.0.1:8000/
```

終了するときはPowerShellで `Ctrl+C` を押します。`index.html` を直接ダブルクリックしても基本表示はできますが、ブラウザのセキュリティ制約を避けるためローカルサーバーを推奨します。

## 生成ファイル

- `index.html` — 教材の入口
- `styles.css` — レスポンシブ表示とライト／ダークテーマ
- `app.js` — 目次、全文検索、前後移動、進捗、コピー機能
- `lessons.js` — 日本語へ再構成した全レッスンの教材データ
- `serve-local.js` — UTF-8で配信する追加パッケージ不要のローカルサーバー
- `sources/material-inventory.json` — 調査したレッスンと素材の一覧
- `sources/claude-101/*.txt` — 各レッスンの取得時点の原文スナップショット
- `docs/README.md` — GitHubで読むためのMarkdown目次
- `docs/NN-*.md` — レッスンごとのMarkdown（`lessons.js` から生成）
- `tools/generate-markdown.js` — `lessons.js` から `docs/` を生成するスクリプト

## 機能

- 左側の講座・章・レッスン目次
- 日本語本文を対象にした全文検索（`/` キーで検索欄へ移動）
- 前へ／次へ移動
- ライト／ダークテーマ
- スマートフォン対応
- `localStorage` による端末内の学習進捗保存
- プロンプト／コードブロックのコピー
- 各ページへの出典ローカルファイル名表示
- 翻訳できなかった動画字幕や取得不能部分の明示

進捗は公式Anthropic Academyへ送信されず、このブラウザ内だけに保存されます。

## 教材調査結果

確認できたもの:

- HTML本文: 14レッスン
- YouTube埋め込み動画: 7本
- 画像: 1点（期限付きURL）
- 外部参考リンク

確認できなかったもの:

- PDF教材
- VTT／SRTなどの字幕ファイル
- ダウンロード可能な補助教材
- 修了証ページの具体的本文（取得時は `Loading...`）

YouTube動画は外部依存になるためオフライン版へ埋め込まず、取得できなかった字幕を推測で翻訳していません。期限付き画像も安定したオフライン素材にならないため収録していません。

## 認証情報について

ログインID、パスワード、Cookie、アクセストークンは生成ファイルに保存していません。`sources` に保存した内容は教材本文と公開リンクの情報のみです。
