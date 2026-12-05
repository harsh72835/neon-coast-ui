import { Checkbox } from "@/components/ui/checkbox"

const objectives = ["Pick up the case", "Meet Rosa at the marina", "Reach the boat before sunset"]

export default function CheckboxDemo() {
  return (
    <div className="grid gap-3">
      {objectives.map((o, i) => (
        <div key={o} className="flex items-center gap-3">
          <Checkbox id={`objective-${i}`} defaultChecked={i < 2} />
          <label htmlFor={`objective-${i}`} className="text-sm">{o}</label>
        </div>
      ))}
    </div>
  )
}
