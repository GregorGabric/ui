"use client"

import { createContext, use } from "react"
import { twMerge } from "cn"
import { composeRenderProps } from "react-aria-components/composeRenderProps"
import type {
  GridListItemProps,
  GridListProps,
  TextProps,
} from "react-aria-components/GridList"
import { GridList, GridListItem, Text } from "react-aria-components/GridList"
import type { VariantProps } from "tailwind-variants"
import { tv } from "tailwind-variants"

import { cx } from "@/registry/preskok/lib/primitive"

import { Checkbox } from "./checkbox"

const choiceBoxStyles = tv({
  base: "grid [--gutter:--spacing(4)]",
  variants: {
    columns: {
      1: "col-span-full grid-cols-[auto_1fr]",
      2: "sm:grid-cols-2",
      3: "sm:grid-cols-3",
      4: "sm:grid-cols-4",
      5: "sm:grid-cols-5",
      6: "sm:grid-cols-6",
    },
    gap: {
      0: "gap-0",
      1: "gap-1",
      2: "gap-2",
      3: "gap-3",
      4: "gap-4",
      5: "gap-5",
      6: "gap-6",
    },
  },
  defaultVariants: {
    columns: 1,
    gap: 0,
  },
  compoundVariants: [
    {
      gap: 0,
      columns: 1,
      className:
        "rounded-lg *:data-[slot=choice-box-item]:-mt-px *:data-[slot=choice-box-item]:rounded-none *:data-[slot=choice-box-item]:inset-ring *:data-[slot=choice-box-item]:first:rounded-t-[calc(var(--radius-lg)-1px)] *:data-[slot=choice-box-item]:last:rounded-b-[calc(var(--radius-lg)-1px)]",
    },
  ],
})

const ChoiceBoxContext = createContext<{
  columns?: number
  gap?: number
  isReadOnly?: boolean
}>({})

const useChoiceBoxContext = () => use(ChoiceBoxContext)

interface ChoiceBoxProps<T extends object>
  extends GridListProps<T>, VariantProps<typeof choiceBoxStyles> {
  isReadOnly?: boolean
}

const ChoiceBox = <T extends object>({
  columns = 1,
  gap = 0,
  className,
  selectionMode = "single",
  isReadOnly,
  ...props
}: ChoiceBoxProps<T>) => {
  return (
    <ChoiceBoxContext value={{ columns, gap, isReadOnly }}>
      <GridList
        data-slot="control"
        layout={columns === 1 ? "stack" : "grid"}
        selectionMode={selectionMode}
        className={cx(
          choiceBoxStyles({
            columns,
            gap,
          }),
          className
        )}
        {...props}
      />
    </ChoiceBoxContext>
  )
}

const choiceBoxItemStyles = tv({
  base: [
    "group outline-hidden",
    "rounded-lg p-(--gutter) inset-ring inset-ring-border **:data-[slot=label]:font-medium",
    "**:data-[slot=avatar]:row-span-2 **:data-[slot=avatar]:mt-0.5 **:data-[slot=avatar]:shrink-0",
    "**:data-[slot=icon]:row-span-2 **:data-[slot=icon]:h-[1.1lh] **:data-[slot=icon]:w-5 **:data-[slot=icon]:shrink-0",
    "has-data-[slot=avatar]:grid-cols-[auto_1fr_auto] has-data-[slot=icon]:grid-cols-[auto_1fr_auto]",
    "grid grid-cols-[1fr_auto] content-start items-start gap-x-[calc(var(--gutter)-(--spacing(1)))] gap-y-1",
    "has-[[slot=description]]:**:data-[slot=label]:font-medium",
  ],
  variants: {
    isLink: {
      true: "cursor-pointer",
      false: "cursor-default",
    },
    isHovered: {
      true: "group/interactive not-data-readonly:not-selected:inset-ring-muted-foreground/30",
    },
    // Keyboard focus only: a click selects, it shouldn't also draw a focus halo.
    isFocusVisible: {
      true: "outline-2 -outline-offset-2 outline-ring forced-colors:outline-[CanvasText] forced-colors:outline-dashed",
    },
    isInvalid: { true: "ring-danger-subtle-foreground/20 ring-3" },
    isOneColumn: {
      true: "col-span-full",
    },
    // Selection is a soft neutral fill. Single-select also firms up the border; in
    // multi-select the checkbox already marks the row, so the border stays quiet.
    isSelected: {
      true: "z-20 bg-foreground/4 hover:bg-foreground/6 dark:bg-foreground/6 dark:hover:bg-foreground/8 forced-colors:outline-2 forced-colors:outline-[Highlight]",
    },
    isMultiple: {
      true: "",
    },
    isDisabled: {
      true: "z-10 opacity-50 **:data-[slot=label]:text-muted-foreground forced-colors:text-[GrayText] **:[[slot=description]]:text-muted-foreground/70",
    },
  },
  compoundVariants: [
    {
      isSelected: true,
      isMultiple: false,
      className: "inset-ring-foreground/25",
    },
  ],
})

