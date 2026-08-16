# Open-Source Cleaning Service Checklist

A dependency-free, responsive checklist template for residential cleaning companies. It helps customers compare **Routine Clean**, **Deep Clean**, and **Move-In / Move-Out** services room by room.

**Live demo:** https://rohanaurora.github.io/cleaning-service-checklist/

**Original business implementation:** [Altitude Cleaning Crew's house-cleaning checklist](https://altitudecleaningcrew.com/checklist)

![Desktop preview of the open-source cleaning service checklist](docs/checklist-preview.png)

A mobile rendering is also available in [`docs/mobile-preview.png`](docs/mobile-preview.png).

## Why this exists

Cleaning companies often describe packages with broad labels but leave customers unsure about cabinets, appliances, windows, hard-water buildup, pet hair, laundry, garages, wall washing, and safety exclusions.

This project provides a reusable public checklist that makes the scope visible before the appointment. It is designed to reduce misunderstandings without requiring a framework, build tool, database, or third-party script.

## Features

- Three configurable service packages
- Full room-by-room comparison matrix
- Included, add-on, and not-included states
- Mobile package selector
- Interactive 1-10 home-condition slider
- Before-arrival preparation list
- Add-ons and exclusions
- Scope-change and walkthrough rules
- Print-friendly layout
- Keyboard-focus and skip-link support
- Responsive design from 320px through desktop
- Zero runtime dependencies
- No analytics, cookies, forms, or external assets

## Quick start

Clone the repository and open `index.html`:

```bash
git clone https://github.com/rohanaurora/cleaning-service-checklist.git
cd cleaning-service-checklist
python3 -m http.server 4173
```

Visit `http://localhost:4173`.

No installation or build step is required.

## Project structure

```text
cleaning-service-checklist/
├── index.html              # Accessible page structure and content sections
├── data.js                 # Packages, room tasks, add-ons, exclusions, and rules
├── script.js               # Rendering, mobile tabs, slider, and print interaction
├── styles.css              # Brand tokens, responsive layout, and print styles
├── robots.txt              # Search-crawler access and sitemap discovery
├── sitemap.xml             # GitHub Pages demo URL
├── scripts/validate.py     # Dependency-free repository checks
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Customize it

### 1. Change the brand

Edit the CSS variables at the top of `styles.css`:

```css
:root {
  --green: #205f50;
  --green-dark: #173f35;
  --navy: #152f3b;
  --cream: #f7f3ea;
  --sand: #e9dfca;
}
```

Replace the generic name in `index.html` with your business name and update the page title, description, and footer.

### 2. Change service packages

Edit `services` in `data.js`. Each package requires:

```js
{
  key: "routine",
  name: "Routine Clean",
  short: "Routine",
  eyebrow: "Maintained-home upkeep",
  description: "...",
  included: "...",
  notIncluded: "..."
}
```

The template expects the keys `routine`, `deep`, and `move`. You can rename the visible labels without changing those keys.

### 3. Change room tasks

Each task has one status per service:

```js
{
  task: "Inside refrigerator",
  routine: "addon",
  deep: "addon",
  move: "included",
  note: "Empty before service."
}
```

Allowed statuses:

- `included`
- `addon`
- `excluded`

### 4. Change policies and pricing

The template deliberately avoids hard-coding a commercial rate into the reusable version. Replace the example pricing policy in `index.html` and adjust the condition-score guidance in `script.js` to match your company.

Before publishing, confirm:

- package definitions
- add-on pricing
- included window count
- ladder and weight limits
- cancellation and satisfaction policies
- service-time definition
- excluded safety conditions
- geographic service area
- legal and insurance language

## Validation

Run the dependency-free validator:

```bash
python3 scripts/validate.py
```

It checks required files, internal assets, headings, viewport metadata, accessible controls, data completeness, production links, and accidental external runtime dependencies.

## Deploy

Because this is a static site, it can be hosted on:

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- Amazon S3
- any normal web server

For GitHub Pages, publish from the root of the `main` branch.

## Accessibility notes

The template includes semantic sections, one H1, labeled navigation, a skip link, keyboard focus styles, a labeled range input, live slider output, real buttons for package tabs, and a linear print view.

Before production use, test your customized version with keyboard navigation, 200% zoom, a screen reader, and your normal accessibility scanner.

## Content and legal disclaimer

This is a software and content template, not legal, safety, pricing, or insurance advice. Every cleaning company must customize the scope, exclusions, limits, rates, and customer policies for its own operation and jurisdiction.

## Origin and attribution

This project was adapted from the production checklist developed for [Altitude Cleaning Crew](https://altitudecleaningcrew.com/checklist), a residential cleaning company serving Reno and Sparks, Nevada. The open-source version removes the surrounding commercial website and converts the checklist into a reusable, framework-free template.

## License

MIT License. You may copy, modify, publish, and use the code commercially. Attribution is appreciated but not required by the license.
