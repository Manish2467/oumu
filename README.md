# OUMU website

Marketing site for Oumu International Trading Co., Ltd (Yiwu, China).
React 18 + Vite + Tailwind CSS + React Router. Frontend only — no backend.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Deployed on Vercel (`vercel.json` rewrites all routes to `index.html` and redirects `/mail` to webmail).

## Structure

- `src/pages/` — the five routes: Home, About, Services, Products, Contact
- `src/section/` — page sections (Hero, Services accordion, How it works, Planning tools, …)
- `src/components/` — shared UI: `Navbar`, `PageHeader`, `ContactForm`, `ui.jsx` (buttons, icons), `RouteEffects`
- `src/constants/index.jsx` — services, product categories/catalog, testimonials, principles
- `src/constants/site.js` — contact details, nav links, and home-page copy (services, steps, highlights)
- `tailwind.config.js` — design tokens (`forest`, `lime`, `cream`, `paper`, `ink`, `moss`; Inter Tight + Instrument Serif)

To change a phone number, email or office hours, edit `src/constants/site.js` — it is used everywhere.

## Interactive features

- Fixed navbar that turns solid on scroll, full-screen mobile menu
- Scroll-reveal animations, hero/gallery parallax, count-up stats
- Services accordion with "Enquire" links that pre-fill the contact form (`/contact?service=…`)
- Auto-advancing "How it works" stepper (pauses on hover)
- Gallery lightbox, testimonial slider, product image carousel
- Shipment size calculator (volume, weight, air chargeable weight, container recommendation)
- Order status request — sends the order number to the team via WhatsApp or email
- Products catalog with "Request a quote" buttons that pre-fill the product category (`/contact?product=…`)
- Contact form with validation; on submit it opens the visitor's email app with the inquiry pre-written
  to info@oumutradings.com (no server needed). A WhatsApp option is offered alongside.
- Live Yiwu clock with an "Open now / Closed" indicator
