"use client"

import * as React from "react"

import { NotificationCenter, type NotificationItem } from "@/components/ui/notification-center"

const initial: NotificationItem[] = [
  { id: "1", title: "Deploy finished", description: "neon-coast-ui is live on production.", time: "2m ago", tone: "success" },
  { id: "2", title: "Rosa invited you", description: "Join the Marina project.", time: "1h ago" },
  { id: "3", title: "Usage at 80%", description: "You’re close to this month’s build minutes.", time: "Yesterday", tone: "warning" },
  { id: "4", title: "Welcome to Neon Coast", time: "Dec 1", read: true },
]

export default function NotificationCenterDemo() {
  const [items, setItems] = React.useState(initial)
  return (
    <NotificationCenter
      items={items}
      onMarkAllRead={() => setItems((all) => all.map((n) => ({ ...n, read: true })))}
      onItemClick={(n) => setItems((all) => all.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
    />
  )
}
