import {
  CheckIcon,
  ClipboardListIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GavelIcon,
  LandmarkIcon,
  ListChecksIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MinusIcon,
  PackageCheckIcon,
  PhoneIcon,
  SearchIcon,
  SendIcon,
  ShoppingCartIcon,
  StoreIcon,
  TrendingDownIcon,
  type LucideIcon,
} from "lucide-react"

import { Logo } from "@/components/logo"
import { SiteHeader } from "@/components/site-header"
import { EnquiryForm } from "@/components/enquiry-form"
import { Hero3DLazy } from "@/components/hero-3d-lazy"
import { TiltPhoto } from "@/components/tilt-photo"
import { PageEffects } from "@/components/page-effects"
import { StageSlider } from "@/components/stage-slider"
import { SceneLazy } from "@/components/section-scene-lazy"
import {
  audience,
  commissionPlan,
  company,
  experience,
  extraCharges,
  feeTerms,
  journey,
  planMatrix,
  rupees,
  services,
  steps,
  tenderTypes,
} from "@/lib/content"
import { getSiteData } from "@/lib/site-data"

const serviceIcons: LucideIcon[] = [
  SearchIcon,
  ListChecksIcon,
  FileTextIcon,
  SendIcon,
  StoreIcon,
  GavelIcon,
  PackageCheckIcon,
]
const typeIcons: LucideIcon[] = [ClipboardListIcon, ShoppingCartIcon, TrendingDownIcon, LandmarkIcon]

function SectionHead({ title, intro, id, light = false }: { title: string; intro?: string; id?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl" data-reveal="up">
      <h2
        id={id}
        className={`text-[clamp(1.75rem,1.1rem+1.8vw,2.75rem)] font-semibold leading-tight tracking-tight ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/75" : "text-ink-2"}`}>{intro}</p>}
    </div>
  )
}

const wrap = "mx-auto max-w-[90rem] px-[clamp(1rem,3.2vw,3rem)]"
const sec = "py-[clamp(3.5rem,7vw,7rem)]"
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-7 text-base font-medium text-white shadow-sm transition-colors hover:bg-brand-deep"
const lightBtn =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-7 text-base font-medium text-navy transition-colors hover:bg-brand-tint"
const ghostBtn =
  "inline-flex min-h-12 items-center justify-center rounded-lg border border-white/35 px-7 text-base font-medium text-white transition-colors hover:bg-white/10"
const card = "rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(20,48,74,0.04)]"

const buildJsonLd = (faqs: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${company.siteUrl}/#organization`,
      name: company.name,
      url: company.siteUrl,
      email: company.email,
      telephone: "+91-6294931919",
      taxID: company.gstin,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sodepur, Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      availableLanguage: ["English", "Hindi", "Bengali"],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
})

export const revalidate = 3600

