/**
 * All public home page content lives here.
 * Later this file can be replaced by data synced from the Google Sheet
 * (Plans, Experience, Tenders, Updates, FAQ tabs) without touching the page.
 * Anything marked "To confirm" still needs a fact from the owner.
 */

export const company = {
  name: "TenderNex India",
  siteUrl: "https://tendernexindia.com",
  phoneDisplay: "+91 62949 31919",
  phoneTel: "+916294931919",
  whatsapp: "916294931919", // To confirm: same number as phone
  email: "tendernexindia@gmail.com",
  location: "Sodepur, Kolkata, West Bengal, India",
  gstin: "19IVGPB7449H1Z5",
  languages: "English, Hindi, Bengali",
  experienceYears: 3,
} as const

export const navLinks = [
  { href: "#what-we-do", label: "Services" },
  { href: "#how-we-work", label: "How we work" },
  { href: "#plans", label: "Plans" },
  { href: "#experience", label: "Experience" },
  { href: "#tenders", label: "Tenders" },
  { href: "#faq", label: "FAQ" },
] as const

export const audience = [
  "Suppliers and traders",
  "Contractors",
  "Manufacturers",
  "Service providers",
  "Couriers",
  "Software developers",
] as const

export const services = [
  {
    title: "Tender discovery",
    text: "We search government portals and GeM for tenders that match what your business sells or does.",
  },
  {
    title: "Eligibility review",
    text: "Before any work starts, we check turnover, experience, certificates and EMD against the tender conditions.",
  },
  {
    title: "Documentation",
    text: "We list the documents the buyer asks for, check them, and organise them for upload.",
  },
  {
    title: "Bid preparation and submission",
    text: "We fill the forms and BOQ, review the bid with you, and submit it on the portal before the deadline.",
  },
  {
    title: "GeM support",
    text: "GeM profile help, product catalogue upload and catalogue management.",
  },
  {
    title: "Reverse auctions",
    text: "Support while a reverse auction runs, so you bid with a plan instead of guessing.",
  },
  {
    title: "Post-award support",
    text: "Purchase order processing, buyer communication and payment follow-up after you win.",
  },
] as const

export const tenderTypes = [
  {
    title: "BOQ tenders",
    text: "Tenders priced item by item in a Bill of Quantities. We fill every line and check the totals.",
  },
  {
    title: "GeM bids and catalogue tenders",
    text: "Bids placed on the Government e-Marketplace, and tenders that need your catalogue listed first.",
  },
  {
    title: "Reverse auctions",
    text: "Live price auctions that follow a technical qualification round.",
  },
  {
    title: "Other government and PSU tenders",
    text: "Central, state and public sector tenders published on official portals.",
  },
] as const

export const journey = [
  { id: "TN-01", stage: "Opportunity", note: "A suitable tender is found" },
  { id: "TN-02", stage: "Eligibility", note: "Conditions checked against your business" },
  { id: "TN-03", stage: "Documentation", note: "Required documents collected and checked" },
  { id: "TN-04", stage: "Submission", note: "Bid filled and uploaded on the portal" },
  { id: "TN-05", stage: "Bidding", note: "Reverse auction support, if the tender has one" },
  { id: "TN-06", stage: "Award", note: "Result and next steps explained" },
  { id: "TN-07", stage: "Purchase order", note: "PO processed and acknowledged" },
  { id: "TN-08", stage: "Order completion", note: "Supply paperwork and buyer coordination" },
  { id: "TN-09", stage: "Payment", note: "Payment documents followed up" },
] as const

export const steps = [
  {
    title: "Enquiry",
    text: "Send the form, message us on WhatsApp, or call. Tell us what you sell or do.",
  },
  {
    title: "Business review",
    text: "We learn your products, past work and documents, and which tenders you want.",
  },
  {
    title: "Eligibility check",
    text: "We tell you plainly which tenders you can bid for and which you cannot.",
  },
  {
    title: "Choose a plan",
    text: "Pick a monthly plan or the commission plan. Fees are written down before work starts.",
  },
  {
    title: "Bid work",
    text: "We prepare, fill and submit your bids, and keep you updated on WhatsApp.",
  },
  {
    title: "After award",
    text: "We support the purchase order, buyer communication and payment follow-up.",
  },
] as const

export type Plan = {
  name: string
  tier: number
  price: number
  includes: string
  highlights: readonly string[]
}

