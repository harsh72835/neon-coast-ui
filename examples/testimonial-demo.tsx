import { Testimonial, TestimonialAuthor, TestimonialQuote, TestimonialRating } from "@/components/ui/testimonial"

export default function TestimonialDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
      <Testimonial>
        <TestimonialRating value={5} />
        <TestimonialQuote>We reskinned our whole dashboard in an afternoon. The heat meter is now everyone’s favourite status widget.</TestimonialQuote>
        <TestimonialAuthor name="Maya Rivera" role="Design lead, Palmline" />
      </Testimonial>
      <Testimonial>
        <TestimonialRating value={4} />
        <TestimonialQuote>Same shadcn API, so nothing broke. Our launch page finally looks like the game it’s selling.</TestimonialQuote>
        <TestimonialAuthor name="Dev Shah" role="Founder, Night Shift Games" />
      </Testimonial>
    </div>
  )
}
