import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <div>
        <div className="font-display text-xl uppercase tracking-[0.05em]">Neon Coast</div>
        <p className="text-sm text-muted-foreground">A neon-sunset theme for shadcn/ui.</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-sm">
        Docs <Separator orientation="vertical" /> Components <Separator orientation="vertical" /> Theming
      </div>
      <Separator variant="sunset" />
      <Separator variant="dashed" />
    </div>
  )
}
