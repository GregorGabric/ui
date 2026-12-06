"use client"

import { LightboxImage } from "@/registry/preskok/ui/preskok-ui/lightbox"

export default function LightboxSinglePreskokDemo() {
  return (
    <LightboxImage
      src="https://picsum.photos/id/1050/600/400"
      zoomSrc="https://picsum.photos/id/1050/1500/1000"
      alt="Mountain lake under clouds"
      title="Mountain lake under clouds"
      width={1500}
      height={1000}
      className="w-full max-w-sm"
    />
  )
}
