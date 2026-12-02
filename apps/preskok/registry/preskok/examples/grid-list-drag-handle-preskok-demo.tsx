"use client"

import { useDragAndDrop } from "react-aria-components/useDragAndDrop"
import { useListData } from "react-aria-components/useListData"

import {
  GridList,
  GridListDescription,
  GridListItem,
  GridListLabel,
  GridListSpacer,
  GridListStart,
} from "@/registry/preskok/ui/preskok-ui/grid-list"
import { Switch } from "@/registry/preskok/ui/preskok-ui/switch"

const channels = [
  { id: "email", name: "Email", description: "Daily digest at 08:00" },
  { id: "sms", name: "SMS", description: "Only for won auctions" },
  { id: "push", name: "Push", description: "New offers and outbids" },
  { id: "slack", name: "Slack", description: "#sales-alerts" },
]

export default function GridListDragHandlePreskokDemo() {
  const list = useListData({ initialItems: channels })

  const { dragAndDropHooks } = useDragAndDrop({
    // Pointer dragging starts only from the grip, so the rest of the row stays free
    // for text selection and the switch. Keyboard and screen reader dragging still
    // work through the same handle.
    pointerDragSource: "handle",
    getItems: (keys) =>
      [...keys].map((key) => ({
        "text/plain": list.getItem(key)?.name ?? "",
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
    <GridList
      aria-label="Notification channels by priority"
      items={list.items}
      dragAndDropHooks={dragAndDropHooks}
      className="w-md max-w-full"
    >
      {(item) => (
        <GridListItem textValue={item.name}>
          <GridListStart>
            <div>
              <GridListLabel className="select-text">{item.name}</GridListLabel>
              <GridListDescription className="select-text">
                {item.description}
              </GridListDescription>
            </div>
          </GridListStart>
          <GridListSpacer />
          <Switch defaultSelected aria-label={`Enable ${item.name}`} />
        </GridListItem>
      )}
    </GridList>
  )
}
