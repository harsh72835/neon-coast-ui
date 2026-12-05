import type { Metadata } from "next"

import { Pricing01 } from "@/components/blocks/pricing-01"

export const metadata: Metadata = { title: "Pricing" }

export default function Page() {
  return <Pricing01 />
}
