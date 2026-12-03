const colors = {
  foreground: "#0a0a0a",
  muted: "#666666",
  border: "#e5e5e5",
  canvas: "#f5f5f5",
  background: "#ffffff",
}

// Largest size a preview may take inside the canvas, in card pixels.
const previewBox = { width: 1032, height: 410 }

// Below this a whole preview gets too small to read; such previews render at
// minScale and run off the bottom of the canvas instead.
const minFitScale = 0.74
const minScale = 1.1

function Logo({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={(size * 140) / 155.432}
      viewBox="0 0 155.432 140"
      fill="none"
    >
      <path
        d="M115.228 0.0136719C137.529 0.581528 155.432 18.9209 155.432 41.4615C155.432 64.0022 137.529 82.3415 115.228 82.9094L114.162 82.9231H0V56.9697H25.7268V57.0769H114.162C122.747 57.0769 129.706 50.0856 129.706 41.4615C129.706 32.8374 122.747 25.8462 114.162 25.8462H25.7268V25.7389H0V0H114.162L115.228 0.0136719Z"
        fill="#DF3B3B"
      />
      <path
        d="M0 82.9231H25.7268V140H23.5829C10.5584 140 0 129.392 0 116.308V82.9231Z"
        fill="#DF3B3B"
      />
    </svg>
  )
}

function Brand() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <Logo size={30} />
      <div
        style={{
          display: "flex",
          marginLeft: 14,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        preskok/ui
      </div>
    </div>
  )
}

function installCommand(name: string) {
  return `npx shadcn@latest add @preskok/${name}`
}

export function ComponentCard({
  title,
  install,
  preview,
}: {
  title: string
  install?: string
  preview: { src: string; width: number; height: number }
}) {
  const widthScale = Math.min(2, previewBox.width / preview.width)
  const fitScale = Math.min(widthScale, previewBox.height / preview.height)

  const scale =
    fitScale >= minFitScale ? fitScale : Math.min(widthScale, minScale)

  const overflows = scale !== fitScale

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: colors.background,
        color: colors.foreground,
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: overflows ? "flex-start" : "center",
          justifyContent: "center",
          paddingTop: overflows ? 24 : 0,
          position: "relative",
          overflow: "hidden",
          background: colors.canvas,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: 20,
            background: colors.background,
            borderRadius: 18,
            border: `1px solid ${colors.border}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          }}
        >
          <img
            src={preview.src}
            width={Math.round(preview.width * scale)}
            height={Math.round(preview.height * scale)}
          />
        </div>
        {/* Fade a preview that runs off the canvas so the cut reads as intended. */}
        {overflows ? (
          <div
            style={{
              display: "flex",
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 120,
              backgroundImage: `linear-gradient(to bottom, rgba(245,245,245,0), ${colors.canvas})`,
            }}
          />
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 132,
          padding: "0 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 48,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {title}
          </div>
          {install ? (
            <div
              style={{
                display: "flex",
                marginTop: 12,
                fontFamily: "Geist Mono",
                fontSize: 26,
                color: colors.muted,
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {installCommand(install)}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", flexShrink: 0, marginLeft: 32 }}>
          <Brand />
        </div>
      </div>
    </div>
  )
}

export function TextCard({
  title,
  description,
  section,
}: {
  title: string
  description?: string
  section?: string
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: colors.background,
        color: colors.foreground,
        fontFamily: "Geist",
        padding: "72px 64px 0",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        {section ? (
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 24,
              color: colors.muted,
              textTransform: "uppercase",
            }}
          >
            {section}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 96,
            fontWeight: 600,
            letterSpacing: "-0.045em",
            lineHeight: 1,
          }}
        >
          {title}
        </div>
        {description ? (
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 36,
              lineHeight: 1.4,
              color: colors.muted,
              maxWidth: 960,
            }}
          >
            {/* Satori breaks lines at hyphens; keep "built-in" together. */}
            {description.replaceAll("-", "\u2011")}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 132,
          margin: "0 -64px",
          padding: "0 64px",
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <Brand />
      </div>
    </div>
  )
}
