import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Wanted</Badge>
      <Badge variant="sunset">Main job</Badge>
      <Badge variant="neon">Night</Badge>
      <Badge variant="accent">+$500</Badge>
      <Badge variant="outline">Side</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  )
}
