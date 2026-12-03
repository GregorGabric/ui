// Screenshots each docs page's first demo for its OG image.
// Usage: pnpm og:previews [base-url] [slug-filter]
// Needs a running site (pnpm dev or pnpm start) and a local Chrome.
import { existsSync, rmSync } from "node:fs"
import {
  cp,
  mkdir,
  open,
  readdir,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises"
import { dirname, join, relative } from "node:path"
import { chromium, type Page } from "playwright-core"

const root = process.cwd()
const docsDir = join(root, "content/docs")

// Read by the OG route (prerendered at build, again on revalidation via the
// traced files), so kept out of public/.
const outDir = join(root, "og-previews")
const manifestPath = join(root, "lib/og-previews.json")
const baseUrl = process.argv[2] ?? "http://localhost:4001"
const filter = process.argv[3]
const defaultWidth = 560
const viewportHeight = 1200
const margin = 24

type Preview = { width: number; height: number; install?: string }

type Override = {
  // Demo to capture instead of the page's first one.
  demo?: string
  // Viewport width for demos that only lay out fully on wide screens.
  width?: number
  // Crops to this element instead of everything painted, e.g. a modal dialog.
  cropTo?: string
  // Opens an overlay before capturing, so the card shows more than a trigger.
  // The capture fails unless `expect` becomes visible.
  open?: {
    action: "click" | "hover" | "contextmenu"
    target: string
    expect: string
  }
  // Registry item for the install command when it isn't the page slug.
  install?: string
}

const overrides = new Map<string, Override>([
  [
    "charts/recharts",
    {
      demo: "recharts-area-chart-preskok-demo",
      install: "recharts-area-chart",
    },
  ],
  [
    "feedback/toast",
    {
      cropTo: "[data-sonner-toast]",
      open: {
        action: "click",
        target: "button >> text=Success Toast",
        expect: "[data-sonner-toast]",
      },
    },
  ],
  ["forms/choice-box", { width: 768 }],
  ["forms/color-swatch-picker", { width: 720 }],
  ["navigation/navbar", { width: 800 }],
  ["navigation/sidebar", { width: 1100 }],
  [
    "popups/command-menu",
    {
      cropTo: "[role=dialog]",
      open: { action: "click", target: "button", expect: "[role=dialog]" },
    },
  ],
  [
    "popups/context-menu",
    {
      cropTo: "[role=menu]",
      open: {
        action: "contextmenu",
        target: "text=Right click me",
        expect: "[role=menu]",
      },
    },
  ],
  [
    "popups/dropdown",
    { open: { action: "click", target: "button", expect: "[role=menu]" } },
  ],
  [
    "popups/menu",
    { open: { action: "click", target: "button", expect: "[role=menu]" } },
  ],
  [
    "popups/modal",
    {
      cropTo: "[role=dialog]",
      open: {
        action: "click",
        target: "button >> text=Rename",
        expect: "[role=dialog]",
      },
    },
  ],
  [
    "popups/popover",
    {
      open: {
        action: "click",
        target: "button >> text=Deployment summary",
        expect: "[role=dialog]",
      },
    },
  ],
  [
    "popups/preview-trigger",
    { open: { action: "hover", target: "a", expect: "[role=dialog]" } },
  ],
  [
    "popups/sheet",
    {
      cropTo: "[role=dialog]",
      open: { action: "click", target: "button", expect: "[role=dialog]" },
    },
  ],
  [
    "popups/tooltip",
    {
      open: {
        action: "hover",
        target: "button >> text=Vehicle Details",
        expect: "[role=tooltip]",
      },
    },
  ],
])

// Pages whose demo shows little on its own (empty, or only on wide screens);
// they keep the text card.
const textOnly = new Set([
  "forms/number-format",
  "media/carousel",
  "text/keyboard",
])

const captureCss = `
  nextjs-portal, next-route-announcer, vercel-live-feedback { display: none !important; }
  html, body { background: #fff !important; }
`

async function listMdx(dir: string) {
  const entries = await readdir(dir, { recursive: true })

  return entries
    .filter((entry) => entry.endsWith(".mdx"))
    .map((entry) => join(dir, entry))
}

function toSlug(file: string) {
  return relative(docsDir, file)
    .replace(/\.mdx$/, "")
    .split("/")
    .filter((part) => !part.startsWith("(") && part !== "index")
    .join("/")
}

async function findDemo(file: string) {
  const source = await readFile(file, "utf8")

  return /<ComponentPreview[^>]*?\bname="([^"]+)"/s.exec(source)?.[1]
}

