import { Timeline, TimelineDescription, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline"

export default function TimelineDemo() {
  return (
    <Timeline className="w-full max-w-md">
      <TimelineItem status="done">
        <TimelineTime dateTime="2026-11-20">Nov 20</TimelineTime>
        <TimelineTitle>Theme released</TimelineTitle>
        <TimelineDescription>Night and Day themes with 20 components.</TimelineDescription>
      </TimelineItem>
      <TimelineItem status="done">
        <TimelineTime dateTime="2026-11-29">Nov 29</TimelineTime>
        <TimelineTitle>Full shadcn set</TimelineTitle>
        <TimelineDescription>All 55 web components restyled.</TimelineDescription>
      </TimelineItem>
      <TimelineItem status="current">
        <TimelineTime dateTime="2026-12-05">Today</TimelineTime>
        <TimelineTitle>Docs site live</TimelineTitle>
        <TimelineDescription>Install anything with one command.</TimelineDescription>
      </TimelineItem>
      <TimelineItem status="upcoming">
        <TimelineTime>Next</TimelineTime>
        <TimelineTitle>Blocks</TimelineTitle>
        <TimelineDescription>Ready-made dashboard, login and landing pages.</TimelineDescription>
      </TimelineItem>
    </Timeline>
  )
}
