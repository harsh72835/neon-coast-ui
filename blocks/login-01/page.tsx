import type { Metadata } from "next"

import { Login01 } from "@/components/blocks/login-01"

export const metadata: Metadata = { title: "Sign in" }

export default function Page() {
  return <Login01 />
}
