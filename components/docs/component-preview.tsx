import { readSource } from "@/lib/source"
import { CodeBlock } from "@/components/docs/code-block"
import { PreviewTabs } from "@/components/docs/preview-tabs"
import { Example } from "@/examples"

export async function ComponentPreview({ slug }: { slug: string }) {
  const file = `examples/${slug}-demo.tsx`
  const source = await readSource(file)
  return (
    <PreviewTabs
      preview={<Example slug={slug} />}
      code={<CodeBlock code={source} title={file} />}
    />
  )
}
