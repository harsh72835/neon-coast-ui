"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { DialogueSubtitles } from "@/components/ui/dialogue-subtitles"

const lines = [
  { speaker: "Rosa", color: "var(--primary)", text: "You’re late. The yacht leaves the marina at sunset." },
  { speaker: "Dev", color: "var(--secondary)", text: "Traffic on Seawall Road. Relax — we’ve got twenty minutes." },
  { speaker: "Rosa", color: "var(--primary)", text: "Then drive like you mean it." },
]

export default function DialogueSubtitlesDemo() {
  const [i, setI] = React.useState(0)
  const l = lines[i]
  return (
    <div className="grid w-full max-w-2xl gap-6">
      <div className="grid h-48 items-end rounded-lg border-2 border-input bg-dusk p-4">
        <DialogueSubtitles key={i} speaker={l.speaker} speakerColor={l.color} line={l.text} continueHint="Space" />
      </div>
      <Button variant="outline" className="justify-self-center" onClick={() => setI((n) => (n + 1) % lines.length)}>
        Next line
      </Button>
    </div>
  )
}
