"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export default function DrawerDemo() {
  const [goal, setGoal] = React.useState(6)
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="neon">Set daily goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Daily goal</DrawerTitle>
            <DrawerDescription>Set how many jobs you want to finish today.</DrawerDescription>
          </DrawerHeader>
          <div className="flex items-center justify-center gap-6 px-5">
            <Button variant="outline" size="icon" aria-label="Fewer" onClick={() => setGoal((g) => Math.max(1, g - 1))}>−</Button>
            <span className="font-display text-7xl leading-none" aria-live="polite">{goal}</span>
            <Button variant="outline" size="icon" aria-label="More" onClick={() => setGoal((g) => g + 1)}>+</Button>
          </div>
          <DrawerFooter>
            <Button variant="sunset">Set goal</Button>
            <DrawerClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
