import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid w-full max-w-md gap-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Tell us what you’re building…" />
      <p className="text-xs text-muted-foreground">We reply within a day.</p>
    </div>
  )
}
