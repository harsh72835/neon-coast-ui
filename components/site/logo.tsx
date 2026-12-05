import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span aria-hidden className="relative size-8 overflow-hidden rounded-full bg-sunset">
        <span className="absolute inset-x-0 bottom-[22%] h-[3px] bg-background" />
        <span className="absolute inset-x-0 bottom-[38%] h-[2px] bg-background" />
      </span>
      <span className="font-display text-2xl uppercase leading-none tracking-[0.06em]">
        Neon <span className="text-sunset">Coast</span>
      </span>
    </Link>
  )
}
