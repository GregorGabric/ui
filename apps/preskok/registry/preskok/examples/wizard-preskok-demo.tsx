"use client"

import { useState } from "react"
import { CheckCircle2Icon, ImageIcon, XIcon } from "lucide-react"
import type { Key } from "react-aria-components/Wizard"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import {
  Card,
  CardContent,
  CardHeader,
} from "@/registry/preskok/ui/preskok-ui/card"
import { Checkbox } from "@/registry/preskok/ui/preskok-ui/checkbox"
import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from "@/registry/preskok/ui/preskok-ui/description-list"
import { DropZone } from "@/registry/preskok/ui/preskok-ui/drop-zone"
import {
  Description,
  FieldError,
  Label,
} from "@/registry/preskok/ui/preskok-ui/field"
import { FileTrigger } from "@/registry/preskok/ui/preskok-ui/file-trigger"
import { Input } from "@/registry/preskok/ui/preskok-ui/input"
import {
  NumberField,
  NumberInput,
} from "@/registry/preskok/ui/preskok-ui/number-field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/registry/preskok/ui/preskok-ui/select"
import { TextField } from "@/registry/preskok/ui/preskok-ui/text-field"
import {
  Wizard,
  WizardButtons,
  WizardPanel,
  WizardPanels,
  WizardStep,
  WizardStepList,
} from "@/registry/preskok/ui/preskok-ui/wizard"

const STEPS = ["vehicle", "photos", "price", "review"] as const
const MIN_PHOTOS = 3
// 17 characters; VINs never use I, O or Q.

const VIN_PATTERN = /^[A-HJ-NPR-Z0-9]{17}$/

const makes = [
  { id: "skoda", name: "Škoda" },
  { id: "volkswagen", name: "Volkswagen" },
  { id: "bmw", name: "BMW" },
  { id: "renault", name: "Renault" },
]

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

interface Photo {
  id: string
  name: string
}

interface Listing {
  make: Key | null
  model: string
  year: number
  vin: string
  mileage: number
  photos: Array<Photo>
  price: number
  isNegotiable: boolean
}

const emptyListing: Listing = {
  make: null,
  model: "",
  year: 2021,
  vin: "",
  mileage: Number.NaN,
  photos: [],
  price: Number.NaN,
  isNegotiable: true,
}

/** A rough market range from age and mileage, standing in for a pricing API. */
function suggestedPrice(year: number, mileage: number) {
  const age = Math.max(0, 2026 - year)
  const km = Number.isNaN(mileage) ? 0 : mileage
  const middle = Math.max(1500, 32000 * 0.86 ** age - km * 0.04)

  return [Math.round(middle * 0.92), Math.round(middle * 1.08)]
}

