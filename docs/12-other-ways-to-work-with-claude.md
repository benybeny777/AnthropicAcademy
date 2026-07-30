# 12. Claudeを使うその他の場所

> 原題: Other ways to work with Claude

- 章: 学びを統合する
- 目安時間: 10分
- 原文スナップショット: [`sources/claude-101/383402.txt`](../sources/claude-101/383402.txt)
- 原講座ページ: https://anthropic.skilljar.com/claude-101/383402

## 概要

Claude.ai以外の専用製品を、ソフトウェア開発、Slack、UI設計、Microsoft 365、Chrome内の仕事に応じて選びます。

## 要点

- Claude Codeはコードベースを理解し、編集、コマンド、テスト、commitまで扱うagentic coding toolです。
- @ClaudeはSlackの会話や共有資料の文脈で支援します。
- Claude Designは文章、sketch、screenshotから操作可能なUI prototypeを作ります。
- Claude for Microsoft 365はExcel、PowerPoint、Word、Outlookのサイドバーで作業します。
- Claude in ChromeはWebページを観察して操作できますが、教材は信頼できるサイトでの低リスク作業を推奨しています。

## 詳細

### 開発と設計

Claude Codeは機能実装、不具合調査、未知のコードベース理解、自動化に使います。Claude DesignはUI案の作成、比較、会話による修正、design systemを反映した引き継ぎ用prototypeに使います。

### SlackとMicrosoft 365

@Claudeはthreadの要約、会議準備、チームへの参加支援、会話からのClaude Code作業に使います。Microsoft 365では表計算、slide、文書、メールを開いたまま分析・草稿・修正します。

### Chrome

Webページ要約、メール草稿、反復フォーム、Web機能テスト、複数タブをまたぐ調査などを支援します。購入や個人情報共有など高リスク操作では許可を求め、一定カテゴリのサイトは既定で制限されると教材は説明しています。

## プロンプト・コード例

**ツール選択例**

```text
コードの修正とテスト → Claude Code
Slackの長い議論を要約 → @Claude
画面案から動くprototypeを作成 → Claude Design
複雑なExcel式を追跡 → Claude for Excel
閲覧中の複数ページを比較 → Claude in Chrome
```

## 確認問題

1. 既存のExcel workbookの数式エラーを追跡する場合、どの製品が適していますか？

   <details><summary>解答を表示</summary>

   Claude for Excelです。

   </details>

2. Claude in Chrome利用時に教材が勧める安全上の姿勢は何ですか？

   <details><summary>解答を表示</summary>

   信頼できるWebサイトで低リスクな作業に利用し、高リスク操作は許可を確認することです。

   </details>

## 取得できなかった素材

YouTube動画4本（s-avRazvmLg、VojDzHaciKQ、8ZRTSIRWLu4、IypXvHej9eY）は字幕を取得できなかったため翻訳対象外です。

---

⬅️ 前: [役割別の活用例](11-claude-in-action-use-cases-by-role.md) ・ 📚 [目次](../README.md) ・ ➡️ 次: [次に進む](13-what-s-next.md)
