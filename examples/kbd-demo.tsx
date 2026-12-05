import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
      <span>Search with <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></span>
      <span>Pause with <Kbd>Esc</Kbd></span>
      <KbdGroup><Kbd>Ctrl</Kbd>+<Kbd>Shift</Kbd>+<Kbd>P</Kbd></KbdGroup>
    </div>
  )
}
