"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const fmt = (d: Date, locale?: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(d)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current text-secondary" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
)

const triggerClass =
  "h-10 justify-start gap-2 font-sans text-sm normal-case tracking-normal data-[empty=true]:text-muted-foreground"

/** One date: an outline button that opens the Calendar in a Popover. Composed from shadcn parts. */
function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  locale,
  className,
  calendarProps,
}: {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  /** BCP 47 locale for the label, e.g. "en-IN". Defaults to the browser's. */
  locale?: string
  className?: string
  calendarProps?: Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect">
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" data-empty={!value} className={cn(triggerClass, "w-60", className)}>
          <CalendarIcon />
          {value ? fmt(value, locale) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto border-0 bg-transparent p-0 shadow-none" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(d) => {
            onChange?.(d)
            setOpen(false)
          }}
          defaultMonth={value}
          {...(calendarProps as object)}
        />
      </PopoverContent>
    </Popover>
  )
}

/** A from–to range with two months side by side. */
function DateRangePicker({
  value,
  onChange,
  placeholder = "Pick dates",
  locale,
  className,
}: {
  value?: DateRange
  onChange?: (range: DateRange | undefined) => void
  placeholder?: string
  locale?: string
  className?: string
}) {
  const label = value?.from ? (value.to ? `${fmt(value.from, locale)} – ${fmt(value.to, locale)}` : fmt(value.from, locale)) : placeholder
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" data-empty={!value?.from} className={cn(triggerClass, "w-72", className)}>
          <CalendarIcon />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto border-0 bg-transparent p-0 shadow-none" align="start">
        <Calendar mode="range" selected={value} onSelect={onChange} numberOfMonths={2} defaultMonth={value?.from} />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
