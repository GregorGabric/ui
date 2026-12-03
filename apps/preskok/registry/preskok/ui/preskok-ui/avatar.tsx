"use client"

import React from "react"
import { twMerge } from "cn"

interface AvatarProps extends React.ComponentProps<"span"> {
  src?: string | null
  initials?: string
  alt?: string
  className?: string
  isSquare?: boolean
  size?: "xs" | "sm" | "md" | "lg" | "xl"
}

const Avatar = ({
  src = null,
  isSquare = false,
  size = "md",
  initials,
  alt = "",
  className,
  ...props
}: AvatarProps) => {
  return (
    <span
      data-slot="avatar"
      {...props}
      className={twMerge(
        // Initials sit on an opaque neutral fill (opaque so stacked avatars don't show through).
        // Dark mode lifts the fill further from the page so its edge reads and the avatar
        // doesn't look smaller than an image one. Images get their own hairline below.
        "inline-grid shrink-0 overflow-hidden bg-secondary align-middle text-secondary-foreground/80 dark:bg-[color-mix(in_oklab,var(--color-foreground)_22%,var(--color-background))] dark:text-foreground/85 [--avatar-radius:20%] *:col-start-1 *:row-start-1",
        size === "xs" && "size-5 *:size-5",
        size === "sm" && "size-6 *:size-6",
        size === "md" && "size-8 *:size-8",
        size === "lg" && "size-10 *:size-10",
        size === "xl" && "size-12 *:size-12",
        isSquare
          ? "rounded-(--avatar-radius) *:rounded-(--avatar-radius)"
          : "rounded-full *:rounded-full",
        className
      )}
    >
      {initials && (
        <svg
          className="size-full fill-current text-[40px] font-medium uppercase select-none"
          viewBox="0 0 100 100"
          aria-hidden={alt ? undefined : "true"}
        >
          {alt && <title>{alt}</title>}
          <text
            x="50%"
            y="50%"
            alignmentBaseline="middle"
            dominantBaseline="middle"
            textAnchor="middle"
            dy=".125em"
          >
            {initials}
          </text>
        </svg>
      )}
      {src && (
        // eslint-disable-next-line @next/next/no-img-element -- Keep registry output framework-agnostic.
        <img
          className="size-full object-cover object-center outline-1 -outline-offset-1 outline-foreground/10"
          src={src}
          alt={alt}
        />
      )}
    </span>
  )
}

export { Avatar }
export type { AvatarProps }