// Crops to what is painted: drawn elements and text, including overlays
// portaled outside the demo, clipped to scroll containers and the viewport.
function measureContent(cropTo: string | undefined) {
  const root = (cropTo && document.querySelector(cropTo)) || document.body
  const pageBackground = getComputedStyle(document.body).backgroundColor
  const wrapper = document.querySelector("div.bg-background")
  let top = Infinity
  let left = Infinity
  let right = -Infinity
  let bottom = -Infinity

  const targets: { owner: Element; rect: DOMRect }[] = []

  for (const element of [root, ...root.querySelectorAll("*")]) {
    const style = getComputedStyle(element)
    const isLeaf = element.children.length === 0

    const isMedia = ["svg", "img", "canvas", "input", "video"].includes(
      element.tagName.toLowerCase()
    )

    const background = style.backgroundColor

    const hasBackground =
      background !== "rgba(0, 0, 0, 0)" && background !== pageBackground

    const hasBorder = parseFloat(style.borderTopWidth) > 0
    const hasRing = style.boxShadow !== "none"

    // Modal backdrops cover the viewport; crop to the dialog instead.
    const rect = element.getBoundingClientRect()

    const isBackdrop =
      rect.width >= window.innerWidth && rect.height >= window.innerHeight

    if (
      !isBackdrop &&
      (isLeaf || isMedia || hasBackground || hasBorder || hasRing)
    ) {
      targets.push({ owner: element, rect })
    }
  }

  // Text can overflow its element visibly, so measure text nodes directly.
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    // Check visibility on the nearest box: `display: contents` has none.
    let owner = node.parentElement

    while (owner && getComputedStyle(owner).display === "contents") {
      owner = owner.parentElement
    }

    if (!node.textContent?.trim() || !owner) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    targets.push({ owner, rect: range.getBoundingClientRect() })
  }

  for (const { owner, rect } of targets) {
    if (["SCRIPT", "STYLE"].includes(owner.tagName) || owner === wrapper)
      continue

    const isVisible = owner.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
    })

    if (!rect.width || !rect.height || !isVisible) continue
    let visibleTop = Math.max(rect.top, 0)
    let visibleLeft = Math.max(rect.left, 0)
    let visibleRight = Math.min(rect.right, window.innerWidth)
    let visibleBottom = rect.bottom
    let clippedAway = false

    for (
      let parent: Element | null = owner;
      parent && parent !== document.body;
      parent = parent.parentElement
    ) {
      const parentStyle = getComputedStyle(parent)
      const parentRect = parent.getBoundingClientRect()

      // Visually hidden wrappers (e.g. React Aria's native <select>) are 1px.
      const isTiny =
        (parentRect.width <= 1 || parentRect.height <= 1) &&
        parentStyle.overflowX !== "visible"

      if (isTiny) clippedAway = true

      if (
        parentStyle.overflowX !== "visible" &&
        parent.scrollWidth > parent.clientWidth + 1
      ) {
        visibleLeft = Math.max(visibleLeft, parentRect.left)
        visibleRight = Math.min(visibleRight, parentRect.right)
      }

      if (
        parentStyle.overflowY !== "visible" &&
        parent.scrollHeight > parent.clientHeight + 1
      ) {
        visibleTop = Math.max(visibleTop, parentRect.top)
        visibleBottom = Math.min(visibleBottom, parentRect.bottom)
      }
    }

    if (
      clippedAway ||
      visibleLeft >= visibleRight ||
      visibleTop >= visibleBottom
    ) {
      continue
    }

    top = Math.min(top, visibleTop)
    left = Math.min(left, visibleLeft)
    right = Math.max(right, visibleRight)
    bottom = Math.max(bottom, visibleBottom)
  }

  return {
    top,
    left,
    right,
    bottom,
    pageWidth: document.documentElement.scrollWidth,
    pageHeight: document.documentElement.scrollHeight,
  }
}

