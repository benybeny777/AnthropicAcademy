# Claude 101 日本語学習版

Claudeを日常業務で活用するための基礎、整理方法、外部ツール連携、実践例を学ぶ講座です。

Anthropic Academyの登録済み講座「Claude 101」を、内容を保ちながら日本語の学習教材として再構成したものです。Markdownだけで構成しているので、GitHub上でこの目次からリンクをたどるだけで最初から最後まで読めます。アプリやサーバーの起動は不要です。

- 原講座: Claude 101
- 章: 5章
- レッスン: 14件
- 合計目安時間: 約186分
- 原教材取得日: 2026-07-30

登録されていない他のAnthropic Academy講座は、登録操作を行わず対象外としました。

## 目次

最初のレッスンは [Claudeとは？](docs/01-what-is-claude.md) です。各ページの最後にある「前」「次」のリンクで読み進められます。

### 第1章 Claudeとの出会い

1. [Claudeとは？](docs/01-what-is-claude.md) — 15分（原題: What is Claude?）
2. [Claudeとの最初の会話](docs/02-your-first-conversation-with-claude.md) — 20分（原題: Your first conversation with Claude）
3. [より良い結果を得る](docs/03-getting-better-results.md) — 15分（原題: Getting better results）
4. [デスクトップでの3つの働き方](docs/04-how-you-ll-work-with-claude-on-your-desktop.md) — 6分（原題: How you'll work with Claude on your desktop）

### 第2章 仕事と知識を整理する

5. [Projects入門](docs/05-introduction-to-projects.md) — 20分（原題: Introduction to projects）
6. [Artifactsで作る](docs/06-creating-with-artifacts.md) — 20分（原題: Creating with artifacts）
7. [Skillsを使う](docs/07-working-with-skills.md) — 15分（原題: Working with skills）

### 第3章 Claudeの到達範囲を広げる

8. [ツールを接続する](docs/08-connecting-your-tools.md) — 20分（原題: Connecting your tools）
9. [Enterprise Search](docs/09-enterprise-search.md) — 15分（原題: Enterprise search）
10. [Researchで深く調べる](docs/10-research-for-deep-dives.md) — 15分（原題: Research for deep dives）

### 第4章 学びを統合する

11. [役割別の活用例](docs/11-claude-in-action-use-cases-by-role.md) — 10分（原題: Claude in action: use-cases by role）
12. [Claudeを使うその他の場所](docs/12-other-ways-to-work-with-claude.md) — 10分（原題: Other ways to work with Claude）

### 第5章 修了と次の学習

13. [次に進む](docs/13-what-s-next.md) — 5分（原題: What's next?）
14. [修了証](docs/14-certificate-of-completion.md) — 0分（原題: Certificate of completion）

## 各レッスンページの構成

- 概要 — そのレッスンで扱う範囲
- 要点 — 押さえるべき項目の箇条書き
- 詳細 — 見出しごとの解説
- プロンプト・コード例 — そのまま試せる入力例
- 確認問題 — 解答は折りたたみ表示（クリックで開く）
- 取得できなかった素材 — 動画・字幕・PDFなどの欠落を明示
- 末尾のナビゲーション — 前のレッスン／目次／次のレッスン

## ファイル構成

- `README.md` — この目次（入口）
- `docs/NN-*.md` — レッスン本文14件（講座の並び順、ファイル名は英語原題）
- `sources/claude-101/*.txt` — 各レッスンの取得時点の原文スナップショット
- `sources/material-inventory.json` — 調査したレッスンと素材の一覧

本文はMarkdownが唯一の正本です。修正するときは該当する `docs/*.md` を直接編集してください。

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

YouTube動画は外部依存になるため収録せず、取得できなかった字幕を推測で翻訳していません。期限付き画像も安定した素材にならないため収録していません。各レッスンページの「取得できなかった素材」に該当箇所を記載しています。

## 認証情報について

ログインID、パスワード、Cookie、アクセストークンはこのリポジトリに保存していません。`sources` に保存した内容は教材本文と公開リンクの情報のみです。学習の進捗も記録せず、公式Anthropic Academyへ送信されるものはありません。
