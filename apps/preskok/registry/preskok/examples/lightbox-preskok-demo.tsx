"use client"

import {
  Lightbox,
  LightboxImage,
} from "@/registry/preskok/ui/preskok-ui/lightbox"

const photos = [
  { id: 1015, width: 1500, height: 1000, caption: "River valley at dusk" },
  { id: 1018, width: 1600, height: 1200, caption: "Mountain ridge" },
  { id: 1039, width: 1500, height: 1000, caption: "Waterfall in the forest" },
  { id: 1043, width: 1500, height: 1000, caption: "Rocky coastline" },
]

export default function LightboxPreskokDemo() {
  return (
    <Lightbox>
      <div className="grid w-full max-w-xl grid-cols-2 gap-3">
        {photos.map((photo) => (
          <LightboxImage
            key={photo.id}
            src={`https://picsum.photos/id/${photo.id}/600/${Math.round((600 * photo.height) / photo.width)}`}
            zoomSrc={`https://picsum.photos/id/${photo.id}/${photo.width}/${photo.height}`}
            alt={photo.caption}
            caption={photo.caption}
            width={photo.width}
            height={photo.height}
            triggerClassName="w-full"
            className="aspect-[3/2] w-full object-cover"
          />
        ))}
      </div>
    </Lightbox>
  )
}
