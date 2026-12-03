import { cacheLife } from "next/cache"
import { notFound } from "next/navigation"
import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

import previewManifest from "@/lib/og-previews.json"
import { source } from "@/lib/source"

import { loadOgFonts } from "../../fonts"
import { ComponentCard, TextCard } from "../og-card"

type Preview = { width: number; height: number; install?: string }

const previews: Record<string, Preview> = previewManifest

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    slug: [...(page.slugs.length ? page.slugs : ["index"]), "image.png"],
  }))
}

// Cached so the file read doesn't make the route dynamic under Cache
// Components; every image is then prerendered at build.
async function loadPreview(slug: string) {
  "use cache"
  cacheLife("max")

  const preview = previews[slug]

  if (!preview) return null

  const file = await readFile(
    join(process.cwd(), "og-previews", `${slug}.jpg`)
  ).catch(() => null)

  if (!file) {
    const message = `Missing OG preview for ${slug}; run pnpm og:previews.`

    // Fail the build rather than ship text cards for a broken regeneration.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      throw new Error(message)
    }

    console.warn(message)

    return null
  }

  return {
    ...preview,
    src: `data:image/jpeg;base64,${file.toString("base64")}`,
  }
}

export async function GET(
  _: Request,
  props: {
    params: Promise<{ slug?: Array<string> }>
  }
) {
  const params = await props.params
  const slug = params.slug ?? []

  if (slug.at(-1) !== "image.png") {
    notFound()
  }

  const pageSlug = slug.slice(0, -1)

  const normalizedSlug =
    pageSlug.length === 1 && pageSlug[0] === "index" ? [] : pageSlug

  const page = source.getPage(normalizedSlug)

  if (!page) {
    notFound()
  }

  const [fonts, preview] = await Promise.all([
    loadOgFonts(),
    loadPreview(normalizedSlug.join("/")),
  ])

  const { title, description } = page.data

  return new ImageResponse(
    preview ? (
      <ComponentCard
        title={title}
        install={preview.install}
        preview={preview}
      />
    ) : (
      <TextCard
        title={title}
        description={description}
        section={normalizedSlug.length > 1 ? normalizedSlug[0] : undefined}
      />
    ),
    { width: 1200, height: 630, fonts }
  )
}
