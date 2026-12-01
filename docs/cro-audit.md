# CRO Audit — Thinktools Construction Calculator Pro Funnel

**Date:** 2026-11-30  
**Scope:** Mobile-first (`360×800`) and desktop (`1280×800`) audit of the three-page funnel:
1. **Gateway:** `/p/construction-calculator-pro` ([page.tsx](file:///d:/Anti%20Gravity%20Projects/Thinktools/src/app/p/construction-calculator-pro/page.tsx))
2. **Homeowner Landing:** `/p/construction-calculator-pro/homeowner` ([homeowner/page.tsx](file:///d:/Anti%20Gravity%20Projects/Thinktools/src/app/p/construction-calculator-pro/homeowner/page.tsx) → [ConstructionCalculatorLanding.tsx](file:///d:/Anti%20Gravity%20Projects/Thinktools/src/components/ConstructionCalculatorLanding.tsx))
3. **Contractor Landing:** `/p/construction-calculator-pro/contractor` ([contractor/page.tsx](file:///d:/Anti%20Gravity%20Projects/Thinktools/src/app/p/construction-calculator-pro/contractor/page.tsx) → [ConstructionCalculatorLanding.tsx](file:///d:/Anti%20Gravity%20Projects/Thinktools/src/components/ConstructionCalculatorLanding.tsx))

---

## 1. Gateway Page (`/p/construction-calculator-pro`)
- **Above the Fold (`360×800`):** Shows sticky header (`Get Access ₹299` button), launch ribbon, authority pill, heading, sub-text, and 2 side-by-side role cards (`Homeowner` and `Contractor`).
- **Choices & Buttons Count:**
  - Header: `Get Access (₹299)` + Logo link (`2`)
  - Role Cards: `I am a Homeowner` + `I am a Contractor` (`2`)
  - Helper Strip: 2 duplicate role links (`2`)
  - Below Fold: `Watch 5-Min Video`, `See All 40 Sheets`, plus 2 sticky bottom role buttons (`4`)
  - **Total:** **10 clickable navigation/action targets** competing on a single decision screen.
- **Price & Buy Button First Appearance:** `₹299` appears in the top ribbon and header (`Get Access ₹299`) immediately, competing with the role selection cards.
- **Gateway Memory & Ad Skip:** Neither `localStorage` choice persistence nor URL query-parameter skip (`?for=homeowner` / `?for=contractor`) is implemented.
- **Page Speed:** Loads `/screenshots/02_dashboard.png` (216 KB PNG) with `priority`, plus heavy stacked marketing sections below the fold that belong on the destination landing pages.

---

## 2. Homeowner Landing Page (`/p/construction-calculator-pro/homeowner`)
- **Above the Fold (`360×800`):** Header (`52px`), top launch banner (`36px`), authority pill (`70px`), persona switch bar (`36px`), H1 headline (`96px`), 4-line subtitle (`72px`), Watch Demo button (`48px`), 2 use-case cards (`150px`), micro-value pill (`40px`), Yellow-Box demo card (`120px`).
- **Price & Buy Button First Appearance:** `Get Instant Access (₹299)` is pushed down to `~780px–860px` on a `360×800` phone (partially or fully below the fold). The Excel screenshot gallery (`CalculatorGallery`) is completely below the fold (`~1050px+`).
- **Constraint & Hygiene Issues:**
  - Unverified savings claims in testimonials (`"Saved ₹1.3L"`) and unverified reviews (`SHOW_TESTIMONIALS = true`).
  - Body text uses `11px–12px` (`text-xs` / `text-[11px]`) instead of `>= 16px`, and secondary buttons fall below `48px` tap height.
  - "Works only in Microsoft Excel (not Google Sheets)" and "Sales are final" are not stated plainly right next to the buy button.

---

## 3. Contractor Landing Page (`/p/construction-calculator-pro/contractor`)
- **Above the Fold (`360×800`):** Same stacked layout as Homeowner; `Get Instant Access (₹299)` sits at the bottom edge or below the `800px` fold, and the Excel gallery is below the fold.
- **Price & Tier Clarity:** Only `₹299` (Calculator) and `₹499` (Calculator + 3 Contractor Trackers) exist as real products; `₹999` is only a crossed-out anchor (no `₹999` tier exists).
- **Constraint & Hygiene Issues:**
  - Copy includes an implied recovery guarantee: *"recovers ₹25,000+ in unbilled extra works on your first project"*.
  - Testimonials (`SHOW_TESTIMONIALS = true`) must be removed/disabled; buyer count should use the verified `250+` config variable.
  - Multiple primary-coloured amber buttons compete with the main checkout CTA (e.g., `Watch 5-Minute Demo` uses the same bright amber as `Get Instant Access`).

---

## 4. Tracking, Checkout & Page Speed
- **Checkout & Logging:** Razorpay (`/api/create-order`, `/api/verify-payment`, `/api/razorpay-webhook`) and Google Sheet logging are intact and will not be modified.
- **Analytics:** `TrackingScripts.tsx` currently fires `PageView`, `ViewContent`, `InitiateCheckout`, and `Purchase`. Custom events for `gateway_choice`, `buy_button_click`, and `tier_select` are missing and will be added cleanly.
- **Page Speed:** `CalculatorGallery` uses lazy loading for off-screen thumbnails; hero screenshot preloading in `layout.tsx` will be preserved.
