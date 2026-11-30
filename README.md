# OUMU — landing page

Static, frontend-only interactive landing page for OUMU (China sourcing & shipping).
No build step: open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

## Interactions
- Sticky nav with active-section highlight and mobile menu
- Scroll reveals, hero/gallery parallax, animated counters
- Services accordion (with "Enquire" links that prefill the contact form)
- "How it works" stepper — auto-advances, pauses on hover, click to select
- Detail cards that expand on hover / tap
- Gallery lightbox
- Mock order tracker (try `OU-24817`; any `OU-` + 4–6 digits works)
- Shipment size calculator (CBM, weight, air chargeable weight, container recommendation)
- Testimonial slider with arrows and dots
- Contact form with client-side validation and success state (no backend)
- Live Yiwu local time with open/closed indicator

Images load from Unsplash; swap them for your own photos in `index.html`.
