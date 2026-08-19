"use server"

import { contactSchema } from "@/lib/validations/contact"

export type ContactState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<keyof typeof contactSchema.shape, string>>
}

export async function submitConsultation(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
    service: formData.get("service"),
    message: formData.get("message"),
  })

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === "string" && !(key in fieldErrors)) {
        fieldErrors[key as keyof typeof contactSchema.shape] = issue.message
      }
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors,
    }
  }

  // Inbox wiring: set CONTACT_INBOX later and connect a mail/CRM provider here.
  // Do not log personal fields.
  void parsed.data.service

  return {
    status: "success",
    message:
      "Thank you. We will respond during business hours with a clear next step.",
  }
}
