"use client"

import {
  Card,
  CardContent,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  ProgressList,
  ProgressListItem,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

const stages = [
  { id: "ordered", label: "Ordered" },
  { id: "paid", label: "Paid" },
  { id: "transport", label: "In transport" },
  { id: "delivered", label: "Delivered" },
]

const orders = [
  { id: "CM-48213", vehicle: "Škoda Octavia Combi", stage: "transport" },
  { id: "CM-48190", vehicle: "BMW 320d Touring", stage: "paid" },
  { id: "CM-48177", vehicle: "Renault Mégane E-Tech", stage: "delivered" },
  { id: "CM-48152", vehicle: "Volkswagen Golf 1.5 TSI", stage: "ordered" },
]

export default function ProgressListCompactPreskokDemo() {
  return (
    <Card className="w-xl max-w-full">
      <CardHeader title="Open orders" description="4 vehicles this week" />
      <CardContent>
        <ul className="divide-y">
          {orders.map((order) => {
            const stage = stages.find((item) => item.id === order.stage)

            return (
              <li
                key={order.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm/6 font-medium">
                    {order.vehicle}
                  </p>
                  <p className="text-xs/5 text-muted-foreground">
                    {order.id} · {stage?.label}
                  </p>
                </div>
                {/* Steps without visible text: aria-label names each step, and
                    screen readers hear its status with it. */}
                <ProgressList
                  aria-label={`${order.id} status`}
                  selectedKey={order.stage}
                  className="w-auto shrink-0 gap-1.5 [--step-indicator-size:--spacing(6)] sm:gap-1.5"
                >
                  {stages.map((item) => (
                    <ProgressListItem
                      key={item.id}
                      id={item.id}
                      aria-label={item.label}
                      className="group-data-[orientation=horizontal]/steps:not-last:flex-none group-data-[orientation=horizontal]/steps:not-last:after:w-3 group-data-[orientation=horizontal]/steps:not-last:after:min-w-0 group-data-[orientation=horizontal]/steps:not-last:after:flex-none [&_svg]:size-3"
                    />
                  ))}
                </ProgressList>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
