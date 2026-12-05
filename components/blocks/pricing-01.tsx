"use client"

import * as React from "react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  PricingCard,
  PricingCardDescription,
  PricingCardFeature,
  PricingCardFeatures,
  PricingCardFooter,
  PricingCardHeader,
  PricingCardPrice,
  PricingCardTitle,
} from "@/components/ui/pricing-card"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

/**
 * Block: a pricing page — monthly/yearly switch, three plans, a comparison table and an FAQ.
 * Neon Coast block — plans and prices are sample data.
 */

type Plan = {
  name: string
  description: string
  monthly: number
  features: { label: string; included: boolean }[]
  cta: string
  featured?: boolean
}

const plans: Plan[] = [
  {
    name: "Solo",
    description: "For one driver running side jobs.",
    monthly: 0,
    cta: "Start free",
    features: [
      { label: "3 active jobs", included: true },
      { label: "1 crew member", included: true },
      { label: "Heat meter", included: true },
      { label: "Instant payouts", included: false },
      { label: "Audit log", included: false },
    ],
  },
  {
    name: "Crew",
    description: "For tight teams that run every night.",
    monthly: 24,
    cta: "Start 14-day trial",
    featured: true,
    features: [
      { label: "Unlimited jobs", included: true },
      { label: "Up to 12 crew", included: true },
      { label: "Heat meter + alerts", included: true },
      { label: "Instant payouts", included: true },
      { label: "Audit log", included: false },
    ],
  },
  {
    name: "Syndicate",
    description: "For several crews under one roof.",
    monthly: 79,
    cta: "Talk to us",
    features: [
      { label: "Unlimited jobs", included: true },
      { label: "Unlimited crew", included: true },
      { label: "Heat meter + alerts", included: true },
      { label: "Instant payouts", included: true },
      { label: "Audit log + SSO", included: true },
    ],
  },
]

const comparison: [string, string, string, string][] = [
  ["Active jobs", "3", "Unlimited", "Unlimited"],
  ["Crew members", "1", "12", "Unlimited"],
  ["Job history", "30 days", "1 year", "Forever"],
  ["Payout speed", "Next day", "Instant", "Instant"],
  ["Roles and permissions", "—", "Basic", "Custom"],
  ["Support", "Community", "Email", "Priority chat"],
]

const faqs = [
  { q: "Can I switch plans later?", a: "Yes. Upgrades apply straight away and are pro-rated; downgrades take effect at the end of your billing period." },
  { q: "What counts as an active job?", a: "Any job that is planned or in progress. Finished and cancelled jobs don’t count towards the limit." },
  { q: "Do you offer discounts for small teams?", a: "Yearly billing saves 20%. Non-profits and student crews can ask us for a further discount." },
  { q: "What happens to my data if I cancel?", a: "You can export everything as CSV or JSON for 60 days after cancelling. After that it is deleted." },
]

export function Pricing01() {
  const [yearly, setYearly] = React.useState(true)
  const price = (p: Plan) => (yearly ? Math.round(p.monthly * 0.8) : p.monthly)

  return (
    <div className="min-h-svh bg-background">
      <main className="mx-auto grid max-w-6xl gap-16 px-6 py-16 sm:py-24">
        <header className="grid justify-items-center gap-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">Pricing</p>
          <h1 className="max-w-3xl font-display text-6xl uppercase leading-[0.88] tracking-[0.02em] sm:text-7xl">Pick your crew size</h1>
          <p className="max-w-xl text-lg text-muted-foreground">Start free. Upgrade when the jobs get bigger. Every plan includes Night and Day themes.</p>
          <div className="mt-2 flex items-center gap-3 rounded-full border-2 border-border bg-card px-4 py-2">
            <label htmlFor="billing-yearly" className="text-sm">Monthly</label>
            <Switch id="billing-yearly" checked={yearly} onCheckedChange={setYearly} aria-label="Bill yearly" />
            <label htmlFor="billing-yearly" className="text-sm">
              Yearly <span className="font-mono text-xs font-bold text-secondary">−20%</span>
            </label>
          </div>
        </header>

        <section aria-label="Plans" className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <PricingCard key={p.name} variant={p.featured ? "featured" : "default"} ribbon={p.featured ? "Most popular" : undefined}>
              <PricingCardHeader>
                <PricingCardTitle>{p.name}</PricingCardTitle>
                <PricingCardDescription>{p.description}</PricingCardDescription>
              </PricingCardHeader>
              <div className="grid gap-1">
                <PricingCardPrice amount={price(p)} period="mo" />
                <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
                  {p.monthly === 0 ? "Free forever" : yearly ? `Billed $${price(p) * 12} yearly` : "Billed monthly"}
                </p>
              </div>
              <PricingCardFeatures>
                {p.features.map((f) => (
                  <PricingCardFeature key={f.label} included={f.included}>{f.label}</PricingCardFeature>
                ))}
              </PricingCardFeatures>
              <PricingCardFooter>
                <Button variant={p.featured ? "default" : "outline"} className="w-full">{p.cta}</Button>
              </PricingCardFooter>
            </PricingCard>
          ))}
        </section>

        <section aria-labelledby="compare-title" className="grid gap-6">
          <h2 id="compare-title" className="font-display text-4xl uppercase tracking-[0.03em]">Compare plans</h2>
          <div className="overflow-x-auto rounded-xl border-2 border-border">
            <Table className="min-w-[560px]">
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Feature</TableHead>
                  {plans.map((p) => (
                    <TableHead key={p.name} scope="col" className={p.featured ? "text-primary" : undefined}>{p.name}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparison.map(([feature, ...values]) => (
                  <TableRow key={feature}>
                    <TableHead scope="row" className="font-sans text-sm normal-case tracking-normal text-foreground">{feature}</TableHead>
                    {values.map((v, i) => (
                      <TableCell key={i} className="font-mono text-sm">
                        {v === "—" ? (
                          <>
                            <span aria-hidden>—</span>
                            <span className="sr-only">Not included</span>
                          </>
                        ) : v}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="mx-auto grid w-full max-w-3xl gap-6">
          <h2 id="faq-title" className="font-display text-4xl uppercase tracking-[0.03em]">Questions</h2>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
    </div>
  )
}
