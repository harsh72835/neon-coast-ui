"use client"

import * as React from "react"

import { Combobox } from "@/components/ui/combobox"
import { Label } from "@/components/ui/label"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "react-router", label: "React Router" },
  { value: "astro", label: "Astro" },
  { value: "tanstack", label: "TanStack Start" },
]

export default function ComboboxDemo() {
  const [value, setValue] = React.useState("")
  return (
    <div className="grid gap-2">
      <Label>Framework</Label>
      <Combobox
        options={frameworks}
        value={value}
        onValueChange={setValue}
        placeholder="Select a framework"
        searchPlaceholder="Search frameworks…"
        aria-label="Framework"
      />
    </div>
  )
}
