import "server-only"
import { codeToHtml } from "shiki"

export async function highlight(code: string, lang: "tsx" | "bash" | "css" | "json" = "tsx") {
  return codeToHtml(code.trimEnd(), { lang, theme: "github-dark-default" })
}
