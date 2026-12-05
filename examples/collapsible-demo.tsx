import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleDemo() {
  return (
    <Collapsible className="grid w-80 gap-2">
      <div className="flex items-center justify-between">
        <span className="font-display text-lg uppercase tracking-[0.05em]">3 starred repos</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">Toggle</Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-input px-4 py-2 font-mono text-sm">neon-coast/ui</div>
      <CollapsibleContent className="grid gap-2">
        <div className="rounded-md border border-input px-4 py-2 font-mono text-sm">shadcn-ui/ui</div>
        <div className="rounded-md border border-input px-4 py-2 font-mono text-sm">radix-ui/primitives</div>
      </CollapsibleContent>
    </Collapsible>
  )
}
