import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupDemo() {
  return (
    <div className="grid gap-4">
      <ToggleGroup type="single" defaultValue="week" aria-label="Range">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
        <ToggleGroupItem value="year">Year</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="multiple" variant="outline" size="sm" defaultValue={["web", "hud"]} aria-label="Filters">
        <ToggleGroupItem value="web">Web</ToggleGroupItem>
        <ToggleGroupItem value="hud">Game HUD</ToggleGroupItem>
        <ToggleGroupItem value="new">New only</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
