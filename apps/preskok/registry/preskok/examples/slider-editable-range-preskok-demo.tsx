"use client"

import { useState } from "react"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardContent,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import { Label } from "@/registry/preskok/ui/preskok-ui/field"
import {
  Slider,
  SliderFill,
  SliderInput,
  SliderThumb,
  SliderTrack,
} from "@/registry/preskok/ui/preskok-ui/slider"

const inventory = [
  { id: 1, name: "Škoda Octavia Combi 2.0 TDI", price: 18_400, km: 96_000 },
  { id: 2, name: "Volkswagen Golf 1.5 TSI", price: 21_900, km: 41_000 },
  { id: 3, name: "BMW 320d Touring", price: 27_500, km: 88_000 },
  { id: 4, name: "Renault Clio 1.0 TCe", price: 11_200, km: 63_000 },
  { id: 5, name: "Audi A4 Avant 40 TDI", price: 33_800, km: 52_000 },
  { id: 6, name: "Toyota Corolla 1.8 Hybrid", price: 23_600, km: 29_000 },
  { id: 7, name: "Peugeot 308 SW 1.5 BlueHDi", price: 14_900, km: 118_000 },
  { id: 8, name: "Mercedes C 220 d", price: 38_900, km: 71_000 },
]

const PRICE_RANGE = [5_000, 45_000]
const KM_RANGE = [0, 150_000]

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

export default function SliderEditableRangePreskokDemo() {
  const [price, setPrice] = useState([10_000, 30_000])
  const [km, setKm] = useState([0, 100_000])

  const matches = inventory.filter(
    (car) =>
      car.price >= price[0] &&
      car.price <= price[1] &&
      car.km >= km[0] &&
      car.km <= km[1]
  )

  return (
    <Card className="w-xl max-w-full">
      <CardHeader title="Filter inventory" />
      <CardContent className="grid gap-6">
        <RangeFilter
          label="Price"
          value={price}
          onChange={setPrice}
          range={PRICE_RANGE}
          step={500}
          formatOptions={{
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
          }}
        />
        <RangeFilter
          label="Mileage"
          value={km}
          onChange={setKm}
          range={KM_RANGE}
          step={5_000}
          formatOptions={{ style: "unit", unit: "kilometer" }}
        />
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <p aria-live="polite" className="text-sm font-medium">
              {matches.length} of {inventory.length} vehicles
            </p>
            <Button
              intent="plain"
              size="sm"
              onPress={() => {
                setPrice(PRICE_RANGE)
                setKm(KM_RANGE)
              }}
            >
              Show all
            </Button>
          </div>
          <ul className="divide-y rounded-lg border text-sm">
            {matches.map((car) => (
              <li
                key={car.id}
                className="flex items-center justify-between gap-3 px-3 py-2"
              >
                <span className="truncate">{car.name}</span>
                <span className="shrink-0 text-muted-foreground tabular-nums">
                  {car.km.toLocaleString("en-IE")} km · {euro.format(car.price)}
                </span>
              </li>
            ))}
            {matches.length === 0 && (
              <li className="px-3 py-2 text-muted-foreground">
                No vehicles match. Widen the ranges.
              </li>
            )}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

interface RangeFilterProps {
  label: string
  value: Array<number>
  onChange: (value: Array<number>) => void
  range: Array<number>
  step: number
  formatOptions: Intl.NumberFormatOptions
}

function RangeFilter({
  label,
  value,
  onChange,
  range,
  step,
  formatOptions,
}: RangeFilterProps) {
  return (
    <Slider
      value={value}
      onChange={(next) => onChange(Array.isArray(next) ? next : [next])}
      minValue={range[0]}
      maxValue={range[1]}
      step={step}
      formatOptions={formatOptions}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label>{label}</Label>
        <div className="flex items-center gap-2 text-muted-foreground">
          <SliderInput index={0} aria-label="Minimum" className="w-28" />
          <span aria-hidden>–</span>
          <SliderInput index={1} aria-label="Maximum" className="w-28" />
        </div>
      </div>
      <SliderTrack>
        <SliderFill />
        <SliderThumb index={0} aria-label={`Minimum ${label.toLowerCase()}`} />
        <SliderThumb index={1} aria-label={`Maximum ${label.toLowerCase()}`} />
      </SliderTrack>
    </Slider>
  )
}
