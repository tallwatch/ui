import { readFileSync } from "node:fs";
import path from "node:path";

export const readContentFile = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");
export const readContent = (slug: string) => readContentFile(`content/${slug}.mdx`);
