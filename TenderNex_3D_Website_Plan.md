# TenderNex India: 3D Website Plan

Status: plan only. Nothing in this file is built yet unless marked "Done".
"To confirm" means the owner must decide or supply a fact.

## 1. Goal
Make the public site feel modern and memorable with 3D, without hurting trust, speed or readability.
TenderNex sells careful paperwork to government bidders, so the 3D must look precise and calm, not flashy.

## 2. Principles
1. **Content first.** All text, prices and contact details are normal HTML. 3D only decorates. If 3D fails, the page still works fully.
2. **One idea in 3D: the tender file.** Every 3D element is a tender document, a stamp, a stack of files or a parcel. Nothing random (no floating orbs or abstract blobs).
3. **Few, quiet moments.** 3D appears in 3 to 4 places, not everywhere.
4. **Mobile first.** Phones get a lighter scene or a still image.
5. **Accessible.** Respect "reduce motion". 3D is hidden from screen readers (`aria-hidden`). No information lives only in 3D.
6. **Honest.** Stock photos are labelled. No invented clients, wins or numbers.

## 3. Current state
| Item | State |
|---|---|
| Next.js 16 + TypeScript + Tailwind, `tendernex-india/` | Done |
| Home page, 12 sections, navy and blue design | Done |
| Hero 3D: tender file with check stamp (Three.js, mouse tilt) | Done |
| Photos with 3D tilt in 4 sections (free Pexels, labelled) | Done |
| Plans, commission banner (5% + Rs 2,500 / month) | Done |
| Enquiry form + `/api/enquiry` | Done |
| Google Sheet sync code (`/api/sync`) | Done, not tested with a real Sheet |
| Other public pages (About, Services, Tenders, Updates, FAQ, Contact as separate pages) | Not built |
| Client portal, admin panel | Not built |
| 21st templates | Blocked: needs `/mcp` sign-in |
| Tender-wins content | Blocked: PDF not confirmed |

## 4. 3D scenes, by section
| # | Section | 3D idea | Tech | Mobile |
|---|---|---|---|---|
| 1 | Hero | Tender file stack with approval stamp (Done). Next: stamp presses down once on load | R3F, small mesh | Smaller canvas, no pointer tilt |
| 2 | Nine stages | The same file; as the visitor scrolls the 9 stage cards, the sheet turns and a progress ring fills | GSAP ScrollTrigger + R3F, sticky canvas | Static sheet, normal cards |
| 3 | What we do (GeM) | A small stack of GeM catalogue boxes that gently rotate on hover over the GeM card | R3F, instanced boxes | Static icon |
| 4 | Plans | Five stacked sheets that grow taller from Essential to Enterprise, matching the five tiers | R3F, one mesh per tier | Hidden, table only |
| 5 | Photos | CSS 3D tilt (Done) | CSS only | Static |
| 6 | Contact | A sealed envelope that opens when the form is sent | CSS 3D or R3F | Static check message |

Rules: at most 2 canvases alive at once. Each canvas pauses when off screen.

## 5. Technology
- **Three.js + React Three Fiber + drei:** installed.
- **GSAP + ScrollTrigger:** `gsap` is installed. Use it for scroll-linked turns only.
- **Models:** build from primitives in code (current approach, tiny files). If a modelled asset is needed, make it in Blender or Meshy and export as compressed `.glb` (Draco, under 300 KB each). Meshy and fal.ai are paid, so ask before each generation.
- **Lighting:** hemisphere plus two directional lights. No external HDR files, so no extra network request.
- **Loading:** canvases load with `next/dynamic` (`ssr: false`) after the page is interactive, and only when near the viewport (IntersectionObserver).

## 6. Performance budget
| Metric | Target |
|---|---|
| Largest Contentful Paint | under 2.5 s on mid-range phone, 4G |
| Layout shift | under 0.1 (canvas has a fixed-size box) |
| 3D JavaScript added | under 250 KB gzipped, loaded lazily |
| Frame rate | 60 fps on laptop, 30 fps floor on phone |
| Pixel ratio | capped at 1.75 (1.25 on phones) |
| Model/texture weight | under 1 MB total on the home page |

Fallbacks: no WebGL, low battery mode, `prefers-reduced-motion`, or a slow device (measured frame rate under 24 fps for 2 s) switches the scene to a still image or hides it.

## 7. Accessibility and SEO
- Canvases are `aria-hidden`; each has a nearby text equivalent (already true).
- All motion stops with "reduce motion".
- Colour contrast 4.5:1 for all text, including text over 3D.
- Headings, prices, FAQ and the Organization and FAQ JSON-LD stay in server-rendered HTML, so search engines read everything.
- Run Lighthouse (mobile) after every scene is added. A scene that drops the score under 85 gets simplified.

## 8. Build phases
| Phase | Work | Done when |
|---|---|---|
| A. Polish current 3D | Stamp press animation, lazy load by viewport, frame-rate fallback, mobile pixel cap | Lighthouse mobile 90+ on home |
| B. Scroll scene | Nine-stage scroll-linked sheet | Works on desktop; static on phone |
| C. Plans scene | Five tier sheets | Heights match tier order; hidden on phone |
| D. GeM and contact touches | Catalogue boxes, envelope | No layout shift, reduced-motion safe |
| E. Other public pages | About, Services, Tender Types, Plans, How It Works, Tenders, Updates, FAQ, Contact, Privacy, Terms as real pages with a small 3D accent each | All readable without login |
| F. Data | Real Sheet, service account, 6-hour cron on Hostinger | Sync reply shows counts; site shows Sheet content |
| G. Content | Tender-wins from owner's PDF, confirmed WhatsApp, certificates | "To confirm" items closed |
| H. Portal and admin | Login, tender database, saved tenders, admin editing. Minimal 3D (logo mark only) | Access rules in the blueprint pass |
| I. SEO migration | URL map, 301 redirects, canonical, sitemap, Search Console for both properties, keep Google verification file `googlec973a4ddd7e8fe59.html` | Redirects verified; 90-day watch |

Phases A to D are the "3D website" work. E to I finish the product.

## 9. Test checklist (every phase)
- Phone 360 px and 390 px: no sideways scroll, text readable over 3D.
- Laptop with integrated graphics: smooth.
- WebGL off, reduce-motion on, slow 4G: page still complete.
- Keyboard-only: skip link, focus rings, no keyboard trap in any canvas.
- Lighthouse mobile and desktop; compare with the previous phase.

## 10. Risks
| Risk | Response |
|---|---|
| 3D slows the site and hurts search ranking | Lazy load, budget above, fallbacks |
| 3D makes the site look like a toy | One tender-file idea, muted palette, few moments |
| Paid asset generation cost | Primitives first; quote cost and ask before any paid call |
| Stock photos read as real clients | Keep "Stock photo" captions; replace with owner's real photos when available |
| Fee wording conflicts (old site said "no monthly fee") | New plans are live in the code; update the old site text during migration |

## 11. Decisions needed from the owner
1. Approve the scene list (section 4), or remove any.
2. Is the ceiling "elegant and calm" or "bold and showy"? Plan assumes calm.
3. Own photos (office, team, work) to replace stock photos?
4. Confirm the tender-wins PDF file and WhatsApp number.
5. Create the Google Sheet and service account (see `SHEET_SYNC_SETUP.md`).
6. Authorise 21st in `/mcp` if you still want its templates.
