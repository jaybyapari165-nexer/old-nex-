import crypto from "node:crypto"

/**
 * Minimal Google Sheets client (no extra packages).
 * Auth: a service account. Share the Sheet with its email address as Editor.
 * Env: GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY
 */

export function sheetsConfigured() {
  return Boolean(
    process.env.GOOGLE_SHEET_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY,
  )
}

const b64 = (v: string | Buffer) => Buffer.from(v).toString("base64url")

async function accessToken(): Promise<string> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!
  const key = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, "\n")
  const now = Math.floor(Date.now() / 1000)
  const header = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }))
  const claim = b64(
    JSON.stringify({
      iss: email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  )
  const signature = crypto.sign("RSA-SHA256", Buffer.from(`${header}.${claim}`), key)
  const jwt = `${header}.${claim}.${b64(signature)}`

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  })
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status})`)
  const json = (await res.json()) as { access_token?: string }
  if (!json.access_token) throw new Error("Google sign-in returned no token")
  return json.access_token
}

const base = () =>
  `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(process.env.GOOGLE_SHEET_ID!)}`

/** Reads a tab. The first row is the header; each later row becomes an object keyed by header. */
export async function readTabs(tabs: string[], token?: string) {
  const t = token ?? (await accessToken())
  const q = tabs.map((n) => `ranges=${encodeURIComponent(n)}`).join("&")
  const res = await fetch(`${base()}/values:batchGet?${q}&majorDimension=ROWS`, {
    headers: { Authorization: `Bearer ${t}` },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Reading the Sheet failed (${res.status})`)
  const json = (await res.json()) as { valueRanges?: { values?: string[][] }[] }
  const out: Record<string, Record<string, string>[]> = {}
  tabs.forEach((name, i) => {
    const values = json.valueRanges?.[i]?.values ?? []
    const [head = [], ...rows] = values
    const keys = head.map((h) => String(h).trim().toLowerCase())
    out[name] = rows
      .filter((r) => r.some((c) => String(c ?? "").trim() !== ""))
      .map((r) => Object.fromEntries(keys.map((k, j) => [k, String(r[j] ?? "").trim()])))
  })
  return out
}

/** Appends rows to a tab as plain text (RAW), so nothing typed by a visitor can run as a formula. */
export async function appendRows(tab: string, rows: string[][], token?: string) {
  if (rows.length === 0) return
  const t = token ?? (await accessToken())
  const res = await fetch(
    `${base()}/values/${encodeURIComponent(tab)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: rows }),
    },
  )
  if (!res.ok) throw new Error(`Writing to the Sheet failed (${res.status})`)
}

export { accessToken }
