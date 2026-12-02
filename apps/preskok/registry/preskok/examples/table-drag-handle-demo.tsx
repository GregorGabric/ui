"use client"

import { useState } from "react"
import { useDragAndDrop } from "react-aria-components/useDragAndDrop"
import { useListData } from "react-aria-components/useListData"

import { Badge } from "@/registry/preskok/ui/preskok-ui/badge"
import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@/registry/preskok/ui/preskok-ui/table"

interface Lot {
  id: number
  vin: string
  model: string
  reserve: number
  photos: number
}

const initialLots: Array<Lot> = [
  {
    id: 1,
    vin: "WVWZZZ1KZ6W000001",
    model: "Golf 1.6 TDI",
    reserve: 9_400,
    photos: 14,
  },
  {
    id: 2,
    vin: "VF1RFB00X55000002",
    model: "Mégane 1.5 dCi",
    reserve: 7_900,
    photos: 9,
  },
  {
    id: 3,
    vin: "TMBJJ7NE8J0000003",
    model: "Octavia 2.0 TDI",
    reserve: 14_200,
    photos: 18,
  },
  {
    id: 4,
    vin: "WBA8E9C50GK000004",
    model: "320d Touring",
    reserve: 18_600,
    photos: 12,
  },
  {
    id: 5,
    vin: "JTDKB20U403000005",
    model: "Yaris 1.5 Hybrid",
    reserve: 11_300,
    photos: 4,
  },
]

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

function orderOf(lots: Array<Lot>) {
  return lots.map((lot) => lot.id).join()
}

export default function TableDragHandleDemo() {
  const list = useListData({ initialItems: initialLots })
  const [savedLots, setSavedLots] = useState(initialLots)
  const isDirty = orderOf(list.items) !== orderOf(savedLots)

  const { dragAndDropHooks } = useDragAndDrop({
    // Rows only start dragging from the grip, so VINs can be selected and copied.
    pointerDragSource: "handle",
    getItems: (keys) =>
      [...keys].map((key) => {
        const lot = list.getItem(key)

        return { "text/plain": lot ? `${lot.model} ${lot.vin}` : "" }
      }),
    onReorder(e) {
      if (e.target.dropPosition === "before") {
        list.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === "after") {
        list.moveAfter(e.target.key, e.keys)
      }
    },
  })

  return (
    <Card className="w-2xl max-w-full">
      <CardHeader>
        <CardTitle>Auction 12 December · running order</CardTitle>
        <CardDescription>
          Lots go under the hammer from the top. Drag the grip to change the
          order.
        </CardDescription>
        <CardAction className="flex items-center gap-2">
          {isDirty && <Badge intent="warning">Unsaved</Badge>}
          <Button
            intent="plain"
            size="sm"
            isDisabled={!isDirty}
            onPress={() => {
              list.remove(...list.items.map((lot) => lot.id))
              list.append(...savedLots)
            }}
          >
            Undo
          </Button>
          <Button
            size="sm"
            isDisabled={!isDirty}
            onPress={() => setSavedLots(list.items)}
          >
            Save order
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table
          aria-label="Auction lot order"
          dragAndDropHooks={dragAndDropHooks}
        >
          <TableHeader>
            <TableColumn className="w-14">Lot</TableColumn>
            <TableColumn isRowHeader>Model</TableColumn>
            <TableColumn>VIN</TableColumn>
            <TableColumn>Photos</TableColumn>
            <TableColumn className="text-end">Reserve</TableColumn>
          </TableHeader>
          {/* Rows show their position, so they must re-render when the order changes;
              React Aria otherwise reuses a row until its item changes. */}
          <TableBody items={list.items} dependencies={[list.items]}>
            {(lot) => (
              <TableRow id={lot.id}>
                <TableCell className="text-muted-foreground tabular-nums">
                  {list.items.findIndex((item) => item.id === lot.id) + 1}
                </TableCell>
                <TableCell>{lot.model}</TableCell>
                <TableCell className="font-mono text-xs select-text">
                  {lot.vin}
                </TableCell>
                <TableCell>
                  {lot.photos < 6 ? (
                    <Badge intent="warning">{lot.photos}, needs 6</Badge>
                  ) : (
                    <span className="tabular-nums">{lot.photos}</span>
                  )}
                </TableCell>
                <TableCell className="text-end tabular-nums">
                  {euro.format(lot.reserve)}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
