"use client"

import { useState } from "react"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import { Label } from "@/registry/preskok/ui/preskok-ui/field"
import { Input } from "@/registry/preskok/ui/preskok-ui/input"
import { TextField } from "@/registry/preskok/ui/preskok-ui/text-field"
import {
  Wizard,
  WizardButtons,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "@/registry/preskok/ui/preskok-ui/wizard"

export default function WizardPreskokDemo() {
  // Inactive panels unmount, so field values live above the wizard to survive going back.
  const [vin, setVin] = useState("")
  const [mileage, setMileage] = useState("")
  const [price, setPrice] = useState("")
  const [isPublished, setPublished] = useState(false)

  return (
    <Wizard className="w-2xl max-w-full">
      <WizardStepList aria-label="New listing">
        <WizardStep id="vehicle">Vehicle</WizardStep>
        <WizardStep id="photos">Photos</WizardStep>
        <WizardStep id="price">Price</WizardStep>
        <WizardStep id="review">Review</WizardStep>
      </WizardStepList>
      <WizardPanels className="min-h-24">
        <WizardPanel id="vehicle">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField value={vin} onChange={setVin}>
              <Label>VIN</Label>
              <Input placeholder="WVWZZZ1KZ6W000001" />
            </TextField>
            <TextField value={mileage} onChange={setMileage}>
              <Label>Mileage (km)</Label>
              <Input inputMode="numeric" placeholder="84 000" />
            </TextField>
          </div>
        </WizardPanel>
        <WizardPanel id="photos">
          <p className="text-muted-foreground">
            Add at least six photos: front, rear, both sides, interior and
            odometer.
          </p>
        </WizardPanel>
        <WizardPanel id="price">
          <TextField value={price} onChange={setPrice} className="max-w-xs">
            <Label>Asking price (EUR)</Label>
            <Input inputMode="decimal" placeholder="12 400" />
          </TextField>
        </WizardPanel>
        <WizardPanel id="review">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
            <dt className="text-muted-foreground">VIN</dt>
            <dd>{vin || "—"}</dd>
            <dt className="text-muted-foreground">Mileage</dt>
            <dd>{mileage ? `${mileage} km` : "—"}</dd>
            <dt className="text-muted-foreground">Price</dt>
            <dd>{price ? `€${price}` : "—"}</dd>
          </dl>
        </WizardPanel>
      </WizardPanels>
      <WizardButtons
        finish={
          <Button onPress={() => setPublished(true)}>Publish listing</Button>
        }
      />
      <p aria-live="polite" className="text-sm/6 text-muted-foreground">
        {isPublished && "Listing published to dealers."}
      </p>
    </Wizard>
  )
}
