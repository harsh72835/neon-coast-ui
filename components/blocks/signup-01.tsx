"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

/**
 * Block: a centred sign-up card with a live password-strength meter and a terms checkbox.
 * Neon Coast block — wire `onSubmit` to your auth.
 */

const LEVELS = ["Too short", "Weak", "Fair", "Good", "Strong"] as const

function strength(pw: string) {
  if (pw.length < 8) return 0
  let score = 1
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++
  if (/\d/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 14) score++
  return score
}

export function Signup01({ onSubmit }: { onSubmit?: (data: { name: string; email: string; password: string }) => void }) {
  const [password, setPassword] = React.useState("")
  const [agreed, setAgreed] = React.useState(false)
  const [tried, setTried] = React.useState(false)
  const score = strength(password)

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTried(true)
    if (score < 2 || !agreed) return
    const form = new FormData(e.currentTarget)
    onSubmit?.({ name: String(form.get("name") ?? ""), email: String(form.get("email") ?? ""), password })
  }

  return (
    <div className="relative grid min-h-svh place-items-center overflow-hidden bg-background p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 opacity-25 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]" />
      <Card className="relative w-full max-w-md">
        <CardHeader className="px-6 sm:px-8">
          <CardTitle className="font-display text-5xl uppercase leading-none tracking-[0.02em]">Join the crew</CardTitle>
          <CardDescription>One account for jobs, payouts and the garage.</CardDescription>
        </CardHeader>
        <CardContent className="px-6 sm:px-8">
          <form onSubmit={submit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="signup-name">Callsign</FieldLabel>
                <Input id="signup-name" name="name" autoComplete="nickname" placeholder="Night Rider" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="signup-email">Email</FieldLabel>
                <Input id="signup-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </Field>
              <Field data-invalid={tried && score < 2 ? true : undefined}>
                <FieldLabel htmlFor="signup-password">Password</FieldLabel>
                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  aria-describedby="signup-password-hint"
                  aria-invalid={tried && score < 2}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="flex items-center gap-3">
                  <Progress
                    value={(score / 4) * 100}
                    tone={score >= 3 ? "health" : "default"}
                    segmented
                    aria-label="Password strength"
                    aria-valuetext={LEVELS[score]}
                  />
                  <span className="w-20 shrink-0 text-right font-mono text-xs text-muted-foreground" aria-live="polite">
                    {password ? LEVELS[score] : ""}
                  </span>
                </div>
                <FieldDescription id="signup-password-hint">At least 8 characters. Mix cases, numbers and symbols for a stronger one.</FieldDescription>
                {tried && score < 2 && <FieldError errors={[{ message: "Pick a stronger password." }]} />}
              </Field>
              <Field orientation="horizontal" data-invalid={tried && !agreed ? true : undefined}>
                <Checkbox id="signup-terms" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} aria-invalid={tried && !agreed} />
                <FieldLabel htmlFor="signup-terms" className="font-normal">
                  I agree to the terms and the crew code of conduct.
                </FieldLabel>
              </Field>
              <Button type="submit" className="w-full">Create account</Button>
              <FieldDescription className="text-center">
                Already have one?{" "}
                <a href="/login" className="text-primary underline-offset-4 hover:underline">Sign in</a>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
