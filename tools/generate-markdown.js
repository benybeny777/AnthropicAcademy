"use strict";

// lessons.js の教材データから docs/ 配下のMarkdownを生成します。
// 使い方: node tools/generate-markdown.js
// 教材データを更新したら再実行し、生成物をコミットしてください。

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DOCS_DIR = path.join(ROOT, "docs");

global.window = {};
require(path.join(ROOT, "lessons.js"));
const course = global.window.COURSE_DATA;

if (!course || !Array.isArray(course.lessons)) {
  throw new Error("lessons.js から COURSE_DATA を読み込めませんでした。");
}

// 日本語タイトルはURLで扱いにくいため、英語原題からASCIIのファイル名を作ります。
function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fileNameFor(lesson, index) {
  const number = String(index + 1).padStart(2, "0");
  const slug = slugify(lesson.originalTitle || lesson.title) || `lesson-${lesson.id}`;
  return `${number}-${slug}.md`;
}

// 見出しやリンクラベルに埋め込むテキストのMarkdown記号を無効化します。
function escapeInline(text) {
  return String(text).replace(/([\\`*_[\]<>|])/g, "\\$1");
}

// 本文中のコードブロックが閉じてしまわないように、必要な数のバッククォートで囲みます。
function fence(code) {
  const longest = (String(code).match(/`+/g) || []).reduce(
    (max, run) => Math.max(max, run.length),
    0
  );
  return "`".repeat(Math.max(3, longest + 1));
}

function codeBlock(code, language) {
  const bar = fence(code);
  return `${bar}${language || "text"}\n${String(code).replace(/\s+$/, "")}\n${bar}`;
}

function lessonMarkdown(lesson, index, lessons) {
  const lines = [];
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  lines.push(`# ${index + 1}. ${lesson.title}`);
  lines.push("");
  lines.push(`> 原題: ${lesson.originalTitle}`);
  lines.push("");
  lines.push(`- 章: ${lesson.chapter}`);
  lines.push(`- 目安時間: ${lesson.minutes}分`);
  lines.push(`- レッスンID: ${lesson.id}`);
  lines.push(`- 原文スナップショット: [\`${lesson.source}\`](../${lesson.source})`);
  lines.push("");

  if (lesson.overview) {
    lines.push("## 概要");
    lines.push("");
    lines.push(lesson.overview);
    lines.push("");
  }

  if (Array.isArray(lesson.points) && lesson.points.length) {
    lines.push("## 要点");
    lines.push("");
    lesson.points.forEach((point) => lines.push(`- ${point}`));
    lines.push("");
  }

  if (Array.isArray(lesson.details) && lesson.details.length) {
    lines.push("## 詳細");
    lines.push("");
    lesson.details.forEach((detail) => {
      lines.push(`### ${detail.heading}`);
      lines.push("");
      lines.push(detail.body);
      lines.push("");
    });
  }

  if (Array.isArray(lesson.code) && lesson.code.length) {
    lines.push("## プロンプト・コード例");
    lines.push("");
    lesson.code.forEach((block) => {
      if (block.label) {
        lines.push(`**${escapeInline(block.label)}**`);
        lines.push("");
      }
      lines.push(codeBlock(block.code, block.language));
      lines.push("");
    });
  }

  if (Array.isArray(lesson.questions) && lesson.questions.length) {
    lines.push("## 確認問題");
    lines.push("");
    // GitHubのMarkdownではdetailsが折りたためるため、答えを隠して自習できます。
    lesson.questions.forEach((item, questionIndex) => {
      lines.push(`${questionIndex + 1}. ${item.q}`);
      lines.push("");
      lines.push("   <details><summary>解答を表示</summary>");
      lines.push("");
      lines.push(`   ${item.a}`);
      lines.push("");
      lines.push("   </details>");
      lines.push("");
    });
  }

  if (lesson.unavailable) {
    lines.push("## 取得できなかった素材");
    lines.push("");
    lines.push(lesson.unavailable);
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  const nav = [];
  if (previous) {
    nav.push(`⬅️ 前: [${escapeInline(previous.title)}](${fileNameFor(previous, index - 1)})`);
  }
  nav.push("📚 [目次](README.md)");
  if (next) {
    nav.push(`➡️ 次: [${escapeInline(next.title)}](${fileNameFor(next, index + 1)})`);
  }
  lines.push(nav.join(" ・ "));
  lines.push("");

  return lines.join("\n");
}

function indexMarkdown(lessons) {
  const lines = [];
  const totalMinutes = lessons.reduce((sum, lesson) => sum + (lesson.minutes || 0), 0);

  lines.push(`# ${course.title} — 目次`);
  lines.push("");
  lines.push(course.description);
  lines.push("");
  lines.push(`- 原講座: ${course.originalTitle}`);
  lines.push(`- レッスン数: ${lessons.length}件`);
  lines.push(`- 合計目安時間: 約${totalMinutes}分`);
  lines.push(`- 原教材取得日: ${course.capturedAt}`);
  lines.push("");
  lines.push(course.sourceNote);
  lines.push("");
  lines.push(
    "このMarkdownは `lessons.js` の教材データから `tools/generate-markdown.js` で生成しています。直接編集せず、`lessons.js` を更新して再生成してください。"
  );
  lines.push("");

  // 章ごとの見出しで、講座内の並び順を保ったまま一覧にします。
  let currentChapter = null;
  let chapterNumber = 0;
  lessons.forEach((lesson, index) => {
    if (lesson.chapter !== currentChapter) {
      currentChapter = lesson.chapter;
      chapterNumber += 1;
      lines.push(`## 第${chapterNumber}章 ${currentChapter}`);
      lines.push("");
    }
    const link = `[${escapeInline(lesson.title)}](${fileNameFor(lesson, index)})`;
    lines.push(
      `${index + 1}. ${link} — ${lesson.minutes}分（原題: ${escapeInline(lesson.originalTitle)}）`
    );
    if (index === lessons.length - 1 || lessons[index + 1].chapter !== currentChapter) {
      lines.push("");
    }
  });

  return lines.join("\n");
}

const lessons = course.lessons;
fs.mkdirSync(DOCS_DIR, { recursive: true });

const written = new Set(["README.md"]);
fs.writeFileSync(path.join(DOCS_DIR, "README.md"), indexMarkdown(lessons), "utf8");

lessons.forEach((lesson, index) => {
  const name = fileNameFor(lesson, index);
  if (written.has(name)) {
    throw new Error(`ファイル名が重複しました: ${name}`);
  }
  written.add(name);
  fs.writeFileSync(path.join(DOCS_DIR, name), lessonMarkdown(lesson, index, lessons), "utf8");
});

// 過去の生成物が残らないように、今回生成しなかった .md を削除します。
fs.readdirSync(DOCS_DIR)
  .filter((name) => name.endsWith(".md") && !written.has(name))
  .forEach((name) => fs.unlinkSync(path.join(DOCS_DIR, name)));

console.log(`docs/ に ${written.size} 件のMarkdownを生成しました。`);
