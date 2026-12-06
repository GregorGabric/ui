"use client"

import type React from "react"
import {
  createContext,
  use,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import { useLightboxContext } from "@ramka/react"
import * as Ramka from "@ramka/react/lightbox"
import { twJoin, twMerge } from "cn"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react"
import { useLocale } from "react-aria-components/I18nProvider"
import { flushSync } from "react-dom"

interface LightboxStrings {
  viewer: string
  images: string
  thumbnails: string
  close: string
  zoomIn: string
  zoomOut: string
  previous: string
  next: string
  carousel: string
  slide: string
  /** Names an image that has an empty `alt`. */
  openImage: string
  position: (index: number, total: number) => string
}

type LightboxMessages = Partial<LightboxStrings>

const defaultMessages: LightboxStrings = {
  viewer: "Image viewer",
  images: "Images",
  thumbnails: "Image thumbnails",
  close: "Close",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  previous: "Previous image",
  next: "Next image",
  carousel: "carousel",
  slide: "slide",
  openImage: "Open image",
  position: (index, total) => `${index} of ${total}`,
}

type LightboxImageAttributes = Omit<
  React.ComponentProps<"img">,
  "children" | "src" | "alt" | "ref" | "width" | "height"
>

interface LightboxEntryData {
  src: string
  srcSet: string | undefined
  thumbnailSrc: string
  thumbnailSrcSet: string | undefined
  alt: string
  width: number
  height: number
  caption: React.ReactNode
  referrerPolicy: React.HTMLAttributeReferrerPolicy | undefined
  crossOrigin: React.ComponentProps<"img">["crossOrigin"]
}

interface LightboxEntry extends LightboxEntryData {
  id: string
  element: HTMLElement
}

type LightboxRegistry = ReturnType<typeof createRegistry>

const entryKeys = [
  "element",
  "src",
  "srcSet",
  "thumbnailSrc",
  "thumbnailSrcSet",
  "alt",
  "width",
  "height",
  "caption",
  "referrerPolicy",
  "crossOrigin",
] as const satisfies ReadonlyArray<keyof LightboxEntry>

const isSameEntry = (a: LightboxEntry, b: LightboxEntry) =>
  entryKeys.every((key) => a[key] === b[key])

const byDocumentOrder = (a: LightboxEntry, b: LightboxEntry) =>
  a.element.compareDocumentPosition(b.element) &
  Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1

function createRegistry() {
  const entries = new Map<string, LightboxEntry>()
  const listeners = new Set<() => void>()
  let snapshot: Array<LightboxEntry> = []
  let isFlushScheduled = false

  // Batches the updates of one commit and publishes a new list only when the
  // order or an entry changed, so slides always follow document order.
  const flush = () => {
    isFlushScheduled = false
    const next = [...entries.values()].toSorted(byDocumentOrder)

    const isUnchanged =
      next.length === snapshot.length &&
      next.every((entry, index) => entry === snapshot[index])

    if (isUnchanged) return
    snapshot = next

    for (const listener of listeners) listener()
  }

  const scheduleFlush = () => {
    if (isFlushScheduled) return
    isFlushScheduled = true
    queueMicrotask(flush)
  }

  return {
    set: (entry: LightboxEntry) => {
      const current = entries.get(entry.id)

      if (!current || !isSameEntry(current, entry)) {
        entries.set(entry.id, entry)
      }

      scheduleFlush()
    },
    // Re-reads the page order, for moves no image re-rendered for.
    flush,
    refresh: scheduleFlush,
    remove: (id: string) => {
      entries.delete(id)
      scheduleFlush()
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },
    getSnapshot: () => snapshot,
  }
}

const emptyEntries: Array<LightboxEntry> = []

interface LightboxContextValue {
  registry: LightboxRegistry
  strings: LightboxStrings
}

const LightboxContext = createContext<LightboxContextValue | null>(null)

const desktopQuery = "(min-width: 48rem)"

const subscribeToDesktop = (onChange: () => void) => {
  const query = window.matchMedia(desktopQuery)
  query.addEventListener("change", onChange)

  return () => query.removeEventListener("change", onChange)
}

const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false
  )

interface LightboxProps {
  children: React.ReactNode
  messages?: LightboxMessages
  /** Wrap from the last image to the first. */
  loop?: boolean
  /** Fires when the viewer opens or closes. */
  onOpenChange?: (isOpen: boolean) => void
}

/**
 * Collects every `LightboxImage` inside it into one viewer, in page order.
 */
