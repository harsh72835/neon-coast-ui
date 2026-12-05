import { WaypointPin } from "@/components/ui/waypoint-pin"

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)

export default function WaypointPinDemo() {
  return (
    <div className="relative h-72 w-full max-w-2xl overflow-hidden rounded-lg border-2 border-input bg-muted [background-image:linear-gradient(var(--border)_2px,transparent_2px),linear-gradient(90deg,var(--border)_2px,transparent_2px)] [background-size:32px_32px]">
      <WaypointPin className="absolute left-[18%] top-[22%]" tone="waypoint" label="Marina" distance="320 m" pulse />
      <WaypointPin className="absolute left-[48%] top-[40%]" tone="objective" icon={ic("M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z")} label="Yacht" distance="1.2 km" />
      <WaypointPin className="absolute left-[74%] top-[18%]" tone="friendly" icon={ic("M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8")} size={28} />
      <WaypointPin className="absolute left-[30%] top-[58%]" tone="shop" icon={ic("M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0")} size={28} />
      <WaypointPin className="absolute left-[80%] top-[56%]" tone="danger" icon={ic("M12 8v5M12 17h.01")} label="Storm" size={30} />
    </div>
  )
}