async function capture(
  page: Page,
  demo: string,
  override: Override,
  file: string
) {
  const errors: string[] = []
  const onError = (error: Error) => errors.push(error.message)
  page.on("pageerror", onError)

  try {
    await page.setViewportSize({
      width: override.width ?? defaultWidth,
      height: viewportHeight,
    })

    const response = await page.goto(`${baseUrl}/view/${demo}`, {
      waitUntil: "load",
    })

    if (!response?.ok())
      throw new Error(`HTTP ${response?.status()} for ${demo}`)
    await page.addStyleTag({ content: captureCss })
    await page
      .locator("div.bg-background")
      .first()
      .waitFor({ state: "attached" })
    // Pad the demo so the crop margin stays on the white page.
    await page.evaluate(() => {
      const wrapper = document.querySelector<HTMLElement>("div.bg-background")

      if (wrapper) wrapper.style.padding = "32px"
    })
    await page.evaluate(() => document.fonts.ready)
    // Autofocused inputs would show a focus ring that isn't part of the demo.
    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur()
      }
    })

    if (override.open) {
      const target = page.locator(override.open.target).first()

      // React Aria opens hover overlays only after real pointer movement.
      if (override.open.action === "hover") {
        const targetBox = await target.boundingBox()

        if (targetBox) {
          await page.mouse.move(0, 0)
          await page.mouse.move(targetBox.x + 4, targetBox.y + 4)
          await page.mouse.move(
            targetBox.x + targetBox.width / 2,
            targetBox.y + targetBox.height / 2,
            { steps: 5 }
          )
        }
      }

      if (override.open.action === "click") await target.click()

      if (override.open.action === "contextmenu") {
        await target.click({ button: "right" })
      }

      await page
        .locator(`${override.open.expect} >> visible=true`)
        .first()
        .waitFor({ state: "visible", timeout: 5000 })
    }

    // Charts, loaders and overlays animate in.
    await page.waitForTimeout(1500)

    if (errors.length) throw new Error(errors.join("\n"))

    const box = await page.evaluate(measureContent, override.cropTo)

    if (!Number.isFinite(box.top)) return null

    // A cropped dialog brings its own edge; extra margin would show backdrop.
    const pad = override.cropTo ? 0 : margin
    const x = Math.max(0, Math.floor(box.left - pad))
    const y = Math.max(0, Math.floor(box.top - pad))
    const width = Math.min(box.pageWidth, Math.ceil(box.right + pad)) - x
    // Overlays can extend past a short document, so allow the full viewport.
    const bottomLimit = Math.max(box.pageHeight, viewportHeight)
    const height = Math.min(bottomLimit, Math.ceil(box.bottom + pad)) - y
    await mkdir(dirname(file), { recursive: true })
    await page.screenshot({
      path: file,
      type: "jpeg",
      quality: 85,
      clip: { x, y, width, height },
      fullPage: true,
    })

    return { width, height }
  } finally {
    page.off("pageerror", onError)
  }
}

const capturable = (
  await Promise.all(
    (
      await listMdx(docsDir)
    ).map(async (file) => {
      const slug = toSlug(file)

      return { slug, demo: overrides.get(slug)?.demo ?? (await findDemo(file)) }
    })
  )
).filter(
  (page): page is { slug: string; demo: string } =>
    Boolean(page.slug && page.demo) && !textOnly.has(page.slug)
)

const pages = capturable.filter((page) => !filter || page.slug.includes(filter))

if (!pages.length)
  throw new Error(`No capturable docs page matches "${filter}".`)

// One run at a time: each publishes a whole set built from the current one.
const lockPath = `${outDir}.lock`