const Lightbox = ({
  children,
  messages,
  loop = false,
  onOpenChange,
}: LightboxProps) => {
  const [registry] = useState(createRegistry)

  const entries = useSyncExternalStore(
    registry.subscribe,
    registry.getSnapshot,
    () => emptyEntries
  )

  const [handle] = useState(() => Ramka.createHandle())
  const activeRef = useRef({ id: "", index: 0 })

  // The open image left the page: show its neighbour, or close when none is left.
  useEffect(() => {
    if (!handle.isOpen) return

    const activeIndex = entries.findIndex(
      (entry) => entry.id === activeRef.current.id
    )

    // Still on the page: remember where it is now, for a later removal.
    if (activeIndex !== -1) {
      activeRef.current.index = activeIndex

      return
    }

    const fallback =
      entries[Math.min(activeRef.current.index, entries.length - 1)]

    if (!fallback) return handle.close()

    activeRef.current = { id: fallback.id, index: entries.indexOf(fallback) }
    handle.goTo(fallback.id)
  }, [entries, handle])

  const { direction } = useLocale()
  const isDesktop = useIsDesktop()
  const t = { ...defaultMessages, ...messages }
  const isSingle = entries.length < 2
  // Phones have no thumbnail strip, so slides carry their own position label.
  const hasThumbnails = !isSingle && isDesktop

  return (
    <LightboxContext value={{ registry, strings: t }}>
      <Ramka.Root
        dir={direction}
        loop={loop}
        handle={handle}
        // Lets a click resolve its image before the slides mount; otherwise the
        // last open image can win when it moved since.
        itemIds={entries.map((entry) => entry.id)}
        onOpenChange={onOpenChange}
        // Keeps the close animation on screen after browsing past the fold.
        scrollTriggerIntoView={{ type: "onChange", behavior: "instant" }}
      >
        {children}
        <LightboxSync
          entries={entries}
          registry={registry}
          activeRef={activeRef}
        />
        {/* Top layer: an open React Aria Modal keeps it visible and focusable. */}
        <Ramka.Portal data-react-aria-top-layer="">
          <Ramka.Backdrop
            data-slot="lightbox-backdrop"
            className={twJoin(
              "fixed inset-0 z-50 bg-background opacity-0",
              "transition-opacity duration-(--lightbox-pull-snap-duration,var(--lightbox-vt-duration,360ms)) ease-(--lightbox-pull-snap-easing,ease-out)",
              "data-open:opacity-[calc(1-var(--lightbox-pull-progress,0)*0.6)] data-open:starting:opacity-0 data-pulling:transition-none"
            )}
          />
          <Ramka.Content
            data-slot="lightbox-content"
            aria-label={t.viewer}
            className={twJoin(
              "group/lightbox fixed inset-0 z-50 flex flex-col overscroll-contain text-foreground opacity-0 outline-hidden",
              "transition-opacity duration-(--lightbox-vt-duration,360ms) data-open:opacity-100 data-open:starting:opacity-0"
            )}
          >
            <div
              className={twJoin(
                "absolute end-3 top-[calc(--spacing(3)+env(safe-area-inset-top,0px))] z-2 flex gap-2",
                chromeClass
              )}
            >
              <div
                className={twJoin(
                  controlClass,
                  "w-auto overflow-hidden active:scale-100"
                )}
              >
                <Ramka.ZoomOut aria-label={t.zoomOut} className={segmentClass}>
                  <ZoomOutIcon aria-hidden />
                </Ramka.ZoomOut>
                <span
                  aria-hidden
                  className="my-2.5 w-px self-stretch bg-border"
                />
                <Ramka.ZoomIn aria-label={t.zoomIn} className={segmentClass}>
                  <ZoomInIcon aria-hidden />
                </Ramka.ZoomIn>
              </div>
              <Ramka.Close aria-label={t.close} className={controlClass}>
                <XIcon aria-hidden />
              </Ramka.Close>
            </div>

            <Ramka.Slides
              aria-label={t.images}
              aria-roledescription={t.carousel}
              className="flex-1 [scrollbar-width:none] gap-5 md:gap-0"
            >
              {entries.map((entry, index) => (
                <Ramka.Slide
                  key={entry.id}
                  className={twJoin(
                    "h-full min-w-full flex-[0_0_100%] pt-[calc(--spacing(16)+env(safe-area-inset-top,0px))] pb-[calc(--spacing(24)+env(safe-area-inset-bottom,0px))] md:px-16 md:pt-[calc(--spacing(18)+env(safe-area-inset-top,0px))]",
                    isSingle
                      ? "md:pb-[calc(--spacing(18)+env(safe-area-inset-bottom,0px))]"
                      : "md:pb-[calc(--spacing(36)+env(safe-area-inset-bottom,0px))]"
                  )}
                >
                  <Ramka.Item
                    index={index}
                    itemId={entry.id}
                    caption={entry.caption}
                    // A tabpanel is already announced as such; only plain slides get one.
                    aria-roledescription={hasThumbnails ? undefined : t.slide}
                    // With thumbnails the item is a tabpanel named by its thumbnail.
                    aria-label={
                      hasThumbnails
                        ? undefined
                        : t.position(index + 1, entries.length)
                    }
                  >
                    <Ramka.Zoom>
                      <Ramka.Media
                        width={entry.width}
                        height={entry.height}
                        className="overflow-hidden md:rounded-lg"
                      >
                        <img
                          src={entry.src}
                          srcSet={entry.srcSet}
                          alt={entry.alt}
                          width={entry.width}
                          height={entry.height}
                          referrerPolicy={entry.referrerPolicy}
                          crossOrigin={entry.crossOrigin}
                          sizes="100vw"
                          draggable={false}
                          className="select-none"
                        />
                      </Ramka.Media>
                    </Ramka.Zoom>
                  </Ramka.Item>
                </Ramka.Slide>
              ))}
            </Ramka.Slides>

            {!isSingle && (
              <>
                <Ramka.Previous
                  aria-label={t.previous}
                  className={twJoin(
                    controlClass,
                    navClass,
                    "start-2 md:start-3 group-data-zoomed/lightbox:invisible group-data-zoomed/lightbox:opacity-0"
                  )}
                >
                  <ChevronLeftIcon aria-hidden className="rtl:-scale-x-100" />
                </Ramka.Previous>
                <Ramka.Next
                  aria-label={t.next}
                  className={twJoin(
                    controlClass,
                    navClass,
                    "end-2 md:end-3 group-data-zoomed/lightbox:invisible group-data-zoomed/lightbox:opacity-0"
                  )}
                >
                  <ChevronRightIcon aria-hidden className="rtl:-scale-x-100" />
                </Ramka.Next>
              </>
            )}

            <div
              className={twJoin(
                "pointer-events-none absolute inset-x-0 bottom-0 z-1 flex flex-col items-center gap-3 px-3 pb-[calc(--spacing(4)+env(safe-area-inset-bottom,0px))] group-data-zoomed/lightbox:invisible group-data-zoomed/lightbox:opacity-0",
                isSingle &&
                  "min-h-[calc(--spacing(16)+env(safe-area-inset-bottom,0px))] justify-center",
                chromeClass
              )}
            >
              <div className="flex max-w-full flex-col items-center text-center">
                <Ramka.Caption className="pointer-events-auto line-clamp-2 max-w-prose text-sm/6 font-medium text-balance select-text [&_a]:underline" />
                {!isSingle && (
                  <Ramka.Counter className="text-xs/5 text-muted-foreground tabular-nums md:sr-only">
                    {({ current, total }) => t.position(current, total)}
                  </Ramka.Counter>
                )}
              </div>
              {hasThumbnails && (
                <Ramka.ThumbnailStrip className="pointer-events-auto relative w-full mask-x-from-90% py-1.5">
                  <Ramka.ThumbnailStripTrack
                    aria-label={t.thumbnails}
                    className="flex w-max items-center gap-2.5"
                  >
                    {entries.map((entry, index) => (
                      <Ramka.Thumbnail
                        key={entry.id}
                        index={index}
                        className="size-16 overflow-hidden rounded-md opacity-60 outline-hidden transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring data-active:opacity-100"
                      >
                        <img
                          src={entry.thumbnailSrc}
                          srcSet={entry.thumbnailSrcSet}
                          alt={
                            entry.alt || t.position(index + 1, entries.length)
                          }
                          width={entry.width}
                          height={entry.height}
                          referrerPolicy={entry.referrerPolicy}
                          crossOrigin={entry.crossOrigin}
                          sizes="4rem"
                          loading="lazy"
                          draggable={false}
                          className="size-full object-cover"
                        />
                      </Ramka.Thumbnail>
                    ))}
                  </Ramka.ThumbnailStripTrack>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-1/2 size-19 -translate-1/2 rounded-[calc(var(--radius-md)+3px)] border-2 border-foreground"
                  />
                </Ramka.ThumbnailStrip>
              )}
            </div>
          </Ramka.Content>
        </Ramka.Portal>
      </Ramka.Root>
    </LightboxContext>
  )
}

