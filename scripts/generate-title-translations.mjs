import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const catalog = JSON.parse(
  await fs.readFile(path.join(ROOT, "sources", "catalog-2026-07-30.json"), "utf8"),
);
const outputFile = path.join(ROOT, "courses", "title-translations.json");
const endpoint = "http://127.0.0.1:11434/api/generate";
const model = "gemma4:e2b";
const batchSize = 25;

let output = {
  generatedAt: "2026-07-30",
  format: "Japanese title with English original retained at render time",
  titles: {},
  chapters: {
    章情報なし: "章情報なし",
  },
};

try {
  const existing = JSON.parse(await fs.readFile(outputFile, "utf8"));
  output = {
    ...output,
    ...existing,
    titles: existing.titles ?? {},
    chapters: { 章情報なし: "章情報なし", ...(existing.chapters ?? {}) },
  };
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const uniqueTitles = [
  ...new Set(catalog.courses.flatMap((course) => course.lessons.map((lesson) => lesson.title))),
].sort((a, b) => a.localeCompare(b, "en"));
const uniqueChapters = [
  ...new Set(
    catalog.courses.flatMap((course) =>
      course.lessons.map((lesson) => lesson.chapter || "章情報なし"),
    ),
  ),
].sort((a, b) => a.localeCompare(b, "en"));

const pending = [
  ...uniqueTitles
    .filter((text) => !output.titles[text])
    .map((text) => ({ kind: "title", text })),
  ...uniqueChapters
    .filter((text) => !output.chapters[text])
    .map((text) => ({ kind: "chapter", text })),
];

function cleanTranslation(value) {
  return String(value ?? "")
    .replace(/^[「『]|[」』]$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function translateBatch(batch) {
  const input = batch.map((item, id) => ({ id, kind: item.kind, text: item.text }));
  const prompt = `Anthropic Academyの講座目次に使う英語タイトルを、簡潔で自然な日本語へ翻訳してください。

厳守事項:
- 入力にある事実だけを使い、説明や情報を追加しない
- Claude、Claude Code、Claude Cowork、API、MCP、RAG、JSON、GitHub、Amazon Bedrock、Google Cloud、Vertex AI、M365などの製品名・API名・略語は英語のまま残す
- command、flag、file名は翻訳しない
- "101" は「入門」としてよい
- titleはレッスン名、chapterは章見出しとして自然な短い日本語にする
- 日本語訳だけをjaへ入れる。英語原文は別途表示するためjaへ括弧書きで繰り返さない
- 入力と同じidを全件、一度ずつ返す

入力:
${JSON.stringify(input)}`;

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          think: false,
          format: {
            type: "object",
            properties: {
              items: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "integer" },
                    ja: { type: "string" },
                  },
                  required: ["id", "ja"],
                },
              },
            },
            required: ["items"],
          },
          options: {
            temperature: 0.1,
            num_ctx: 8192,
            num_predict: 1200,
          },
        }),
      });
      if (!response.ok) throw new Error(`Ollama HTTP ${response.status}`);
      const result = await response.json();
      const parsed = JSON.parse(result.response);
      const byId = new Map(
        (parsed.items ?? []).map((item) => [item.id, cleanTranslation(item.ja)]),
      );
      if (
        byId.size !== batch.length ||
        batch.some((_item, id) => !byId.get(id))
      ) {
        throw new Error(`応答件数不一致: expected=${batch.length} actual=${byId.size}`);
      }
      return batch.map((item, id) => ({ ...item, ja: byId.get(id) }));
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
  throw lastError;
}

console.log(
  `unique_titles=${uniqueTitles.length} unique_chapters=${uniqueChapters.length} pending=${pending.length}`,
);

for (let offset = 0; offset < pending.length; offset += batchSize) {
  const batch = pending.slice(offset, offset + batchSize);
  const translated = await translateBatch(batch);
  for (const item of translated) {
    const target = item.kind === "title" ? output.titles : output.chapters;
    target[item.text] = item.ja;
  }
  await fs.writeFile(outputFile, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log(`translated=${Math.min(offset + batch.length, pending.length)}/${pending.length}`);
}

console.log(
  `DONE titles=${Object.keys(output.titles).length} chapters=${Object.keys(output.chapters).length}`,
);
