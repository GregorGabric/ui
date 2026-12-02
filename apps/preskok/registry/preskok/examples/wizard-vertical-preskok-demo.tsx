"use client"

import { useState } from "react"
import type { Key } from "react-aria-components/Wizard"

import { Button } from "@/registry/preskok/ui/preskok-ui/button"
import { Description, Label } from "@/registry/preskok/ui/preskok-ui/field"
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

export default function WizardVerticalPreskokDemo() {
  const [company, setCompany] = useState("")
  const [vat, setVat] = useState("")
  const [email, setEmail] = useState("")
  const [step, setStep] = useState<Key>("company")
  const [isSubmitted, setSubmitted] = useState(false)

  // Steps count as completed in order: a step is only completed when every step before it is.
  // React Aria unlocks everything up to the step after the last completed key, so a later
  // completed step would otherwise keep the flow open after an earlier field is cleared.
  const stepIsValid = [
    company.trim() !== "",
    vat.trim() !== "",
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  ]

  const validStepCount = stepIsValid.includes(false)
    ? stepIsValid.indexOf(false)
    : stepIsValid.length

  const completedKeys = ["company", "billing", "contact"].slice(
    0,
    validStepCount
  )

  return (
    <Wizard
      orientation="vertical"
      selectedKey={step}
      onSelectionChange={setStep}
      completedKeys={completedKeys}
      className="w-2xl max-w-full"
    >
      <WizardStepList aria-label="Dealer onboarding">
        <WizardStep id="company" description="Legal name">
          Company
        </WizardStep>
        <WizardStep id="billing" description="VAT number">
          Billing
        </WizardStep>
        <WizardStep id="contact" description="Primary contact">
          Contact
        </WizardStep>
        <WizardStep id="done">Done</WizardStep>
      </WizardStepList>
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <WizardPanels className="min-h-28">
          <WizardPanel id="company">
            <TextField value={company} onChange={setCompany} isRequired>
              <Label>Company name</Label>
              <Input placeholder="Avtohiša Novak d.o.o." />
            </TextField>
          </WizardPanel>
          <WizardPanel id="billing">
            <TextField value={vat} onChange={setVat} isRequired>
              <Label>VAT number</Label>
              <Input placeholder="SI12345678" />
              <Description>Used on every invoice we issue.</Description>
            </TextField>
          </WizardPanel>
          <WizardPanel id="contact">
            <TextField
              value={email}
              onChange={setEmail}
              type="email"
              isRequired
            >
              <Label>Email</Label>
              <Input placeholder="sales@dealer.si" />
            </TextField>
          </WizardPanel>
          <WizardPanel id="done">
            <p className="text-muted-foreground">
              {company} is ready to submit for review.
            </p>
          </WizardPanel>
        </WizardPanels>
        <WizardButtons
          finish={
            <Button onPress={() => setSubmitted(true)}>
              Submit for review
            </Button>
          }
        />
        <p aria-live="polite" className="text-sm/6 text-muted-foreground">
          {isSubmitted && "Submitted. We review new dealers within one day."}
        </p>
      </div>
    </Wizard>
  )
}
