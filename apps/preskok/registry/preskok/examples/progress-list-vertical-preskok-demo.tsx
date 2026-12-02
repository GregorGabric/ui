"use client"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  ProgressList,
  ProgressListItem,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

const events = [
  {
    id: "booked",
    label: "Transport booked",
    description: "Mon, 30 Nov · 09:12 · Ljubljana",
  },
  {
    id: "pickup",
    label: "Picked up",
    description: "Tue, 1 Dec · 14:40 · Graz, Autohaus Berger",
  },
  {
    id: "border",
    label: "Crossed the border",
    description: "Tue, 1 Dec · 19:05 · Šentilj",
  },
  {
    id: "hub",
    label: "At the Ljubljana hub",
    description: "Expected Wed, 2 Dec · 08:00",
  },
  {
    id: "delivered",
    label: "Delivered",
    description: "Expected Wed, 2 Dec · by 16:00",
  },
]

export default function ProgressListVerticalPreskokDemo() {
  return (
    <Card className="w-md max-w-full">
      <CardHeader
        title="Shipment CM-48213"
        description="Carrier: Prevozi Kos · Truck LJ-482"
      />
      <CardContent>
        <ProgressList
          aria-label="Shipment progress"
          orientation="vertical"
          selectedKey="border"
          items={events}
        >
          {(event) => (
            <ProgressListItem description={event.description}>
              {event.label}
            </ProgressListItem>
          )}
        </ProgressList>
      </CardContent>
      <CardFooter className="gap-2">
        <Button intent="outline" size="sm">
          Contact carrier
        </Button>
        <Button intent="plain" size="sm">
          Download CMR
        </Button>
      </CardFooter>
    </Card>
  )
}
