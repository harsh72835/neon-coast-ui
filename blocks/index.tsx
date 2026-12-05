// Maps a block slug to its page, for the full-screen previews at /view/<slug>.
// Each block's source is blocks/<slug>/page.tsx + components/blocks/<slug>.tsx.
import type * as React from "react"

import Dashboard01 from "./dashboard-01/page"
import GameMenu01 from "./game-menu-01/page"
import Landing01 from "./landing-01/page"
import Login01 from "./login-01/page"
import Pricing01 from "./pricing-01/page"
import Settings01 from "./settings-01/page"
import Signup01 from "./signup-01/page"

export const blockPages: Record<string, () => React.ReactNode> = {
  "dashboard-01": Dashboard01,
  "settings-01": Settings01,
  "login-01": Login01,
  "signup-01": Signup01,
  "landing-01": Landing01,
  "pricing-01": Pricing01,
  "game-menu-01": GameMenu01,
}
