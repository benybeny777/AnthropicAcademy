import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const INPUT = path.join(ROOT, "sources", "catalog-2026-07-30.json");
const OUTPUT = path.join(ROOT, "courses");
const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";
const MODEL = "gemma4:e2b";
const REQUIRED_HEADINGS = [
  "## 概要",
  "## 重要ポイント",
  "## 詳しい解説",
  "## コード例",
  "## 確認問題",
];
const COURSE_TITLES_JA = new Map([
  ["Claude 101", "Claude入門"],
  ["Claude Code 101", "Claude Code入門"],
  ["Claude Platform 101", "Claude Platform入門"],
  ["Introduction to Claude Cowork", "Claude Cowork入門"],
  ["Claude Code in Action", "Claude Code実践"],
  ["AI Fluency: Framework & Foundations", "AIフルエンシー：フレームワークと基礎"],
  ["Building with the Claude API", "Claude APIによる開発"],
  ["Introduction to Model Context Protocol", "Model Context Protocol入門"],
  ["AI Fluency for educators", "教育者のためのAIフルエンシー"],
  ["AI Fluency for students", "学生のためのAIフルエンシー"],
  ["Model Context Protocol: Advanced Topics", "Model Context Protocol：高度なトピック"],
  ["Claude with Amazon Bedrock", "Amazon BedrockでClaudeを使う"],
  ["Claude on Google Cloud", "Google CloudでClaudeを使う"],
  ["Teaching AI Fluency", "AIフルエンシーを教える"],
  ["AI Fluency for nonprofits", "非営利団体のためのAIフルエンシー"],
  ["Introduction to agent skills", "Agent Skills入門"],
  ["Introduction to subagents", "Subagents入門"],
  ["AI Capabilities and Limitations", "AIの能力と限界"],
  ["AI Fluency for Small Businesses", "中小企業のためのAIフルエンシー"],
  ["AI Fluency for Builders", "開発者のためのAIフルエンシー"],
  ["AI Fluency for pK–12 Educators", "pK–12教育者のためのAIフルエンシー"],
  ["AI Fluency for pK-12 Train the Trainer", "pK–12講師養成：AIフルエンシー"],
]);

const catalog = JSON.parse(await fs.readFile(INPUT, "utf8"));
const TITLE_TRANSLATIONS = JSON.parse(
  await fs.readFile(path.join(OUTPUT, "title-translations.json"), "utf8"),
);
await fs.mkdir(OUTPUT, { recursive: true });

