"use client"

import { createContext, use, useMemo } from "react"
import { twMerge } from "cn"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { composeRenderProps } from "react-aria-components/composeRenderProps"
import { useSlottedContext } from "react-aria-components/slots"
import type {
  Key,
  WizardPanelProps as WizardPanelPrimitiveProps,
  WizardPanelsProps as WizardPanelsPrimitiveProps,
  WizardProps as WizardPrimitiveProps,
  WizardStepListProps as WizardStepListPrimitiveProps,
  WizardStepProps as WizardStepPrimitiveProps,
} from "react-aria-components/Wizard"
import {
  WizardPanel as WizardPanelPrimitive,
  WizardPanels as WizardPanelsPrimitive,
  WizardContext,
  Wizard as WizardPrimitive,
  WizardStateContext,
  WizardStepList as WizardStepListPrimitive,
  WizardStep as WizardStepPrimitive,
} from "react-aria-components/Wizard"

import { cx } from "@/registry/preskok/lib/primitive"
import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  StepIndicator,
  stepConnectorStyles,
} from "@/registry/preskok/ui/preskok-ui/progress-list"

interface WizardDisabledState {
  /** Steps disabled through the Wizard's `disabledKeys`. */
  disabledKeys: ReadonlySet<Key>
  /** Whether the whole wizard is disabled. */
  isDisabled: boolean
}

/**
 * What the author disabled on the Wizard. RAC's state merges `disabledKeys` with steps that are
 * only locked until earlier ones are completed, and does not expose `isDisabled`, so
 * `WizardButtons` reads both from here.
 */
const WizardDisabledContext = createContext<WizardDisabledState>({
  disabledKeys: new Set(),
  isDisabled: false,
})

interface WizardProps extends WizardPrimitiveProps {
  ref?: React.Ref<HTMLDivElement>
}

function Wizard({ className, ...props }: WizardProps) {
  // Resolve the same values RAC will use: direct props win over a parent WizardContext.
  const contextProps = useSlottedContext(WizardContext, props.slot)
  const disabledKeysSource = props.disabledKeys ?? contextProps?.disabledKeys

  // Read the keys into one Set per source, like RAC does internally. This useMemo is for
  // correctness, not speed: a one-shot iterable (e.g. `set.values()`) passed again on a later
  // render would otherwise be empty, and the buttons and RAC would disagree.
  const disabledKeys = useMemo(
    () => new Set(disabledKeysSource),
    [disabledKeysSource]
  )

  const isDisabled = props.isDisabled ?? contextProps?.isDisabled ?? false

  return (
    <WizardDisabledContext value={{ disabledKeys, isDisabled }}>
      <WizardPrimitive
        data-slot="wizard"
        {...props}
        disabledKeys={disabledKeys}
        className={cx(
          "flex w-full gap-6 [--step-indicator-size:--spacing(7)]",
          "orientation-horizontal:flex-col orientation-vertical:flex-row",
          className
        )}
      />
    </WizardDisabledContext>
  )
}

interface WizardStepListProps<T> extends WizardStepListPrimitiveProps<T> {
  ref?: React.Ref<HTMLDivElement>
}

function WizardStepList<T extends object>({
  className,
  ...props
}: WizardStepListProps<T>) {
  return (
    <WizardStepListPrimitive
      data-slot="wizard-step-list"
      {...props}
      className={cx(
        "group/steps flex outline-hidden",
        "orientation-horizontal:w-full orientation-horizontal:min-w-0 orientation-horizontal:items-center orientation-horizontal:gap-2 sm:orientation-horizontal:gap-3",
        "orientation-vertical:w-[clamp(7rem,35%,14rem)] orientation-vertical:shrink-0 orientation-vertical:flex-col",
        className
      )}
    />
  )
}

interface WizardStepProps extends WizardStepPrimitiveProps {
  /** Secondary text shown under the step label. */
  description?: React.ReactNode
  ref?: React.Ref<HTMLDivElement>
}

