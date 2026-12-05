import { GlitchText } from "@/components/ui/glitch-text"

export default function GlitchTextDemo() {
  return (
    <div className="grid justify-items-center gap-4">
      <GlitchText as="h2" text="Game over" className="text-8xl" />
      <GlitchText text="Mission failed" animate={false} className="text-3xl text-muted-foreground" />
    </div>
  )
}
