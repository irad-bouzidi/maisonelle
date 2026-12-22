# 14 — Content Pages

**Prerequisites:** 05
**Spec refs:** §2 Shared Shopping Experience

## Goal

Build the static informational pages with one shared content layout.

## Checklist

- [ ] Shared `ContentPage` layout component (title, intro, prose body via `@tailwindcss/typography`, last-updated date for the legal pages).
- [ ] Store the content in `src/content/*.md(x)` or TS objects so it can be edited without touching the layout.

| Route | Content | Notes |
|-------|---------|-------|
| `/about` | The Maisonelle story; introduces both Beauty and Moments, with CTAs to both | Brand imagery |
| `/contact` | WhatsApp, phone, email, Instagram, address, hours, all from `siteConfig.contact` | WhatsApp button; optional contact form that also opens WhatsApp (no backend) |
| `/faq` | Grouped Q&A: Ordering, Personalization (Moments), Products (Beauty), Delivery, Returns | Accessible accordion (`<details>` or ARIA); `FAQPage` JSON-LD (task 15) |
| `/shipping` | Delivery zones, costs, timelines; **handmade lead times** for Moments | |
| `/returns` | Return policy; note that **personalized items are generally non-returnable** (confirm with the business) | |
| `/privacy` | Privacy policy: what data is collected (checkout form, localStorage cart), WhatsApp handling | Legal review needed |
| `/terms` | Terms and conditions | Legal review needed |

- [ ] Each page gets its own `metadata` (unique title and description) and a canonical URL.
- [ ] Link the policy pages from the footer, checkout and product pages where relevant (e.g. "Personalized items: see the returns policy").

## Acceptance criteria

- All 7 routes render with the shared layout and unique metadata.
- No contact detail is hardcoded outside `siteConfig`.
- The FAQ accordion is keyboard accessible.
