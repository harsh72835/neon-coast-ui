"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

/**
 * Block: account settings with a section nav — profile, notifications, appearance and a danger zone.
 * Neon Coast block — replace the handlers with calls to your API.
 */

const sections = [
  { id: "profile", label: "Profile" },
  { id: "notifications", label: "Notifications" },
  { id: "appearance", label: "Appearance" },
  { id: "danger", label: "Danger zone" },
] as const

const notifications = [
  { id: "jobs", title: "New jobs", description: "When a job is posted for your crew.", on: true },
  { id: "payouts", title: "Payouts", description: "When money lands in your account.", on: true },
  { id: "heat", title: "Heat alerts", description: "When a job you’re on goes above two stars.", on: true },
  { id: "digest", title: "Weekly digest", description: "A Monday summary of last week.", on: false },
]

export function Settings01() {
  const [active, setActive] = React.useState<string>("profile")
  const [saved, setSaved] = React.useState<string | null>(null)
  const [hudScale, setHudScale] = React.useState([100])

  // Highlight the section in view.
  React.useEffect(() => {
    const els = sections.map((s) => document.getElementById(`settings-${s.id}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top) setActive(top.target.id.replace("settings-", ""))
      },
      { rootMargin: "-20% 0px -60% 0px" }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const save = (what: string) => (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(what)
    setTimeout(() => setSaved(null), 2400)
  }

  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 sm:py-14 md:grid-cols-[12rem_1fr]">
        <header className="grid gap-2 md:col-span-2">
          <h1 className="font-display text-6xl uppercase leading-none tracking-[0.02em]">Settings</h1>
          <p className="text-muted-foreground">Manage your profile and how Night Crew looks and talks to you.</p>
        </header>

        <nav aria-label="Settings sections" className="md:sticky md:top-8 md:self-start">
          <ul className="flex gap-1 overflow-x-auto md:flex-col">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#settings-${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  onClick={() => setActive(s.id)}
                  className="block whitespace-nowrap rounded-md border-l-4 border-transparent px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current]:border-primary aria-[current]:bg-muted aria-[current]:font-semibold aria-[current]:text-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid min-w-0 gap-8">
          <p role="status" className="sr-only">{saved ? `${saved} saved` : ""}</p>

          <Card id="settings-profile" className="scroll-mt-8">
            <form onSubmit={save("Profile")} className="contents">
              <CardHeader className="px-6">
                <CardTitle>Profile</CardTitle>
                <CardDescription>How the rest of the crew sees you.</CardDescription>
              </CardHeader>
              <CardContent className="px-6">
                <FieldGroup>
                  <div className="flex items-center gap-4">
                    <Avatar ring className="size-16">
                      <AvatarFallback className="text-xl">VM</AvatarFallback>
                    </Avatar>
                    <Button type="button" variant="outline" size="sm">Change photo</Button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="settings-name">Full name</FieldLabel>
                      <Input id="settings-name" defaultValue="Vee Morales" autoComplete="name" />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="settings-callsign">Callsign</FieldLabel>
                      <Input id="settings-callsign" defaultValue="Neon Vee" />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="settings-email">Email</FieldLabel>
                    <Input id="settings-email" type="email" defaultValue="vee@nightcrew.example" autoComplete="email" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="settings-bio">Bio</FieldLabel>
                    <Textarea id="settings-bio" rows={3} defaultValue="Wheel person. Knows every back road between the marina and the causeway." />
                    <FieldDescription>Up to 160 characters.</FieldDescription>
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter className="justify-end gap-3 border-t border-border px-6 pt-6">
                {saved === "Profile" && <span className="font-mono text-xs text-health">Saved ✓</span>}
                <Button type="submit">Save profile</Button>
              </CardFooter>
            </form>
          </Card>

          <Card id="settings-notifications" className="scroll-mt-8">
            <CardHeader className="px-6">
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Pick what pings your phone.</CardDescription>
            </CardHeader>
            <CardContent className="px-6">
              <FieldGroup className="gap-0 divide-y divide-border">
                {notifications.map((n) => (
                  <Field key={n.id} orientation="horizontal" className="items-center justify-between py-4 first:pt-0 last:pb-0">
                    <FieldContent>
                      <FieldTitle>
                        <label htmlFor={`notify-${n.id}`}>{n.title}</label>
                      </FieldTitle>
                      <FieldDescription>{n.description}</FieldDescription>
                    </FieldContent>
                    <Switch id={`notify-${n.id}`} defaultChecked={n.on} />
                  </Field>
                ))}
              </FieldGroup>
            </CardContent>
          </Card>

          <Card id="settings-appearance" className="scroll-mt-8">
            <CardHeader className="px-6">
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Theme, language and HUD size.</CardDescription>
            </CardHeader>
            <CardContent className="px-6">
              <FieldGroup>
                <Field>
                  <FieldLabel id="settings-theme-label">Theme</FieldLabel>
                  <RadioGroup defaultValue="night" aria-labelledby="settings-theme-label" className="grid gap-3 sm:grid-cols-3">
                    {[
                      ["night", "Night", "bg-[#0d0818]"],
                      ["day", "Day", "bg-[#fff5ea]"],
                      ["system", "System", "bg-[linear-gradient(90deg,#0d0818_50%,#fff5ea_50%)]"],
                    ].map(([value, label, swatch]) => (
                      <Label
                        key={value}
                        htmlFor={`theme-${value}`}
                        className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-border p-3 text-sm font-normal normal-case tracking-normal text-foreground has-[[data-state=checked]]:border-primary"
                      >
                        <RadioGroupItem value={value} id={`theme-${value}`} />
                        <span aria-hidden className={`size-6 rounded border border-input ${swatch}`} />
                        {label}
                      </Label>
                    ))}
                  </RadioGroup>
                </Field>
                <Field>
                  <FieldLabel htmlFor="settings-language">Language</FieldLabel>
                  <Select defaultValue="en">
                    <SelectTrigger id="settings-language" className="w-full sm:w-64">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="pt">Português</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel id="settings-hud-label">HUD scale</FieldLabel>
                    <span className="font-mono text-xs text-muted-foreground">{hudScale[0]}%</span>
                  </div>
                  <Slider value={hudScale} onValueChange={setHudScale} min={75} max={150} step={5} aria-labelledby="settings-hud-label" className="sm:w-80" />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card id="settings-danger" className="scroll-mt-8 border-destructive/60">
            <CardHeader className="px-6">
              <CardTitle className="text-destructive">Danger zone</CardTitle>
              <CardDescription>Deleting your account removes your jobs, crew history and payouts record.</CardDescription>
            </CardHeader>
            <CardFooter className="px-6">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Delete account</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                    <AlertDialogDescription>This removes everything tied to Neon Vee. You can’t undo it.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep account</AlertDialogCancel>
                    <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
