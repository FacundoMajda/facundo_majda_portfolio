# Portfolio: Spanish default, working contact form, event-grade legibility

Objective: make the portfolio land in Spanish, work end to end (contact form really sends and stores),
read well on a phone at an event, and expose only the services hub from the portfolio UI.
Branch: feature/es-default-contact-readability · Delivery: work-unit commits, merged into main and pushed
Test runner: `npm run typecheck`, `npx eslint <changed files>`, `npm run build`, headless Edge (CDP) checks,
real POST to `/api/contact` + row read back from the database

## Specs

### S1 — Arrival lands in Spanish
When someone opens the portfolio root, they must land on the Spanish page, not the English one.
The English home keeps its own address at `/en`; `/` redirects (308) to `/es`.
Scope: root redirect, `/en` home page, canonical + hreflang (en → `/en`, es-AR → `/es`, x-default → `/es`),
dynamic sitemap entries, markdown mirrors (`/en.md` English, `/es.md` Spanish), `llms.txt` links,
language switcher mapping, brand link on service pages.

### S2 — LinkedIn button bigger and clickable
The hero LinkedIn button must be "un poco mas grande" and must be clickable to reach the LinkedIn
profile (`https://www.linkedin.com/in/facundo-majda/`, read from the `social_link` table).
Acceptance: hit target ≥ 44px tall, opens in a new tab with `rel="noopener noreferrer"`, visible focus ring.

### S3 — "Contactarme" really works and stores the message
"el contactarme debe funcionar de verdad y mandar a un storage de vercial" — the form must POST to a
real endpoint, validate the payload, and persist the message in the Vercel-hosted Postgres
(the same Neon database the project already uses, `DATABASE_URL`). The visitor must see sending /
sent / failed states, localized. The owner must be able to read the messages at `/admin/messages`.
Acceptance: `POST /api/contact` with a valid body returns 200 and a row in `contact_message`;
an invalid body returns 400 with a field error; a filled honeypot is accepted silently (202);
the form never claims success when the request failed.

### S4 — Legible for an event
"quiero que sea todo lo mas legible posible" — people may open the portfolio on a phone in a bright
room on Thursday. Body copy, labels and dates must be readable at phone size, and muted text must
keep enough contrast in both themes.

### S5 — No line-break jump in Experience / Education on mobile
"en mobile los cohrcehtes de exp y education hace un salto de linea no deberia pasar" — the bracketed
section headings ("[ FORMACIÓN ]", "[ EXPERIENCIA ]", "[ ESPECIALIDADES ]") broke onto a second
line on a phone. They must stay on one line at a 320–390px viewport.

### S6 — llms.txt generated dynamically
"el llms txt debe generarse dinamicamente" — `/llms.txt` and `/llms-full.txt` are served by API
routes built from the same database and copy the HTML pages render, instead of static files in
`public/`. Static files would shadow the rewrite, so they are removed.

### S7 — Only the services hub is exposed by the portfolio
"quiero que queden ocutlas las paginas de services y demas" / "quiero que mi portfolio nomas sea
accesible lo de [ SERVICES ] All services" — the portfolio menu keeps exactly one services entry,
the hub ("All services" / "Todos los servicios"). The individual service pages stay published and
reachable by URL and in the sitemap (they carry the geo/keyword rankings), but the portfolio UI no
longer links them directly.

### S8 — No smear when the pointer moves over the hero canvas
"sacale el blur al mover el mouse sobre el canva del glyph rain" — the pointer stir on the glyph
field and the pointer splat on the liquid are disabled; the hero keeps its static look.

### S9 — The production build must succeed
"push a prod cuando ande todo" — the deploy build must be green. next/font 16 builds the Google
Fonts URL with a comma separated weight list (`wght@400,500,600,700`) and Google now answers that
with `400: Invalid selector`, which fails the build (and would fail the deploy). The families are
requested as variable fonts (`wght@200..800`), which Google accepts.

## Tasks

- T1 · S1, S2, S5, S7 · inline · default-ES routing, SEO graph, hero buttons, menu, mobile headings
- T2 · S3 · inline · contact endpoint, storage table, form wiring, admin inbox
- T3 · S6 · inline · dynamic llms.txt + llms-full.txt
- T4 · S4 · inline · type scale and muted contrast
- T5 · S8 · inline · pointer reaction removed from the hero canvases
- T6 · S9 · inline · variable font request (build blocker)

## Log

### L1 — 2026-12-01
"mi portfolio al llegar debe estar en es no en en por defecto entendes? cuando llegas debe estar en
espanish debe ser un poco mas grande el boton de linkedin y el contactarme debe funcionar de verdad
y mandar a un storage de vercial fijate que todo funcione realmente"

### L2 — 2026-12-01
"debe ser clairismo para ir a mi linkedin"

### L3 — 2026-12-01
"posiblmente llegue gente a mi portfolio en un evento que hacemos el jueves entonces quiero que sea todo
lo mas legible posible ademas note que en mobile los cohrcehtes de exp y education hace un salto de
linea no deberia pasar"

### L4 — 2026-12-01
"el llms txt debe generarse dinamicamente y quiero que queden ocutlas las paginas de services y demas
quiero que mi portfolio nomas sea accesible lo de [ SERVICES ] All services"

### L5 — 2026-12-01
"sacale el blur al mover el mouse sobre el canva del glyph rain pls no me gusta"

### L6 — 2026-12-01
"push a prod cuando ande todo"

### Notes
- Route: all tasks inline. One sequential feature, one writer (the parent) — no parallelism reason,
  no separate deliverables to hand over.
- Storage decision: the project already runs on a Vercel-hosted Neon Postgres (`DATABASE_URL`), so the
  contact messages land in a new `contact_message` table there instead of adding a second vendor.
  Email notification via Resend stays optional and is skipped when `RESEND_API_KEY` is absent.
- Evidence: `GET /` → 308 `/es`; `/en` and `/es` → 200; mobile 390px — section headings one line,
  no horizontal overflow, LinkedIn button 157×48px and hit-testable; the form filled and sent from a
  real browser landed a row in `contact_message` and showed "Mensaje enviado. ¡Gracias!".
- Open decision for the owner: the service/geo pages stay published and in the sitemap (they hold the
  rankings). If they should also disappear from search, that is a separate call with a real cost.
