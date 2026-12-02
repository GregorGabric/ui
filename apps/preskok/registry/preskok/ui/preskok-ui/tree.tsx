"use client"

import { twJoin, twMerge } from "cn"
import { ChevronRightIcon, GripVerticalIcon } from "lucide-react"
import { Text, type TextProps } from "react-aria-components/Text"
import type {
  TreeItemContentProps,
  TreeItemContentRenderProps,
  TreeItemProps,
  TreeProps,
} from "react-aria-components/Tree"
import {
  Button,
  TreeItemContent,
  TreeItem as TreeItemPrimitive,
  Tree as TreePrimitive,
} from "react-aria-components/Tree"

import { cx } from "@/registry/preskok/lib/primitive"

import { Checkbox } from "./checkbox"

const Tree = <T extends object>({ className, ...props }: TreeProps<T>) => {
  return (
    <TreePrimitive
      className={cx(
        twJoin(
          "flex cursor-default flex-col gap-y-2 overflow-auto outline-hidden forced-color-adjust-none",
          "[--tree-active-background:var(--color-secondary)] [--tree-active-foreground:var(--color-secondary-foreground)]",
          // While dragging, RAC inserts extra rows: an unstyled one before each item for "on"
          // drops (taken out of the flow here), and DropIndicators between rows. Cancel the row
          // gap around indicators without pushing the first/last one outside the scroll box,
          // and draw a line at the target's indent when it is the active target.
          "*:[[role=row]:not([class])]:absolute",
          // The first:/last: rules assume no root drop target (onRootDrop), which adds its own row.
          "*:[.react-aria-DropIndicator]:-my-1 *:[.react-aria-DropIndicator]:first:mt-0 *:[.react-aria-DropIndicator]:first:-mb-2 *:[.react-aria-DropIndicator]:last:-mt-2 *:[.react-aria-DropIndicator]:last:mb-0",
          "*:[.react-aria-DropIndicator]:ms-[calc((var(--tree-item-level)-1)*--spacing(5.5))] *:[.react-aria-DropIndicator]:data-drop-target:outline *:[.react-aria-DropIndicator]:data-drop-target:-outline-offset-1 *:[.react-aria-DropIndicator]:data-drop-target:outline-primary"
        ),
        className
      )}
      {...props}
    />
  )
}

const TreeItem = <T extends object>({
  className,
  ...props
}: TreeItemProps<T>) => {
  return (
    <TreeItemPrimitive
      className={cx(
        [
          "shrink-0 rounded-lg px-2 py-1.5 pr-2",
          "group/tree-item relative flex rounded-lg select-none focus:outline-hidden",
          "focus:bg-(--tree-active-background) focus:text-(--tree-active-foreground) focus:**:[.text-muted-foreground]:text-(--tree-active-foreground)",
          "**:data-[slot=avatar]:mr-(--mr-icon) **:data-[slot=avatar]:size-6 **:data-[slot=avatar]:*:mr-1.5 **:data-[slot=avatar]:*:size-6 sm:**:data-[slot=avatar]:size-5 sm:**:data-[slot=avatar]:*:size-5",
          "*:data-[slot=icon]:mr-(--mr-icon) **:data-[slot=icon]:size-5 **:data-[slot=icon]:shrink-0 sm:**:data-[slot=icon]:size-4",
          "dragging:opacity-60 drop-target:bg-accent drop-target:inset-ring drop-target:inset-ring-primary",
          "href" in props ? "cursor-pointer" : "cursor-default",
        ],
        className
      )}
      {...props}
    />
  )
}

interface TreeContentProps extends TreeItemContentProps {
  className?: string
  /**
   * Whether to render the built-in drag handle when the tree's items are draggable. Off by
   * default so rows that already render their own `<Button slot="drag">` keep a single handle.
   * Turn it on with `useDragAndDrop({ pointerDragSource: "handle" })`.
   *
   * @default false
   */
  dragHandle?: boolean
}

const TreeContent = ({
  className,
  children,
  dragHandle = false,
  ...props
}: TreeContentProps) => {
  return (
    <TreeItemContent {...props}>
      {(values) => (
        <div
          className={twMerge(
            "relative flex w-full min-w-0 items-center truncate text-sm/6 *:data-[slot=icon]:me-2",
            className
          )}
        >
          {values.allowsDragging && dragHandle && <TreeDragHandle />}
          {values.selectionMode === "multiple" &&
            values.selectionBehavior === "toggle" && (
              <Checkbox className="mr-2" slot="selection" />
            )}
          <div
            className={twJoin(
              "relative w-[calc(calc(var(--tree-item-level)-1)*calc(var(--spacing)*5.5))] shrink-0",
              "before:absolute before:inset-0 before:-ms-1 before:bg-[repeating-linear-gradient(to_right,transparent_0,transparent_calc(var(--tree-item-level)-1px),var(--border)_calc(var(--tree-item-level)-1px),var(--border)_calc(var(--tree-item-level)))]"
            )}
          />
          {values.hasChildItems ? (
            <TreeIndicator
              values={{
                isDisabled: values.isDisabled,
                isExpanded: values.isExpanded,
              }}
            />
          ) : (
            <span className="block size-5 shrink-0" />
          )}
          {typeof children === "function" ? children(values) : children}
        </div>
      )}
    </TreeItemContent>
  )
}

const TreeIndicator = ({
  values,
}: {
  values: Pick<TreeItemContentRenderProps, "isDisabled" | "isExpanded">
}) => {
  return (
    <Button
      slot="chevron"
      isDisabled={values.isDisabled}
      className={twJoin(
        "text-muted-foreground hover:text-foreground size-5 shrink-0 content-center",
        values.isExpanded && "text-foreground"
      )}
    >
      <ChevronRightIcon
        data-slot="icon"
        className={twJoin(
          "size-5 transition-transform duration-200 ease-in-out",
          values.isExpanded && "rotate-90"
        )}
      />
    </Button>
  )
}

/**
 * Drag handle that `TreeContent` renders when the tree has drag and drop enabled. With
 * `useDragAndDrop({ pointerDragSource: "handle" })` pointer dragging starts only from here.
 */
const TreeDragHandle = () => {
  return (
    <Button
      slot="drag"
      className="me-1 grid size-5 shrink-0 cursor-grab place-content-center rounded-sm text-muted-foreground outline-hidden focus-visible:inset-ring-2 focus-visible:inset-ring-ring enabled:hover:text-foreground disabled:cursor-default disabled:opacity-50"
    >
      <GripVerticalIcon data-slot="drag-icon" className="size-4" />
    </Button>
  )
}

interface TreeDescriptionProps extends TextProps {
  ref?: React.Ref<HTMLElement>
}

/**
 * Secondary text for a tree item. It renders in the `description` slot, which RAC adds to the
 * item's accessible name, so screen readers read it together with the label.
 */
const TreeDescription = ({ className, ...props }: TreeDescriptionProps) => {
  return (
    <Text
      slot="description"
      className={twMerge(
        "text-muted-foreground ms-2 truncate text-xs/6",
        className
      )}
      {...props}
    />
  )
}

export { Tree, TreeContent, TreeDescription, TreeIndicator, TreeItem }

export type { TreeContentProps, TreeDescriptionProps, TreeItemProps, TreeProps }
