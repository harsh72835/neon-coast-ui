import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto grid max-w-xl flex-1 place-content-center gap-6 px-4 py-24 text-center">
      <p className="font-script text-5xl text-primary neon-text">Off the map</p>
      <h1 className="font-display text-7xl uppercase leading-none">Page not found</h1>
      <p className="text-muted-foreground">That road doesn’t go anywhere.</p>
      <div>
        <Button asChild variant="sunset"><Link href="/">Back home</Link></Button>
      </div>
    </main>
  )
}
