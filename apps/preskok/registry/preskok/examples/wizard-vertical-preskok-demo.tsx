"use client"

import { useState } from "react"
import { CheckCircle2Icon } from "lucide-react"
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
import {
  Description,
  FieldError,
  Label,
} from "@/registry/preskok/ui/preskok-ui/field"
import { Input } from "@/registry/preskok/ui/preskok-ui/input"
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

const STEPS = ["company", "billing", "contact", "review"] as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Two letters, then 2 to 12 digits or letters, e.g. SI12345678 or ATU12345678.

const VAT_PATTERN = /^[A-Z]{2}[0-9A-Z]{2,12}$/

const countries = [
  { id: "SI", name: "Slovenia" },
  { id: "HR", name: "Croatia" },
  { id: "AT", name: "Austria" },
  { id: "IT", name: "Italy" },
]

interface Dealer {
  company: string
  registration: string
  country: Key | null
  vat: string
  invoiceEmail: string
  contactName: string
  contactEmail: string
  phone: string
  acceptsTerms: boolean
}

const emptyDealer: Dealer = {
  company: "",
  registration: "",
  country: "SI",
  vat: "",
  invoiceEmail: "",
  contactName: "",
  contactEmail: "",
  phone: "",
  acceptsTerms: false,
}

export default function WizardVerticalPreskokDemo() {
  const [dealer, setDealer] = useState(emptyDealer)
  const [step, setStep] = useState<Key>("company")
  const [isSubmitted, setSubmitted] = useState(false)

  function update(patch: Partial<Dealer>) {
    setDealer((current) => ({ ...current, ...patch }))
  }

  const vat = dealer.vat.replaceAll(" ", "").toUpperCase()

  const stepIsValid = [
    dealer.company.trim() !== "" &&
      dealer.registration.trim() !== "" &&
      dealer.country != null,
    VAT_PATTERN.test(vat) && EMAIL_PATTERN.test(dealer.invoiceEmail),
    dealer.contactName.trim() !== "" && EMAIL_PATTERN.test(dealer.contactEmail),
  ]

  const validStepCount = stepIsValid.includes(false)
    ? stepIsValid.indexOf(false)
    : stepIsValid.length
  // Steps count as completed in order: React Aria unlocks everything up to the step after
  // the last completed key, so a later completed step would otherwise keep the flow open
  // after an earlier field is cleared.

  const completedKeys = STEPS.slice(0, validStepCount)
  const currentStepIndex = STEPS.findIndex((key) => key === step)

  const isCurrentStepIncomplete =
    currentStepIndex < stepIsValid.length && !stepIsValid[currentStepIndex]

  const countryName = countries.find((c) => c.id === dealer.country)?.name

  if (isSubmitted) {
    return (
      <Card className="w-2xl max-w-full">
        <CardContent className="flex flex-col items-start gap-3">
          <CheckCircle2Icon className="size-6" />
          <div>
            <p className="font-semibold">Application submitted</p>
            <p className="text-sm text-muted-foreground">
              We review new dealers within one business day and send the result
              to {dealer.contactEmail}.
            </p>
          </div>
          <Button
            intent="outline"
            onPress={() => {
              setDealer(emptyDealer)
              setStep("company")
              setSubmitted(false)
            }}
          >
            Start over
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-2xl max-w-full">
      <CardHeader
        title="Become a dealer"
        description="Four short steps. You can go back and change anything before submitting."
      />
      <CardContent>
        <Wizard
          orientation="vertical"
          selectedKey={step}
          onSelectionChange={setStep}
          completedKeys={completedKeys}
        >
          <WizardStepList aria-label="Dealer onboarding">
            <WizardStep id="company" description="Legal details">
              Company
            </WizardStep>
            <WizardStep id="billing" description="VAT and invoices">
              Billing
            </WizardStep>
            <WizardStep id="contact" description="Who we talk to">
              Contact
            </WizardStep>
            <WizardStep id="review" description="Check and submit">
              Review
            </WizardStep>
          </WizardStepList>

          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <WizardPanels>
              <WizardPanel id="company">
                <div className="grid gap-4">
                  <TextField
                    value={dealer.company}
                    onChange={(company) => update({ company })}
                    isRequired
                  >
                    <Label>Company name</Label>
                    <Input placeholder="Avtohiša Novak d.o.o." />
                  </TextField>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                      value={dealer.registration}
                      onChange={(registration) => update({ registration })}
                      isRequired
                    >
                      <Label>Registration number</Label>
                      <Input placeholder="8765432000" />
                    </TextField>
                    <Select
                      value={dealer.country}
                      onChange={(country) => update({ country })}
                      isRequired
                    >
                      <Label>Country</Label>
                      <SelectTrigger />
                      <SelectContent items={countries}>
                        {(country) => <SelectItem>{country.name}</SelectItem>}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </WizardPanel>

              <WizardPanel id="billing">
                <div className="grid gap-4">
                  <TextField
                    value={dealer.vat}
                    onChange={(value) => update({ vat: value })}
                    isRequired
                    isInvalid={vat.length >= 4 && !VAT_PATTERN.test(vat)}
                  >
                    <Label>VAT number</Label>
                    <Input placeholder="SI12345678" className="uppercase" />
                    <Description>
                      Country prefix followed by the number.
                    </Description>
                    <FieldError>
                      Start with the two-letter country code.
                    </FieldError>
                  </TextField>
                  <TextField
                    type="email"
                    value={dealer.invoiceEmail}
                    onChange={(invoiceEmail) => update({ invoiceEmail })}
                    isRequired
                  >
                    <Label>Invoice email</Label>
                    <Input placeholder="accounting@dealer.si" />
                    <Description>Every invoice we issue goes here.</Description>
                  </TextField>
                </div>
              </WizardPanel>

              <WizardPanel id="contact">
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    value={dealer.contactName}
                    onChange={(contactName) => update({ contactName })}
                    isRequired
                    className="sm:col-span-2"
                  >
                    <Label>Full name</Label>
                    <Input placeholder="Maja Novak" />
                  </TextField>
                  <TextField
                    type="email"
                    value={dealer.contactEmail}
                    onChange={(contactEmail) => update({ contactEmail })}
                    isRequired
                  >
                    <Label>Email</Label>
                    <Input placeholder="maja@dealer.si" />
                  </TextField>
                  <TextField
                    type="tel"
                    value={dealer.phone}
                    onChange={(phone) => update({ phone })}
                  >
                    <Label>Phone (optional)</Label>
                    <Input placeholder="+386 40 123 456" />
                  </TextField>
                </div>
              </WizardPanel>

              <WizardPanel id="review">
                <div className="grid gap-4">
                  <DescriptionList>
                    <DescriptionTerm>Company</DescriptionTerm>
                    <DescriptionDetails>
                      {dealer.company}, {countryName}
                    </DescriptionDetails>
                    <DescriptionTerm>Registration</DescriptionTerm>
                    <DescriptionDetails>
                      {dealer.registration}
                    </DescriptionDetails>
                    <DescriptionTerm>VAT</DescriptionTerm>
                    <DescriptionDetails>{vat}</DescriptionDetails>
                    <DescriptionTerm>Invoices</DescriptionTerm>
                    <DescriptionDetails>
                      {dealer.invoiceEmail}
                    </DescriptionDetails>
                    <DescriptionTerm>Contact</DescriptionTerm>
                    <DescriptionDetails>
                      {dealer.contactName}, {dealer.contactEmail}
                    </DescriptionDetails>
                  </DescriptionList>
                  <Checkbox
                    isSelected={dealer.acceptsTerms}
                    onChange={(acceptsTerms) => update({ acceptsTerms })}
                  >
                    I accept the dealer terms and the data processing agreement
                  </Checkbox>
                </div>
              </WizardPanel>
            </WizardPanels>

            <div className="grid gap-2">
              <WizardButtons
                finish={
                  <Button
                    isDisabled={!dealer.acceptsTerms}
                    onPress={() => setSubmitted(true)}
                  >
                    Submit application
                  </Button>
                }
              />
              {isCurrentStepIncomplete && (
                <p className="text-end text-sm text-muted-foreground">
                  Fill in the required fields to continue.
                </p>
              )}
            </div>
          </div>
        </Wizard>
      </CardContent>
    </Card>
  )
}
