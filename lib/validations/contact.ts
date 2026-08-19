import { z } from "zod"
import { serviceInterests } from "@/content/site"

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().max(120, "Company name is too long.").optional(),
  phone: z.string().trim().max(30, "Phone number is too long.").optional(),
  service: z
    .string()
    .refine(
      (value) => (serviceInterests as readonly string[]).includes(value),
      "Select a service.",
    ),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about what you need.")
    .max(500, "Message must be 500 characters or fewer."),
})

export type ContactInput = z.infer<typeof contactSchema>
