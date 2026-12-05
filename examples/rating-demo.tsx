"use client"

import * as React from "react"

import { Rating } from "@/components/ui/rating"

export default function RatingDemo() {
  const [value, setValue] = React.useState(3)
  return (
    <div className="grid justify-items-center gap-6 text-center">
      <div className="grid justify-items-center gap-2">
        <Rating value={value} onValueChange={setValue} size="lg" label="Rate this mission" />
        <p className="font-mono text-sm text-muted-foreground">{value ? `${value} / 5` : "Not rated"}</p>
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Rating value={4} readOnly size="sm" /> 4.0 · 1,284 reviews
      </div>
    </div>
  )
}
