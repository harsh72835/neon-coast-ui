import * as React from "react"

import { cn } from "@/lib/utils"

/** Loading spinner: a sunset-gradient arc on a muted ring. */
function Spinner({
  className,
  label = "Loading",
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & { label?: string }) {
  const id = React.useId()
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label={label}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("size-5 animate-spin motion-reduce:animate-[spin_3s_linear_infinite]", className)}
      {...props}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--sunset-gold)" />
          <stop offset="50%" stopColor="var(--sunset-orange)" />
          <stop offset="100%" stopColor="var(--sunset-pink)" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9" stroke="var(--muted)" strokeWidth="3" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export { Spinner }
