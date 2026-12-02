"use client"

import { useDragAndDrop } from "react-aria-components/useDragAndDrop"
import { useListData } from "react-aria-components/useListData"

import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@/registry/preskok/ui/preskok-ui/table"

export default function TableDragHandleDemo() {
  const list = useListData({
    initialItems: [
      {
        id: 1,
        vin: "WVWZZZ1KZ6W000001",
        model: "Golf 1.6 TDI",
        price: "€9,400",
      },
      {
        id: 2,
        vin: "VF1RFB00X55000002",
        model: "Mégane 1.5 dCi",
        price: "€7,900",
      },
      {
        id: 3,
        vin: "TMBJJ7NE8J0000003",
        model: "Octavia 2.0 TDI",
        price: "€14,200",
      },
      {
        id: 4,
        vin: "WBA8E9C50GK000004",
        model: "320d Touring",
        price: "€18,600",
      },
    ],
  })

  const { dragAndDropHooks } = useDragAndDrop({
    // Rows only start dragging from the grip, so VINs can be selected and copied.
    pointerDragSource: "handle",
    getItems: (keys) =>
      [...keys].map((key) => ({
        "text/plain": list.getItem(key)?.vin ?? "",
      })),
    onReorder(e) {
      if (e.target.dropPosition === "before") {
        list.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === "after") {
        list.moveAfter(e.target.key, e.keys)
      }
    },
  })

  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border bg-background p-4 shadow-sm">
      <Table aria-label="Auction lot order" dragAndDropHooks={dragAndDropHooks}>
        <TableHeader>
          <TableColumn isRowHeader>Model</TableColumn>
          <TableColumn>VIN</TableColumn>
          <TableColumn>Reserve</TableColumn>
        </TableHeader>
        <TableBody items={list.items}>
          {(item) => (
            <TableRow id={item.id}>
              <TableCell>{item.model}</TableCell>
              <TableCell className="font-mono text-xs select-text">
                {item.vin}
              </TableCell>
              <TableCell className="tabular-nums">{item.price}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