interface LightboxSyncProps {
  entries: Array<LightboxEntry>
  registry: LightboxRegistry
  activeRef: React.RefObject<{ id: string; index: number }>
}

/**
 * Reads the viewer's state from inside `Ramka.Root`: remembers which image is
 * open, and watches the page for moved images while the viewer covers it.
 */
const LightboxSync = ({ entries, registry, activeRef }: LightboxSyncProps) => {
  const { open, activeIndex } = useLightboxContext()

  const rememberActive = useEffectEvent(() => {
    activeRef.current = {
      id: entries[activeIndex]?.id ?? "",
      index: activeIndex,
    }
  })

  useEffect(() => {
    if (open) rememberActive()
  }, [open, activeIndex])

  useEffect(() => {
    if (!open) return () => {}

    const observer = new MutationObserver(registry.refresh)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [open, registry])

  return null
}

const controlClass = twJoin(
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-xs outline-hidden backdrop-blur-xl backdrop-saturate-150",
  "transition-[background-color,scale,opacity] duration-150 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring active:scale-96",
  "data-disabled:pointer-events-none data-disabled:opacity-30 [&_svg]:size-4"
)

const segmentClass = twJoin(
  "inline-flex w-9 items-center justify-center self-stretch outline-hidden transition-colors hover:bg-accent focus-visible:inset-ring-2 focus-visible:inset-ring-ring",
  "data-disabled:pointer-events-none data-disabled:opacity-30 [&_svg]:size-4"
)

const navClass =
  "absolute top-1/2 z-2 -translate-y-1/2 transition-[opacity,visibility]"

// Hidden while pulling to close; `visibility` keeps it out of the tab order.
const chromeClass = twJoin(
  "visible opacity-100 [transition:opacity_200ms,visibility_0s_linear_0s] starting:opacity-0",
  "group-data-pulling/lightbox:invisible group-data-pulling/lightbox:opacity-0 group-data-pulling/lightbox:[transition:opacity_200ms,visibility_0s_linear_200ms]",
  "group-data-pull-dismissing/lightbox:invisible group-data-pull-dismissing/lightbox:opacity-0 group-data-pull-dismissing/lightbox:transition-none"
)

interface LightboxImageProps extends LightboxImageAttributes {
  src: string
  alt: string
  /** Shown under the image in the viewer. Defaults to `title`. */
  caption?: React.ReactNode
  /** A larger image to show in the viewer. Defaults to `src`. */
  zoomSrc?: string
  /** Pixel width of the full image. */
  width: number
  /** Pixel height of the full image. */
  height: number
  /** Class names for the button that wraps the image. */
  triggerClassName?: string
}

/**
 * An image that opens in the viewer. Inside a `Lightbox` it joins that
 * gallery; on its own it gets a viewer of its own.
 */
const LightboxImage = (props: LightboxImageProps) => {
  const context = use(LightboxContext)

  if (!context) {
    return (
      <Lightbox>
        <LightboxImage {...props} />
      </Lightbox>
    )
  }

  return <LightboxTrigger context={context} {...props} />
}

const LightboxTrigger = ({
  context: { registry, strings },
  src,
  alt,
  caption,
  zoomSrc,
  triggerClassName,
  className,
  ...props
}: LightboxImageProps & { context: LightboxContextValue }) => {
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Runs after every commit: picks up prop changes and moves within the page.
  useEffect(() => {
    if (!triggerRef.current) return
    registry.set({
      id,
      element: triggerRef.current,
      src: zoomSrc ?? src,
      // A separate zoomSrc replaces the responsive set rather than mixing with it.
      srcSet: zoomSrc ? undefined : props.srcSet,
      thumbnailSrc: src,
      thumbnailSrcSet: props.srcSet,
      alt,
      width: props.width,
      height: props.height,
      caption: caption ?? props.title,
      referrerPolicy: props.referrerPolicy,
      crossOrigin: props.crossOrigin,
    })
  })

  useEffect(() => () => registry.remove(id), [registry, id])

  return (
    <Ramka.Trigger
      ref={triggerRef}
      itemId={id}
      aria-label={alt ? undefined : strings.openImage}
      // Settles the page order before the viewer reads it.
      // flushSync: a scripted click() has no microtask before ramka reads it.
      onClickCapture={() => flushSync(registry.flush)}
      data-slot="lightbox-trigger"
      className={twMerge(
        "block w-fit cursor-zoom-in rounded-lg outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        triggerClassName
      )}
    >
      {({ imageRef, morphRef }) => (
        <img
          {...props}
          ref={(node) => {
            imageRef(node)
            morphRef(node)

            return () => {
              imageRef(null)
              morphRef(null)
            }
          }}
          src={src}
          alt={alt}
          className={twMerge("rounded-lg", className)}
        />
      )}
    </Ramka.Trigger>
  )
}

export type {
  LightboxImageProps,
  LightboxMessages,
  LightboxProps,
  LightboxStrings,
}

export { Lightbox, LightboxImage }
