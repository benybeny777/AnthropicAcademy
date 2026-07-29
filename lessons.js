window.COURSE_DATA = {
  id: "claude-101",
  title: "Claude 101 日本語学習版",
  originalTitle: "Claude 101",
  description: "Claudeを日常業務で活用するための基礎、整理方法、外部ツール連携、実践例を学ぶ講座です。",
  capturedAt: "2026-07-30",
  sourceNote: "Anthropic Academyで登録済みのClaude 101を、内容を保ちながら日本語教材として再構成しました。",
  lessons: [
    {
      id: "383389",
      chapter: "Claudeとの出会い",
      title: "Claudeとは？",
      originalTitle: "What is Claude?",
      minutes: 15,
      source: "sources/claude-101/383389.txt",
      overview: "Claudeを単なる検索窓やチャットボットではなく、複雑な仕事を一緒に考えるAIアシスタントとして理解します。設計上の基本原則、得意な仕事、利用できる主なインターフェースを確認します。",
      points: [
        "Claudeは有用・無害・正直（helpful, harmless, honest）であることを目指して設計されています。",
        "文章作成、要約、調査、分析、コーディング、問題解決など幅広い仕事を支援します。",
        "指示に応じて口調や振る舞いを調整でき、対話しながら成果を改善できます。",
        "Claude.ai、デスクトップ／モバイルアプリ、Claude Code、Slack、Claude Design、Microsoft 365など複数の入口があります。"
      ],
      details: [
        { heading: "考えるパートナー", body: "Claudeの価値は、単発の事実を返すことだけではありません。利用者が持つ目的、専門知識、判断と組み合わせて、曖昧な問題を整理し、案を比較し、成果物を改善する対話型の協働にあります。" },
        { heading: "主な能力", body: "教材では、文章・コンテンツ作成、調査と分析、コーディング支援、推論と問題解決、新しい分野の学習を代表例として挙げています。重要な事実や高リスクな判断は、人間が出典を確かめる必要があります。" },
        { heading: "利用場所を選ぶ", body: "一般的な会話や文書作成はClaude.ai、コードベースを直接扱う仕事はClaude Code、Slack内の文脈を使う仕事は@Claudeというように、仕事が存在する場所に合ったインターフェースを選びます。" }
      ],
      code: [
        { label: "コード例", language: "text", code: "このレッスンにプログラムコードはありません。\n実践例: 自分の仕事から「検索だけで済む質問」と「一緒に考える必要がある課題」を1件ずつ挙げてください。" }
      ],
      questions: [
        { q: "Claudeを検索ボックスと区別する中心的な考え方は何ですか？", a: "利用者と対話しながら複雑な課題を進める「考えるパートナー」であることです。" },
        { q: "Claudeの出力で人間の判断が特に必要なのはどのような場合ですか？", a: "重要な事実、高リスクな仕事、正確性が不可欠な判断を扱う場合です。" }
      ],
      unavailable: "埋め込み動画・字幕はありません。外部リンク先の内容は本ページへ転載していません。"
    },
    {
      id: "383390",
      chapter: "Claudeとの出会い",
      title: "Claudeとの最初の会話",
      originalTitle: "Your first conversation with Claude",
      minutes: 20,
      source: "sources/claude-101/383390.txt",
      overview: "Claude.aiで会話を始め、明確なプロンプト、ファイル添付、追加指示を使って回答を段階的に改善する方法を学びます。",
      points: [
        "Claudeには同僚へ依頼するように、自然かつ簡潔に話します。",
        "良い依頼は、背景・目的を示し、作業を定義し、形式や口調などのルールを指定します。",
        "PDF、DOCX、CSV、TXT、PNG、JPEGなどを添付すると、会話へ追加の文脈を渡せます。",
        "最初の回答で終わらせず、追加質問、具体的なフィードバック、方向修正を重ねます。"
      ],
      details: [
        { heading: "プロンプトの3要素", body: "まず自分の役割、目的、前提を示して舞台を整えます。次にClaudeへ実行してほしい作業を具体化し、最後に長さ、構成、口調、参考例などのルールを指定します。" },
        { heading: "文脈を追加する", body: "資料や画像を添付すると、Claudeはその内容を回答の文脈として扱います。要約、画像分析、表データの傾向把握、コードの説明や不具合調査などに利用できます。" },
        { heading: "反復して仕上げる", body: "回答が目的と違う場合は、詳しくしてほしい部分、削る部分、望む口調を具体的に伝えます。会話全体が別方向へ進んだ場合は、明確な依頼で新しいチャットを始める方法もあります。" },
        { heading: "個人設定", body: "Memoryは役割や好みなどの文脈を保持し、StylesはClaudeの書き方を調整します。保存内容は設定から確認、編集、削除できます。" }
      ],
      code: [
        { label: "プロンプト例", language: "text", code: "私はインディーズ映像配信サービスのマーケティング責任者です。\nシリーズA投資家向け資料のため、独立系映画配信市場を調査してください。\n主要トレンド、競合の位置付け、成長機会を、出典付き・5ページ以内の専門的な報告書として構成してください。" }
      ],
      questions: [
        { q: "効果的なプロンプトを構成する3要素は何ですか？", a: "背景と目的、実行する作業、形式・口調・例などのルールです。" },
        { q: "最初の回答が長すぎる場合、どう改善しますか？", a: "希望する段落数や語数など、長さを具体的に指定して追加指示を出します。" }
      ],
      unavailable: "YouTube動画（0vZ_UVLhSQQ）は確認しましたが、字幕ファイルを取得できなかったため翻訳対象外です。"
    },
    {
      id: "383392",
      chapter: "Claudeとの出会い",
      title: "より良い結果を得る",
      originalTitle: "Getting better results",
      minutes: 15,
      source: "sources/claude-101/383392.txt",
      overview: "一般的すぎる回答、長さや形式のずれ、誤った情報、望まない口調といった初期の問題を修正し、AI Fluencyと簡易評価（evals）を使って自分の業務への適合性を見極めます。",
      points: [
        "一般的な回答には、対象読者、役割、制約などの文脈を追加します。",
        "長さ、形式、口調は推測させず、具体的に指定または例示します。",
        "もっともらしい誤情報があり得るため、重要な事実は独立に検証します。",
        "AI Fluencyの4DはDelegation、Description、Discernment、Diligenceです。",
        "5〜10件程度の実例で簡易evalを行い、品質と人間による確認範囲を把握します。"
      ],
      details: [
        { heading: "反復する姿勢", body: "最初の出力は完成品ではなく出発点です。良かった点と不足点を分け、どの部分をどう変えるか具体的に伝えます。軌道修正の負担が大きい場合は新しい会話を始めます。" },
        { heading: "AI Fluencyの4D", body: "Delegationは人間とAIへの仕事の配分、Descriptionは明確な伝達、Discernmentは出力の批判的評価、Diligenceは透明性と責任を含む倫理的な利用を表します。" },
        { heading: "簡易eval", body: "繰り返し行う仕事の過去例を5〜10件集め、同様の成果を求めるテスト用プロンプトを作ります。Claudeの結果を過去例と比べ、重要情報、口調、欠落を確認して、プロンプトや人間のレビュー方法を調整します。" }
      ],
      code: [
        { label: "改善前後の例", language: "text", code: "改善前: プロジェクト遅延についてメールを書いて。\n\n改善後: エンタープライズ顧客に、ソフトウェア統合が2週間遅れることを伝えるメールを書いてください。今回が2回目の遅延です。専門的で、謝意が伝わる口調にしてください。" }
      ],
      questions: [
        { q: "AI FluencyのDiscernmentは何を意味しますか？", a: "AIの出力、過程、振る舞いを批判的に評価し、正確さや改善点を判断することです。" },
        { q: "簡易evalで過去の実例を使う目的は何ですか？", a: "自分の実際の業務基準とClaudeの出力を比較し、得意な範囲と必要な改善・レビューを把握するためです。" }
      ],
      unavailable: "YouTube動画（Zzn-g8lvLMA）は確認しましたが、字幕ファイルを取得できなかったため翻訳対象外です。"
    },
    {
      id: "440908",
      chapter: "Claudeとの出会い",
      title: "デスクトップでの3つの働き方",
      originalTitle: "How you'll work with Claude on your desktop",
      minutes: 6,
      source: "sources/claude-101/440908.txt",
      overview: "デスクトップアプリでの仕事を、Chatによるターンごとの協働、Coworkへの作業委任、Claude Codeによるソフトウェア開発の3つに分類します。",
      points: [
        "次の問いが回答によって変わる仕事や短い相談はChatに向きます。",
        "複数工程、実ファイルの成果物、複数ツール、定期実行を伴う仕事はCoworkへの委任に向きます。",
        "コードの読解、編集、テスト、コマンド実行はClaude Codeの領域です。",
        "委任しても、計画確認、進行中の方向修正、重要操作の承認によって利用者が制御を保ちます。"
      ],
      details: [
        { heading: "Chat", body: "ブレインストーミング、文章の推敲、画面の意味の確認など、やり取り自体に価値がある仕事を一問一答で進めます。デスクトップではクイック起動、スクリーンショット、音声入力なども利用できます。" },
        { heading: "Cowork", body: "利用者は最終成果を示し、Claudeが資料収集、分析、文書作成などの工程を計画して実行します。ローカルフォルダ、スケジュール、subagents、Projects、ブラウザ操作、pluginsなどが教材で紹介されています。" },
        { heading: "Claude Code", body: "コードベースを直接読み書きし、コマンドとテストを実行します。LocalまたはCloudを選び、変更を逐次承認する、編集を自動受け入れする、先に計画を作るといった制御方法があります。" }
      ],
      code: [
        { label: "使い分け例", language: "text", code: "Chat: この指標の意味を説明して。次に、どれを優先すべきか一緒に考えて。\nCowork: 会議記録・Slack・表計算を確認し、週次報告書を作成して指定フォルダへ保存して。\nClaude Code: このリポジトリの不具合を調査し、修正・テスト・差分の説明まで行って。" }
      ],
      questions: [
        { q: "複数の資料を集めて完成したWord文書を作る仕事にはどれが適しますか？", a: "複数工程と実ファイル成果物を扱うCoworkです。" },
        { q: "Claude CodeとChatの中心的な違いは何ですか？", a: "Claude Codeはコードベースを直接読み書きし、コマンドやテストを実行できる点です。" }
      ],
      unavailable: "このレッスンに動画、字幕、PDFはありません。"
    },
    {
      id: "383393",
      chapter: "仕事と知識を整理する",
      title: "Projects入門",
      originalTitle: "Introduction to projects",
      minutes: 20,
      source: "sources/claude-101/383393.txt",
      overview: "Projectsを、関連チャット、継続的な知識、共通指示をまとめる自己完結型ワークスペースとして使う方法を学びます。",
      points: [
        "Projectsは、特定の仕事向けのチャット履歴、知識、指示をまとめます。",
        "Project knowledgeへ資料を追加すると、各チャットで同じ資料を再添付する手間を減らせます。",
        "Project instructionsは、口調、専門性、作業手順、出力形式を全会話へ適用します。",
        "知識量がコンテキスト上限へ近づくと、関連部分を検索するRAGへ自動的に切り替わります。",
        "Team／Enterpriseでは権限を分けて共同利用できます。"
      ],
      details: [
        { heading: "作成手順", body: "Projectsから新規作成し、分かりやすい名前、説明、公開範囲を設定します。次にプロジェクト固有の指示を書き、最後にPDF、DOCX、CSV、TXT、HTMLなどの資料を知識ベースへ追加します。" },
        { heading: "良いProject instructions", body: "何を扱うプロジェクトか、どの順で作業するか、望む口調、必須要件を具体的に記します。たとえば会議録を受け取った際に、指定テンプレートで要約する手順を設定できます。" },
        { heading: "知識ベースの運用", body: "ファイル名を内容が分かる形にし、古い資料を更新し、質問では必要に応じて資料名を指定します。大規模化した場合はRetrieval Augmented Generation（RAG）が関連箇所だけを取り出します。" },
        { heading: "共同作業", body: "Claude for WorkではCan view、Can edit、Ownerの権限を使い分け、個人または組織全体へ共有できます。" }
      ],
      code: [
        { label: "Project instructions例", language: "text", code: "このProjectはB2Bソフトウェアのマーケティング資料を作成するためのものです。\n最初に対象読者に合う構成を検討し、その後に草稿を書いてください。\n専門的だが会話的な口調を使い、専門用語は必要最小限にしてください。\nマーケティング文の末尾には必ず行動喚起を含めてください。" }
      ],
      questions: [
        { q: "Projectsが一度きりの質問より継続業務に向く理由は何ですか？", a: "知識、関連チャット、共通指示を継続して利用できるからです。" },
        { q: "RAGが有効になると何が変わりますか？", a: "すべての資料を一度に読み込む代わりに、質問に関連する箇所を検索して利用します。" }
      ],
      unavailable: "YouTube動画（GJ5jTgcbRHA）は確認しましたが、字幕ファイルを取得できなかったため翻訳対象外です。"
    },
    {
      id: "383394",
      chapter: "仕事と知識を整理する",
      title: "Artifactsで作る",
      originalTitle: "Creating with artifacts",
      minutes: 20,
      source: "sources/claude-101/383394.txt",
      overview: "Artifactsを、会話の横に独立して表示され、編集・再利用・共有できる成果物として理解します。",
      points: [
        "Artifactは、会話から独立して使える、まとまりのある成果物です。",
        "文書、コード、単一HTML、SVG、Mermaid、React componentなどを表示できます。",
        "Word、Excel、PowerPoint、PDFはArtifactsとは別のファイル作成機能で生成されます。",
        "公開時は選択した版だけが公開され、会話自体は非公開のままです。",
        "公開リンクはアカウントなしで閲覧できるため、公開内容を必ず確認します。"
      ],
      details: [
        { heading: "Artifactになる内容", body: "一般に、十分な長さがあり、単独で意味を持ち、編集・反復・再利用する可能性が高い内容がArtifactとして表示されます。必要なら「Artifactとして作成」と明示できます。" },
        { heading: "操作", body: "プレビューとコードの切り替え、内容のコピー、ファイルのダウンロード、生成コードの確認ができます。" },
        { heading: "共有と公開", body: "個人利用ではコピーまたはダウンロードします。Team／Enterpriseは組織内共有が可能です。Free、Pro、Maxでは公開リンクを作れ、他の利用者がremixして自分の会話で変更できます。公開は後から解除できます。" },
        { heading: "改善のコツ", body: "利用者、必要な機能、入力と表示を具体化し、一度に大きく変えず機能ごとに反復します。" }
      ],
      code: [
        { label: "Artifact依頼例", language: "text", code: "月ごとの支出をカテゴリ別に入力でき、円グラフで内訳を表示し、予算超過時に警告するダッシュボードをArtifactとして作成してください。" }
      ],
      questions: [
        { q: "ArtifactとWordファイル作成は同じ仕組みですか？", a: "いいえ。教材ではWord、Excel、PowerPoint、PDFは別のファイル作成機能として説明されています。" },
        { q: "Artifactを公開すると会話全体も公開されますか？", a: "いいえ。公開対象として選んだArtifactの版だけが公開されます。" }
      ],
      unavailable: "このレッスンに動画、字幕、PDFはありません。"
    },
    {
      id: "383396",
      chapter: "仕事と知識を整理する",
      title: "Skillsを使う",
      originalTitle: "Working with skills",
      minutes: 15,
      source: "sources/claude-101/383396.txt",
      overview: "Skillsを、専門的な作業を再現可能にする指示・スクリプト・資料のパッケージとして理解し、組み込みSkillsとCustom Skillsを使い分けます。",
      points: [
        "Skillsは、必要なときに読み込まれる専門知識と手順のパッケージです。",
        "Anthropic SkillsはExcel、Word、PowerPoint、PDFなどの作成を支えます。",
        "Custom Skillsは、組織固有の方法論や反復業務を定型化します。",
        "Projectsは知識を保存し、Skillsは作業手順を実行します。",
        "実行コードを含み得るため、信頼できる提供元だけを使い、内容を確認します。"
      ],
      details: [
        { heading: "有効化", body: "教材取得時点では、SkillsはPro、Max、Team、Enterprise向けfeature previewです。Settings > CapabilitiesでCode execution and file creationを有効にし、Skillsを管理します。組織プランでは管理者設定が必要な場合があります。" },
        { heading: "自動選択", body: "Claudeは依頼に合うSkillを自動的に選びます。たとえば数式付きExcel、会議録からPowerPoint、データを要約したPDFの作成です。" },
        { heading: "Custom Skill", body: "新しい会話で目的を説明し、Claudeからの質問に答え、テンプレートや好例を渡します。生成されたSkillを保存すると、関連業務で自動的に使われます。" },
        { heading: "Projectsとの違い", body: "Projectは仕様書や会議録などの「何を知るか」を保持し、Skillはブランド確認や分析手順などの「どう実行するか」を定義します。両者は組み合わせて使えます。" }
      ],
      code: [
        { label: "Custom Skill作成依頼", language: "text", code: "四半期事業レビューを書くSkillを作りたいです。\n良いレビューに必要な項目を質問し、私が渡す過去のレビューとテンプレートを参考に、毎回同じ手順で作成できるSkillにしてください。" }
      ],
      questions: [
        { q: "ProjectsとSkillsの違いを短く説明してください。", a: "Projectsは参照する知識を保持し、Skillsは繰り返し実行する手順を定義します。" },
        { q: "外部から入手したCustom Skillで注意すべきことは何ですか？", a: "信頼できる提供元か確認し、実行コードを含む内容を利用前にレビューします。" }
      ],
      unavailable: "YouTube動画（LpGpwhORWr0）は確認しましたが字幕を取得できませんでした。期限付き画像URLはオフライン利用に適さないため収録していません。"
    },
    {
      id: "383397",
      chapter: "Claudeの到達範囲を広げる",
      title: "ツールを接続する",
      originalTitle: "Connecting your tools",
      minutes: 20,
      source: "sources/claude-101/383397.txt",
      overview: "Connectorsを使ってClaudeへクラウドサービスやローカルツールの文脈を渡し、検索、取得、分析、許可された操作を会話から行う考え方を学びます。",
      points: [
        "Connectorsは、Claudeを日常のデータとツールへ接続します。",
        "権限に応じて、読み取りだけでなく作成や更新などの操作も可能です。",
        "Model Context Protocol（MCP）は、AIと外部アプリを共通方式で接続する標準です。",
        "Web connectorsはクラウドサービス、desktop extensionsはローカル環境を扱います。",
        "付与権限を確認し、不要になれば接続を解除します。"
      ],
      details: [
        { heading: "接続の種類", body: "Web connectorsはGmail、Notion、Slack、Asanaなどへ接続します。Desktop extensionsはClaude Desktop上でローカルファイルやネイティブアプリと連携します。" },
        { heading: "設定手順", body: "claude.ai/directoryまたはチャットの+メニューからConnectorを選び、対象サービスへ認証し、要求された権限を確認して許可します。接続後は簡単な読み取り要求で動作を確かめます。" },
        { heading: "活用例", body: "タスク管理の期限確認、SlackやGmailの議論検索、NotionやGoogle Driveの文書要約、業務システムのデータ確認などが教材で示されています。" },
        { heading: "権限と安全", body: "Claudeが見られる範囲は原則として接続した利用者の権限範囲です。Connectorごとの個別権限を調整し、信頼できるConnectorだけを利用します。" }
      ],
      code: [
        { label: "接続後の確認例", language: "text", code: "接続したプロジェクト管理ツールへアクセスできますか？\n今週が期限の高優先度タスクを読み取り、担当者と期限を表にしてください。更新操作は行わないでください。" }
      ],
      questions: [
        { q: "Web connectorとdesktop extensionの違いは何ですか？", a: "前者はクラウドサービス、後者はデスクトップ上のローカルツールやファイルへ接続します。" },
        { q: "Connectorが操作を実行できる範囲は何で決まりますか？", a: "対象サービスで利用者が持つアクセス権と、Connectorへ付与した権限で決まります。" }
      ],
      unavailable: "このレッスンに動画、字幕、PDFはありません。"
    },
    {
      id: "383398",
      chapter: "Claudeの到達範囲を広げる",
      title: "Enterprise Search",
      originalTitle: "Enterprise search",
      minutes: 15,
      source: "sources/claude-101/383398.txt",
      overview: "組織の複数の情報源を横断して検索・統合するEnterprise Searchの用途、管理者と利用者の設定、安全性を学びます。",
      points: [
        "Team／Enterprise向け機能で、workspace adminによる設定が必要です。",
        "組織全体向けに準備されたProjectのように、複数ソースから社内知識をまとめます。",
        "通常のConnector付き会話より、社内情報の探索へ特化した指示が設定されています。",
        "回答は出典を示し、元サービスで自分が閲覧できる情報だけを扱います。",
        "接続データは別途インデックス化または保存されないと教材は説明しています。"
      ],
      details: [
        { heading: "適した質問", body: "休暇中の更新、社内規程、手続き、ロードマップ上の決定、新人向けのシステム説明など、複数の社内情報源をまたぐ質問に適します。" },
        { heading: "管理者の設定", body: "OwnerがAsk Your Orgから、文書用Connectorとチャット用Connectorを選び、必要に応じてメールなどを追加し、組織向けの名前と説明を設定します。" },
        { heading: "利用者の設定", body: "サイドバーのAsk {組織名}を開き、利用するSlack、Google、Microsoft 365などへ個別に認証して質問を開始します。" },
        { heading: "アクセス制御", body: "元の接続先で閲覧権限がない情報は表示されません。回答の引用元を開き、文脈と正確性を確認します。" }
      ],
      code: [
        { label: "社内検索例", language: "text", code: "先週のリーダー会議で決まった重要事項を、関連する文書と会話を横断して要約してください。各項目に出典を付けてください。" }
      ],
      questions: [
        { q: "Enterprise Searchを使い始める前に誰の設定が必要ですか？", a: "TeamまたはEnterprise workspaceのOwner／adminによる初期設定が必要です。" },
        { q: "利用者が元サービスで閲覧できない文書も検索されますか？", a: "いいえ。元の接続先で利用者に許可された情報だけが対象です。" }
      ],
      unavailable: "このレッスンに動画、字幕、PDFはありません。プラン情報は教材取得時点の記述です。"
    },
    {
      id: "383399",
      chapter: "Claudeの到達範囲を広げる",
      title: "Researchで深く調べる",
      originalTitle: "Research for deep dives",
      minutes: 15,
      source: "sources/claude-101/383399.txt",
      overview: "Researchを、複数ソースを段階的に調べ、比較・統合・引用まで行うagenticな調査機能として理解し、Web検索、Thinking、Enterprise Searchと使い分けます。",
      points: [
        "Researchは一度の検索ではなく、発見に応じて次の検索を決める多段階調査です。",
        "Thinkingを使って調査を分解・計画してから情報を集めます。",
        "数分以上かかることがありますが、多数の情報源を統合した報告書を作ります。",
        "各主張の引用により、利用者が情報源を検証できます。",
        "Web検索が有効であることが必要です。"
      ],
      details: [
        { heading: "使う場面", body: "市場・競合調査、複雑な計画、複数のメール・予定・文書の統合、現在の情報を要するブリーフィングなど、複数ソースの比較が必要な課題に適します。" },
        { heading: "別機能との使い分け", body: "単一の事実はWeb検索、外部情報を要しない複雑な推論はThinking、社内固有の文書・会話はEnterprise Searchを検討します。" },
        { heading: "処理の流れ", body: "Claudeは調査計画を立て、複数の検索を実行し、発見した情報から不足を補い、整理された報告書へ統合して出典を付けます。" },
        { heading: "良いResearch依頼", body: "目的、必要な章立て、予算・期間・地域などの制約を具体化します。調査を実行する前に、Claudeへ調査用プロンプトの改善を依頼する方法もあります。" }
      ],
      code: [
        { label: "Research依頼例", language: "text", code: "電気自動車用バッテリー市場を調査してください。\n主要企業、技術トレンド、投資判断へ影響するサプライチェーン上の課題に分け、比較可能な形で整理してください。\n重要な主張には確認できる出典を付けてください。" }
      ],
      questions: [
        { q: "今日の株価だけを知りたい場合、Researchが第一候補ですか？", a: "いいえ。単一の最新事実には短いWeb検索が適しています。" },
        { q: "Researchの4段階を説明してください。", a: "計画、複数検索、結果の統合、出典の提示です。" }
      ],
      unavailable: "このレッスンに動画、字幕、PDFはありません。"
    },
    {
      id: "383401",
      chapter: "学びを統合する",
      title: "役割別の活用例",
      originalTitle: "Claude in action: use-cases by role",
      minutes: 10,
      source: "sources/claude-101/383401.txt",
      overview: "一般業務、営業、マーケティング、財務、人事、法務、調査の役割別に、Claudeをすぐ試せる仕事を確認します。",
      points: [
        "一般業務では、進捗報告、利用者フィードバック分析、ブランド基準のSkill化が挙げられます。",
        "営業では競合資料、商談準備、営業報告を支援します。",
        "マーケティングではキャンペーン分析とチャネル別コンテンツ変換を扱います。",
        "財務ではモデル、投資メモ、既存表計算の理解と拡張を支援します。",
        "人事、法務、研究でも、資料の構造化、時系列分析、文献レビュー、統計確認に利用できます。"
      ],
      details: [
        { heading: "仕事へ当てはめる", body: "役割名だけで選ぶのではなく、入力資料、必要な判断、期待する成果物を明確にします。同じ「報告書」でも、営業パイプライン、マーケティング指標、法務資料では必要な文脈と確認方法が異なります。" },
        { heading: "代表例", body: "教材は、プロジェクト進捗、顧客意見、battle card、商談準備、campaign performance、financial model、investment memo、新人ガイド、discovery timeline、literature review、raw dataの統計検証を挙げています。" },
        { heading: "詳細ガイド", body: "各例の手順は外部のUse Case Galleryへリンクされています。本オフライン教材にはリンク名を記録しましたが、リンク先本文は収録していません。" }
      ],
      code: [
        { label: "業務へ適用するテンプレート", language: "text", code: "役割: [自分の役割]\n入力: [利用できる資料やデータ]\n作業: [分析・作成・確認してほしいこと]\n成果物: [形式、対象読者、長さ]\n検証: [人間が確認する項目、必要な出典]" }
      ],
      questions: [
        { q: "財務担当者向けに教材が挙げる活用例を2つ答えてください。", a: "financial modelの作成、investment memoの草稿、既存spreadsheetの理解と拡張のうち2つです。" },
        { q: "役割別の例を自分の仕事へ適用するとき、役割名以外に何を明確にしますか？", a: "入力資料、依頼する作業、成果物、検証方法です。" }
      ],
      unavailable: "Use Case Galleryの外部ページ本文はオフライン収録していません。動画、字幕、PDFはありません。"
    },
    {
      id: "383402",
      chapter: "学びを統合する",
      title: "Claudeを使うその他の場所",
      originalTitle: "Other ways to work with Claude",
      minutes: 10,
      source: "sources/claude-101/383402.txt",
      overview: "Claude.ai以外の専用製品を、ソフトウェア開発、Slack、UI設計、Microsoft 365、Chrome内の仕事に応じて選びます。",
      points: [
        "Claude Codeはコードベースを理解し、編集、コマンド、テスト、commitまで扱うagentic coding toolです。",
        "@ClaudeはSlackの会話や共有資料の文脈で支援します。",
        "Claude Designは文章、sketch、screenshotから操作可能なUI prototypeを作ります。",
        "Claude for Microsoft 365はExcel、PowerPoint、Word、Outlookのサイドバーで作業します。",
        "Claude in ChromeはWebページを観察して操作できますが、教材は信頼できるサイトでの低リスク作業を推奨しています。"
      ],
      details: [
        { heading: "開発と設計", body: "Claude Codeは機能実装、不具合調査、未知のコードベース理解、自動化に使います。Claude DesignはUI案の作成、比較、会話による修正、design systemを反映した引き継ぎ用prototypeに使います。" },
        { heading: "SlackとMicrosoft 365", body: "@Claudeはthreadの要約、会議準備、チームへの参加支援、会話からのClaude Code作業に使います。Microsoft 365では表計算、slide、文書、メールを開いたまま分析・草稿・修正します。" },
        { heading: "Chrome", body: "Webページ要約、メール草稿、反復フォーム、Web機能テスト、複数タブをまたぐ調査などを支援します。購入や個人情報共有など高リスク操作では許可を求め、一定カテゴリのサイトは既定で制限されると教材は説明しています。" }
      ],
      code: [
        { label: "ツール選択例", language: "text", code: "コードの修正とテスト → Claude Code\nSlackの長い議論を要約 → @Claude\n画面案から動くprototypeを作成 → Claude Design\n複雑なExcel式を追跡 → Claude for Excel\n閲覧中の複数ページを比較 → Claude in Chrome" }
      ],
      questions: [
        { q: "既存のExcel workbookの数式エラーを追跡する場合、どの製品が適していますか？", a: "Claude for Excelです。" },
        { q: "Claude in Chrome利用時に教材が勧める安全上の姿勢は何ですか？", a: "信頼できるWebサイトで低リスクな作業に利用し、高リスク操作は許可を確認することです。" }
      ],
      unavailable: "YouTube動画4本（s-avRazvmLg、VojDzHaciKQ、8ZRTSIRWLu4、IypXvHej9eY）は字幕を取得できなかったため翻訳対象外です。"
    },
    {
      id: "385338",
      chapter: "修了と次の学習",
      title: "次に進む",
      originalTitle: "What's next?",
      minutes: 5,
      source: "sources/claude-101/385338.txt",
      overview: "Claude 101の要点を振り返り、実際の反復業務を1つ選んで小さく試すことから継続学習を始めます。",
      points: [
        "良い依頼は文脈、作業、ルールを明確にし、回答を反復して改善します。",
        "Projectsは知識、Artifactsは独立した成果物、Skillsは再利用可能な手順を扱います。",
        "Connectors、Enterprise Search、ResearchはClaudeが参照できる情報の範囲を広げます。",
        "Claudeは人間の専門性、文脈、判断と組み合わせる協働者であり、置き換えではありません。",
        "最初の一歩は、今週の反復業務を1つ選んで試し、結果から学ぶことです。"
      ],
      details: [
        { heading: "学習の振り返り", body: "講座では、Claudeの基本、プロンプトと反復、デスクトップの働き方、Projects・Artifacts・Skills、Connectors・Enterprise Search・Research、役割別の実例と専用製品を扱いました。" },
        { heading: "次の教材", body: "原教材はAI Fluency、AI Capabilities and Limitations、Use Case Gallery、Anthropic Help Center、prompting documentation、Claude Code in Action、Introduction to Claude Cowork、Connector Directoryを案内しています。" },
        { heading: "実践を始める", body: "メール草稿、会議録要約、spreadsheet分析など、頻度が高く結果を確認しやすい仕事を1つ選びます。小さく試し、具体的に修正を指示し、自分の業務で有効な使い方を蓄積します。" }
      ],
      code: [
        { label: "実践メモ", language: "text", code: "今週試す仕事: [反復している仕事を1つ]\nClaudeへ渡す文脈: [対象読者・資料・制約]\n期待する成果: [形式・品質]\n自分が確認する点: [事実・口調・機密性など]\n次回の改善: [結果を見て記録]" }
      ],
      questions: [
        { q: "講座修了後に教材が勧める最初の行動は何ですか？", a: "今週の反復業務を1つ選び、Claudeで小さく試して反復することです。" },
        { q: "Claudeと人間の関係を教材はどう位置付けていますか？", a: "人間を置き換えるものではなく、専門性、文脈、判断と組み合わせる協働者です。" }
      ],
      unavailable: "外部の追加教材はリンクのみ確認し、本文は収録していません。動画、字幕、PDFはありません。"
    },
    {
      id: "385349",
      chapter: "修了と次の学習",
      title: "修了証",
      originalTitle: "Certificate of completion",
      minutes: 0,
      source: "sources/claude-101/385349.txt",
      overview: "Anthropic Academy上で講座を修了した後に扱われる修了証ページです。取得時の本文は「Loading...」のみで、修了証の内容や問題文は取得できませんでした。",
      points: [
        "このページはClaude 101の修了証に対応します。",
        "原文スナップショットには具体的な修了条件、試験問題、証明書本文が含まれていません。",
        "ローカル教材の進捗は公式Anthropic Academyの進捗や修了証へ連携されません。"
      ],
      details: [
        { heading: "ローカル版での扱い", body: "この教材では、各レッスンの「学習済みにする」を押すとブラウザ内だけに進捗を保存します。これは復習用の記録であり、Anthropic Academy側の受講記録ではありません。" },
        { heading: "公式修了証", body: "公式の修了条件や修了証を確認する場合は、Anthropic Academyの登録済み講座を利用してください。本教材から外部サイトへ自動送信は行いません。" }
      ],
      code: [
        { label: "コード例", language: "text", code: "このレッスンにコード例はありません。" }
      ],
      questions: [
        { q: "このローカル教材の進捗はAnthropic Academyへ送信されますか？", a: "いいえ。localStorageにのみ保存され、公式の受講記録とは連携しません。" },
        { q: "修了証ページから翻訳できた具体的な本文はありますか？", a: "ありません。取得できた本文は「Certificate of completion / Loading...」だけでした。" }
      ],
      unavailable: "修了証の具体的内容はページがLoading表示のままで取得できず、翻訳・要約できませんでした。"
    }
  ]
};
