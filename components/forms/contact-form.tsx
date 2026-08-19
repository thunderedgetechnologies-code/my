"use client"

import { useActionState, useState, type ReactNode } from "react"
import { submitConsultation, type ContactState } from "@/app/actions/contact"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { serviceInterests } from "@/content/site"
import { cn } from "@/lib/utils"

const initialState: ContactState = { status: "idle" }

const fieldClass =
  "h-12 rounded-md border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:border-signal focus-visible:ring-signal/30"

export function ContactForm() {
  const [state, action, pending] = useActionState(submitConsultation, initialState)
  const [message, setMessage] = useState("")
  const [service, setService] = useState("")

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-8">
        <p className="font-mono text-[12px] tracking-[0.12em] text-signal uppercase">
          Received
        </p>
        <p className="mt-3 text-lg font-semibold text-white">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="service" value={service} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="fullName"
          label="Full name"
          required
          error={state.fieldErrors?.fullName}
        >
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            className={fieldClass}
          />
        </Field>
        <Field
          id="email"
          label="Email"
          required
          error={state.fieldErrors?.email}
        >
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
          />
        </Field>
        <Field id="company" label="Company" error={state.fieldErrors?.company}>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            className={fieldClass}
          />
        </Field>
        <Field id="phone" label="Phone" error={state.fieldErrors?.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </Field>
      </div>
      <Field
        id="service"
        label="Service interest"
        required
        error={state.fieldErrors?.service}
      >
        <Select value={service} onValueChange={setService}>
          <SelectTrigger
            id="service"
            className={cn(fieldClass, "w-full")}
          >
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {serviceInterests.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field
        id="message"
        label="Message"
        required
        error={state.fieldErrors?.message}
      >
        <Textarea
          id="message"
          name="message"
          required
          maxLength={500}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={cn(fieldClass, "min-h-[140px] py-3")}
        />
        <p className="mt-2 font-mono text-[11px] text-white/40">
          {message.length}/500
        </p>
      </Field>
      {state.status === "error" && state.message ? (
        <p className="text-sm text-red-300">{state.message}</p>
      ) : null}
      <Button type="submit" variant="inverse" size="lg" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  )
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 text-[13px] font-semibold text-white">
        {label}
        {required ? <span className="ml-1 text-white/45">*</span> : null}
      </Label>
      {children}
      {error ? <p className="mt-1.5 text-xs text-red-300">{error}</p> : null}
    </div>
  )
}
