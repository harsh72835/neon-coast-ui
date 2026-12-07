"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

/**
 * Block: a centred, passwordless sign-in card. Step 1 asks for an email, step 2 takes a 6-digit code.
 * Passkey and SSO buttons sit above the form.
 * Neon Coast block — wire `onRequestCode`, `onVerify`, `onPasskey` and `onSso` to your auth.
 */

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

export function Login02({
  onRequestCode,
  onVerify,
  onPasskey,
  onSso,
}: {
  onRequestCode?: (email: string) => void
  onVerify?: (data: { email: string; code: string }) => void
  onPasskey?: () => void
  onSso?: () => void
}) {
  const [step, setStep] = React.useState<"email" | "code">("email")
  const [email, setEmail] = React.useState("")
  const [code, setCode] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [resendIn, setResendIn] = React.useState(0)

  React.useEffect(() => {
    if (resendIn <= 0) return
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000)
    return () => clearTimeout(t)
  }, [resendIn])

  // Put the cursor in the code field as soon as it appears.
  React.useEffect(() => {
    if (step === "code") document.getElementById("login02-code")?.focus()
  }, [step])

  const requestCode = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onRequestCode?.(email)
    setStep("code")
    setResendIn(30)
  }

  const verify = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault()
    if (code.length < 6) return
    setPending(true)
    onVerify?.({ email, code })
    setTimeout(() => setPending(false), 900)
  }

  return (
    <div className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-background p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dusk opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-30 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:56px_28px] [mask-image:linear-gradient(to_top,#000,transparent)] [transform-origin:bottom] [transform:perspective(300px)_rotateX(50deg)]" />
      </div>

      <div className="grid w-full max-w-sm gap-6">
        <a href="/" className="mx-auto flex w-fit items-center gap-2 rounded-md font-display text-2xl uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span aria-hidden className="grid size-8 place-items-center rounded-md bg-primary text-lg text-primary-foreground">NC</span>
          Night Crew
        </a>

        <Card className="bg-card/90 backdrop-blur">
          {step === "email" ? (
            <>
              <CardHeader className="text-center">
                <CardTitle role="heading" aria-level={1} className="text-4xl">Sign in</CardTitle>
                <CardDescription>No password. We’ll email you a one-time code.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={requestCode}>
                  <FieldGroup>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <Button type="button" variant="outline" onClick={onPasskey}>
                        {icon("M2 18v3h4l7-7M15 9a4 4 0 1 0 0-.01M18 21v-4a3 3 0 0 0-3-3h-2")}
                        Passkey
                      </Button>
                      <Button type="button" variant="outline" onClick={onSso}>
                        {icon("M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4")}
                        Company SSO
                      </Button>
                    </div>
                    <FieldSeparator>or with email</FieldSeparator>
                    <Field>
                      <FieldLabel htmlFor="login02-email">Email</FieldLabel>
                      <Input
                        id="login02-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </Field>
                    <Button type="submit" variant="sunset" className="w-full">Email me a code</Button>
                  </FieldGroup>
                </form>
              </CardContent>
            </>
          ) : (
            <>
              <CardHeader className="text-center">
                <CardTitle role="heading" aria-level={1} className="text-4xl">
                  Check your email
                </CardTitle>
                <CardDescription id="login02-sent">
                  We sent a 6-digit code to <strong className="font-semibold text-foreground">{email}</strong>. It expires in 10 minutes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={verify}>
                  <FieldGroup>
                    <Field className="justify-items-center">
                      <FieldLabel htmlFor="login02-code" className="sr-only">One-time code</FieldLabel>
                      <InputOTP
                        id="login02-code"
                        maxLength={6}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        aria-describedby="login02-sent"
                        value={code}
                        onChange={setCode}
                        onComplete={() => verify()}
                        containerClassName="justify-center"
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup>
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                      <FieldDescription className="text-center">Paste it or type it — it submits on the last digit.</FieldDescription>
                    </Field>
                    <Button type="submit" className="w-full" disabled={code.length < 6 || pending}>
                      {pending ? "Checking…" : "Verify and sign in"}
                    </Button>
                  </FieldGroup>
                </form>
              </CardContent>
              <CardFooter className="justify-between gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setStep("email")
                    setCode("")
                  }}
                  className="rounded text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Use another email
                </button>
                <button
                  type="button"
                  disabled={resendIn > 0}
                  onClick={() => {
                    onRequestCode?.(email)
                    setResendIn(30)
                  }}
                  className="rounded text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground disabled:no-underline"
                >
                  {resendIn > 0 ? (
                    <>Resend in <span className="font-mono tabular-nums">{resendIn}s</span></>
                  ) : (
                    "Resend code"
                  )}
                </button>
              </CardFooter>
            </>
          )}
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          New here?{" "}
          <a href="/signup" className="text-primary underline-offset-4 hover:underline">Create an account</a>
        </p>
      </div>
    </div>
  )
}
