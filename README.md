# Anthropic Academy 日本語教材

Anthropic Academyで確認できた講座を、日本語の学習教材として再構成した非公式リポジトリです。GitHub上でそのまま読めるMarkdownだけで構成しています。

## 教材を読む

**[全22講座・459レッスンの一覧を開く](courses/README.md)**

講座ページでは元の章・レッスン階層を維持し、各レッスンを次の形式で整理しています。

- 概要
- 重要ポイント
- 詳しい解説
- コード例
- 確認問題
- 利用可能な素材
- 翻訳・要約できなかった箇所

各ページには原題、講座、章、Anthropic Academyの出典URL、ローカル出典ファイル名、取得日を表示しています。本文を取得できなかった動画・演習・クイズ等は推測で補わず、元ページへのリンクとともに明記しています。

講座名・章名・レッスン名は `日本語タイトル（English original）` の形式で併記しています。

## 閲覧方法

GitHubで `courses/README.md` を開くだけで閲覧できます。ローカルサーバーやWebアプリの起動は不要です。

ローカルへ取得する場合:

```powershell
git clone git@github.com:benybeny777/AnthropicAcademy.git
cd AnthropicAcademy
```

その後、任意のMarkdownビューアーで `courses/README.md` を開いてください。

## 収録範囲

- 講座: 22
- レッスン: 459
- 取得日: 2026-07-30
- 対象: 取得時点でAnthropic Academy上から確認できた通常講座20件とpK–12向け講座2件

教材ページ、埋め込み動画、画像、字幕・transcript、添付ファイル、外部リンク等を調査しました。ページ本文を取得できなかった箇所や、字幕・添付資料を取得できなかった箇所は、各レッスンの「翻訳・要約できなかった箇所」に記録しています。

## ディレクトリ構成

```text
AnthropicAcademy/
├─ courses/
│  ├─ README.md                 # 全講座一覧
│  └─ <course-slug>/
│     ├─ README.md              # 章別レッスン目次
│     └─ lessons/
│        └─ NNN-lesson-name.md  # 日本語教材
├─ scripts/
│  ├─ generate-markdown.mjs     # ローカル作業用の生成スクリプト
│  ├─ generate-title-translations.mjs # タイトル日英対応表の生成
│  └─ validate-markdown.mjs     # 件数・リンク・文字化け等の検証
├─ sources/                     # 既存のClaude 101調査資料
└─ README.md
```

全講座版の正本は `courses/` 以下です。

## 編集方針

- 原文の単純な丸写しではなく、意味を保った日本語教材へ再構成する
- 専門用語は必要に応じて英語表記を残す
- コード、コマンド、API名、製品名を不用意に翻訳しない
- 元教材にない事実を追加しない
- 取得・翻訳・要約できなかった内容を明示する
- 外部教材の本文をリポジトリへ複製せず、出典リンクを示す

本リポジトリはAnthropic公式の日本語訳ではありません。製品仕様や講座内容の最新版は、各ページからリンクしているAnthropic Academyの原典を確認してください。

## セキュリティ

ログインID、パスワード、Cookie、アクセストークン、署名付きURLはリポジトリへ保存していません。教材取得に使用したローカル作業用カタログもGit管理の対象外です。
