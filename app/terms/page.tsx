import type { Metadata } from "next"

import { LegalPage } from "@/components/legal-page"
import { commissionPlan, extraCharges, feeTerms, rupees } from "@/lib/content"

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } }

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>These terms summarise how TenderNex India works with clients. The agreement you sign for your plan applies in full.</p>
      <h2>Services</h2>
      <p>
        We help with tender discovery, eligibility review, documentation, bid preparation and submission, GeM
        support, reverse auctions and post-award support, as set out in the plan you choose.
      </p>
      <h2>Fees</h2>
      <ul>
        <li>Monthly plans run from {rupees(5000)} to {rupees(25000)} a month.</li>
        <li>
          Commission plan: {rupees(commissionPlan.monthly)} a month plus {commissionPlan.percent}% on tenders won,
          due when you receive payment for the order.
        </li>
        {extraCharges.map((c) => (
          <li key={c.label}>
            {c.label}: {rupees(c.price)}.
          </li>
        ))}
        {feeTerms.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <h2>Your responsibilities</h2>
      <p>You give us true and current documents and information. You are responsible for what you declare to a buyer.</p>
      <h2>No guarantee of award</h2>
      <p>The buyer decides every award. We do not promise that any tender will be won.</p>
      <h2>Tender information</h2>
      <p>Tender details shown on this site come from official sources. Always confirm them on the official portal before you bid.</p>
    </LegalPage>
  )
}