interface ChoiceBoxItemProps
  extends GridListItemProps, VariantProps<typeof choiceBoxItemStyles> {
  label?: string
  description?: string
}

const ChoiceBoxItem = ({
  className,
  label,
  description,
  children,
  ...props
}: ChoiceBoxItemProps) => {
  const textValue = typeof children === "string" ? children : undefined
  const { columns, isReadOnly } = useChoiceBoxContext()
  return (
    <GridListItem
      textValue={textValue}
      data-readonly={isReadOnly}
      data-slot="choice-box-item"
      {...props}
      className={composeRenderProps(
        className,
        (className, { isFocusVisible, isSelected, ...renderProps }) =>
          choiceBoxItemStyles({
            ...renderProps,
            isOneColumn: columns === 1,
            isLink: "href" in props,
            isHovered: !isReadOnly && renderProps.isHovered,
            isFocusVisible: !isReadOnly && isFocusVisible,
            isSelected: !isReadOnly && isSelected,
            isMultiple: renderProps.selectionMode === "multiple",
            className,
          })
      )}
    >
      {composeRenderProps(children, (children, { selectionMode }) => {
        const isStringChild = typeof children === "string"
        const hasCustomChildren = typeof children !== "undefined"

        const content = hasCustomChildren ? (
          isStringChild ? (
            <ChoiceBoxLabel>{children}</ChoiceBoxLabel>
          ) : (
            children
          )
        ) : (
          <>
            {label && <ChoiceBoxLabel>{label}</ChoiceBoxLabel>}
            {description && (
              <ChoiceBoxDescription>{description}</ChoiceBoxDescription>
            )}
          </>
        )
        return (
          <>
            {content}
            {selectionMode === "multiple" && (
              <Checkbox
                className="col-start-2 self-start group-has-data-[slot=avatar]:col-start-3 group-has-data-[slot=icon]:col-start-3 sm:mt-0.5"
                slot="selection"
              />
            )}
          </>
        )
      })}
    </GridListItem>
  )
}

interface ChoiceBoxLabelProps extends TextProps {
  ref?: React.Ref<HTMLDivElement>
}

const ChoiceBoxLabel = ({ className, ref, ...props }: ChoiceBoxLabelProps) => {
  return (
    <Text
      data-slot="label"
      ref={ref}
      className={twMerge(
        "text-foreground text-base/6 select-none group-disabled:opacity-50 sm:text-sm/6",
        "col-start-1 row-start-1",
        "group-has-data-[slot=icon]:col-start-2",
        "group-has-data-[slot=avatar]:col-start-2",
        className
      )}
      {...props}
    />
  )
}

type ChoiceBoxDescriptionProps = ChoiceBoxLabelProps

const ChoiceBoxDescription = ({
  className,
  ref,
  ...props
}: ChoiceBoxDescriptionProps) => {
  return (
    <Text
      slot="description"
      ref={ref}
      className={twMerge(
        "col-start-1 row-start-2",
        "group-has-data-[slot=icon]:col-start-2",
        "group-has-data-[slot=avatar]:col-start-2",
        "text-muted-foreground text-base/6 sm:text-sm/6",
        "group-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { ChoiceBox, ChoiceBoxDescription, ChoiceBoxItem, ChoiceBoxLabel }
export type { ChoiceBoxItemProps, ChoiceBoxProps }
