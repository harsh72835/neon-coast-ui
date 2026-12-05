import { ScrollArea } from "@/components/ui/scroll-area"

const releases = Array.from({ length: 30 }, (_, i) => `v1.${29 - i}.0`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-56 rounded-lg border border-input">
      <div className="p-4">
        <div className="mb-3 font-display text-lg uppercase tracking-[0.05em]">Releases</div>
        {releases.map((r) => (
          <div key={r} className="border-b border-border py-2 font-mono text-sm last:border-0">{r}</div>
        ))}
      </div>
    </ScrollArea>
  )
}
