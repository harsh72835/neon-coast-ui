import { StatSheet } from "@/components/ui/stat-sheet"

export default function StatSheetDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-5 md:grid-cols-2">
      <StatSheet
        title="Rosa · Driver"
        stats={[
          { label: "Driving", value: 90, tone: "primary" },
          { label: "Stamina", value: 60, tone: "health", delta: 20 },
          { label: "Stealth", value: 40, tone: "secondary" },
          { label: "Charm", value: 80, tone: "accent", display: "Pro" },
        ]}
      />
      <StatSheet
        title="Palm Coupe"
        segments={8}
        stats={[
          { label: "Speed", value: 7, max: 8 },
          { label: "Grip", value: 5, max: 8, tone: "secondary", delta: -2 },
          { label: "Armor", value: 3, max: 8, tone: "armor" },
        ]}
      />
    </div>
  )
}