export default function WizardPreskokDemo() {
  // Inactive panels unmount, so the listing lives above the wizard and survives going back.
  const [listing, setListing] = useState(emptyListing)
  const [step, setStep] = useState<Key>("vehicle")
  const [isPublished, setPublished] = useState(false)

  function update(patch: Partial<Listing>) {
    setListing((current) => ({ ...current, ...patch }))
  }

  function addPhotos(names: Array<string>) {
    update({
      photos: [
        ...listing.photos,
        ...names.map((name) => ({ id: crypto.randomUUID(), name })),
      ],
    })
  }

  const vin = listing.vin.toUpperCase()
  const isVinValid = VIN_PATTERN.test(vin)

  const stepIsValid = [
    listing.make != null &&
      listing.model.trim() !== "" &&
      isVinValid &&
      !Number.isNaN(listing.mileage),
    listing.photos.length >= MIN_PHOTOS,
    listing.price > 0,
  ]

  const validStepCount = stepIsValid.includes(false)
    ? stepIsValid.indexOf(false)
    : stepIsValid.length
  // Completed in order, so clearing an earlier field locks the steps after it again.

  const completedKeys = STEPS.slice(0, validStepCount)
  const currentStepIndex = STEPS.findIndex((key) => key === step)

  const isCurrentStepIncomplete =
    currentStepIndex < stepIsValid.length && !stepIsValid[currentStepIndex]

  const [low, high] = suggestedPrice(listing.year, listing.mileage)
  const makeName = makes.find((make) => make.id === listing.make)?.name

  if (isPublished) {
    return (
      <Card className="w-2xl max-w-full">
        <CardContent className="flex flex-col items-start gap-3">
          <CheckCircle2Icon className="size-6" />
          <div>
            <p className="font-semibold">Listing published</p>
            <p className="text-sm text-muted-foreground">
              {makeName} {listing.model} is now visible to dealers at{" "}
              {euro.format(listing.price)}.
            </p>
          </div>
          <Button
            intent="outline"
            onPress={() => {
              setListing(emptyListing)
              setStep("vehicle")
              setPublished(false)
            }}
          >
            List another vehicle
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-2xl max-w-full">
      <CardHeader
        title="List a vehicle"
        description="Dealers see the listing as soon as it is published."
      />
      <CardContent>
        <Wizard
          selectedKey={step}
          onSelectionChange={setStep}
          completedKeys={completedKeys}
        >
          <WizardStepList aria-label="New listing">
            <WizardStep id="vehicle">Vehicle</WizardStep>
            <WizardStep id="photos">Photos</WizardStep>
            <WizardStep id="price">Price</WizardStep>
            <WizardStep id="review">Review</WizardStep>
          </WizardStepList>

          <WizardPanels>
            <WizardPanel id="vehicle">
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  placeholder="Select a make"
                  value={listing.make}
                  onChange={(make) => update({ make })}
                  isRequired
                >
                  <Label>Make</Label>
                  <SelectTrigger />
                  <SelectContent items={makes}>
                    {(make) => <SelectItem>{make.name}</SelectItem>}
                  </SelectContent>
                </Select>
                <TextField
                  value={listing.model}
                  onChange={(model) => update({ model })}
                  isRequired
                >
                  <Label>Model</Label>
                  <Input placeholder="Octavia 2.0 TDI" />
                </TextField>
                <TextField
                  value={listing.vin}
                  onChange={(value) => update({ vin: value.toUpperCase() })}
                  maxLength={17}
                  isRequired
                  isInvalid={vin.length === 17 && !isVinValid}
                  className="sm:col-span-2"
                >
                  <Label>VIN</Label>
                  <Input
                    placeholder="TMBJJ7NE8J0000003"
                    className="font-mono uppercase"
                  />
                  <Description>
                    {vin.length}/17 characters. Letters I, O and Q are not used.
                  </Description>
                  <FieldError>VINs never contain I, O or Q.</FieldError>
                </TextField>
                <NumberField
                  value={listing.year}
                  onChange={(year) => update({ year })}
                  minValue={1990}
                  maxValue={2026}
                  formatOptions={{ useGrouping: false }}
                >
                  <Label>First registration</Label>
                  <NumberInput />
                </NumberField>
                <NumberField
                  value={listing.mileage}
                  onChange={(mileage) => update({ mileage })}
                  minValue={0}
                  step={1000}
                  formatOptions={{ style: "unit", unit: "kilometer" }}
                  isRequired
                >
                  <Label>Mileage</Label>
                  <NumberInput placeholder="84,000 km" />
                </NumberField>
              </div>
            </WizardPanel>

            <WizardPanel id="photos">
              <div className="grid gap-4">
                <DropZone
                  className="max-w-none"
                  getDropOperation={(types) =>
                    types.has("image/jpeg") || types.has("image/png")
                      ? "copy"
                      : "cancel"
                  }
                  onDrop={(event) =>
                    addPhotos(
                      event.items.flatMap((item) =>
                        item.kind === "file" ? [item.name] : []
                      )
                    )
                  }
                >
                  <ImageIcon className="size-5 text-muted-foreground" />
                  <p className="font-medium">Drop photos here</p>
                  <p className="text-muted-foreground">
                    Front, rear, both sides, interior and odometer. JPEG or PNG.
                  </p>
                  <FileTrigger
                    acceptedFileTypes={["image/jpeg", "image/png"]}
                    allowsMultiple
                    size="sm"
                    onSelect={(files) =>
                      addPhotos(Array.from(files ?? [], (file) => file.name))
                    }
                  >
                    Choose files
                  </FileTrigger>
                </DropZone>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {listing.photos.length} of {MIN_PHOTOS} required photos
                  </span>
                  <Button
                    intent="plain"
                    size="sm"
                    onPress={() =>
                      addPhotos(["front.jpg", "rear.jpg", "interior.jpg"])
                    }
                  >
                    Add sample photos
                  </Button>
                </div>
                {listing.photos.length > 0 && (
                  <ul className="divide-y rounded-lg border text-sm">
                    {listing.photos.map((photo) => (
                      <li
                        key={photo.id}
                        className="flex items-center justify-between gap-3 py-1 ps-3 pe-1"
                      >
                        <span className="truncate">{photo.name}</span>
                        <Button
                          intent="plain"
                          size="sq-xs"
                          aria-label={`Remove ${photo.name}`}
                          onPress={() =>
                            update({
                              photos: listing.photos.filter(
                                (item) => item.id !== photo.id
                              ),
                            })
                          }
                        >
                          <XIcon />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </WizardPanel>

            <WizardPanel id="price">
              <div className="grid max-w-sm gap-4">
                <NumberField
                  value={listing.price}
                  onChange={(price) => update({ price })}
                  minValue={0}
                  step={100}
                  formatOptions={{
                    style: "currency",
                    currency: "EUR",
                    maximumFractionDigits: 0,
                  }}
                  isRequired
                >
                  <Label>Asking price</Label>
                  <NumberInput placeholder="€12,400" />
                  <Description>
                    Similar vehicles sell for {euro.format(low)} to{" "}
                    {euro.format(high)}.
                  </Description>
                </NumberField>
                <Checkbox
                  isSelected={listing.isNegotiable}
                  onChange={(isNegotiable) => update({ isNegotiable })}
                >
                  Accept offers below the asking price
                </Checkbox>
              </div>
            </WizardPanel>

            <WizardPanel id="review">
              <DescriptionList>
                <DescriptionTerm>Vehicle</DescriptionTerm>
                <DescriptionDetails>
                  <ReviewValue
                    label="vehicle"
                    onEdit={() => setStep("vehicle")}
                  >
                    {makeName} {listing.model}, {listing.year}
                  </ReviewValue>
                </DescriptionDetails>
                <DescriptionTerm>VIN</DescriptionTerm>
                <DescriptionDetails>
                  <ReviewValue label="VIN" onEdit={() => setStep("vehicle")}>
                    <span className="font-mono">{vin}</span>
                  </ReviewValue>
                </DescriptionDetails>
                <DescriptionTerm>Mileage</DescriptionTerm>
                <DescriptionDetails>
                  <ReviewValue
                    label="mileage"
                    onEdit={() => setStep("vehicle")}
                  >
                    {listing.mileage.toLocaleString("en-IE")} km
                  </ReviewValue>
                </DescriptionDetails>
                <DescriptionTerm>Photos</DescriptionTerm>
                <DescriptionDetails>
                  <ReviewValue label="photos" onEdit={() => setStep("photos")}>
                    {listing.photos.length} photos
                  </ReviewValue>
                </DescriptionDetails>
                <DescriptionTerm>Price</DescriptionTerm>
                <DescriptionDetails>
                  <ReviewValue label="price" onEdit={() => setStep("price")}>
                    {euro.format(listing.price)}
                    {listing.isNegotiable && ", open to offers"}
                  </ReviewValue>
                </DescriptionDetails>
              </DescriptionList>
            </WizardPanel>
          </WizardPanels>

          <div className="grid gap-2">
            <WizardButtons
              finish={
                <Button onPress={() => setPublished(true)}>
                  Publish listing
                </Button>
              }
            />
            {isCurrentStepIncomplete && (
              <p className="text-end text-sm text-muted-foreground">
                Fill in the required fields to continue.
              </p>
            )}
          </div>
        </Wizard>
      </CardContent>
    </Card>
  )
}

function ReviewValue({
  children,
  label,
  onEdit,
}: {
  children: React.ReactNode
  label: string
  onEdit: () => void
}) {
  return (
    <span className="flex items-center justify-between gap-3">
      <span>{children}</span>
      <Button
        intent="plain"
        size="xs"
        aria-label={`Edit ${label}`}
        onPress={onEdit}
      >
        Edit
      </Button>
    </span>
  )
}
