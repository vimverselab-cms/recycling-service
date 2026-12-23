# AGENT PROMPT: Recycling and Reusable-Waste Collection Service

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside `recycling-service/`. Build every project file inside this same folder. Do not create a nested project folder.

```
recycling-service/
├── AGENT_PROMPT.md
├── README.md
├── index.html          # materials, collection process and service areas
├── material.html       # sorting and accepted-material guide
├── pickup.html         # household pickup request and estimate
├── business.html       # recurring commercial collection inquiry
├── policy.html
└── assets/
    ├── CREDITS.md
    ├── css/style.css
    ├── img/             # local fallback SVGs, logo and favicon
    └── js/
        ├── config.js    # contact, service areas, indicative rates, storage keys
        ├── data.js      # material categories, rules, routes and FAQs
        ├── app.js       # category browsing and estimator
        ├── material.js  # sorting guide and accepted-material details
        ├── pickup.js    # household request and WhatsApp handoff
        └── business.js  # recurring pickup inquiry
```

## Goal
Create a useful **recycling and responsible-material collection** site for homes, offices, cafes and small businesses. Explain what can be collected, how to sort it, which service areas are covered, and how to request a pickup. Show only an indicative estimate from editable sample rates. No tracking, payment, emissions claims or pickup confirmation may be represented as real without a backend; requests are handled manually through WhatsApp.

## Quality bar and tech rules
- Build a premium, clear identity and usable information hierarchy; do not rely on generic green leaf imagery or generic card grids.
- Pure HTML, CSS and vanilla JavaScript with Tailwind CDN and pinned Lucide CDN. No build step, framework or backend.
- Centralize design tokens in CSS variables and Tailwind config; include polished, persistent light/dark themes and no-flash initialization.
- Mobile-first, no horizontal overflow at 360px, 44px targets, keyboard support, WCAG AA contrast and reduced-motion support.
- Use accurate plain-language environmental copy. Never invent recycling rates, carbon savings, certifications or guaranteed material destinations.
- Use relevant copyright-free CDN images only; size, alt, lazy-load, provide local SVG fallbacks and list each source/licence in `assets/CREDITS.md`.
- Add unique SEO/Open Graph metadata, SVG favicon and suitable JSON-LD on every page. Include clear empty, error, disabled and success states.

## Design direction: "Second Life"
- Mood: optimistic, tactile, practical. Warm paper `#F7F5EF`, evergreen `#245B48`, bright marigold `#E5AE3D`, ink `#252A27`, pale sage `#DCE8DC`.
- Pair editorial headings with sorting-label typography, material swatches and simple circular-economy diagrams.
- Hero signature: an illustrated sorting station with distinct paper, metal, glass and plastic streams; avoid misleading recycling-bin imagery.
- Communicate contamination rules and accepted formats prominently. Use a clear "check before bagging" visual guide.

## Pages and functionality
### `index.html`
1. Header with What we collect, How it works, Service areas, For businesses.
2. Hero with area eligibility prompt and "Request a pickup" CTA.
3. Material category overview and a short sorting checklist.
4. How pickup works: sort → request → confirm → collect.
5. Service-area list/filter and honest availability notes.
6. Household pickup estimator: material category, approximate bag/weight and area; explain all assumptions.
7. Impact section using verifiable process information only (no invented numerical impact).
8. Business collection CTA, FAQs, contact and substantial footer.

### `material.html?id=...`
- Detail page for accepted categories (paper/cardboard, clean containers, metal, glass, e-waste only if explicitly in sample rules).
- List accepted and not accepted examples, preparation, contamination warnings and handling caveats.
- Unknown category shows a designed not-found state. Provide a "not sure?" WhatsApp CTA.

### `pickup.html`
- Request type, area, material categories, approximate amount, pickup window preference, name, phone, address and optional access note.
- Show an indicative estimate with the formula and a clear statement that final acceptance/fee is confirmed by the operator.
- Validate form, show inline errors and save a draft locally. Never accept payments or claim the pickup is booked.
- Generate a request reference and open a prefilled WhatsApp message after explicit user action.

### `business.html`
- For offices, cafes and small retailers: material streams, estimated cadence, container needs, contact person and service area.
- Offer weekly/fortnightly/monthly inquiry choices; clarify these are requests, not confirmed service contracts.

### `policy.html` and `README.md`
- Include privacy, accepted materials, contamination, pickup, cancellations and estimate terms, with hash links.
- README explains categories/rules, rate and service-area config, brand tokens, WhatsApp setup and static deployment.

## Data and config
Suggested data:
```js
materials: [{ id, name, accepted: [], rejected: [], preparation, notes, image }]
areas: [{ id, name, status: "available|ask", note }]
rates: [{ materialId, unit, indicativeRate }]
```
Keep contact, currency, service areas, indicative rates, pickup windows and versioned storage keys in `config.js`.

## WhatsApp message shape
```text
♻️ COLLECTION REQUEST — Ref: RC-...
👤 Name: ... · 📞 ...
📍 Area: ... · Address: ...
🧺 Materials: ... · Approx. amount: ...
🗓️ Preferred window: ...
💰 Indicative estimate: ৳... (final acceptance/fee to confirm)
```
Use `https://wa.me/<number>?text=<encoded message>`. Do not send automatically or show a confirmed pickup. Skip blank optional data.

## Quality checklist
- [ ] Files open locally and stay inside `recycling-service/`.
- [ ] Accepted/rejected rules are obvious and sample service coverage is not overstated.
- [ ] Estimate uses config and states its assumptions; invalid values are rejected.
- [ ] Household and business inquiries are validated and do not claim confirmation.
- [ ] No unsupported environmental statistics or certifications.
- [ ] Themes, responsive behavior, accessibility, image credits, metadata and docs are complete.

## Output
Build `index.html`, `material.html`, `pickup.html`, `business.html`, `policy.html` and `README.md` in that order. Write finished files with no TODO placeholders. End with a short guide to editing collection rules, service areas, indicative rates and WhatsApp.
