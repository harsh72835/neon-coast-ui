"use client"

import * as React from "react"

import { Slider } from "@/components/ui/slider"
import { Speedometer } from "@/components/ui/speedometer"

export default function SpeedometerDemo() {
  const [speed, setSpeed] = React.useState([118])
  const gear = speed[0] === 0 ? "N" : Math.min(6, Math.ceil(speed[0] / 34))
  return (
    <div className="grid justify-items-center gap-6">
      <Speedometer value={speed[0]} max={200} unit="MPH" gear={gear} />
      <Slider value={speed} onValueChange={setSpeed} max={200} className="w-64" aria-label="Speed" />
    </div>
  )
}
