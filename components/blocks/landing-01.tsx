import { Button } from "@/components/ui/button"
import { FeatureCard, FeatureCardDescription, FeatureCardIcon, FeatureCardTitle, FeatureGrid } from "@/components/ui/feature-card"
import { HeroBanner, HeroBannerActions, HeroBannerDescription, HeroBannerEyebrow, HeroBannerTitle } from "@/components/ui/hero-banner"
import { Marquee } from "@/components/ui/marquee"
import { Testimonial, TestimonialAuthor, TestimonialQuote, TestimonialRating } from "@/components/ui/testimonial"

/**
 * Block: a one-page marketing site — nav, hero, logo marquee, features, stats, testimonials, CTA and footer.
 * Neon Coast block — every name and number below is sample copy.
 */

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const links = ["Features", "Pricing", "Changelog", "Docs"]
const logos = ["Palmline", "Night Shift", "Harbourlight", "Tidewater", "Coral & Co.", "Afterglow", "Saltmarsh"]

const features = [
  { title: "Plan the job", body: "Drag crew, cars and kit onto a shared board. Everyone sees the same plan, live.", d: "M3 6h18M3 12h18M3 18h12" },
  { title: "Track the heat", body: "A live risk meter that climbs when timelines slip and cools when the crew is on schedule.", d: "M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 1-5-2 1-4 4-4 7a7 7 0 0 0 14 0c0-5-4-8-7-11z" },
  { title: "Split the take", body: "Payouts calculated per role, sent the second a job closes. No spreadsheets, no arguments.", d: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
  { title: "Night mode first", body: "Built for after-dark shifts: a glowing dark theme with a readable day theme for the morning after.", d: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" },
  { title: "Works offline", body: "Lose signal under the causeway? Changes sync the moment you are back on the grid.", d: "M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a15 15 0 0 1 20 0" },
  { title: "Keyboard-driven", body: "Every action has a shortcut. Press ⌘K anywhere to jump to a job, a person or a setting.", d: "M4 6h16v12H4zM8 10h.01M12 10h.01M16 10h.01M8 14h8" },
]

const stats = [
  { value: "12k", label: "Crews on board" },
  { value: "98.9%", label: "Jobs closed on time" },
  { value: "4.8", label: "Average rating" },
  { value: "<1s", label: "Payout time" },
]

const quotes = [
  { name: "Rosa Delgado", role: "Ops lead, Harbourlight", rating: 5, body: "We ran three crews out of a group chat. Now it’s one board, and nobody asks who’s driving." },
  { name: "Theo Banks", role: "Founder, Tidewater", rating: 5, body: "The heat meter alone saved us two botched launches. It nags at exactly the right time." },
  { name: "Mina Cho", role: "Producer, Afterglow", rating: 4, body: "Looks like a game, works like a spreadsheet. The team actually opens it without being asked." },
]

export function Landing01() {
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
          <a href="#" className="flex items-center gap-2 rounded-md font-display text-2xl uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span aria-hidden className="grid size-8 place-items-center rounded-md bg-primary text-lg text-primary-foreground">NC</span>
            Night Crew
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l}>
                <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="/login">Sign in</a>
            </Button>
            <Button variant="neon" size="sm" asChild>
              <a href="/signup">Get started</a>
            </Button>
          </div>
        </nav>
      </header>

      <main>
        <HeroBanner>
          <HeroBannerEyebrow>Season two is live</HeroBannerEyebrow>
          <HeroBannerTitle>
            Run every job<br /> <em>after dark</em>
          </HeroBannerTitle>
          <HeroBannerDescription>
            Night Crew is the planning board for teams that work when the city lights come on. Plan, track and pay out — in one glowing place.
          </HeroBannerDescription>
          <HeroBannerActions>
            <Button variant="sunset" size="lg" asChild>
              <a href="/signup">Start free</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#features">See how it works</a>
            </Button>
          </HeroBannerActions>
        </HeroBanner>

        <section aria-label="Teams using Night Crew" className="border-b border-border py-8">
          <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Trusted by crews up and down the coast</p>
          <Marquee duration={30}>
            {logos.map((l) => (
              <span key={l} className="font-display text-3xl uppercase tracking-[0.06em] text-muted-foreground">{l}</span>
            ))}
          </Marquee>
        </section>

        <section id="features" aria-labelledby="features-title" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-24">
          <div className="grid max-w-2xl gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">Features</p>
            <h2 id="features-title" className="font-display text-5xl uppercase leading-[0.9] tracking-[0.02em] sm:text-6xl">Everything the crew needs. Nothing it doesn’t.</h2>
          </div>
          <FeatureGrid>
            {features.map((f) => (
              <FeatureCard key={f.title}>
                <FeatureCardIcon>{icon(f.d)}</FeatureCardIcon>
                <FeatureCardTitle>{f.title}</FeatureCardTitle>
                <FeatureCardDescription>{f.body}</FeatureCardDescription>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </section>

        <section aria-label="In numbers" className="border-y border-border bg-card">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="grid gap-1 py-10 text-center">
                <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
                <dd className="order-1 font-mono text-4xl font-bold tabular-nums text-secondary sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="quotes-title" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-24">
          <h2 id="quotes-title" className="font-display text-5xl uppercase leading-[0.9] tracking-[0.02em] sm:text-6xl">Word on the street</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {quotes.map((q) => (
              <Testimonial key={q.name}>
                <TestimonialRating value={q.rating} />
                <TestimonialQuote>{q.body}</TestimonialQuote>
                <TestimonialAuthor name={q.name} role={q.role} />
              </Testimonial>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="px-6 pb-24">
          <div className="mx-auto grid max-w-6xl justify-items-center gap-5 rounded-2xl border-2 border-primary bg-card px-6 py-16 text-center shadow-glow-primary">
            <p className="font-script text-4xl text-primary neon-text">Clock in tonight</p>
            <h2 id="cta-title" className="max-w-2xl font-display text-5xl uppercase leading-[0.9] tracking-[0.02em] sm:text-6xl">Your first three jobs are on us</h2>
            <p className="max-w-lg text-muted-foreground">No card needed. Bring your crew, keep your data, cancel any time.</p>
            <Button size="lg" asChild>
              <a href="/signup">Create your board</a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <p>© 2026 Night Crew. Sample copy.</p>
          <ul className="flex gap-4">
            {["Privacy", "Terms", "Status"].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  )
}
