import type { Metadata } from "next"

import { Dashboard01 } from "@/components/blocks/dashboard-01"

export const metadata: Metadata = { title: "Dashboard" }

export default function Page() {
  return <Dashboard01 />
}
