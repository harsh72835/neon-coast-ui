import type { Metadata } from "next"

import { Landing01 } from "@/components/blocks/landing-01"

export const metadata: Metadata = { title: "Night Crew" }

export default function Page() {
  return <Landing01 />
}
