import * as React from "react"

import { cn } from "@/lib/utils"

/** Text styles for docs, blog posts and marketing copy, in the Neon Coast voice. */
function H1({ className, ...props }: React.ComponentProps<"h1">) {
  return <h1 className={cn("scroll-m-20 font-display text-6xl uppercase leading-[0.9] tracking-[0.01em] text-balance", className)} {...props} />
}
function H2({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 className={cn("scroll-m-20 border-b border-border pb-2 font-display text-4xl uppercase leading-none tracking-[0.02em] first:mt-0", className)} {...props} />
}
function H3({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("scroll-m-20 font-display text-2xl uppercase leading-none tracking-[0.04em]", className)} {...props} />
}
function H4({ className, ...props }: React.ComponentProps<"h4">) {
  return <h4 className={cn("scroll-m-20 text-xs font-semibold uppercase tracking-[0.08em] text-secondary", className)} {...props} />
}
function P({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("leading-7 [&:not(:first-child)]:mt-5", className)} {...props} />
}
function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-xl leading-8 text-muted-foreground", className)} {...props} />
}
/** One line in the neon script face, for banners and title moments only. */
function NeonScript({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("inline-block -rotate-3 font-script text-5xl text-primary neon-text", className)} {...props} />
}
function Muted({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />
}
function Blockquote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      className={cn("mt-6 rounded-r-lg border-l-4 border-primary bg-muted/60 py-3 pl-5 pr-4 text-lg italic text-foreground", className)}
      {...props}
    />
  )
}
function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return <code className={cn("rounded-md border border-input bg-muted px-1.5 py-0.5 font-mono text-[0.85em] font-bold", className)} {...props} />
}
function List({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul className={cn("my-5 ml-6 list-disc [&>li]:mt-2 marker:text-primary", className)} {...props} />
}

export { H1, H2, H3, H4, P, Lead, NeonScript, Muted, Blockquote, InlineCode, List }
