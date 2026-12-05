import { Marquee } from "@/components/ui/marquee"

const brands = ["Palmline", "Night Shift", "Afterglow Labs", "Seawall Road", "Coral & Co.", "Saltmarsh", "Lagoon FM"]
const news = ["Heat level dropping in Palm Quarter", "Marina stocks up 12%", "Storm warning for Coral Reach", "New job board posted downtown"]

export default function MarqueeDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-6">
      <Marquee duration={25}>
        {brands.map((b) => (
          <span key={b} className="font-display text-3xl uppercase tracking-[0.06em] text-muted-foreground">{b}</span>
        ))}
      </Marquee>
      <div className="flex items-center overflow-hidden rounded-md border-2 border-input bg-card">
        <span className="shrink-0 bg-primary px-3 py-1.5 font-display text-lg uppercase text-primary-foreground">Live</span>
        <Marquee duration={30} reverse className="py-1.5" gap="3rem">
          {news.map((n) => (
            <span key={n} className="font-mono text-sm">{n}</span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
