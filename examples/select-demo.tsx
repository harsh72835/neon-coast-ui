import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectDemo() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="plan">Plan</Label>
      <Select defaultValue="pro">
        <SelectTrigger id="plan" className="w-56">
          <SelectValue placeholder="Choose a plan" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Plans</SelectLabel>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="team">Team</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectItem value="enterprise" disabled>Enterprise (contact us)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
