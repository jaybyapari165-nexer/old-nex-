import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { company } from "@/lib/content"

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "TenderNex India | Government tender and GeM support",
    template: "%s | TenderNex India",
  },
  description:
    "TenderNex India finds suitable government and GeM tenders, prepares the documents, submits the bid and supports you through the order. Based in Kolkata.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "TenderNex India",
    title: "TenderNex India | Government tender and GeM support",
    description:
      "From tender search to payment follow-up: documents, bids, GeM catalogue and post-order support.",
    url: company.siteUrl,
  },
}

export const viewport: Viewport = {
  themeColor: "#f6f8fa",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", plexSans.variable, plexMono.variable)}
    >
      <body className="bg-paper text-ink">{children}</body>
    </html>
  )
}
