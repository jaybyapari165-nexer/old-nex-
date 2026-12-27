import type { Metadata } from "next"

import { Logo } from "@/components/logo"
import { company } from "@/lib/content"

export const metadata: Metadata = {
  title: "Client login",
  robots: { index: false, follow: false },
}

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center px-4 py-16">
      <a href="/" aria-label="TenderNex India home">
        <Logo />
      </a>
      <h1 className="mt-10 text-3xl font-semibold tracking-tight">Client portal</h1>
      <p className="mt-3 text-ink-2">
        The client portal is not open yet. It will hold your tender database, saved tenders and deadlines.
        To get access when it opens, contact us.
      </p>
      <p className="mt-6 text-ink-2">
        <a className="underline underline-offset-2" href={`tel:${company.phoneTel}`}>
          {company.phoneDisplay}
        </a>{" "}
        ·{" "}
        <a className="underline underline-offset-2" href={`mailto:${company.email}`}>
          {company.email}
        </a>
      </p>
      <a href="/" className="mt-8 text-sm font-medium text-brand underline underline-offset-2">
        Back to home
      </a>
    </main>
  )
}
