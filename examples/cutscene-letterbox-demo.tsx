"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { CutsceneLetterbox } from "@/components/ui/cutscene-letterbox"

export default function CutsceneLetterboxDemo() {
  const [on, setOn] = React.useState(true)
  return (
    <div className="grid w-full max-w-2xl gap-4">
      <CutsceneLetterbox active={on} caption="Chapter 2 — Marina Lights" skipHint="Hold Esc to skip" className="aspect-video rounded-lg border-2 border-input">
        <div className="absolute inset-0 bg-dusk" />
        <div className="absolute bottom-[28%] left-1/2 aspect-[2/1] w-1/2 -translate-x-1/2 rounded-t-full bg-sunset opacity-80" />
      </CutsceneLetterbox>
      <Button variant="outline" className="justify-self-center" onClick={() => setOn((v) => !v)}>
        {on ? "End cutscene" : "Play cutscene"}
      </Button>
    </div>
  )
}
