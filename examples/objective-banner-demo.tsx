import { ObjectiveBanner } from "@/components/ui/objective-banner"

export default function ObjectiveBannerDemo() {
  return (
    <div className="grid w-full gap-4">
      <ObjectiveBanner title="Objective complete" subtitle="Marina pickup" reward="+$12,500" />
      <ObjectiveBanner tone="failure" title="Objective failed" subtitle="The contact got away" />
    </div>
  )
}
