export async function loadOgFonts() {
  const [regular, mono, semibold] = await Promise.all([
    import("./geist-regular-otf.json"),
    import("./geistmono-regular-otf.json"),
    import("./geist-semibold-otf.json"),
  ])

  return [
    {
      name: "Geist",
      data: Buffer.from(regular.base64Font, "base64"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Geist",
      data: Buffer.from(semibold.base64Font, "base64"),
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Geist Mono",
      data: Buffer.from(mono.base64Font, "base64"),
      weight: 400 as const,
      style: "normal" as const,
    },
  ]
}
