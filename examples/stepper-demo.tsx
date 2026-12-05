"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/ui/stepper"

const steps = [
  { title: "Account", description: "Email and password" },
  { title: "Crew", description: "Invite your team" },
  { title: "Plan", description: "Pick a tier" },
  { title: "Launch", description: "You’re live" },
]

export default function StepperDemo() {
  const [current, setCurrent] = React.useState(1)
  return (
    <div className="grid w-full max-w-2xl gap-8">
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <div className="flex justify-center gap-3">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Back</Button>
        <Button variant="sunset" disabled={current === steps.length} onClick={() => setCurrent((c) => c + 1)}>
          {current >= steps.length - 1 ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  )
}
