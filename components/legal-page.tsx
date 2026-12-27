import { Logo } from "@/components/logo"

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <a href="/" aria-label="TenderNex India home">
        <Logo />
      </a>
      <h1 className="mt-10 text-3xl font-semibold tracking-tight">{title}</h1>
      <div className="mt-6 space-y-4 text-ink-2 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
      <a href="/" className="mt-10 inline-block text-sm font-medium text-brand underline underline-offset-2">
        Back to home
      </a>
    </main>
  )
}
