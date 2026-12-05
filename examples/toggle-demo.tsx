import { Toggle } from "@/components/ui/toggle"

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Bold" defaultPressed>
        <Icon d="M7 5h6a3.5 3.5 0 0 1 0 7H7z M7 12h7a3.5 3.5 0 0 1 0 7H7z" />
      </Toggle>
      <Toggle aria-label="Italic">
        <Icon d="M14 5h-4M14 19h-4M15 5l-6 14" />
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <Icon d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
        Favourite
      </Toggle>
      <Toggle variant="outline">Subtitles</Toggle>
    </div>
  )
}
