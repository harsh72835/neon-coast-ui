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

const plans = [
  { name: "Street", price: "0", blurb: "For side projects.", features: [["3 projects", true], ["Community support", true], ["Custom domain", false]] },
  { name: "Crew", price: "19", blurb: "For small teams shipping weekly.", features: [["Unlimited projects", true], ["Priority support", true], ["Custom domain", true]], featured: true },
  { name: "Empire", price: "79", blurb: "For studios and agencies.", features: [["Everything in Crew", true], ["SSO and audit log", true], ["Dedicated manager", true]] },
] as const

export default function PricingCardDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-6 pt-4 md:grid-cols-3">
      {plans.map((p) => (
        <PricingCard key={p.name} variant={"featured" in p ? "featured" : "default"} ribbon={"featured" in p ? "Most popular" : undefined}>
          <PricingCardHeader>
            <PricingCardTitle>{p.name}</PricingCardTitle>
            <PricingCardDescription>{p.blurb}</PricingCardDescription>
          </PricingCardHeader>
          <PricingCardPrice amount={p.price} period="mo" />
          <PricingCardFeatures>
            {p.features.map(([f, ok]) => (
              <PricingCardFeature key={f} included={ok}>{f}</PricingCardFeature>
            ))}
          </PricingCardFeatures>
          <PricingCardFooter>
            <Button className="w-full" variant={"featured" in p ? "sunset" : "outline"}>{p.price === "0" ? "Start free" : "Choose " + p.name}</Button>
          </PricingCardFooter>
        </PricingCard>
      ))}
    </div>
  )
}
