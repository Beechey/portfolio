"use server"

import { createElement } from "react"
import { Resend } from "resend"
import ContactFormEmail from "@/email/contact-form-email"
import { person } from "@/lib/content"

/** On failure the visitor's own text comes back, so the form can keep it. */
type State = { status: "idle" | "sent" | "failed"; email?: string; message?: string }

export async function sendEmail(_previous: State, formData: FormData): Promise<State> {
  const email = formData.get("email")
  const message = formData.get("message")
  if (typeof email !== "string" || typeof message !== "string" || !email || !message) return { status: "failed" }

  try {
    // Resend throws without an API key, but reports a rejected email in `error`.
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: person.email,
      subject: "Message from portfolio",
      replyTo: email,
      react: createElement(ContactFormEmail, { message, email }),
    })
    if (error) throw error
    return { status: "sent" }
  } catch (error) {
    console.error("Contact form email failed", error)
    return { status: "failed", email, message }
  }
}
