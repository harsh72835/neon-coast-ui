"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

/**
 * Block: a split-screen sign-in page. Form on the left, a dusk skyline panel on the right (hidden on phones).
 * Neon Coast block — wire `onSubmit` to your auth.
 */
export function Login01({ onSubmit }: { onSubmit?: (data: { email: string; password: string; remember: boolean }) => void }) {
  const [pending, setPending] = React.useState(false)

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setPending(true)
    onSubmit?.({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      remember: form.get("remember") === "on",
    })
    setTimeout(() => setPending(false), 900)
  }

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-2">
      <div className="flex flex-col gap-10 p-6 sm:p-10">
        <a href="/" className="flex w-fit items-center gap-2 rounded-md font-display text-2xl uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span aria-hidden className="grid size-8 place-items-center rounded-md bg-primary text-lg text-primary-foreground">NC</span>
          Night Crew
        </a>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center">
          <form onSubmit={submit} className="grid gap-6">
            <div className="grid gap-2">
              <h1 className="font-display text-5xl uppercase leading-none tracking-[0.02em]">Welcome back</h1>
              <p className="text-sm text-muted-foreground">Sign in to pick up where your crew left off.</p>
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="login-email">Email</FieldLabel>
                <Input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </Field>
              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="login-password">Password</FieldLabel>
                  <a href="#" className="text-sm text-primary underline-offset-4 hover:underline">Forgot password?</a>
                </div>
                <Input id="login-password" name="password" type="password" autoComplete="current-password" required />
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="login-remember" name="remember" />
                <FieldLabel htmlFor="login-remember" className="font-normal">Keep me signed in</FieldLabel>
              </Field>
              <Button type="submit" className="w-full" disabled={pending}>
                {pending ? "Signing in…" : "Sign in"}
              </Button>
            </FieldGroup>

            <FieldSeparator>Or continue with</FieldSeparator>

            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline">
                <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                Passkey
              </Button>
              <Button type="button" variant="outline">
                <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Email link
              </Button>
            </div>

            <FieldDescription className="text-center">
              New here?{" "}
              <a href="/signup" className="text-primary underline-offset-4 hover:underline">Create an account</a>
            </FieldDescription>
          </form>
        </div>
      </div>

      <div aria-hidden className="relative hidden overflow-hidden border-l-2 border-border lg:block">
        <div className="absolute inset-0 bg-dusk" />
        <div className="absolute bottom-[34%] left-1/2 aspect-square w-[60%] -translate-x-1/2 rounded-full bg-sunset opacity-90 [mask-image:linear-gradient(#000_0_55%,transparent_55%_60%,#000_60%_70%,transparent_70%_75%,#000_75%_83%,transparent_83%_88%,#000_88%)]" />
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[30%] h-32 w-full fill-background">
          <path d="M0 120V70h18V40h14v30h10V55h22v65h8V30h20v90h10V60h16V20h8v100h14V50h24v70h10V75h18V35h12v85h8V60h22V45h10v75h14V25h16v95h10V65h20v55h12V50h18v70h16V80h16V55h18v65z" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-background" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] opacity-40 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)] [transform:perspective(380px)_rotateX(55deg)] origin-top" />
        <p className="absolute left-10 top-10 font-script text-5xl text-primary neon-text">See you tonight</p>
      </div>
    </div>
  )
}
