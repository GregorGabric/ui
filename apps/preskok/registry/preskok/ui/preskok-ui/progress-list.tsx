"use client"

import { twMerge } from "cn"
import { CheckIcon } from "lucide-react"
import type {
  ProgressListItemProps as ProgressListItemPrimitiveProps,
  ProgressListItemRenderProps,
  ProgressListProps as ProgressListPrimitiveProps,
} from "react-aria-components/ProgressList"
import {
  ProgressListItemContent as ProgressListItemContentPrimitive,
  ProgressListItem as ProgressListItemPrimitive,
  ProgressList as ProgressListPrimitive,
} from "react-aria-components/ProgressList"

import { cx } from "@/registry/preskok/lib/primitive"

type StepOrientation = "horizontal" | "vertical"

/**
 * Connector line between steps. Shared with `Wizard` so both components read as one system.
 * The step list carries `group/steps` and `data-orientation`. Horizontal steps grow and draw the
 * line after their label; vertical steps draw it below the indicator. The last step draws none.
 * Steps shrink (labels truncate) so four steps fit a phone-width container.
 */
const stepConnectorStyles = [
  "min-w-0 not-last:after:pointer-events-none not-last:after:bg-border not-last:after:transition-colors data-completed:not-last:after:bg-primary",
  "group-data-[orientation=horizontal]/steps:not-last:flex-1 group-data-[orientation=horizontal]/steps:not-last:after:h-px group-data-[orientation=horizontal]/steps:not-last:after:min-w-3 group-data-[orientation=horizontal]/steps:not-last:after:flex-1",
  "group-data-[orientation=vertical]/steps:items-start group-data-[orientation=vertical]/steps:not-last:pb-6 group-data-[orientation=vertical]/steps:not-last:after:absolute group-data-[orientation=vertical]/steps:not-last:after:top-[calc(var(--step-indicator-size)+--spacing(1))] group-data-[orientation=vertical]/steps:not-last:after:bottom-1 group-data-[orientation=vertical]/steps:not-last:after:start-[calc(var(--step-indicator-size)/2-0.5px)] group-data-[orientation=vertical]/steps:not-last:after:w-px",
]

interface StepIndicatorProps {
  stepNumber: number
  isCompleted: boolean
  isCurrent: boolean
  className?: string
}

function StepIndicator({
  stepNumber,
  isCompleted,
  isCurrent,
  className,
}: StepIndicatorProps) {
  return (
    <span
      aria-hidden
      data-slot="step-indicator"
      className={twMerge(
        "grid size-(--step-indicator-size) shrink-0 place-content-center rounded-full border text-xs font-medium tabular-nums transition-colors",
        "border-border text-muted-foreground",
        isCurrent &&
          "border-primary text-foreground ring-3 ring-primary/15 forced-colors:border-2",
        isCompleted && "border-primary bg-primary text-primary-foreground",
        className
      )}
    >
      {isCompleted ? (
        <CheckIcon className="size-3.5" strokeWidth={3} />
      ) : (
        stepNumber
      )}
    </span>
  )
}

interface ProgressListProps<T> extends ProgressListPrimitiveProps<T> {
  orientation?: StepOrientation
  ref?: React.Ref<HTMLOListElement>
}

function ProgressList<T>({
  className,
  orientation = "horizontal",
  ...props
}: ProgressListProps<T>) {
  return (
    <ProgressListPrimitive
      data-slot="progress-list"
      data-orientation={orientation}
      className={twMerge(
        "group/steps flex min-w-0 [--step-indicator-size:--spacing(7)]",
        orientation === "horizontal" && "w-full items-center gap-2 sm:gap-3",
        orientation === "vertical" && "flex-col",
        className
      )}
      {...props}
    />
  )
}

interface ProgressListItemProps extends ProgressListItemPrimitiveProps {
  /** Secondary text shown under the step label. */
  description?: React.ReactNode
  ref?: React.Ref<HTMLLIElement>
}

/**
 * The step's content is rendered inside RAC's `ProgressListItemContent`, which references the
 * hidden "Completed" / "Current" / "Not completed" text so screen readers announce each step's
 * status together with its label. Labelling props (`aria-label`, `aria-labelledby`, ...) go to
 * that element. For a step without visible text, pass `aria-label`.
 */
function ProgressListItem({
  className,
  children,
  description,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-details": ariaDetails,
  ...props
}: ProgressListItemProps) {
  return (
    <ProgressListItemPrimitive
      data-slot="progress-list-item"
      {...props}
      className={cx(
        "relative flex items-center gap-3 text-sm/6",
        stepConnectorStyles,
        className
      )}
    >
      {(values) => (
        <ProgressListItemContentPrimitive
          data-slot="progress-list-item-content"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-details={ariaDetails}
          className="flex min-w-0 items-center gap-3 group-data-[orientation=vertical]/steps:items-start"
        >
          <StepIndicator {...values} />
          {(children != null || description != null) && (
            <span className="flex min-w-0 flex-col">
              <span
                className={twMerge(
                  "truncate font-medium text-muted-foreground",
                  (values.isCurrent || values.isCompleted) && "text-foreground"
                )}
              >
                {typeof children === "function" ? children(values) : children}
              </span>
              {description && (
                <span className="truncate text-xs/5 text-muted-foreground">
                  {description}
                </span>
              )}
            </span>
          )}
        </ProgressListItemContentPrimitive>
      )}
    </ProgressListItemPrimitive>
  )
}

export { ProgressList, ProgressListItem, StepIndicator, stepConnectorStyles }

export type {
  ProgressListItemProps,
  ProgressListItemRenderProps,
  ProgressListProps,
  StepOrientation,
}
