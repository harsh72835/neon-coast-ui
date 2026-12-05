import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDemo() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Crew profile</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="callsign">Callsign</FieldLabel>
          <Input id="callsign" placeholder="Night Rider" />
          <FieldDescription>Shown to your crew.</FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="crew-email">Email</FieldLabel>
          <Input id="crew-email" defaultValue="rider@" aria-invalid />
          <FieldError errors={[{ message: "Enter a full email address." }]} />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="updates" defaultChecked />
          <FieldLabel htmlFor="updates">Send me job alerts</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
