"use client"

import { WeaponWheel, type WeaponWheelItem } from "@/components/ui/weapon-wheel"

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
)

const items: WeaponWheelItem[] = [
  { id: "fists", label: "Fists", icon: ic("M7 11V7a2 2 0 0 1 4 0v4M11 10V6a2 2 0 0 1 4 0v5M15 10a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0") },
  { id: "camera", label: "Camera", detail: "24 shots", icon: ic("M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8") },
  { id: "phone", label: "Phone", icon: ic("M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2") },
  { id: "flashlight", label: "Flashlight", detail: "Battery 80%", icon: ic("M8 2h8v5l-2 4v11h-4V11L8 7zM8 7h8") },
  { id: "map", label: "Map", icon: ic("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15") },
  { id: "radio", label: "Radio", detail: "Leonida FM", icon: ic("M4 9h16v11H4zM4 9l12-5M8 15h.01M14 13h3M14 16h3") },
  { id: "binoculars", label: "Binoculars", icon: ic("M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 15h6M5 12l2-7h3l1 7M19 12l-2-7h-3l-1 7") },
  { id: "parachute", label: "Parachute", disabled: true, icon: ic("M3 11a9 9 0 0 1 18 0zM3 11l9 9 9-9M12 11v9") },
]

export default function WeaponWheelDemo() {
  return <WeaponWheel items={items} defaultValue="camera" label="Gear wheel" />
}
