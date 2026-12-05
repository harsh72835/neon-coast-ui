import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const slides = ["Seawall Road", "Palm Quarter", "Port Saltmarsh", "Coral Reach"]

export default function CarouselDemo() {
  return (
    <Carousel aria-label="Districts" className="w-full max-w-xs">
      <CarouselContent>
        {slides.map((s) => (
          <CarouselItem key={s}>
            <Card>
              <CardContent className="flex aspect-video items-center justify-center bg-dusk">
                <span className="font-display text-3xl text-on-sunset">{s}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots className="mt-4" />
    </Carousel>
  )
}