function cleanInline(value) {
  return String(value ?? "")
    .replace(/\r/g, "")
    .replace(/[|]/g, "\\|")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanSourceText(value) {
  return String(value ?? "")
    .replace(/\r/g, "")
    .replace(/\u00a0/g, " ")
    .replace(/ﾂ/g, " ")
    .replace(/窶[^\s]*/g, "")
    .replace(/Â|Ã/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function safeAssetUrl(value) {
  try {
    const url = new URL(value);
    const sensitiveKeys = [
      "signature",
      "expires",
      "key-pair-id",
      "token",
      "credential",
      "policy",
      "x-amz-signature",
      "x-amz-credential",
      "x-amz-security-token",
      "response-content-disposition",
    ];
    const hasSensitiveQuery = [...url.searchParams.keys()].some((key) =>
      sensitiveKeys.includes(key.toLowerCase()),
    );
    if (hasSensitiveQuery || url.hostname === "cc.sj-cdn.net") {
      url.search = "";
      url.hash = "";
    }
    return url.toString();
  } catch {
    return value;
  }
}

function sanitizeMarkdownLinks(content) {
  return content.replace(/\((https?:\/\/[^)\s]+)\)/g, (_match, url) => {
    return `(${safeAssetUrl(url)})`;
  });
}

function lessonAnchor(index) {
  return `lesson-${String(index).padStart(2, "0")}`;
}

// 講座ページではレッスン見出しがh2になるため、レッスン本文の見出しを1段下げる。
function demoteHeadings(markdown) {
  return markdown.replace(/^(#{1,5})(?= )/gm, "$1#");
}

// 既存ページから本文を読み戻すときは逆に1段上げる。
function promoteHeadings(markdown) {
  return markdown.replace(/^#(#+)(?= )/gm, "$1");
}

// 生成結果に閉じられていない <details> が混ざることがある。1ページへ連結すると
// 以降のレッスンが折りたたみへ飲み込まれるため、設問ごとの位置で閉じる。
function repairDetails(markdown) {
  const lines = markdown.split("\n");
  const fixed = [];
  let depth = 0;
  // 「<details><summary>解答</summary>本文」と1行で始まった場合、解答は次の空行で終わる。
  let inline = false;

  for (const line of lines) {
    const opens = (line.match(/<details>/g) || []).length;
    const closes = (line.match(/<\/details>/g) || []).length;
    const boundary =
      opens > 0 || /^#{1,6} /.test(line) || (inline && depth > 0 && line.trim() === "");

    if (depth > 0 && boundary) {
      while (fixed.length && fixed[fixed.length - 1].trim() === "") fixed.pop();
      for (let i = 0; i < depth; i += 1) fixed.push("</details>");
      fixed.push("");
      depth = 0;
    }

    fixed.push(line);
    const before = depth;
    depth = Math.max(0, depth + opens - closes);
    if (opens > 0 && depth > before) inline = /<\/summary>\s*\S/.test(line);
  }

  while (depth > 0) {
    fixed.push("</details>");
    depth -= 1;
  }

  return fixed.join("\n");
}

function bilingualTitle(japanese, english) {
  const ja = cleanInline(japanese || english);
  const en = cleanInline(english);
  return ja === en ? en : `${ja}（${en}）`;
}

function translatedLessonTitle(lesson) {
  return bilingualTitle(TITLE_TRANSLATIONS.titles[lesson.title], lesson.title);
}

function translatedChapterTitle(lesson) {
  const chapter = lesson.chapter || "章情報なし";
  return bilingualTitle(TITLE_TRANSLATIONS.chapters[chapter], chapter);
}

function translatedCourseTitle(course) {
  return bilingualTitle(COURSE_TITLES_JA.get(course.title), course.title);
}

function fallbackBody(lesson, reason) {
  const title = translatedLessonTitle(lesson);
  const chapter = translatedChapterTitle(lesson);
  return `## 概要

このレッスン「${title}」は、動画、演習、クイズ、または操作画面を中心とする教材です。取得できた本文だけでは、内容を正確に保った詳しい日本語教材へ再構成できませんでした。

## 重要ポイント

- レッスン名は「${title}」です。
- 章は「${chapter}」です。
- ${reason}

## 詳しい解説

元教材にない事実を加えない方針のため、取得できなかった内容を推測して補っていません。出典ページを閲覧できる環境では、動画、演習、添付資料、または設問を確認してください。

## コード例

このレッスンについて、翻訳可能なコード例は取得できませんでした。

## 確認問題

1. このレッスンが属する章は何ですか？
   <details><summary>解答</summary>${chapter}</details>
2. このページで日本語へ再構成できなかったものは何ですか？
   <details><summary>解答</summary>${reason}</details>`;
}

function validBody(body) {
  return REQUIRED_HEADINGS.every((heading) => body.includes(heading));
}

function repairBody(body, lesson) {
  if (validBody(body)) return { body, repaired: false };

  const fallback = new Map([
    [
      "## 概要",
      `このレッスンの主題は「${translatedLessonTitle(lesson)}」です。日本語再構成結果の一部を取得できなかったため、取得できた節だけを掲載します。`,
    ],
    [
      "## 重要ポイント",
      `- レッスン名は「${translatedLessonTitle(lesson)}」です。\n- 章は「${translatedChapterTitle(lesson)}」です。\n- 取得できなかった説明は推測で補っていません。`,
    ],
    [
      "## 詳しい解説",
      "日本語再構成結果が途中で終了したため、この節の正確な内容を掲載できませんでした。出典ページを確認してください。",
    ],
    ["## コード例", "このレッスンについて、翻訳可能なコード例を取得できませんでした。"],
    [
      "## 確認問題",
      `1. このレッスンが属する章は何ですか？\n   <details><summary>解答</summary>${translatedChapterTitle(lesson)}</details>\n2. 取得できなかった説明はどのように扱われていますか？\n   <details><summary>解答</summary>元教材にない事実を加えず、未取得であることを明示しています。</details>`,
    ],
  ]);

  const sections = [];
  for (const heading of REQUIRED_HEADINGS) {
    const start = body.indexOf(heading);
    if (start < 0) {
      sections.push(`${heading}\n\n${fallback.get(heading)}`);
      continue;
    }
    const afterHeading = start + heading.length;
    const laterPositions = REQUIRED_HEADINGS
      .map((candidate) => body.indexOf(candidate, afterHeading))
      .filter((position) => position >= 0);
    const end = laterPositions.length ? Math.min(...laterPositions) : body.length;
    const sectionBody = body.slice(afterHeading, end).trim();
    sections.push(`${heading}\n\n${sectionBody || fallback.get(heading)}`);
  }
  return { body: sections.join("\n\n"), repaired: true };
}

function removePreamble(body) {
  const first = body.indexOf("## 概要");
  return (first >= 0 ? body.slice(first) : body)
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim();
}

async function translateLesson(lesson, text) {
  const truncated = text.length > 16000;
  const source = text.slice(0, 16000);
  const prompt = `あなたは技術教育教材の編集者です。次のAnthropic Academy教材本文だけを根拠に、正確で読みやすい日本語教材へ再構成してください。

厳守事項:
- 原文の単純な逐語訳や丸写しではなく、意味を保った簡潔な学習教材にする
- 原文にない事実、手順、コード、製品仕様を追加しない
- コード、コマンド、API名、製品名、パラメータ名は不用意に翻訳しない
- 専門用語は必要に応じて英語を括弧内に残す
- 同じ説明を繰り返さない
- 全体を1,000字以内に収める
- 「詳しい解説」は小見出しを追加せず、2段落以内にする
- 前置きや翻訳方針の説明を出力しない
- 以下の5見出しを、この順序・表記で必ず一度ずつ使う
- 「重要ポイント」は3〜5項目の箇条書きにする
- 原文にコード例がなければ「このレッスンにコード例はありません。」と書く
- 「確認問題」は2問作り、各問の直後に短い解答を <details><summary>解答</summary>...</details> で付ける

## 概要
## 重要ポイント
## 詳しい解説
## コード例
## 確認問題

講座: ${lesson.courseTitle}
章: ${lesson.chapter || "章情報なし"}
レッスン: ${lesson.title}

教材本文:
${source}`;

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(OLLAMA_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: MODEL,
          prompt,
          stream: false,
          think: false,
          options: {
            temperature: 0.1,
            num_predict: 900,
            num_ctx: 8192,
          },
        }),
      });
      if (!response.ok) throw new Error(`Ollama HTTP ${response.status}`);
      const result = await response.json();
      const body = removePreamble(result.response ?? "");
      if (!body) throw new Error("モデル応答が空です");
      return { ...repairBody(body, lesson), truncated };
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
  }
  throw lastError;
}

function materialSection(lesson) {
  const assets = Array.isArray(lesson.assets) ? lesson.assets : [];
  const counts = new Map();
  for (const asset of assets) {
    const label = (asset.tag || asset.kind || "その他").toUpperCase();
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  const summary =
    counts.size === 0
      ? "検出された追加素材はありません。"
      : [...counts].map(([kind, count]) => `${kind}: ${count}件`).join("、");

  const links = [];
  const seen = new Set();
  for (const asset of assets) {
    const rawUrl = asset.href || asset.src;
    const url = rawUrl ? safeAssetUrl(rawUrl) : "";
    if (!url || !/^https?:\/\//i.test(url) || seen.has(url)) continue;
    seen.add(url);
    const label = cleanInline(asset.text || asset.type || asset.tag || "関連素材");
    links.push(`- [${label || "関連素材"}](${url})`);
    if (links.length >= 10) break;
  }
  return `## 利用可能な素材

${summary}${links.length ? `\n\n${links.join("\n")}` : ""}`;
}

function unavailableSection(lesson, truncated, repaired) {
  const assets = Array.isArray(lesson.assets) ? lesson.assets : [];
  const hasEmbeddedMedia = assets.some((asset) =>
    /^(IFRAME|VIDEO|TRACK|AUDIO)$/i.test(asset.tag || asset.kind || ""),
  );
  const notes = [];
  if (!lesson.text) {
    notes.push(
      `出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。内容は推測で補っていません。[Anthropic Academyで元ページを確認する](${lesson.url})。`,
    );
  } else {
    notes.push("取得できたページ本文の範囲で再構成しました。外部リンク先の本文は翻訳対象外です。");
  }
  if (hasEmbeddedMedia) {
    notes.push("埋め込み音声・動画の字幕本文は取得できなかったため、音声部分は翻訳対象外です。");
  }
  if (truncated) {
    notes.push("取得本文が非常に長いため、先頭16,000文字を再構成対象にしました。対象外部分は要約できていません。");
  }
  if (repaired) {
    notes.push("日本語再構成結果の一部が途中で終了したため、不足した節は未取得であることを明示しています。");
  }
  return `## 翻訳・要約できなかった箇所

${notes.map((note) => `- ${note}`).join("\n")}`;
}

// 1レッスン分の本文（h2見出し）。講座ページへ載せるときに1段下げる。
function lessonSection(lesson, body, truncated, repaired = false) {
  return repairDetails(`${body}

${materialSection(lesson)}

${unavailableSection(lesson, truncated, repaired)}`);
}

// 既存の講座ページから、レッスンごとの本文を出典URLをキーに読み戻す。
// Ollamaでの再構成は時間がかかるため、生成済みの内容は再利用する。
function parseExistingPage(content) {
  const sections = new Map();
  const blocks = content.split(/^<a id="lesson-\d+"[^>]*><\/a>\s*$/m).slice(1);

  for (const block of blocks) {
    const url = (block.match(/^> .*出典: \[Anthropic Academy]\(([^)]+)\)/m) || [])[1];
    if (!url) continue;
    const lines = block.split("\n");
    // 「## N. タイトル」と引用メタ行を飛ばした残りが本文。
    let start = lines.findIndex((line) => line.startsWith("## "));
    if (start < 0) continue;
    start += 1;
    while (start < lines.length && (lines[start].trim() === "" || lines[start].startsWith("> "))) {
      start += 1;
    }
    let end = lines.findIndex((line) => line.startsWith("[↑ 目次へ戻る]"));
    if (end < 0) end = lines.length;
    const body = lines.slice(start, end).join("\n").trim();
    if (body) sections.set(url, promoteHeadings(body));
  }

  return sections;
}

async function readExistingPage(course) {
  try {
    return await fs.readFile(path.join(OUTPUT, course.slug, "README.md"), "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return "";
  }
}

// 講座の全レッスンを1ページへまとめて書き出す。
async function writeCoursePage(course, stats, sections) {
  const chapters = new Map();
  for (const lesson of course.lessons) {
    const chapter = lesson.chapter || "章情報なし";
    if (!chapters.has(chapter)) chapters.set(chapter, []);
    chapters.get(chapter).push(lesson);
  }

  const lines = [];
  lines.push(`# ${translatedCourseTitle(course)}`);
  lines.push("");
  lines.push("[← 全講座一覧](../README.md)");
  lines.push("");
  lines.push(`> 原題: \`${cleanInline(course.title)}\``);
  lines.push("");
  lines.push(
    `Anthropic Academy「${translatedCourseTitle(course)}」を、取得できた原文の意味を保ちながら日本語の学習教材として再構成したものです。これはAnthropic公式の日本語訳ではありません。`,
  );
  lines.push("");
  lines.push("**全レッスンをこの1ページにまとめています。** 上から順に読み進められます。");
  lines.push("");
  lines.push(`- レッスン数: ${course.lessons.length}`);
  lines.push(`- 日本語へ再構成したレッスン: ${stats.translated}`);
  lines.push(`- 取得本文が不足し、内容を明示できなかったレッスン: ${stats.unavailable}`);
  lines.push(`- 出典講座: [Anthropic Academy](https://anthropic.skilljar.com${course.base})`);
  lines.push(`- 取得日: ${catalog.capturedAt?.slice(0, 10) || "2026-07-30"}`);
  lines.push("");
  lines.push("## 目次");
  lines.push("");

  let chapterNumber = 0;
  for (const [chapter, lessons] of chapters) {
    chapterNumber += 1;
    lines.push(`**第${chapterNumber}章 ${bilingualTitle(TITLE_TRANSLATIONS.chapters[chapter], chapter)}**`);
    lines.push("");
    for (const lesson of lessons) {
      lines.push(
        `${lesson.index}. [${translatedLessonTitle(lesson)}](#${lessonAnchor(lesson.index)})`,
      );
    }
    lines.push("");
  }

  chapterNumber = 0;
  for (const [chapter, lessons] of chapters) {
    chapterNumber += 1;
    lines.push("---");
    lines.push("");
    lines.push(`# 第${chapterNumber}章 ${bilingualTitle(TITLE_TRANSLATIONS.chapters[chapter], chapter)}`);
    lines.push("");
    for (const lesson of lessons) {
      const anchor = lessonAnchor(lesson.index);
      // GitHubは id を書き換えることがあるため name も併記する。
      lines.push(`<a id="${anchor}" name="${anchor}"></a>`);
      lines.push("");
      lines.push(`## ${lesson.index}. ${translatedLessonTitle(lesson)}`);
      lines.push("");
      lines.push(
        `> 原題: \`${cleanInline(lesson.title)}\` ／ 出典: [Anthropic Academy](${lesson.url})`,
      );
      lines.push("");
      lines.push(demoteHeadings(sections.get(lesson.url) ?? ""));
      lines.push("");
      lines.push("[↑ 目次へ戻る](#目次)");
      lines.push("");
    }
  }

  const content = lines.join("\n").replace(/\n{4,}/g, "\n\n\n") + "\n";
  await fs.writeFile(path.join(OUTPUT, course.slug, "README.md"), content, "utf8");
}

const courseStats = [];
let processed = 0;
let translated = 0;
let unavailable = 0;
let failures = 0;

const totalLessonCount = catalog.courses.reduce(
  (sum, course) => sum + course.lessons.length,
  0,
);

for (const course of catalog.courses) {
  await fs.mkdir(path.join(OUTPUT, course.slug), { recursive: true });
  const stats = { translated: 0, unavailable: 0 };
  const existingSections = parseExistingPage(await readExistingPage(course));
  const sections = new Map();

  for (const lesson of course.lessons) {
    const text = cleanSourceText(lesson.text);
    let body;
    let truncated = false;
    let repaired = false;

    // 生成済みの本文があれば再利用する（Ollamaでの再構成をやり直さない）。
    const existing = existingSections.get(lesson.url);
    if (
      existing &&
      validBody(existing) &&
      !existing.includes("日本語再構成結果の一部が途中で終了") &&
      !existing.includes("日本語再構成処理に失敗しました")
    ) {
      sections.set(lesson.url, repairDetails(sanitizeMarkdownLinks(existing)));
      if (text.length > 300) {
        translated += 1;
        stats.translated += 1;
      } else {
        unavailable += 1;
        stats.unavailable += 1;
      }
      processed += 1;
      if (processed % 5 === 0) {
        console.log(
          `[${processed}/${totalLessonCount}] translated=${translated} unavailable=${unavailable} failures=${failures} (resume)`,
        );
      }
      continue;
    }

    if (text.length > 300) {
      try {
        const result = await translateLesson(lesson, text);
        body = result.body;
        truncated = result.truncated;
        repaired = result.repaired;
        translated += 1;
        stats.translated += 1;
      } catch (error) {
        failures += 1;
        unavailable += 1;
        stats.unavailable += 1;
        body = fallbackBody(
          lesson,
          `日本語再構成処理に失敗しました（${cleanInline(error.message)}）。原文を推測で補っていません。`,
        );
      }
    } else {
      unavailable += 1;
      stats.unavailable += 1;
      const reason = text
        ? "取得本文はタイトルや操作表示などの短い断片だけで、教材内容を正確に再構成できませんでした。"
        : "出典ページは2回取得を試みましたが、翻訳できる本文を取得できませんでした。";
      body = fallbackBody(lesson, reason);
    }

    sections.set(
      lesson.url,
      sanitizeMarkdownLinks(lessonSection(lesson, body, truncated, repaired)),
    );
    processed += 1;
    if (processed % 5 === 0 || processed === totalLessonCount) {
      console.log(
        `[${processed}/${totalLessonCount}] translated=${translated} unavailable=${unavailable} failures=${failures}`,
      );
    }
  }

  await writeCoursePage(course, stats, sections);
  courseStats.push({ ...stats, course });
}

const rows = courseStats
  .map(
    ({ course, translated: done, unavailable: missing }) => {
      return `| [${translatedCourseTitle(course)}](${course.slug}/README.md) | ${course.lessons.length} | ${done} | ${missing} |`;
    },
  )
  .join("\n");
const totalLessons = catalog.courses.reduce((sum, course) => sum + course.lessons.length, 0);
const index = `# Anthropic Academy 日本語教材：全講座一覧

Anthropic Academyで確認できた全講座を、GitHub上で参照しやすいMarkdown教材として再構成しています。原文の単純な丸写しではなく、取得できた内容を「概要」「重要ポイント」「詳しい解説」「コード例」「確認問題」に整理しました。

講座名をクリックすると、その講座の全レッスンが1ページにまとまったページが開きます。冒頭の目次から各レッスンへ飛べます。

> [!IMPORTANT]
> これはAnthropic公式の日本語訳ではありません。本文を取得できなかった動画・演習・クイズ等は推測で補わず、該当ページに明記しています。

- 講座数: ${catalog.courses.length}
- レッスン数: ${totalLessons}
- 本文を日本語へ再構成できたレッスン: ${translated}
- 取得本文が不足したレッスン: ${unavailable}
- 取得日: ${catalog.capturedAt?.slice(0, 10) || "2026-07-30"}

| 講座 | レッスン | 再構成済み | 本文不足 |
|---|---:|---:|---:|
${rows}

## 読み方

1. 上の表から講座を選びます。
2. 講座ページの冒頭にある章別目次から読みたいレッスンへ移動するか、そのまま下へ読み進めます。
3. 各レッスンの「翻訳・要約できなかった箇所」で、取得範囲を確認できます。

すべて標準Markdownで記述されているため、Webサーバーの起動は不要です。
`;
await fs.writeFile(path.join(OUTPUT, "README.md"), index, "utf8");

console.log(
  `DONE courses=${catalog.courses.length} lessons=${processed} translated=${translated} unavailable=${unavailable} failures=${failures}`,
);
