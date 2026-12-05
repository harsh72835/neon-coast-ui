import * as React from "react"

/** Numbered install steps, shadcn-docs style. */
export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="steps ml-4 grid gap-10 border-l-2 border-border pl-7">{children}</ol>
}

export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="step relative grid gap-3">
      <h3 className="font-display text-xl uppercase tracking-[0.05em]">{title}</h3>
      {children}
    </li>
  )
}
