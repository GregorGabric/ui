"use client"

import { useState } from "react"

import {
  Card,
  CardContent,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "@/registry/preskok/ui/preskok-ui/description-list"
import { Label } from "@/registry/preskok/ui/preskok-ui/field"
import {
  Slider,
  SliderInput,
  SliderTrack,
} from "@/registry/preskok/ui/preskok-ui/slider"

const VEHICLE_PRICE = 24_900
const ANNUAL_RATE = 0.059

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

/** Standard annuity: the same payment every month over the term. */
function monthlyPayment(principal: number, months: number) {
  const rate = ANNUAL_RATE / 12

  return (principal * rate) / (1 - (1 + rate) ** -months)
}

export default function SliderEditablePreskokDemo() {
  const [downPayment, setDownPayment] = useState(0.2)
  const [months, setMonths] = useState(48)

  const financed = VEHICLE_PRICE * (1 - downPayment)
  const payment = monthlyPayment(financed, months)
  const interest = payment * months - financed

  return (
    <Card className="w-md max-w-full">
      <CardHeader
        title="Financing"
        description={`Škoda Octavia Combi 2.0 TDI · ${euro.format(VEHICLE_PRICE)}`}
      />
      <CardContent className="grid gap-6">
        <Slider
          value={downPayment}
          onChange={(value) => setDownPayment(Number(value))}
          maxValue={0.6}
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
          value={months}
          onChange={(value) => setMonths(Number(value))}
          minValue={12}
          maxValue={84}
          step={6}
          formatOptions={{ style: "unit", unit: "month", unitDisplay: "long" }}
        >
          <div className="flex items-center justify-between gap-3">
            <Label>Term</Label>
            <SliderInput className="w-28" />
          </div>
          <SliderTrack />
        </Slider>
        <DescriptionList className="border-t">
          <DescriptionTerm>Monthly payment</DescriptionTerm>
          <DescriptionDetails className="font-semibold tabular-nums">
            {euro.format(payment)}
          </DescriptionDetails>
          <DescriptionTerm>Down payment</DescriptionTerm>
          <DescriptionDetails className="tabular-nums">
            {euro.format(VEHICLE_PRICE * downPayment)}
          </DescriptionDetails>
          <DescriptionTerm>Total interest</DescriptionTerm>
          <DescriptionDetails className="tabular-nums">
            {euro.format(interest)} at {(ANNUAL_RATE * 100).toFixed(1)}% APR
          </DescriptionDetails>
        </DescriptionList>
      </CardContent>
    </Card>
  )
}
