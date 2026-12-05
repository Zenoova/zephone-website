import { readFile } from "node:fs/promises";
import path from "node:path";

/** A Markdown document of the `content` folder (the legal pages, the support page), read once at build time. */
export async function readContent(name: string): Promise<string> {
  return readFile(path.join(process.cwd(), "content", `${name}.md`), "utf8");
}
