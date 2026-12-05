import { Button } from "@/components/ui/button"
import { HeroBanner, HeroBannerActions, HeroBannerDescription, HeroBannerEyebrow, HeroBannerTitle } from "@/components/ui/hero-banner"

export default function HeroBannerDemo() {
  return (
    <HeroBanner align="center" className="w-full rounded-lg border-2 border-input">
      <HeroBannerEyebrow>New season</HeroBannerEyebrow>
      <HeroBannerTitle className="sm:text-7xl">
        Welcome to <em>Neon nights</em>
      </HeroBannerTitle>
      <HeroBannerDescription>Ship a landing page that glows after dark, built from the components you already use.</HeroBannerDescription>
      <HeroBannerActions>
        <Button variant="sunset" size="lg">Get started</Button>
        <Button variant="outline" size="lg">See components</Button>
      </HeroBannerActions>
    </HeroBanner>
  )
}
