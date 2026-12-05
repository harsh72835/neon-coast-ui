import { Button } from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Start job</Button>
      <Button variant="sunset">Play now</Button>
      <Button variant="neon">Map</Button>
      <Button variant="outline">Garage</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive" size="sm">Abort</Button>
    </div>
  )
}
