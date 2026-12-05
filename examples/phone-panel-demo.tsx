import { PhoneAppGrid, PhoneMessage, PhonePanel } from "@/components/ui/phone-panel"

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

export default function PhonePanelDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <PhonePanel title="Home">
        <PhoneAppGrid
          apps={[
            { label: "Map", tone: "secondary", icon: <Icon d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /> },
            { label: "Messages", tone: "primary", badge: 3, icon: <Icon d="M4 5h16v11H9l-5 4z" /> },
            { label: "Jobs", tone: "sunset", icon: <Icon d="M4 8h16v11H4z M9 8V5h6v3" /> },
            { label: "Contacts", icon: <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21c0-4 4-6 8-6s8 2 8 6" /> },
            { label: "Bank", tone: "accent", icon: <Icon d="M3 10l9-6 9 6 M5 10v8 M19 10v8 M9 10v8 M15 10v8 M3 20h18" /> },
            { label: "Camera", icon: <Icon d="M4 8h4l2-3h4l2 3h4v11H4z" /> },
          ]}
        />
      </PhonePanel>
      <PhonePanel title="Rosa">
        <PhoneMessage sender="Rosa">Boat leaves at sunset. Don’t be late.</PhoneMessage>
        <PhoneMessage from="me">On my way.</PhoneMessage>
        <PhoneMessage sender="Rosa">Bring the case.</PhoneMessage>
      </PhonePanel>
    </div>
  )
}
