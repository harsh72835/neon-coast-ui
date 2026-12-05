import type { Metadata } from "next"

import { GameMenu01 } from "@/components/blocks/game-menu-01"

export const metadata: Metadata = { title: "Main menu" }

export default function Page() {
  return <GameMenu01 />
}
