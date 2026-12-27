import crypto from "node:crypto"
import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import path from "node:path"
import { revalidatePath } from "next/cache"

import { accessToken, appendRows, readTabs, sheetsConfigured } from "@/lib/sheets"
import { SYNC_FILE, type Faq, type Win } from "@/lib/site-data"
import type { FeaturedTender, Plan, UpdateItem } from "@/lib/content"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const yes = (v: string | undefined) => !["no", "false", "0", "n", "hide"].includes((v ?? "yes").toLowerCase())
const num = (v: string | undefined) => Number(String(v ?? "").replace(/[^\d.]/g, ""))
const isHttps = (v: string | undefined) => /^https:\/\/\S+$/i.test(v ?? "")
const byOrder = (a: Record<string, string>, b: Record<string, string>) =>
  (num(a.order) || 999) - (num(b.order) || 999)

const STATUSES = ["Open", "Closing soon", "Upcoming", "Closed"] as const

function parse(tabs: Record<string, Record<string, string>[]>) {
  const skipped: string[] = []

  const plans: Plan[] = tabs.Plans.filter((r) => yes(r.visible))
    .sort((a, b) => (num(a.tier) || 99) - (num(b.tier) || 99))
    .flatMap((r) => {
      if (!r.name || !num(r.price)) {
        skipped.push(`Plans: row "${r.name || "?"}" needs a name and a price`)
        return []
      }
      return [
        {
          name: r.name,
          tier: num(r.tier),
          price: num(r.price),
          includes: r.includes ?? "",
          highlights: (r.highlights ?? "").split("|").map((h) => h.trim()).filter(Boolean),
        },
      ]
    })

  // A tender is shown only with an official https source and a last-updated date.
  const featuredTenders: FeaturedTender[] = tabs.Tenders.filter((r) => yes(r.featured) && yes(r.visible)).flatMap(
    (r) => {
      if (!r.title || !r.deadline || !r.last_updated || !isHttps(r.official_source_url)) {
        skipped.push(
          `Tenders: "${r.title || "?"}" needs title, deadline, last_updated and an https official_source_url`,
        )
        return []
      }
      const status = STATUSES.find((s) => s.toLowerCase() === (r.status ?? "").toLowerCase()) ?? "Open"
      return [
        {
          title: r.title,
          buyer: r.buyer ?? "",
          deadline: r.deadline,
          status,
          sourceName: r.source_portal || "Official portal",
          sourceUrl: r.official_source_url,
          lastUpdated: r.last_updated,
        },
      ]
    },
  )

  const updates: UpdateItem[] = tabs.Updates.filter((r) => yes(r.published)).flatMap((r) => {
    if (!r.title) return []
    const href = r.link && (r.link.startsWith("/") || isHttps(r.link)) ? r.link : "#updates"
    return [{ title: r.title, summary: r.summary ?? "", category: r.category ?? "Update", date: r.date ?? "", href }]
  })

  const faqs: Faq[] = tabs.FAQ.filter((r) => yes(r.visible))
    .sort(byOrder)
    .flatMap((r) => (r.question && r.answer ? [{ q: r.question, a: r.answer }] : []))

  const wins: Win[] = tabs.Experience.filter((r) => yes(r.show_public)).flatMap((r) =>
    r.tender_title
      ? [{ tender: r.tender_title, buyer: r.buyer ?? "", year: r.year ?? "", value: r.value ?? "" }]
      : [],
  )

  return { plans, featuredTenders, updates, faqs, wins, skipped }
}

async function uploadEnquiries(token: string) {
  const dir = path.join(process.cwd(), "data")
  const file = path.join(dir, "enquiries.jsonl")
  const cursorFile = path.join(dir, "enquiries.cursor")
  let lines: string[]
  try {
    lines = (await readFile(file, "utf8")).split("\n").filter(Boolean)
  } catch {
    return 0
  }
  let done = 0
  try {
    done = Number(await readFile(cursorFile, "utf8")) || 0
  } catch {}
  const fresh = lines.slice(done)
  if (fresh.length === 0) return 0

  const rows = fresh.flatMap((l) => {
    try {
      const r = JSON.parse(l)
      return [
        [r.receivedAt, r.name, r.company, r.phone, r.email, r.interest, r.message, String(r.consent), r.status].map(
          (c) => String(c ?? ""),
        ),
      ]
    } catch {
      return []
    }
  })
  await appendRows("Enquiries", rows, token)
  await writeFile(cursorFile, String(lines.length), "utf8")
  return rows.length
}

export async function POST(request: Request) {
  const secret = process.env.SYNC_SECRET
  const given = request.headers.get("x-sync-secret") ?? ""
  const ok =
    !!secret &&
    given.length === secret.length &&
    crypto.timingSafeEqual(Buffer.from(given), Buffer.from(secret))
  if (!ok) return Response.json({ error: "Not allowed" }, { status: 401 })

  if (!sheetsConfigured()) {
    return Response.json({ error: "Google Sheet is not configured yet" }, { status: 503 })
  }

  try {
    const token = await accessToken()
    const tabs = await readTabs(["Plans", "Tenders", "Updates", "FAQ", "Experience"], token)
    const { skipped, ...content } = parse(tabs)

    await mkdir(path.dirname(SYNC_FILE), { recursive: true })
    const tmp = `${SYNC_FILE}.tmp`
    await writeFile(tmp, JSON.stringify({ ...content, syncedAt: new Date().toISOString() }), "utf8")
    await rename(tmp, SYNC_FILE) // the old copy stays live if anything above failed

    let uploaded = 0
    let uploadError: string | null = null
    try {
      uploaded = await uploadEnquiries(token)
    } catch (e) {
      uploadError = e instanceof Error ? e.message : "Upload failed"
    }

    revalidatePath("/")
    return Response.json({
      ok: true,
      counts: {
        plans: content.plans.length,
        tenders: content.featuredTenders.length,
        updates: content.updates.length,
        faqs: content.faqs.length,
        wins: content.wins.length,
        enquiriesUploaded: uploaded,
      },
      skipped,
      uploadError,
    })
  } catch (e) {
    // The saved copy is untouched: the site keeps showing the last good data.
    return Response.json({ ok: false, error: e instanceof Error ? e.message : "Sync failed" }, { status: 502 })
  }
}
