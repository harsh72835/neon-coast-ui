import type { Metadata } from "next"

import { Signup01 } from "@/components/blocks/signup-01"

export const metadata: Metadata = { title: "Sign up" }

export default function Page() {
  return <Signup01 />
}
