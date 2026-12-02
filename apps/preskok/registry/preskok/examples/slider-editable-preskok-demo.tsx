"use client"

import { Label } from "@/registry/preskok/ui/preskok-ui/field"
import {
  Slider,
  SliderFill,
  SliderInput,
  SliderThumb,
  SliderTrack,
} from "@/registry/preskok/ui/preskok-ui/slider"

export default function SliderEditablePreskokDemo() {
  return (
    <div className="grid w-md max-w-full gap-8">
      <Slider
        defaultValue={0.35}
        maxValue={1}
        step={0.01}
        formatOptions={{ style: "percent" }}
      >
        <div className="flex items-center justify-between gap-3">
          <Label>Down payment</Label>
          <SliderInput />
        </div>
        <SliderTrack />
      </Slider>

      <Slider
        defaultValue={[8000, 24000]}
        minValue={0}
        maxValue={60000}
        step={500}
        formatOptions={{
          style: "currency",
          currency: "EUR",
          maximumFractionDigits: 0,
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <Label>Price range</Label>
          <div className="flex items-center gap-2 text-muted-foreground">
            <SliderInput
              index={0}
              aria-label="Minimum price"
              className="w-24"
            />
            <span aria-hidden>–</span>
            <SliderInput
              index={1}
              aria-label="Maximum price"
              className="w-24"
            />
          </div>
        </div>
        <SliderTrack>
          <SliderFill />
          <SliderThumb index={0} aria-label="Minimum price" />
          <SliderThumb index={1} aria-label="Maximum price" />
        </SliderTrack>
      </Slider>
    </div>
  )
}