export const plans: readonly Plan[] = [
  {
    name: "Essential",
    tier: 1,
    price: 5000,
    includes: "Tender updates and call support",
    highlights: [
      "Tender updates on WhatsApp",
      "Help with normal queries on call",
    ],
  },
  {
    name: "Professional",
    tier: 2,
    price: 10000,
    includes: "Everything in Essential",
    highlights: [
      "Personal online database with all your tenders, new and old, no limit",
      "Documentation support",
    ],
  },
  {
    name: "Business",
    tier: 3,
    price: 15000,
    includes: "Everything in Professional",
    highlights: ["BOQ tender filling, up to 150 tenders a month"],
  },
  {
    name: "Elite",
    tier: 4,
    price: 20000,
    includes: "Everything in Business",
    highlights: [
      "BOQ tender filling, up to 200 tenders a month",
      "Your catalogue uploaded on GeM, up to 100 items a month",
    ],
  },
  {
    name: "Enterprise",
    tier: 5,
    price: 25000,
    includes: "Everything in Elite",
    highlights: [
      "BOQ tender filling, up to 250 tenders a month",
      "GeM catalogue upload, up to 200 items a month",
      "Catalogue tender work",
      "Payment issue support",
      "Buyer communication",
    ],
  },
]

/** Rows of the comparison table. One value per plan, in tier order. */
export const planMatrix: readonly {
  feature: string
  values: readonly (string | boolean)[]
}[] = [
  { feature: "Tender updates on WhatsApp", values: [true, true, true, true, true] },
  { feature: "Call support for normal queries", values: [true, true, true, true, true] },
  { feature: "Personal online database, unlimited", values: [false, true, true, true, true] },
  { feature: "Documentation support", values: [false, true, true, true, true] },
  { feature: "BOQ tenders filled per month", values: [false, false, "150", "200", "250"] },
  { feature: "GeM catalogue items uploaded per month", values: [false, false, false, "100", "200"] },
  { feature: "Catalogue tender work", values: [false, false, false, false, true] },
  { feature: "Payment issue support", values: [false, false, false, false, true] },
  { feature: "Buyer communication", values: [false, false, false, false, true] },
]

export const commissionPlan = {
  name: "Commission plan",
  monthly: 2500,
  percent: 5,
  points: [
    "Rs 2,500 every month, plus 5% commission on tenders you win",
    "Commission is due when you receive payment for the order",
    "Tender search, bid work and post-award support as described in How we work",
  ],
} as const

export const extraCharges = [
  { label: "Each BOQ tender above your plan limit", price: 50 },
  { label: "Each GeM catalogue item above your plan limit", price: 25 },
] as const

export const feeTerms = [
  "All fees are charged plus GST.",
  "You can cancel at any time. Cancellation applies from the next month, and the current month is not refunded.",
  "We do not guarantee that you will win a tender. Awards are decided by the buyer.",
] as const

export const experience = {
  years: company.experienceYears,
  summary:
    "TenderNex India has worked on government and GeM tenders for three years from Kolkata.",
  /** Filled from the owner's tender-wins PDF. Empty until confirmed. */
  wins: [] as readonly {
    tender: string
    buyer: string
    year: string
    value: string
  }[],
  certifications: [] as readonly string[], // To confirm: GeM seller ID, MSME, ISO and so on
}

export type FeaturedTender = {
  title: string
  buyer: string
  deadline: string
  status: "Open" | "Closing soon" | "Upcoming" | "Closed"
  sourceName: string
  sourceUrl: string
  lastUpdated: string
}

/** Published from the Tenders sheet. A tender needs sourceUrl and lastUpdated to appear. */
export const featuredTenders: readonly FeaturedTender[] = []

export type UpdateItem = {
  title: string
  summary: string
  category: string
  date: string
  href: string
}

export const updates: readonly UpdateItem[] = []

export const faqs = [
  {
    q: "What does TenderNex India do?",
    a: "We find suitable government and GeM tenders, check eligibility, prepare documents, fill and submit bids, and support you after the award.",
  },
  {
    q: "How are your fees charged?",
    a: "There are two ways. Monthly plans run from Rs 5,000 to Rs 25,000 a month. The commission plan is Rs 2,500 a month plus 5% of the tenders you win. All fees are plus GST.",
  },
  {
    q: "When is the 5% commission due?",
    a: "On the commission plan, the 5% is due when you receive payment for the order.",
  },
  {
    q: "Do you guarantee that I will win a tender?",
    a: "No. The buyer decides the award. We improve the quality of your bid and the odds that it is complete and compliant.",
  },
  {
    q: "What happens if I go over my plan limit?",
    a: "Each extra BOQ tender costs Rs 50 and each extra GeM catalogue item costs Rs 25, plus GST.",
  },
  {
    q: "Can I cancel?",
    a: "Yes, at any time. Cancellation applies from the next month. The current month is not refunded.",
  },
  {
    q: "What documents do I need to give you?",
    a: "Usually business, financial and technical documents that the buyer asks for. We tell you the exact list for each tender.",
  },
  {
    q: "Do you help with GeM?",
    a: "Yes. We help with your GeM profile and catalogue, reverse auctions, and orders that come through GeM. Catalogue upload is part of the Elite and Enterprise plans.",
  },
] as const

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`