export default async function HomePage() {
  const { plans, faqs, featuredTenders, updates, wins } = await getSiteData()
  const jsonLd = buildJsonLd(faqs)
  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello TenderNex India, I would like help with tenders.")}`
  const shownTenders = featuredTenders.filter((t) => t.sourceUrl && t.lastUpdated)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <PageEffects />

      <main id="main">
        {/* 1. Hero */}
        <section id="top" className="bg-navy text-white">
          <div className={`${wrap} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-10 lg:[@media(min-height:620px)]:min-h-[calc(100svh-7.5rem)]`}>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-sky">
                <span className="size-1.5 rounded-full bg-sky" aria-hidden="true" />
                Government tenders and GeM, from Kolkata
              </p>
              <h1 className="mt-6 text-[clamp(2.25rem,1.1rem+2.5vw,4.5rem)] font-semibold leading-[1.08] tracking-tight">
                Government and GeM tenders, with a team that handles the paperwork
              </h1>
              <p className="mt-6 max-w-xl text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] text-white/80">
                TenderNex India finds tenders that suit your business, checks your eligibility, prepares the
                documents, submits the bid, and supports you after the award.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className={lightBtn}>
                  Start an enquiry
                </a>
                <a href="#plans" className={ghostBtn}>
                  See plans and fees
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
                <div>
                  <dt className="text-sm text-white/60">Experience</dt>
                  <dd className="mt-1 text-2xl font-semibold">{experience.years} years</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/60">Monthly plans</dt>
                  <dd className="mt-1 text-2xl font-semibold">{plans.length}</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/60">Support</dt>
<dd className="mt-1 text-2xl font-semibold">End to end</dd>
                </div>
              </dl>
            </div>

            <div className="relative h-[clamp(18rem,55svh,26rem)] lg:h-[clamp(20rem,calc(100svh-12rem),40rem)]">
              <div className="absolute inset-0 rounded-3xl bg-navy-deep/60" aria-hidden="true" />
              <div className="absolute inset-0">
                <Hero3DLazy />
              </div>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className={`${wrap} flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-sm text-white/70`}>
              <span className="font-medium text-white">Built for</span>
              {audience.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Tender file: nine stages, slides sideways as you scroll */}
        <section id="tender-file" className="border-b border-line bg-white py-16 sm:py-24" aria-labelledby="file-h">
          <div className={wrap}>
            <SectionHead
              id="file-h"
              title="Nine stages, one tender file"
              intro="Every tender we take on follows the same file, from the first search to the last payment document."
            />
            <StageSlider stages={journey} />
          </div>
        </section>

        {/* 2. What we do */}
        <section id="what-we-do" className={sec} aria-labelledby="what-we-do-h">
          <div className={wrap}>
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.75fr] lg:gap-12">
              <SectionHead
              id="what-we-do-h"
              title="What we do"
              intro="Seven services that cover a tender from the first search to the last payment document."
            />
              <SceneLazy kind="gem" className="hidden h-[clamp(11rem,22vw,17rem)] sm:block" />
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const Icon = serviceIcons[i]
                return (
                  <li
                    key={s.title}
                    data-tilt
                    data-reveal="up"
                    className={`${card} p-6 transition-colors hover:border-brand/50 ${i === 6 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                  >
                    <span className="flex size-11 items-center justify-center rounded-lg bg-brand-tint text-brand-deep">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-ink-2">{s.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 3. Tender types */}
        <section id="tender-types" className={`${sec} border-y border-line bg-white`} aria-labelledby="types-h">
          <div className={wrap}>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
              <SectionHead
                id="types-h"
                title="Tender types we handle"
                intro="Buyers publish tenders in different forms. We prepare each one the way its portal and conditions ask."
              />
              <TiltPhoto
                src="/images/textile-workers.jpg"
                alt="Two workers sorting linen in a factory"
                caption="Stock photo (Pexels). For suppliers and manufacturers of every size."
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tenderTypes.map((t, i) => {
                const Icon = typeIcons[i]
                return (
                  <li key={t.title} data-tilt data-reveal="up" className="rounded-xl bg-paper p-6">
                    <Icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-semibold">{t.title}</h3>
                    <p className="mt-2 text-ink-2">{t.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 4. How we work */}
        <section id="how-we-work" className={sec} aria-labelledby="how-h">
          <div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionHead id="how-h" title="How we work" intro="From your first message to payment follow-up, in six steps." />
                <TiltPhoto
                  className="mt-10"
                  src="/images/office-discussion.jpg"
                  alt="Professionals discussing documents in an office"
                  caption="Stock photo (Pexels)."
                  sizes="(min-width: 1024px) 35vw, 100vw"
                />
              </div>
              <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal="up" className="relative border-t-2 border-ink pt-5">
                    <span className="font-mono text-sm text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 text-ink-2">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 5. Plans and pricing */}
        <section id="plans" className={`${sec} border-y border-line bg-white`} aria-labelledby="plans-h">
          <div className={wrap}>
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.75fr] lg:gap-12">
              <SectionHead
              id="plans-h"
              title="Plans and pricing"
              intro="Five monthly plans, or one commission plan. Each plan includes everything in the one before it. All fees are plus GST."
            />
              <SceneLazy kind="plans" className="hidden h-[clamp(11rem,22vw,17rem)] sm:block" />
            </div>

            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:hidden">
              {plans.map((p) => (
                <li key={p.name} data-tilt data-reveal="up" className="rounded-xl border border-line bg-paper p-6">
                  <p className="font-mono text-xs text-ink-3">Tier {p.tier}</p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold">{p.name}</h3>
                    <p className="text-xl font-semibold">
                      {rupees(p.price)}
                      <span className="text-sm font-normal text-ink-3"> / month</span>
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-ink-3">{p.includes}</p>
                  <ul className="mt-4 grid gap-2 text-ink-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="mt-12 hidden overflow-hidden rounded-xl border border-line lg:block">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Plan comparison</caption>
                <thead>
                  <tr className="bg-navy text-white">
                    <th scope="col" className="w-[28%] p-5 text-sm font-medium text-white/65">
                      Per month, plus GST
                    </th>
                    {plans.map((p) => (
                      <th key={p.name} scope="col" className="p-5 align-bottom">
                        <span className="block text-sm font-medium text-sky">{p.name}</span>
                        <span className="mt-1 block whitespace-nowrap text-xl font-semibold xl:text-2xl">{rupees(p.price)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planMatrix.map((row, r) => (
                    <tr key={row.feature} className={`border-t border-line ${r % 2 ? "bg-paper" : "bg-white"}`}>
                      <th scope="row" className="p-4 pl-5 text-sm font-normal text-ink">
                        {row.feature}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className="p-4 text-sm">
                          {v === true ? (
                            <>
                              <CheckIcon className="size-4 text-brand" strokeWidth={2.5} aria-hidden="true" />
                              <span className="sr-only">Included</span>
                            </>
                          ) : v === false ? (
                            <>
                              <MinusIcon className="size-4 text-ink-3/60" aria-hidden="true" />
                              <span className="sr-only">Not included</span>
                            </>
                          ) : (
                            <span className="font-medium">Up to {v}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <div data-reveal="up" className="rounded-2xl bg-navy p-6 text-white sm:p-8 lg:col-span-2">
                <p className="inline-block rounded-full border border-white/25 px-3 py-1 text-sm text-sky">
                  {commissionPlan.name}
                </p>
                <div className="mt-5 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
                  <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-6xl font-semibold tracking-tight sm:text-7xl">{commissionPlan.percent}%</span>
                    <span className="text-3xl font-medium text-sky">+</span>
                    <span className="text-4xl font-semibold tracking-tight sm:text-5xl">
                      {rupees(commissionPlan.monthly)}
                      <span className="text-xl font-normal text-white/70"> / month</span>
                    </span>
                  </p>
                  <ul className="grid gap-2.5 text-white/85">
                    {commissionPlan.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-sky" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-paper p-6">
                <h3 className="text-lg font-semibold">Above your plan limit</h3>
                <dl className="mt-2 divide-y divide-line">
                  {extraCharges.map((c) => (
                    <div key={c.label} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-ink-2">{c.label}</dt>
                      <dd className="font-semibold">{rupees(c.price)}</dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mt-5 text-lg font-semibold">Fee terms</h3>
                <ul className="mt-2 grid gap-2 text-sm text-ink-2">
                  {feeTerms.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <a href="#contact" className={primaryBtn}>
                Ask which plan fits
              </a>
            </div>
          </div>
        </section>

        {/* 6. About and experience */}
        <section id="experience" className={sec} aria-labelledby="exp-h">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div data-reveal="left" className="rounded-2xl bg-navy p-8 text-white sm:p-10">
              <h2 id="exp-h" className="text-lg font-medium text-sky">
                About and experience
              </h2>
              <p className="mt-6 text-7xl font-semibold tracking-tight">{experience.years}</p>
              <p className="mt-1 text-xl text-white/80">years on government and GeM tenders</p>
            </div>
            <div data-reveal="right" className="space-y-5 self-center text-lg text-ink-2">
              <p>{experience.summary}</p>
              <p>
                We work from {company.location}, in {company.languages}. Our GSTIN is{" "}
                <span className="font-mono text-base text-ink">{company.gstin}</span>.
              </p>
              <TiltPhoto
                src="/images/kolkata-landmark.jpg"
                alt="The Victoria Memorial in Kolkata under a clear sky"
                caption="Kolkata, where we work from. Stock photo (Pexels)."
                sizes="(min-width: 1024px) 45vw, 100vw"
                ratio="aspect-[16/9]"
              />
              {wins.length > 0 && (
                <ul className={`${card} divide-y divide-line text-base`}>
                  {wins.map((w) => (
                    <li key={w.tender} className="grid gap-1 p-4 sm:grid-cols-[1fr_auto]">
                      <span className="font-medium text-ink">{w.tender}</span>
                      <span className="text-sm text-ink-3">
                        {w.buyer} · {w.year} · {w.value}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* 7. Featured tenders */}
        <section id="tenders" className={`${sec} border-y border-line bg-white`} aria-labelledby="tenders-h">
          <div className={wrap}>
            <SectionHead
              id="tenders-h"
              title="Featured tenders"
              intro="Every tender here shows its deadline, the official source, and the date we last checked it. Always confirm on the official portal before you bid."
            />
            {shownTenders.length === 0 ? (
              <p className="mt-10 rounded-xl border border-dashed border-input bg-paper p-6 text-ink-2">
                No featured tenders are published right now. Clients get the full tender database after login.
              </p>
            ) : (
              <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {shownTenders.map((t) => (
                  <li key={t.title} data-tilt data-reveal="up" className="rounded-xl border border-line bg-paper p-6">
                    <p className="text-sm font-medium text-brand-deep">{t.status}</p>
                    <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
                    <p className="mt-1 text-sm text-ink-3">{t.buyer}</p>
                    <dl className="mt-4 grid gap-1 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-3">Deadline</dt>
                        <dd className="font-medium">{t.deadline}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-3">Last updated</dt>
                        <dd>{t.lastUpdated}</dd>
                      </div>
                    </dl>
                    <a
                      href={t.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep underline underline-offset-2"
                    >
                      Official source: {t.sourceName}
                      <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-sm text-ink-3">
              Public: featured tenders with deadline, source and update date. Client login: the full tender
              database, search, saved tenders, deadline tracking and updates.
            </p>
          </div>
        </section>

        {/* 8. Updates */}
        <section id="updates" className={sec} aria-labelledby="updates-h">
          <div className={wrap}>
            <SectionHead id="updates-h" title="Latest updates and insights" />
            {updates.length === 0 ? (
              <p className="mt-10 rounded-xl border border-dashed border-input bg-white p-6 text-ink-2">
                No updates are published yet.
              </p>
            ) : (
              <ul className="mt-12 grid gap-6 md:grid-cols-3">
                {updates.slice(0, 3).map((u) => (
                  <li key={u.title} data-tilt data-reveal="up" className={`${card} p-6`}>
                    <p className="text-sm text-ink-3">
                      {u.category} · {u.date}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">
                      <a href={u.href} className="underline-offset-2 hover:underline">
                        {u.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-ink-2">{u.summary}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="faq" className={`${sec} border-y border-line bg-white`} aria-labelledby="faq-h">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <SectionHead id="faq-h" title="Questions we are asked often" />
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-tint font-mono text-base text-brand-deep transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Contact */}
        <section id="contact" className="bg-navy text-white" aria-labelledby="contact-h">
          <div className={`${wrap} grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
            <div>
              <SectionHead
                id="contact-h"
                light
                title="Tell us what you sell"
                intro="Send an enquiry, or reach us directly. We will tell you which tenders you can bid for and which plan fits."
              />
              <ul className="mt-10 grid gap-5">
                <li>
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-white/10">
                      <MessageCircleIcon className="size-5 text-sky" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">WhatsApp</span>
                      <span className="font-medium">{company.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${company.phoneTel}`} className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-white/10">
                      <PhoneIcon className="size-5 text-sky" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">Phone</span>
                      <span className="font-medium">{company.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-white/10">
                      <MailIcon className="size-5 text-sky" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">Email</span>
                      <span className="break-all font-medium">{company.email}</span>
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-white/10">
                    <MapPinIcon className="size-5 text-sky" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">Office</span>
                    <span className="font-medium">{company.location}</span>
                  </span>
                </li>
              </ul>
              <SceneLazy kind="envelope" className="mt-8 h-[clamp(13rem,24vw,19rem)] max-w-md" />
            </div>
            <div className="text-ink">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy-deep text-white/75">
        <div className={`${wrap} grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]`}>
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm">
              Tender and GeM support for Indian businesses. {company.location}.
            </p>
            <p className="mt-3 font-mono text-xs text-white/55">GSTIN {company.gstin}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-medium text-white">Site</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><a href="#what-we-do" className="hover:text-white">Services</a></li>
              <li><a href="#plans" className="hover:text-white">Plans</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="/login" className="hover:text-white">Client login</a></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="text-sm font-medium text-white">Legal</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className={`${wrap} py-5 text-xs text-white/55`}>
            © 2026 TenderNex India. TenderNex India is a private consultancy and is not part of any government
            body or of GeM.
          </p>
        </div>
      </footer>
    </>
  )
}
