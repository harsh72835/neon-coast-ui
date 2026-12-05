import { HudToast } from "@/components/ui/hud-toast"

export default function HudToastDemo() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <HudToast tone="reward" title="Job paid" description="+$12,500 sent to your account." />
      <HudToast
        tone="info"
        title="New message"
        description="Rosa: Boat leaves at sunset."
        action={{ label: "Reply", onClick: () => {} }}
        onDismiss={() => {}}
      />
      <HudToast tone="success" title="Game saved" />
      <HudToast tone="error" title="Job failed" description="The contact got away." />
    </div>
  )
}