if (filter && !existsSync(manifestPath)) {
  throw new Error("No manifest yet; run without a filter first.")
}

// Every run writes to its own staging copy and publishes the images and the
// manifest together, only when every page captured.
const stagingDir = `${outDir}.staging-${process.pid}`
const previousDir = `${outDir}.previous-${process.pid}`
const manifestTmp = `${manifestPath}.${process.pid}.tmp`

let lockHeld = false

function cleanUp() {
  rmSync(stagingDir, { recursive: true, force: true })
  rmSync(manifestTmp, { force: true })

  if (lockHeld) rmSync(lockPath, { force: true })
}

// An interrupt mid-publish waits until the swap commits or rolls back.
let publishing = false
let interrupted = false

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
  process.on(signal, () => {
    interrupted = true

    if (publishing) return

    cleanUp()
    process.exit(130)
  })
}

if (existsSync(lockPath)) {
  throw new Error(`Another run holds ${lockPath}; delete it if that run died.`)
}

const lock = await open(lockPath, "wx")

lockHeld = true

async function publish(manifest: Record<string, Preview>) {
  const missing = Object.keys(manifest).filter(
    (slug) => !existsSync(join(stagingDir, `${slug}.jpg`))
  )

  if (missing.length) {
    throw new Error(
      `No image for ${missing.join(", ")}; run without a filter to rebuild.`
    )
  }

  await writeFile(manifestTmp, `${JSON.stringify(manifest, null, 2)}\n`)
  const hadPrevious = existsSync(outDir)

  if (hadPrevious) await rename(outDir, previousDir)

  try {
    await rename(stagingDir, outDir)
    await rename(manifestTmp, manifestPath)
  } catch (error) {
    // Put the previous images back so they keep matching the old manifest.
    await rm(outDir, { recursive: true, force: true })

    if (hadPrevious) await rename(previousDir, outDir)

    throw error
  }

  await rm(previousDir, { recursive: true, force: true })
}

async function run() {
  const manifest: Record<string, Preview> = filter
    ? JSON.parse(await readFile(manifestPath, "utf8"))
    : {}

  if (filter && existsSync(outDir)) {
    await cp(outDir, stagingDir, { recursive: true })
  }

  // Drop pages that no longer have a capturable demo.
  const live = new Set(capturable.map((page) => page.slug))

  for (const slug of Object.keys(manifest)) {
    if (live.has(slug)) continue

    delete manifest[slug]
    await rm(join(stagingDir, `${slug}.jpg`), { force: true })
  }

  const failures: string[] = []
  const browser = await chromium.launch({ channel: "chrome" })

  try {
    const context = await browser.newContext({
      deviceScaleFactor: 2,
      colorScheme: "light",
    })

    const page = await context.newPage()

    for (const { slug, demo } of pages) {
      const file = join(stagingDir, `${slug}.jpg`)

      try {
        const size = await capture(page, demo, overrides.get(slug) ?? {}, file)

        if (!size) throw new Error(`nothing visible in ${demo}`)

        const install =
          overrides.get(slug)?.install ?? slug.split("/").at(-1) ?? ""

        const hasInstall = existsSync(join(root, `public/r/${install}.json`))

        if (!hasInstall) {
          console.warn(
            `${slug}: no public/r/${install}.json, so no install line`
          )
        }

        manifest[slug] = hasInstall ? { ...size, install } : size
        console.log(`${slug} ← ${demo} (${size.width}×${size.height})`)
      } catch (error) {
        failures.push(
          `${slug}: ${error instanceof Error ? error.message : error}`
        )
      }
    }
  } finally {
    await browser.close()
  }

  if (failures.length) {
    console.error(
      `\n${failures.length} page(s) failed:\n${failures.join("\n")}`
    )
    console.error("Kept the previous previews.")
    process.exitCode = 1

    return
  }

  publishing = true

  try {
    await publish(manifest)
  } finally {
    publishing = false
  }
}

try {
  await run()
} finally {
  await lock.close()
  cleanUp()

  if (interrupted) process.exitCode = 130
}
