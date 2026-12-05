"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { PauseMenu } from "@/components/ui/pause-menu"

export default function PauseMenuDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="neon" onClick={() => setOpen(true)}>Pause game</Button>
      <PauseMenu
        open={open}
        onOpenChange={setOpen}
        items={[
          { label: "Resume", hint: "Esc", onSelect: () => setOpen(false) },
          { label: "Map", hint: "M" },
          { label: "Settings" },
          { label: "Save game", hint: "2 min ago" },
          { label: "Quit to menu", destructive: true },
        ]}
      />
    </>
  )
}
