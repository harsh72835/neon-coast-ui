import { Progress } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Progress value={72} tone="health" segmented aria-label="Health" />
      <Progress value={40} tone="armor" segmented aria-label="Armor" />
      <Progress value={58} aria-label="Download" />
      <Progress value={85} tone="sunset" aria-label="Special" />
    </div>
  )
}
