"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  variant = "default",
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root> & {
  /** default: hairline · sunset: gradient bar · dashed: dashed hairline */
  variant?: "default" | "sunset" | "dashed"
}) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
        variant === "default" && "bg-border data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px",
        variant === "sunset" && "rounded-full bg-sunset data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1",
        variant === "dashed" &&
          "border-border data-[orientation=horizontal]:h-0 data-[orientation=horizontal]:border-t-2 data-[orientation=horizontal]:border-dashed data-[orientation=vertical]:w-0 data-[orientation=vertical]:border-l-2 data-[orientation=vertical]:border-dashed",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
