import { readFile } from "node:fs/promises"
import path from "node:path"

import {
  experience,
  faqs as baseFaqs,
  featuredTenders as baseTenders,
  planMatrix,
  plans as basePlans,
  updates as baseUpdates,
  type FeaturedTender,
  type Plan,
  type UpdateItem,
} from "@/lib/content"

export type Faq = { q: string; a: string }
export type Win = { tender: string; buyer: string; year: string; value: string }

export type SiteData = {
  plans: readonly Plan[]
  faqs: readonly Faq[]
  featuredTenders: readonly FeaturedTender[]
  updates: readonly UpdateItem[]
  wins: readonly Win[]
  syncedAt: string | null
}

export const SYNC_FILE = path.join(process.cwd(), "data", "synced.json")

/**
 * Content shown on the public site.
 * Uses the copy synced from the Google Sheet when it exists and is valid,
 * and falls back to lib/content.ts otherwise, so the site is never empty.
 */
export async function getSiteData(): Promise<SiteData> {
  const fallback: SiteData = {
    plans: basePlans,
    faqs: baseFaqs,
    featuredTenders: baseTenders,
    updates: baseUpdates,
    wins: experience.wins,
    syncedAt: null,
  }

  let raw: Partial<SiteData> & { syncedAt?: string }
  try {
    raw = JSON.parse(await readFile(SYNC_FILE, "utf8"))
  } catch {
    return fallback
  }

  const list = <T,>(v: unknown, min = 0): readonly T[] | undefined =>
    Array.isArray(v) && v.length >= min ? (v as T[]) : undefined

  // The comparison table has one column per plan, so a Sheet with a different plan count is ignored.
  const sheetPlans = list<Plan>(raw.plans)
  const plansOk = sheetPlans && sheetPlans.length === planMatrix[0].values.length

  return {
    plans: plansOk ? sheetPlans : basePlans,
    faqs: list<Faq>(raw.faqs, 1) ?? baseFaqs,
    featuredTenders: list<FeaturedTender>(raw.featuredTenders) ?? baseTenders,
    updates: list<UpdateItem>(raw.updates) ?? baseUpdates,
    wins: list<Win>(raw.wins) ?? experience.wins,
    syncedAt: raw.syncedAt ?? null,
  }
}
