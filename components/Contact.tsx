"use client"

import Image from "next/image"
import { useActionState } from "react"
import { sendEmail } from "@/actions/sendEmail"
import { person } from "@/lib/content"

const field = "mt-2 block w-full rounded-md border-2 border-navy bg-white px-4 pt-3 pb-2.5"

export default function Contact() {
  const [state, action, pending] = useActionState(sendEmail, { status: "idle" })

  return (
    <section id="contact" className="bg-gold py-24 lg:py-32">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <Image src="/portrait.jpeg" alt={person.name} width={627} height={627} sizes="9rem" className="size-36 rounded-full" />
          <h2 className="mt-8 max-w-[12ch] text-[clamp(3rem,7vw,7rem)] leading-[0.88]">Tell me what you’re working on</h2>
          <p className="mt-6 max-w-md text-xl leading-normal">
            I like hearing about applied machine learning, agents, hardware, and anything where a model has to answer to somebody.
          </p>
          <ul className="mt-8 space-y-2">
            <li>
              <a href={`mailto:${person.email}`} className="link">
                {person.email}
              </a>
            </li>
            <li>
              <a href={person.github} className="link">
                GitHub
              </a>
            </li>
            <li>
              <a href={person.linkedin} className="link">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <form action={action} className="max-w-xl">
          <label htmlFor="email" className="font-semibold">
            Your email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={500} defaultValue={state.email} className={field} />

          <label htmlFor="message" className="mt-6 block font-semibold">
            Message
          </label>
          {/* Keyed so React puts the text back after a failed send: it resets the form after every action. */}
          <textarea key={state.message} id="message" name="message" required maxLength={5000} rows={7} defaultValue={state.message} className={field} />

          <button type="submit" disabled={pending} className="button mt-6 cursor-pointer disabled:cursor-wait disabled:opacity-70">
            {pending ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="mt-4 min-h-[1.55em] font-semibold">
            {state.status === "sent" && "Message sent. I’ll reply by email."}
            {state.status === "failed" && `The message didn’t send. Try again, or email me at ${person.email}.`}
          </p>
        </form>
      </div>
    </section>
  )
}
