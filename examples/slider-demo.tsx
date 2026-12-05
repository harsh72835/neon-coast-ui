import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  return (
    <div className="grid w-full max-w-md gap-6">
      <div className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Music volume</span>
        <Slider defaultValue={[70]} aria-label="Music volume" />
      </div>
      <div className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Price range</span>
        <Slider defaultValue={[20, 80]} aria-label="Price range" />
      </div>
    </div>
  )
}
