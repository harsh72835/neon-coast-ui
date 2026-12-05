import type { Metadata } from "next"

import { Settings01 } from "@/components/blocks/settings-01"

export const metadata: Metadata = { title: "Settings" }

export default function Page() {
  return <Settings01 />
}
