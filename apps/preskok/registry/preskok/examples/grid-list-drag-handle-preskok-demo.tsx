"use client"

import { useState } from "react"
import { useDragAndDrop } from "react-aria-components/useDragAndDrop"
import { useListData } from "react-aria-components/useListData"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  GridList,
  GridListDescription,
  GridListItem,
  GridListLabel,
  GridListSpacer,
  GridListStart,
} from "@/registry/preskok/ui/preskok-ui/grid-list"
import { Switch } from "@/registry/preskok/ui/preskok-ui/switch"

interface Channel {
  id: string
  name: string
  target: string
  isEnabled: boolean
}

const defaultChannels: Array<Channel> = [
  { id: "push", name: "Push", target: "iPhone 16 · Maja", isEnabled: true },
  {
    id: "email",
    name: "Email",
    target: "sales@avtohisa-novak.si",
    isEnabled: true,
  },
  { id: "sms", name: "SMS", target: "+386 40 123 456", isEnabled: false },
  { id: "slack", name: "Slack", target: "#auction-alerts", isEnabled: true },
]

function orderKey(channels: Array<Channel>) {
  return channels.map((channel) => `${channel.id}:${channel.isEnabled}`).join()
}

export default function GridListDragHandlePreskokDemo() {
  const list = useListData({ initialItems: defaultChannels })
  const [saved, setSaved] = useState(orderKey(defaultChannels))
  const isDirty = orderKey(list.items) !== saved

  const { dragAndDropHooks } = useDragAndDrop({
    // Pointer dragging starts only from the grip, so the switch and the text in each row
    // keep working (try selecting an address). Keyboard and screen reader dragging still go
    // through the same handle.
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
    <Card className="w-md max-w-full">
      <CardHeader
        title="Outbid alerts"
        description="We try channels from the top and stop at the first one that delivers."
      />
      <CardContent>
        <GridList
          aria-label="Alert channels by priority"
          variant="bordered"
          items={list.items}
          // Rows show their position, so re-render them when the order changes.
          dependencies={[list.items]}
          dragAndDropHooks={dragAndDropHooks}
        >
          {(channel) => (
            <GridListItem textValue={channel.name}>
              <GridListStart>
                <span className="w-4 text-sm text-muted-foreground tabular-nums">
                  {list.items.findIndex((item) => item.id === channel.id) + 1}
                </span>
                <div className="min-w-0">
                  <GridListLabel>{channel.name}</GridListLabel>
                  <GridListDescription className="truncate select-text">
                    {channel.target}
                  </GridListDescription>
                </div>
              </GridListStart>
              <GridListSpacer />
              <Switch
                isSelected={channel.isEnabled}
                onChange={(isEnabled) =>
                  list.update(channel.id, { ...channel, isEnabled })
                }
                aria-label={`Send ${channel.name} alerts`}
              />
            </GridListItem>
          )}
        </GridList>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button
          intent="plain"
          size="sm"
          onPress={() => {
            list.remove(...list.items.map((channel) => channel.id))
            list.append(...defaultChannels)
          }}
        >
          Restore defaults
        </Button>
        <Button
          size="sm"
          isDisabled={!isDirty}
          onPress={() => setSaved(orderKey(list.items))}
        >
          {isDirty ? "Save order" : "Saved"}
        </Button>
      </CardFooter>
    </Card>
  )
}
