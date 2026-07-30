<!-- generated-from: https://anthropic.skilljar.com/claude-platform-101/486259 -->
# スキル（Skills）

> 原題: `Skills`
> 講座: [Claude Platform入門（Claude Platform 101）](../README.md)
> 章: エージェントの拡張（Extending your Agent）
> 出典: [Anthropic Academy](https://anthropic.skilljar.com/claude-platform-101/486259)
> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）
> 取得日: 2026-07-30

## 概要  
Skillは、 Claudeが特定のタスクを効率的に処理できるようにするための、指示書やスクリプト、リソースをまとめたフォルダです。SKILL.mdファイルを1度アップロードして、メッセージに添付することで、 Claudeがその手順に従って出力を生成します。

## 重要ポイント  
- Skillは、タスクの実行方法を教えるためのパッケージです。  
- Toolは Claudeが行える動作を、Skillはその実行方法を定義します。  
- Skillは起動時に完全に読み込まれず、必要に応じて読み込まれます。  
- Skillは一度アップロードして、メッセージの呼び出し時に参照できます。  
- Skillとコード実行を併用すると、実際の作業を実行できます。

## 詳しい解説  
Skillは、 Claudeが特定のタスクを処理する際の手順を定義するためのパッケージです。 SKILL.mdファイルに、タスクのフォーマットや手順、ブロッカーの処理方法などを記述します。このファイルをアップロードすることで、 Claudeはその手順に従って出力を生成します。

Toolは、 Claudeが外部のデータやアクションにアクセスできるようにするための機能です。例えば、「このコードセクションを検索する」や「このメールを送る」など、外部の処理を実行します。一方、Skillは、 Claudeがどのようにタスクを実行するかを教えるためのものです。例えば、「このテンプレートに従って毎日のステータスレポートを生成する」など、手順を定義します。

Skillは起動時に完全に読み込まれません。最初は名前と説明が読み込まれ、必要に応じてフルで読み込まれます。これにより、多くのSkillが存在していても、コンテキストが肥大化することを防ぎます。

Skillは一度アップロードして、メッセージの呼び出し時に参照できます。また、Skillとコード実行を併用することで、実際の作業を実行できるようになります。

## コード例  
```python
skill = client.beta.skills.create(
    display_title="Status Report Generator",
    files=files_from_dir("status-report-skill"),  # folder containing SKILL.md
)

print(skill.id)  # reference this ID in future requests
```

```python
response = client.beta.messages.create(
    model="claude-sonnet-4-5",
    max_tokens=4000,
    betas=["skills-2025-10-02", "code-execution-2025-08-25"],
    container={
        "skills": [
            {
                "type": "custom",
                "skill_id": skill.id,
                "version": "latest",
            }
        ]
    },
    tools=[
        {
            "type": "code_execution_20250825",
            "name": "code_execution",
        }
    ],
    messages=[
        {
            "role": "user",
            "content": f"Generate the daily status report from this activity log:\n\n{activity_log}",
        }
    ],
)
```

## 確認問題  
このレッスンにコード例はありません。

## 利用可能な素材

IFRAME: 1件、IMG: 3件

- [IFRAME](https://anthropic.skilljar.com/)

## 翻訳・要約できなかった箇所

- 取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。
- 埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。
