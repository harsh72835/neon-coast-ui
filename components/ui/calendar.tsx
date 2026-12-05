"use client"

import * as React from "react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/** Month calendar on react-day-picker v9: display-face month, mono days, pink selected days, teal "today" ring. */
function Calendar({ className, classNames, showOutsideDays = true, ...props }: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("relative w-fit rounded-lg border-sunset p-3 text-card-foreground", className)}
      classNames={{
        root: "relative",
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "flex flex-col gap-3",
        month_caption: "flex h-9 items-center justify-center",
        caption_label: "font-display text-xl uppercase leading-none tracking-[0.06em]",
        nav: "absolute inset-x-0 top-0 z-10 flex items-center justify-between",
        button_previous: cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9"),
        button_next: cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9"),
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "w-10 font-display text-sm font-normal uppercase tracking-[0.06em] text-secondary",
        week: "mt-1 flex w-full",
        day: "relative size-10 p-0 text-center text-sm",
        day_button:
          "size-10 rounded-md font-mono text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        selected:
          "[&>button]:bg-primary [&>button]:font-bold [&>button]:text-primary-foreground [&>button]:shadow-glow-primary [&>button]:hover:bg-primary",
        range_start: "rounded-l-md bg-muted",
        range_middle: "bg-muted [&>button]:bg-transparent [&>button]:text-foreground [&>button]:shadow-none",
        range_end: "rounded-r-md bg-muted",
        today: "[&>button]:text-secondary [&>button]:ring-1 [&>button]:ring-secondary",
        outside: "text-muted-foreground opacity-60",
        disabled: "opacity-40 [&>button]:pointer-events-none",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: c }) => (
          <svg viewBox="0 0 24 24" aria-hidden className={cn("size-4 fill-none stroke-current", c)} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d={orientation === "left" ? "M15 6l-6 6 6 6" : orientation === "right" ? "M9 6l6 6-6 6" : "M6 9l6 6 6-6"} />
          </svg>
        ),
      }}
      {...props}
    />
  )
}

export { Calendar }
