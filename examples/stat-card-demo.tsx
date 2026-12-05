import { StatCard } from "@/components/ui/stat-card"

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)

export default function StatCardDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
      <StatCard label="Revenue" value="$48,210" delta={12.4} trend={[12, 18, 15, 22, 20, 28, 31, 29, 36]} icon={icon("M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6")} />
      <StatCard label="Active crew" value="2,318" delta={4.1} tone="secondary" trend={[40, 42, 41, 45, 48, 47, 52, 55, 54]} icon={icon("M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8")} />
      <StatCard label="Error rate" value="0.42%" delta={-18} invertDelta tone="accent" trend={[9, 8, 9, 7, 6, 6, 5, 4, 4]} icon={icon("M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z")} />
    </div>
  )
}
