import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { DocHeader } from "@/components/docs/doc-header"
import { Pager } from "@/components/docs/pager"
import { Step, Steps } from "@/components/docs/steps"
import { registryItemUrl } from "@/lib/site"

export const metadata: Metadata = { title: "Installation" }

const FONTS_IMPORT = `@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Yellowtail&display=swap");`

export default function InstallationPage() {
  return (
    <article>
      <DocHeader eyebrow="Getting started" title="Installation" description="Works with any React project that uses shadcn/ui and Tailwind CSS v4 — Next.js, Vite, Remix or Astro." />
      <div className="mt-10">
        <Steps>
          <Step title="Set up shadcn/ui">
            <p className="text-muted-foreground">Skip this if your project already has a components.json.</p>
            <CodeBlock lang="bash" code="npx shadcn@latest init" />
          </Step>
          <Step title="Add the Neon Coast theme">
            <p className="text-muted-foreground">
              Adds the colors (Night and Day), fonts, glow utilities and animations to your CSS. Run it on its own, before any component or block:
              only then does it replace the colors <code className="font-mono text-foreground">shadcn init</code> wrote. Pulled in as a dependency, it adds the
              Neon Coast extras but keeps your existing colors.
            </p>
            <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl("neon-coast")}`} />
          </Step>
          <Step title="Load the fonts">
            <p className="text-muted-foreground">
              The theme names Bebas Neue, Inter, JetBrains Mono and Yellowtail but doesn’t download them. Put this line at the very top of your global CSS
              (or load the same four with <code className="font-mono text-foreground">next/font</code>).
            </p>
            <CodeBlock lang="css" code={FONTS_IMPORT} />
          </Step>
          <Step title="Turn on Night mode">
            <p className="text-muted-foreground">Night is the intended default. Put the dark class on your html element.</p>
            <CodeBlock code={`<html lang="en" className="dark">`} />
          </Step>
          <Step title="Add components">
            <p className="text-muted-foreground">One at a time, or everything at once.</p>
            <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl("button")}`} />
            <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl("all")}`} />
          </Step>
          <Step title="Use them">
            <CodeBlock code={`import { Button } from "@/components/ui/button"\n\nexport default function Page() {\n  return <Button variant="sunset">Start job</Button>\n}`} />
          </Step>
        </Steps>
      </div>
      <Pager href="/docs/installation" />
    </article>
  )
}
