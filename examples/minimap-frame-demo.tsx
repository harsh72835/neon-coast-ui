"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { MinimapFrame } from "@/components/ui/minimap-frame"

export default function MinimapFrameDemo() {
  const [heading, setHeading] = React.useState(0)
  return (
    <div className="flex flex-wrap items-center gap-10">
      <MinimapFrame heading={heading} />
      <MinimapFrame heading={heading} shape="square" size="sm" />
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setHeading((h) => h - 45)}>Turn left</Button>
        <Button variant="outline" size="sm" onClick={() => setHeading((h) => h + 45)}>Turn right</Button>
      </div>
    </div>
  )
}
