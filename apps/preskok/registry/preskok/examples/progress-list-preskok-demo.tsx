"use client"

import { useState } from "react"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  ProgressList,
  ProgressListItem,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

const stages = [
  { id: "ordered", label: "Ordered", detail: "Order confirmed by the seller." },
  {
    id: "paid",
    label: "Paid",
    detail: "Payment received and released to the seller.",
  },
  {
    id: "transport",
    label: "In transport",
    detail: "Truck LJ-482 picked the car up in Graz.",
  },
  {
    id: "delivered",
    label: "Delivered",
    detail: "Handed over at your showroom.",
  },
]

export default function ProgressListPreskokDemo() {
  const [stageIndex, setStageIndex] = useState(2)
  const stage = stages[stageIndex]

  return (
    <Card className="w-2xl max-w-full">
      <CardHeader>
        <CardTitle>Škoda Octavia Combi 2.0 TDI</CardTitle>
        <CardDescription>
          Order CM-48213 · Autohaus Berger, Graz
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <ProgressList
          aria-label="Order status"
          selectedKey={stage.id}
          items={stages}
        >
          {(item) => <ProgressListItem>{item.label}</ProgressListItem>}
        </ProgressList>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {stage.detail}
        </p>
      </CardContent>
      <CardFooter className="justify-between gap-3 border-t pt-(--gutter)">
        <span className="text-sm text-muted-foreground">
          Simulate an update
        </span>
        <div className="flex gap-2">
          <Button
            intent="outline"
            size="sm"
            isDisabled={stageIndex === 0}
            onPress={() => setStageIndex((index) => index - 1)}
          >
            Previous
          </Button>
          <Button
            intent="outline"
            size="sm"
            isDisabled={stageIndex === stages.length - 1}
            onPress={() => setStageIndex((index) => index + 1)}
          >
            Next status
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
