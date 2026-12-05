import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const options = [
  ["monthly", "Monthly"],
  ["yearly", "Yearly (save 20%)"],
  ["lifetime", "Lifetime"],
] as const

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="monthly" aria-label="Billing">
      {options.map(([value, label]) => (
        <div key={value} className="flex items-center gap-3">
          <RadioGroupItem value={value} id={`billing-${value}`} />
          <Label htmlFor={`billing-${value}`} className="text-sm font-normal normal-case tracking-normal text-foreground">
            {label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  )
}
