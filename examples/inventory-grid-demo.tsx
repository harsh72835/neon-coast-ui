"use client"

import { InventoryGrid, type InventoryItem } from "@/components/ui/inventory-grid"

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)

const items: InventoryItem[] = [
  { id: "camera", name: "Camera", icon: ic("M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8"), equipped: true, description: "Takes 24 shots before it needs film." },
  { id: "keys", name: "Coupe keys", icon: ic("M14 10a4 4 0 1 0-4 4l-6 6 2 2 2-2 1 1 2-2-1-1 1-1a4 4 0 0 0 3-7"), rarity: "rare", description: "For the pink Palm Coupe." },
  { id: "soda", name: "Sunset soda", icon: ic("M8 3h8l-1 18H9zM8 8h8"), quantity: 6, description: "Restores 25 stamina." },
  { id: "map", name: "Old map", icon: ic("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"), rarity: "epic", description: "Marks three hidden neon signs." },
  { id: "record", name: "Gold record", icon: ic("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4"), rarity: "legendary", description: "Signed by The Palms." },
  { id: "cash", name: "Cash", icon: ic("M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"), quantity: 1250 },
]

export default function InventoryGridDemo() {
  return <InventoryGrid className="w-full max-w-sm" items={items} slots={10} defaultValue="keys" />
}
