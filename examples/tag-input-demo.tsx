"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { TagInput } from "@/components/ui/tag-input"

export default function TagInputDemo() {
  const [tags, setTags] = React.useState(["neon", "sunset", "hud"])
  return (
    <div className="grid w-full max-w-md gap-2">
      <Label htmlFor="tags">Tags</Label>
      <TagInput id="tags" value={tags} onValueChange={setTags} maxTags={8} placeholder="Type and press Enter…" />
      <p className="text-xs text-muted-foreground">Enter or comma adds a tag. Backspace removes the last one.</p>
    </div>
  )
}
