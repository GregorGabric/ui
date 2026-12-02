"use client"

import {
  ProgressList,
  ProgressListItem,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

const steps = [
  { id: "ordered", label: "Order placed", description: "Mon, 30 Nov · 09:12" },
  {
    id: "paid",
    label: "Payment confirmed",
    description: "Mon, 30 Nov · 09:14",
  },
  {
    id: "transport",
    label: "In transport",
    description: "Truck LJ-482 · ETA Thu",
  },
  { id: "delivered", label: "Delivered", description: "Awaiting handover" },
]

export default function ProgressListVerticalPreskokDemo() {
  return (
    <ProgressList
      aria-label="Order status"
      orientation="vertical"
      selectedKey="transport"
      items={steps}
      className="w-full max-w-xs"
    >
      {(step) => (
        <ProgressListItem id={step.id} description={step.description}>
          {step.label}
        </ProgressListItem>
      )}
    </ProgressList>
  )
}
