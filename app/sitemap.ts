import type { MetadataRoute } from "next"
import { company } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy", "/terms"].map((p) => ({ url: `${company.siteUrl}${p}` }))
}
