import type { Metadata } from "next"

import { Dashboard02 } from "@/components/blocks/dashboard-02"

export const metadata: Metadata = { title: "Operations" }

export default function Page() {
  return <Dashboard02 />
}
