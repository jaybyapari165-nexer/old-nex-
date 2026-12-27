"use client"

import { useState } from "react"

const interests = [
  "Tender updates",
  "Documentation support",
  "BOQ tender filling",
  "GeM catalogue",
  "Commission plan",
  "Not sure yet",
] as const

type Status = "idle" | "sending" | "done" | "error"

const field =
  "w-full rounded-md border border-input bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink-3 focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    setMessage("")
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error ?? "Something went wrong")
      setStatus("done")
      form.reset()
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Something went wrong")
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-lg border border-line bg-white p-6">
        <h3 className="text-lg font-semibold">Enquiry received</h3>
        <p className="mt-2 text-ink-2">
          Thank you. We will call or message you on the number you gave. If it is urgent, call or WhatsApp us.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-white p-5 sm:p-6" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Company
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Phone
          <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          What do you need help with
          <select name="interest" defaultValue="" required className={field}>
            <option value="" disabled>
              Choose one
            </option>
            {interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Message
          <textarea name="message" rows={4} className={field} />
        </label>
      </div>

      {/* Honeypot: real people never fill this */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-4 flex items-start gap-3 text-sm text-ink-2">
        <input name="consent" type="checkbox" required className="mt-1 size-4 accent-brand" />
        <span>
          I agree that TenderNex India may contact me about this enquiry. See the{" "}
          <a href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {message}. Please call or WhatsApp us instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-6 text-base font-medium text-white transition-colors hover:bg-brand-deep disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send enquiry"}
      </button>
    </form>
  )
}
