"use client"

import { Button } from "@/components/ui/button"
import { notify, toast } from "@/components/ui/sonner"

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="sunset"
        onClick={() => notify({ tone: "reward", title: "Job paid", description: "+$12,500 sent to your account." })}
      >
        Get paid
      </Button>
      <Button
        variant="neon"
        onClick={() =>
          notify({
            tone: "info",
            title: "New message",
            description: "Rosa: Boat leaves at sunset.",
            action: { label: "Reply", onClick: () => toast("Reply sent") },
          })
        }
      >
        New message
      </Button>
      <Button variant="outline" onClick={() => toast("Plain toast", { description: "Uses the theme colors too." })}>
        Plain toast
      </Button>
    </div>
  )
}
