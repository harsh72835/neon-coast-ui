import type { Metadata } from "next"

import { Login02 } from "@/components/blocks/login-02"

export const metadata: Metadata = { title: "Sign in" }

export default function Page() {
  return <Login02 />
}
