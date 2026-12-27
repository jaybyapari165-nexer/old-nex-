"use client"

import { useState } from "react"
import { MenuIcon, XIcon } from "lucide-react"

import { Logo } from "@/components/logo"
import { navLinks } from "@/lib/content"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-[clamp(1rem,3.2vw,3rem)]">
        <a href="#top" aria-label="TenderNex India home" className="rounded-md">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-ink-2 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-sm transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href="/login" className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
            Client login
          </a>
          <a
            href="#contact"
            className="rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-deep"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-white text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-paper px-4 pb-5 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center border-b border-line text-base text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-center rounded-md bg-brand text-sm font-medium text-white"
            >
              Contact
            </a>
            <a
              href="/login"
              className="flex min-h-11 items-center justify-center rounded-md border border-line bg-white text-sm font-medium text-ink"
            >
              Client login
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
