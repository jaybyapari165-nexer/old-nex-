# Google Sheet sync: setup

The site reads its plans, FAQ, featured tenders, updates and experience wins from a Google Sheet.
A job on the server copies the Sheet every 6 hours. Visitors only ever see the saved copy.
If the Sheet or Google is down, the last good copy (or the built-in content) stays live.

## 1. Make the Sheet
Create one Google Sheet with these tabs. Row 1 of each tab is the header, exactly as below.

| Tab | Header row (columns) |
|---|---|
| Plans | tier, name, price, includes, highlights, visible |
| Tenders | title, buyer, reference_no, deadline, status, official_source_url, source_portal, last_updated, featured, visible |
| Updates | title, summary, category, date, link, published |
| FAQ | question, answer, order, visible |
| Experience | tender_title, buyer, year, value, show_public |
| Enquiries | received_at, name, company, phone, email, interest, message, consent, status |

Rules:
- Plans: `highlights` separates items with a `|`. The site expects exactly 5 plans, because the comparison table has 5 columns. Any other count is ignored.
- Tenders: a row is shown only if it has title, deadline, last_updated and an `https://` official_source_url. Status is Open, Closing soon, Upcoming or Closed.
- Put `no` in `visible`, `published`, `featured` or `show_public` to hide a row.

## 2. Google service account (one time)
1. Google Cloud Console: create a project, enable the Google Sheets API.
2. IAM and Admin, Service accounts: create one, then Keys, Add key, JSON. A file downloads.
3. Share the Sheet with the service account's email address as Editor.
4. Do not send the JSON file to anyone, and do not put it in the project folder.

## 3. Environment values
Copy `.env.example` to `.env.local` for local testing. On Hostinger, set the same four values in the
Node.js app's environment settings:
GOOGLE_SHEET_ID (from the Sheet's URL), GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SYNC_SECRET.

## 4. Run the sync every 6 hours
Hostinger cron job, every 6 hours (`0 */6 * * *`):

    curl -s -X POST -H "x-sync-secret: YOUR_SYNC_SECRET" https://tendernexindia.com/api/sync

The reply lists how many rows were loaded, which rows were skipped and why, and how many new
enquiries were uploaded. Run the same command by hand to refresh the site at once.

## What happens to enquiries
The contact form saves each enquiry on the server first (data/enquiries.jsonl). Each sync uploads the
new ones to the Enquiries tab, as plain text, and remembers how far it got.
