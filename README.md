# OUMU website

Marketing site for Oumu International Trading Co., Ltd (Yiwu, China).
React 18 + Vite + Tailwind CSS + React Router + lucide-react icons. Frontend only — no backend.

## Run locally

Install dependencies:

```bash
npm install
```

Start the dev server, then open http://localhost:5173:

```bash
npm run dev
```

Make a production build in `dist/`:

```bash
npm run build
```

Serve the production build locally:

```bash
npm run preview
```

Deployed on Vercel (`vercel.json` rewrites all routes to `index.html` and redirects `/mail` to webmail).

## Structure

- `src/pages/` — the five routes: Home, About, Services, Products, Contact
- `src/section/home/` — home page sections, ported from the Canva design (Hero, Services, Feature, Process, Details, Gallery, Tools, Testimonials)
- `src/section/` — shared and inner-page sections (Contact, Footer, Products catalog, Principles, …)
- `src/styles/oumu.css` — the design's stylesheet (fonts DM Sans + Manrope, lime `#d9fb67`, olive `#3F6212`)
- `tailwind.config.js` — the same palette as Tailwind tokens, used by the inner pages
- `src/constants/site.js` — contact details and navigation; edit phone numbers, email and hours here
- `src/constants/index.jsx` — services, product categories/catalog, principles

## Notes

- The home page images are hot-linked from Pexels (as in the Canva design). The rest use local files in `src/assets/`.
- The enquiry form opens the visitor's email app with the enquiry pre-written to info@oumutradings.com.
  The Canva version stored enquiries via Canva's `dataSdk`, which only works inside Canva.
- Links to `/contact?service=…` or `/contact?product=…` pre-fill the form.
- "Track your order" prepares an email to OUMU with the order reference; the calculator gives package volume only.
