import { HeatMeter } from "@/components/ui/heat-meter"

export default function HeatMeterDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <HeatMeter level={0} />
      <HeatMeter level={2} />
      <HeatMeter level={4} pulsing />
    </div>
  )
}
