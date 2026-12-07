import type { Metadata } from "next"

import { Hud01 } from "@/components/blocks/hud-01"

export const metadata: Metadata = { title: "Game HUD" }

export default function Page() {
  return <Hud01 />
}
