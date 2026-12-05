import Link from "next/link"

import { FeatureCard, FeatureCardDescription, FeatureCardIcon, FeatureCardTitle, FeatureGrid } from "@/components/ui/feature-card"

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)

const features = [
  { title: "One command", body: "Install any component with the shadcn CLI. The code lands in your repo.", d: "M5 7l5 5-5 5M12 17h7" },
  { title: "Night and Day", body: "Every component ships with a dark default and a readable light theme.", d: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" },
  { title: "Game HUD", body: "Heat meter, money counter, minimap and more for playful interfaces.", d: "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" },
]

export default function FeatureCardDemo() {
  return (
    <FeatureGrid className="w-full max-w-4xl">
      {features.map((f) => (
        <FeatureCard key={f.title} asChild>
          <Link href="/docs/installation">
            <FeatureCardIcon>{icon(f.d)}</FeatureCardIcon>
            <FeatureCardTitle>{f.title}</FeatureCardTitle>
            <FeatureCardDescription>{f.body}</FeatureCardDescription>
          </Link>
        </FeatureCard>
      ))}
    </FeatureGrid>
  )
}
