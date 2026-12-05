"use client"

import { RadioDial } from "@/components/ui/radio-dial"

const stations = [
  { id: "wave", name: "Neon Wave", frequency: 89.3, genre: "Synthwave", nowPlaying: "Midnight Drive — The Palms" },
  { id: "leonida", name: "Leonida FM", frequency: 94.7, genre: "Pop", nowPlaying: "Ocean Eyes Tonight — Coral" },
  { id: "talk", name: "Coast Talk", frequency: 98.1, genre: "Talk", nowPlaying: "Morning Traffic with Dana" },
  { id: "bass", name: "Bass Keys", frequency: 103.5, genre: "Miami bass", nowPlaying: "808 Sunrise — DJ Mangrove" },
  { id: "salsa", name: "Radio Calle", frequency: 106.9, genre: "Salsa", nowPlaying: "Calle Ocho — Los Faros" },
]

export default function RadioDialDemo() {
  return <RadioDial stations={stations} defaultValue="leonida" />
}
