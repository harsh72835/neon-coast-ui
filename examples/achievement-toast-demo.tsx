"use client"

import { AchievementToast } from "@/components/ui/achievement-toast"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function AchievementToastDemo() {
  return (
    <div className="grid justify-items-center gap-4">
      <AchievementToast title="Sunset Chaser" description="Watch the sunset from every beach." points={50} rarity="legendary" />
      <AchievementToast title="Night Owl" description="Drive 100 miles after midnight." rarity="rare" progress={{ value: 64, max: 100 }} />
      <Button variant="sunset" onClick={() => toast.custom(() => <AchievementToast title="First Paycheck" description="Finish your first job." points={10} rarity="common" />)}>
        Unlock one
      </Button>
    </div>
  )
}
