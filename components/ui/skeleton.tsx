import * as React from "react"

import { cn } from "@/lib/utils"

/** Loading placeholder with a slow sunset shimmer. Respects reduced motion. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-md bg-muted",
        "after:absolute after:inset-0 after:-translate-x-full after:bg-[linear-gradient(100deg,transparent,color-mix(in_oklab,var(--sunset-pink)_22%,transparent),transparent)] after:animate-skeleton-sweep motion-reduce:after:hidden",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
