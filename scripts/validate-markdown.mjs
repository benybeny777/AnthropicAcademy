import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const COURSES_DIR = path.join(ROOT, "courses");
const catalog = JSON.parse(
  await fs.readFile(path.join(ROOT, "sources", "catalog-2026-07-30.json"), "utf8"),
);
const requiredHeadings = [
  "## 概要",
  "## 重要ポイント",
  "## 詳しい解説",
  "## コード例",
  "## 確認問題",
  "## 利用可能な素材",
  "## 翻訳・要約できなかった箇所",
];
const errors = [];

function slugify(value) {
  const slug = value
    .normalize("NFKD")
    .replace(/[^\x00-\x7F]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "lesson";
}

function lessonFilename(lesson) {
  return `${String(lesson.index).padStart(3, "0")}-${slugify(lesson.title)}.md`;
}

async function exists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

const markdownFiles = [path.join(ROOT, "README.md"), path.join(COURSES_DIR, "README.md")];
let lessonCount = 0;
let emptySourceCount = 0;

for (const course of catalog.courses) {
  const courseIndex = path.join(COURSES_DIR, course.slug, "README.md");
  markdownFiles.push(courseIndex);
  if (!(await exists(courseIndex))) errors.push(`講座目次がありません: ${course.slug}`);

  for (const lesson of course.lessons) {
    lessonCount += 1;
    const file = path.join(COURSES_DIR, course.slug, "lessons", lessonFilename(lesson));
    markdownFiles.push(file);
    if (!(await exists(file))) {
      errors.push(`レッスンがありません: ${path.relative(ROOT, file)}`);
      continue;
    }
    const content = await fs.readFile(file, "utf8");
    for (const heading of requiredHeadings) {
      if (!content.includes(heading)) {
        errors.push(`${path.relative(ROOT, file)}: 見出し不足 ${heading}`);
      }
    }
    if (!content.includes(`> 出典: [Anthropic Academy](${lesson.url})`)) {
      errors.push(`${path.relative(ROOT, file)}: 出典URLが一致しません`);
    }
    if (
      !content.includes(
        "> ローカル出典: `sources/catalog-2026-07-30.json`（Git管理対象外の作業用ファイル）",
      )
    ) {
      errors.push(`${path.relative(ROOT, file)}: ローカル出典ファイル名がありません`);
    }
    if (!lesson.text) {
      emptySourceCount += 1;
      const link = `[Anthropic Academyで元ページを確認する](${lesson.url})`;
      if (!content.includes(link)) {
        errors.push(`${path.relative(ROOT, file)}: 取得不能ページへのリンクがありません`);
      }
    }
  }
}

for (const file of markdownFiles) {
  if (!(await exists(file))) continue;
  const content = await fs.readFile(file, "utf8");
  const relative = path.relative(ROOT, file);

  if (/(?:�|窶|ﾂ|Ã|Â|譌･|縺)/u.test(content)) {
    errors.push(`${relative}: 文字化けの疑いがあります`);
  }
  if (
    /[\w.+-]+@gmail\.com|(?:password|passwd|pass)\s*[:=]\s*\S+|signature=|access_token|authorization:\s*bearer|cookie:/i.test(
      content,
    )
  ) {
    errors.push(`${relative}: 認証情報または署名付きURLの疑いがあります`);
  }

  const linkPattern = /\[[^\]]*]\(([^)]+)\)/g;
  for (const match of content.matchAll(linkPattern)) {
    const href = match[1].trim().replace(/^<|>$/g, "");
    if (!href || /^(?:https?:|mailto:|#)/i.test(href)) continue;
    const targetPart = decodeURIComponent(href.split("#")[0].split("?")[0]);
    const target = path.resolve(path.dirname(file), targetPart);
    if (!(await exists(target))) {
      errors.push(`${relative}: リンク切れ ${href}`);
    }
  }
}

const expectedLessons = catalog.courses.reduce(
  (sum, course) => sum + course.lessons.length,
  0,
);
if (lessonCount !== expectedLessons) {
  errors.push(`カタログ件数不一致: expected=${expectedLessons} actual=${lessonCount}`);
}

console.log(`courses=${catalog.courses.length}`);
console.log(`lessons=${lessonCount}`);
console.log(`empty_source_pages=${emptySourceCount}`);
console.log(`markdown_files_checked=${markdownFiles.length}`);
console.log(`errors=${errors.length}`);

if (errors.length) {
  for (const error of errors) console.error(`ERROR: ${error}`);
  process.exitCode = 1;
} else {
  console.log("VALIDATION PASSED");
}
