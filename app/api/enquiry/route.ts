import { appendFile, mkdir } from "node:fs/promises"
import path from "node:path"

export const runtime = "nodejs"

const hits = new Map<string, number[]>()

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : ""

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (limited(ip)) {
    return Response.json({ error: "Too many enquiries, please try later" }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 })
  }

  // Honeypot: pretend success so bots learn nothing
  if (clean(body.website, 100)) return Response.json({ ok: true })

  const record = {
    receivedAt: new Date().toISOString(),
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    interest: clean(body.interest, 80),
    message: clean(body.message, 2000),
    consent: body.consent === "on" || body.consent === true,
    status: "new",
  }

  if (!record.name || record.phone.replace(/\D/g, "").length < 8 || !record.consent) {
    return Response.json({ error: "Please add your name, phone and consent" }, { status: 400 })
  }
  if (record.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(record.email)) {
    return Response.json({ error: "Email looks wrong" }, { status: 400 })
  }

  // Saved on the server first. The 6-hourly sync job uploads new rows to the Google Sheet.
  const dir = path.join(process.cwd(), "data")
  await mkdir(dir, { recursive: true })
  await appendFile(path.join(dir, "enquiries.jsonl"), JSON.stringify(record) + "\n", "utf8")

  return Response.json({ ok: true })
}
