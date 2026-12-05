import "server-only"
import fs from "node:fs/promises"
import path from "node:path"

/** Reads a file from the repo at build time (component sources, example sources). */
export async function readSource(file: string) {
  return fs.readFile(path.join(process.cwd(), file), "utf8")
}
