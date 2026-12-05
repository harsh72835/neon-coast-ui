import { Input } from "@/components/ui/input"

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <label htmlFor="plate" className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        Plate
      </label>
      <Input id="plate" placeholder="SUN-5ET" />
      <Input aria-invalid defaultValue="Too long plate name" aria-label="Invalid example" />
    </div>
  )
}
