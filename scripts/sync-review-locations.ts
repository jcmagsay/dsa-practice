import { mkdir, rename } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { catalog, type CatalogItem } from "../solutions/catalog.ts";

const updated: CatalogItem[] = [];
for (const item of catalog) {
  const problemName = basename(dirname(item.file));
  const desiredRoot = item.reviewedTests ? "solutions" : "no-tests";
  const desiredDirectory = join(desiredRoot, item.difficulty, problemName);
  const currentDirectory = dirname(item.file);
  if (currentDirectory !== desiredDirectory) {
    await mkdir(dirname(desiredDirectory), { recursive: true });
    await rename(currentDirectory, desiredDirectory);
  }
  updated.push({ ...item, file: join(desiredDirectory, "solution.ts") });
}

const generated =
  `// Generated catalog. Do not edit by hand.\n` +
  `export interface CatalogItem { id: number; slug: string; title: string; difficulty: "easy" | "medium" | "hard"; file: string; reviewedTests: boolean; }\n` +
  `export const catalog: CatalogItem[] = ${JSON.stringify(updated, null, 2)};\n`;
await Bun.write("solutions/catalog.ts", generated);
console.log(
  `Synchronized ${updated.length} problem locations with review status.`,
);
