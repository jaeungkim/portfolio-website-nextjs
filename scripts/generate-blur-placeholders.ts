import fs from "fs/promises";
import path from "path";
import { getPlaiceholder } from "plaiceholder";
import {
  extractImageUrls,
  POSTS_DIR,
  listPostSlugs,
  readPostSource,
} from "@/app/[lang]/(main)/blog/_lib/post-files";
import type { Placeholder } from "@/app/[lang]/(main)/blog/_lib/placeholders";

const PLACEHOLDERS_FILE = path.join(
  POSTS_DIR,
  "..",
  "_data",
  "placeholders.json",
);

async function createPlaceholder(url: string): Promise<Placeholder> {
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const { base64, metadata } = await getPlaiceholder(
    Buffer.from(await res.arrayBuffer()),
    { size: 10 },
  );
  return {
    blurDataURL: base64,
    width: metadata.width,
    height: metadata.height,
  };
}

async function generatePlaceholders() {
  const cache: Record<string, Placeholder> = await fs
    .readFile(PLACEHOLDERS_FILE, "utf-8")
    .then(JSON.parse)
    .catch(() => ({}));

  const urls = new Set<string>();
  for (const slug of await listPostSlugs()) {
    extractImageUrls(await readPostSource(slug)).forEach((url) =>
      urls.add(url),
    );
  }

  for (const url of urls) {
    if (cache[url]) continue;
    try {
      cache[url] = await createPlaceholder(url);
      console.log(`생성: ${url}`);
    } catch (error) {
      console.error(`실패: ${url}`, error);
      process.exitCode = 1;
    }
  }

  const used = Object.fromEntries(
    Object.entries(cache).filter(([url]) => urls.has(url)),
  );
  await fs.writeFile(PLACEHOLDERS_FILE, JSON.stringify(used, null, 2));
  console.log(`플레이스홀더 ${urls.size}개 확인 완료`);
}

generatePlaceholders();
