import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href="#" className="text-sm font-semibold text-primary underline underline-offset-4">@neoncoast</a>
      </HoverCardTrigger>
      <HoverCardContent align="start" className="w-80">
        <div className="flex gap-4">
          <Avatar ring><AvatarFallback>NC</AvatarFallback></Avatar>
          <div className="grid gap-1">
            <div className="font-display text-lg uppercase tracking-[0.05em]">@neoncoast</div>
            <p className="text-sm text-muted-foreground">A neon-sunset theme and game-HUD components for shadcn/ui.</p>
            <span className="font-mono text-xs text-muted-foreground">Joined November 2026</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
