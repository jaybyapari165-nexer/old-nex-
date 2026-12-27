import type { Metadata } from "next"

import { LegalPage } from "@/components/legal-page"
import { company } from "@/lib/content"

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } }

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This page explains what TenderNex India does with the information you send us through this website.</p>
      <h2>What we collect</h2>
      <ul>
        <li>The details in the enquiry form: name, company, phone, email, what you need help with, and your message.</li>
        <li>Nothing else is collected by the enquiry form. We do not ask for bank, card or password details.</li>
      </ul>
      <h2>Why we collect it</h2>
      <p>To reply to your enquiry and to discuss tender support with you.</p>
      <h2>Where it is stored</h2>
      <p>
        Enquiries are saved on our web server and copied to a private Google Sheet that only TenderNex India
        staff can open.
      </p>
      <h2>Sharing</h2>
      <p>We do not sell your details. We share them only with providers needed to run the website and the Sheet.</p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete your details, email{" "}
        <a className="underline underline-offset-2" href={`mailto:${company.email}`}>
          {company.email}
        </a>
        .
      </p>
    </LegalPage>
  )
}