function WizardStep({
  className,
  children,
  description,
  ...props
}: WizardStepProps) {
  return (
    <WizardStepPrimitive
      data-slot="wizard-step"
      {...props}
      className={composeRenderProps(className, (className, { isDisabled }) =>
        twMerge(
          "group/step relative flex cursor-default items-center gap-3 rounded-lg text-sm/6 outline-hidden",
          stepConnectorStyles,
          "focus-visible:*:data-[slot=step-indicator]:ring-3 focus-visible:*:data-[slot=step-indicator]:ring-ring/40",
          !isDisabled && "hover:**:data-[slot=step-title]:text-foreground",
          isDisabled && "cursor-not-allowed opacity-60",
          !isDisabled && "href" in props && "cursor-pointer",
          className
        )
      )}
    >
      {(values) => (
        <>
          <StepIndicator {...values} />
          {(children != null || description != null) && (
            <span data-slot="step-label" className="flex min-w-0 flex-col">
              <span
                data-slot="step-title"
                className={twMerge(
                  "truncate font-medium text-muted-foreground transition-colors",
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
        </>
      )}
    </WizardStepPrimitive>
  )
}

interface WizardPanelsProps<T> extends WizardPanelsPrimitiveProps<T> {
  ref?: React.Ref<HTMLDivElement>
}

function WizardPanels<T extends object>({
  className,
  ...props
}: WizardPanelsProps<T>) {
  return (
    <WizardPanelsPrimitive
      data-slot="wizard-panels"
      className={twMerge(
        // The padding keeps focus rings of the panel and its fields inside the clip area. RAC
        // measures the border box, so the default border-box sizing counts it exactly once.
        // `flex-auto` (not `flex-1`) keeps an auto basis so the animated height applies in a
        // column layout.
        "relative -m-1 min-w-0 flex-auto overflow-clip p-1",
        "h-(--tab-panel-height) motion-safe:transition-[height] motion-safe:duration-200",
        className
      )}
      {...props}
    />
  )
}

interface WizardPanelProps extends WizardPanelPrimitiveProps {
  ref?: React.Ref<HTMLDivElement>
}

function WizardPanel({ className, ...props }: WizardPanelProps) {
  return (
    <WizardPanelPrimitive
      data-slot="wizard-panel"
      {...props}
      className={cx(
        "text-sm/6 text-foreground outline-hidden data-inert:not-data-exiting:hidden",
        "focus-visible:rounded-lg focus-visible:ring-3 focus-visible:ring-ring/20",
        "motion-safe:entering:animate-in motion-safe:entering:fade-in motion-safe:entering:duration-200",
        "motion-safe:exiting:absolute motion-safe:exiting:inset-x-1 motion-safe:exiting:top-1 motion-safe:exiting:animate-out motion-safe:exiting:fade-out motion-safe:exiting:duration-150",
        className
      )}
    />
  )
}

interface WizardButtonsProps extends React.ComponentProps<"div"> {
  previousLabel?: React.ReactNode
  nextLabel?: React.ReactNode
  /**
   * Rendered in place of the next button on the last step, for example a submit button.
   * Steps after the current one that are disabled (`isDisabled` on the step or the Wizard's
   * `disabledKeys`) are skipped when finding the last step.
   * When omitted, the next button stays and is disabled on the last step.
   */
  finish?: React.ReactNode
}

/**
 * Whether the finish action should replace the next button: the wizard and the current step are
 * enabled, and every step after it was disabled by the author (its `isDisabled` prop or the
 * Wizard's `disabledKeys`). Steps that are only locked until earlier ones are completed still
 * count as upcoming.
 */
function isFinalStep(
  state: React.ContextType<typeof WizardStateContext>,
  { disabledKeys, isDisabled: isWizardDisabled }: WizardDisabledState
) {
  if (state == null || state.selectedKey == null || isWizardDisabled) {
    return false
  }

  // SAFETY: collection nodes are WizardStep elements, whose props are WizardStepProps; RAC reads
  // `props.isDisabled` from the same nodes when it builds its disabled steps.
  const isStepDisabled = (key: Key) =>
    disabledKeys.has(key) ||
    Boolean(
      (
        state.collection.getItem(key)?.props as
          | { isDisabled?: boolean }
          | undefined
      )?.isDisabled
    )

  if (isStepDisabled(state.selectedKey)) {
    return false
  }

  let key = state.collection.getKeyAfter(state.selectedKey)

  while (key != null) {
    if (!isStepDisabled(key)) {
      return false
    }

    key = state.collection.getKeyAfter(key)
  }

  return true
}

/**
 * Previous and next buttons wired through the `previous` and `next` button slots. They are
 * disabled when there is no step to move to.
 */
function WizardButtons({
  className,
  previousLabel = "Back",
  nextLabel = "Next",
  finish,
  ...props
}: WizardButtonsProps) {
  const state = use(WizardStateContext)
  const disabled = use(WizardDisabledContext)

  const isLastStep = isFinalStep(state, disabled)

  return (
    <div
      data-slot="wizard-buttons"
      className={twMerge(
        "flex flex-wrap items-center justify-between gap-3",
        className
      )}
      {...props}
    >
      <Button slot="previous" intent="outline">
        <ArrowLeftIcon data-slot="icon" className="rtl:rotate-180" />
        {previousLabel}
      </Button>
      {isLastStep && finish ? (
        finish
      ) : (
        <Button slot="next">
          {nextLabel}
          <ArrowRightIcon data-slot="icon" className="rtl:rotate-180" />
        </Button>
      )}
    </div>
  )
}

export {
  Wizard,
  WizardButtons,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
  WizardStateContext,
}

export type {
  WizardButtonsProps,
  WizardPanelProps,
  WizardPanelsProps,
  WizardProps,
  WizardStepListProps,
  WizardStepProps,
}
