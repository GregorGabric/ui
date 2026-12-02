"use client"

import { FileTextIcon, FolderIcon } from "lucide-react"
import { Collection } from "react-aria-components/Collection"
import { useDragAndDrop } from "react-aria-components/useDragAndDrop"
import { useTreeData } from "react-aria-components/useTreeData"

import {
  Tree,
  TreeContent,
  TreeDescription,
  TreeItem,
} from "@/registry/preskok/ui/preskok-ui/tree"

interface Document {
  id: string
  name: string
  /** File size. Folders show how many items they contain instead. */
  size?: string
  children?: Document[]
}

const documents: Document[] = [
  {
    id: "contracts",
    name: "Contracts",
    children: [
      { id: "purchase", name: "Purchase agreement.pdf", size: "214 KB" },
      { id: "warranty", name: "Extended warranty.pdf", size: "98 KB" },
      { id: "lease", name: "Lease terms.docx", size: "41 KB" },
    ],
  },
  {
    id: "inspection",
    name: "Inspection",
    children: [
      { id: "report", name: "Technical report.pdf", size: "1.2 MB" },
      { id: "photos", name: "Damage photos.zip", size: "18 MB" },
    ],
  },
  { id: "invoice", name: "Invoice 2026-114.pdf", size: "63 KB" },
]

export default function TreeDragHandlePreskokDemo() {
  const tree = useTreeData({
    initialItems: documents,
    getKey: (item) => item.id,
    getChildren: (item) => item.children ?? [],
  })

  const { dragAndDropHooks } = useDragAndDrop({
    pointerDragSource: "handle",
    // Items can be dropped into folders, and reordered before or after any row.
    shouldAcceptItemDrop: (target) =>
      tree.getItem(target.key)?.value.children != null,
    getItems: (keys) =>
      [...keys].map((key) => ({
        "text/plain": tree.getItem(key)?.value.name ?? "",
      })),
    onMove(e) {
      if (e.target.dropPosition === "before") {
        tree.moveBefore(e.target.key, e.keys)
      } else if (e.target.dropPosition === "after") {
        tree.moveAfter(e.target.key, e.keys)
      } else if (e.target.dropPosition === "on") {
        for (const key of e.keys) {
          tree.move(key, e.target.key, 0)
        }
      }
    },
  })

  return (
    <Tree
      aria-label="Deal documents"
      items={tree.items}
      defaultExpandedKeys={["contracts"]}
      dragAndDropHooks={dragAndDropHooks}
      className="w-md max-w-full"
    >
      {function renderItem(node) {
        const isFolder = node.value.children != null
        const itemCount = node.children?.length ?? 0
        const itemNoun = itemCount === 1 ? "item" : "items"

        return (
          <TreeItem id={node.key} textValue={node.value.name}>
            <TreeContent dragHandle>
              {isFolder ? (
                <FolderIcon data-slot="icon" />
              ) : (
                <FileTextIcon data-slot="icon" />
              )}
              <span className="truncate">{node.value.name}</span>
              <TreeDescription>
                {isFolder ? `${itemCount} ${itemNoun}` : node.value.size}
              </TreeDescription>
            </TreeContent>
            <Collection items={node.children ?? []}>{renderItem}</Collection>
          </TreeItem>
        )
      }}
    </Tree>
  )
}
