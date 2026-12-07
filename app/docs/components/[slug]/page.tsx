import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CodeBlock } from "@/components/docs/code-block"
import { ComponentPreview } from "@/components/docs/component-preview"
import { DocHeader, H2 } from "@/components/docs/doc-header"
import { InstallTabs } from "@/components/docs/install-tabs"
import { Pager } from "@/components/docs/pager"
import { Step, Steps } from "@/components/docs/steps"
import { Badge } from "@/components/ui/badge"
import { components, getComponent } from "@/lib/docs"
import { registryItemUrl, social } from "@/lib/site"
import { readSource } from "@/lib/source"

export const dynamicParams = false

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getComponent((await params).slug)
  return c ? { title: c.name, description: c.description, ...social(c.name, c.description) } : {}
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getComponent((await params).slug)
  if (!c) notFound()
  const sources = await Promise.all(c.files.map(async (f) => ({ file: f, code: await readSource(f) })))
  const href = `/docs/components/${c.slug}`
  return (
    <article>
      <DocHeader eyebrow={c.group} title={c.name} description={c.description}>
        <div className="flex flex-wrap gap-2">
          {c.isNew && <Badge>New</Badge>}
          {c.dependencies.map((d) => (
            <Badge key={d} variant="outline" className="font-mono normal-case tracking-normal">{d}</Badge>
          ))}
        </div>
      </DocHeader>

      <div className="mt-8">
        <ComponentPreview slug={c.slug} />
      </div>

      <H2 id="installation">Installation</H2>
      <div className="mt-4">
        <InstallTabs
          cli={
            <div className="grid gap-3">
              <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl(c.slug)}`} />
              <p className="text-sm text-muted-foreground">
                First time? Add the theme on its own before this —{" "}
                <a href="/docs/installation" className="text-primary underline-offset-4 hover:underline">see Installation</a>.
              </p>
            </div>
          }
          manual={
            <Steps>
              {c.dependencies.length > 0 && (
                <Step title="Install the dependencies">
                  <CodeBlock lang="bash" code={`npm install ${c.dependencies.join(" ")}`} />
                </Step>
              )}
              {c.registryDependencies.length > 0 && (
                <Step title="Add the components it uses">
                  <p className="text-sm text-muted-foreground">{c.registryDependencies.join(", ")}</p>
                </Step>
              )}
              <Step title="Copy the source into your project">
                {sources.map((s) => (
                  <CodeBlock key={s.file} code={s.code} title={s.file} />
                ))}
              </Step>
              <Step title="Update the import paths to match your project" >
                <p className="text-sm text-muted-foreground">The code imports from @/components/ui and @/lib/utils.</p>
              </Step>
            </Steps>
          }
        />
      </div>

      <H2 id="usage">Usage</H2>
      <CodeBlock className="mt-4" code={c.usage} />

      {c.props.length > 0 && (
        <>
          <H2 id="props">Props</H2>
          <div className="mt-4 overflow-x-auto rounded-lg border-2 border-border">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  {["Prop", "Type", "Default", "Description"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-2.5 font-display text-base font-normal uppercase tracking-[0.06em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.props.map((p) => (
                  <tr key={p.name + p.description} className="border-t border-border align-top">
                    <td className="px-4 py-3 font-mono text-primary">{p.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-secondary">{p.type}</td>
                    <td className="px-4 py-3 font-mono text-xs">{p.default}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      <Pager href={href} />
    </article>
  )
}
