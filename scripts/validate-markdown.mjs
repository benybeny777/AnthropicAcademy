import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const COURSES_DIR = path.join(ROOT, "courses");
const catalog = JSON.parse(
  await fs.readFile(path.join(ROOT, "sources", "catalog-2026-07-30.json"), "utf8"),
);
const titleTranslations = JSON.parse(
  await fs.readFile(path.join(COURSES_DIR, "title-translations.json"), "utf8"),
);
// 講座ページではレッスン見出しがh2、レッスン内の節見出しがh3になる。
const requiredHeadings = [
  "### 概要",
  "### 重要ポイント",
  "### 詳しい解説",
  "### コード例",
  "### 確認問題",
  "### 利用可能な素材",
  "### 翻訳・要約できなかった箇所",
];
const errors = [];

function bilingual(japanese, english) {
  return japanese === english ? english : `${japanese}（${english}）`;
}

function lessonAnchor(index) {
  return `lesson-${String(index).padStart(2, "0")}`;
}

async function exists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

// 講座ページをレッスン単位へ切り出す。見出しの重複を避けるためアンカーで分割する。
function splitLessons(content) {
  const sections = new Map();
  const parts = content.split(/^<a id="(lesson-\d+)"[^>]*><\/a>\s*$/m);
  for (let i = 1; i < parts.length; i += 2) {
    sections.set(parts[i], parts[i + 1] ?? "");
  }
  return sections;
}

const markdownFiles = [path.join(ROOT, "README.md"), path.join(COURSES_DIR, "README.md")];
const rootCourseIndexContent = await fs.readFile(
  path.join(COURSES_DIR, "README.md"),
  "utf8",
);
let lessonCount = 0;
let emptySourceCount = 0;

for (const course of catalog.courses) {
  const coursePage = path.join(COURSES_DIR, course.slug, "README.md");
  markdownFiles.push(coursePage);
  if (!(await exists(coursePage))) {
    errors.push(`講座ページがありません: ${course.slug}`);
    continue;
  }
  const relativePage = path.relative(ROOT, coursePage);
  const content = await fs.readFile(coursePage, "utf8");
  const courseHeading = content.split(/\r?\n/, 1)[0] || "";
  if (
    !courseHeading.startsWith("# ") ||
    !courseHeading.includes(course.title) ||
    !/[ぁ-んァ-ヶ一-龠々ー]/u.test(courseHeading)
  ) {
    errors.push(`${relativePage}: 講座H1が日英併記ではありません`);
  }

  const escapedSlug = course.slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rootCourseLink = rootCourseIndexContent.match(
    new RegExp(`\\| \\[([^\\]]+)]\\(${escapedSlug}/README\\.md\\) \\|`),
  );
  if (
    !rootCourseLink ||
    !rootCourseLink[1].includes(course.title) ||
    !/[ぁ-んァ-ヶ一-龠々ー]/u.test(rootCourseLink[1])
  ) {
    errors.push(`courses/README.md: ${course.title} の講座名が日英併記ではありません`);
  }

  // 分割ファイルへ戻っていないか。
  if (await exists(path.join(COURSES_DIR, course.slug, "lessons"))) {
    errors.push(`${course.slug}: lessons/ が残っています（1講座＝1ページ形式ではありません）`);
  }

  // <details> の開閉。1ページ形式では閉じ忘れが後続レッスンを巻き込む。
  const opened = (content.match(/<details>/g) || []).length;
  const closed = (content.match(/<\/details>/g) || []).length;
  if (opened !== closed) {
    errors.push(`${relativePage}: <details>が${opened}個、</details>が${closed}個で対応しません`);
  }

  const lessonSections = splitLessons(content);

  for (const lesson of course.lessons) {
    lessonCount += 1;
    const anchor = lessonAnchor(lesson.index);
    const section = lessonSections.get(anchor);
    if (section === undefined) {
      errors.push(`${relativePage}: レッスンのアンカーがありません ${anchor}`);
      continue;
    }

    const translatedTitle = titleTranslations.titles[lesson.title];
    const chapter = lesson.chapter || "章情報なし";
    const translatedChapter = titleTranslations.chapters[chapter];

    if (!translatedTitle) {
      errors.push(`${relativePage}: 日本語タイトル対応がありません ${lesson.title}`);
    } else {
      const expectedTitle = bilingual(translatedTitle, lesson.title);
      if (!section.includes(`## ${lesson.index}. ${expectedTitle}`)) {
        errors.push(`${relativePage}: レッスン見出しが日英併記ではありません ${anchor}`);
      }
      if (!content.includes(`[${expectedTitle}](#${anchor})`)) {
        errors.push(`${relativePage}: 目次リンクがありません ${anchor}`);
      }
    }

    if (!translatedChapter) {
      errors.push(`${relativePage}: 日本語章タイトル対応がありません ${chapter}`);
    } else {
      const expectedChapter = bilingual(translatedChapter, chapter);
      if (!new RegExp(`^# 第\\d+章 ${expectedChapter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "m").test(content)) {
        errors.push(`${relativePage}: 章見出しが日英併記ではありません ${expectedChapter}`);
      }
    }

    for (const heading of requiredHeadings) {
      if (!section.includes(heading)) {
        errors.push(`${relativePage}: 見出し不足 ${heading} (${anchor})`);
      }
    }

    if (!section.includes(`出典: [Anthropic Academy](${lesson.url})`)) {
      errors.push(`${relativePage}: 出典URLが一致しません ${anchor}`);
    }

    if (!section.includes("[↑ 目次へ戻る](#目次)")) {
      errors.push(`${relativePage}: 目次へ戻るリンクがありません ${anchor}`);
    }

    if (!lesson.text) {
      emptySourceCount += 1;
      const link = `[Anthropic Academyで元ページを確認する](${lesson.url})`;
      if (!section.includes(link)) {
        errors.push(`${relativePage}: 取得不能ページへのリンクがありません ${anchor}`);
      }
    }
  }
}

for (const file of markdownFiles) {
  if (!(await exists(file))) continue;
  const content = await fs.readFile(file, "utf8");
  const relative = path.relative(ROOT, file);

  if (/(?:�|窶|ﾂ|Ã|Â|譌･|縺)/u.test(content)) {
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
    if (!href || /^(?:https?:|mailto:)/i.test(href)) continue;
    if (href.startsWith("#")) {
      // ページ内リンク。アンカーか見出しが存在するか確認する。
      const fragment = href.slice(1);
      if (
        !content.includes(`id="${fragment}"`) &&
        !content.includes(`name="${fragment}"`) &&
        !new RegExp(`^#{1,6} ${fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(content)
      ) {
        errors.push(`${relative}: ページ内リンク先がありません ${href}`);
      }
      continue;
    }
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
