import * as React from "react"

import { cn } from "@/lib/utils"

const STAR = "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"

/**
 * A customer quote with author, role, avatar and optional star rating.
 * New component — not part of stock shadcn/ui.
 */
function Testimonial({ className, children, ...props }: React.ComponentProps<"figure">) {
  return (
    <figure
      data-slot="testimonial"
      className={cn("relative flex flex-col gap-5 overflow-hidden rounded-xl border-2 border-border bg-card p-6 pt-10", className)}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute -top-3 left-4 font-display text-[7rem] leading-none text-primary/80 [text-shadow:0_0_18px_var(--primary)]">
        “
      </span>
      {children}
    </figure>
  )
}

function TestimonialRating({ value, max = 5, className, ...props }: React.ComponentProps<"div"> & { value: number; max?: number }) {
  return (
    <div data-slot="testimonial-rating" role="img" aria-label={`${value} out of ${max} stars`} className={cn("flex gap-0.5", className)} {...props}>
      {Array.from({ length: max }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden className={cn("size-4", i < value ? "fill-sunset-gold" : "fill-muted")}>
          <path d={STAR} />
        </svg>
      ))}
    </div>
  )
}

function TestimonialQuote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return <blockquote data-slot="testimonial-quote" className={cn("relative text-base leading-7 text-foreground", className)} {...props} />
}

function TestimonialAuthor({
  name,
  role,
  avatarSrc,
  className,
  ...props
}: Omit<React.ComponentProps<"figcaption">, "children"> & { name: string; role?: React.ReactNode; avatarSrc?: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
  return (
    <figcaption data-slot="testimonial-author" className={cn("mt-auto flex items-center gap-3", className)} {...props}>
      {avatarSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarSrc} alt="" className="size-11 rounded-full border-2 border-primary object-cover" />
      ) : (
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-sunset font-display text-lg text-on-sunset">
          {initials}
        </span>
      )}
      <span className="grid">
        <span className="font-semibold">{name}</span>
        {role && <span className="text-xs text-muted-foreground">{role}</span>}
      </span>
    </figcaption>
  )
}

export { Testimonial, TestimonialRating, TestimonialQuote, TestimonialAuthor }
