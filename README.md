# Libelli website (MERN)

React 19 + Vite 8 + Tailwind CSS 4 + Three.js on the front, Express 5 + MongoDB (Mongoose 9) on the back.

Libelli sells marketing to small businesses and management to creators (10k to 100k followers). Creator management is one of the services, not a separate site: it is the seventh service card, the seventh client type, a "For creators" tab in Pricing (services plus contests and offers) and an "I'm a creator" tab in the booking form.

```
.
├── docs/design-prompt.md        the design brief the site was built from
├── client/                      React app (the V in MVC)
│   ├── public/                  images, drawings, icons, logo outline for the 3D logo
│   └── src/
│       ├── main.tsx             entry
│       ├── App.tsx              layout shell: providers, nav, page, footer
│       ├── pages/Home.tsx       the one page, section by section
│       ├── components/
│       │   ├── layout/          Nav, Footer, Progress, MobileBar
│       │   ├── sections/        Hero, Platforms, Services, Calculator, Process,
│       │   │                    Industries, Pricing, International, Faq, Book
│       │   ├── common/          SectionHead, ui (Arrow, BrandIcon, CountUp), CreatorIcon
│       │   └── three/           Scene3D (hero icons, 3D logo, mascot), Cards3D (service, pricing
│       │                        and event scenes), Lazy3D (loader), Heart, brand (colours, pointer)
│       ├── context/content.tsx  loads /api/content, falls back to bundled copy
│       ├── context/booking.tsx  which booking form shows (business or creator), opened pre-filled
│       ├── services/api.ts      fetch wrapper: getContent, sendLead, sendCreatorLead
│       ├── hooks/useWebGL.ts
│       ├── data/content.ts      bundled copy + contact settings (fill CONTACT)
│       ├── lib/constants.ts, lib/events.ts (switch the Pricing tab from another section)
│       └── types.ts             shared shapes (mirrored by the Mongoose models)
└── server/                      Express API
    └── src/
        ├── server.js            connect DB, start listening
        ├── app.js               middleware, /api routes, serves client/dist in production
        ├── config/              env.js, db.js
        ├── models/              Lead, Service, Plan, Faq, Niche,
        │                        CreatorService, Event, CreatorLead      (M)
        ├── controllers/         leadController, contentController,
        │                        creatorController, eventController      (C)
        ├── routes/              index, leadRoutes, contentRoutes, creatorRoutes, eventRoutes
        ├── middleware/          validateLead, validateCreatorLead, requireAdmin, requireDb, errorHandler
        ├── utils/asyncHandler.js
        └── seed/                seed.js + content.json
```

## Run it

Needs Node 22+ and MongoDB (local `mongod`, or a free MongoDB Atlas cluster).

```bash
npm run install:all            # root, client and server packages
cp server/.env.example server/.env   # set MONGODB_URI and ADMIN_KEY
npm run seed                   # put services, plans, FAQs, niches, creator services and events in the database
npm run dev                    # API on :5050, site on http://localhost:5174
```

Run `npm run lint` inside `client/` to lint. Production: `npm run build` then `npm start` (Express serves the built site and the API on one port).

## API

| Method | Path | Who | What |
|---|---|---|---|
| GET | `/api/health` | anyone | server and database status |
| GET | `/api/content` | anyone | services, plans, jobs, FAQs, niches, creator services and events for the page |
| GET | `/api/content/plans?kind=monthly\|job` | anyone | plans only |
| POST | `/api/leads` | the booking form | saves a call request (validated, rate limited) |
| GET | `/api/leads?status=new&page=1` | admin (`x-admin-key`) | list requests |
| PATCH | `/api/leads/:id` | admin | set status: new, contacted, won, lost |
| GET | `/api/events` | anyone | contests and offers for creators that have not ended (`endsAt`) |
| POST | `/api/creators` | the booking form, "I'm a creator" | saves a creator's call request (validated, rate limited) |
| GET | `/api/creators?status=new&page=1` | admin (`x-admin-key`) | list creator requests |
| PATCH | `/api/creators/:id` | admin | set status: new, contacted, signed, declined |

If the database is down, the site still renders from the copy bundled in `client/src/data/content.ts`; only the form needs the API.

## Still to fill in

- `client/src/data/content.ts` → `CONTACT`: email, WhatsApp number, Instagram, LinkedIn, Upwork, Fiverr.
- `server/.env`: a real `MONGODB_URI` and a long random `ADMIN_KEY`.
- Real client work and testimonials (not invented, so not on the page yet).
- Creator contests and offers (`EVENTS` in `client/src/data/content.ts`, then `npm run seed`): the names and prices are placeholders until confirmed.
- Creator photos (`client/public/img/photo-creator-*`) came from the earlier creator-services repo; confirm you hold the rights before launch.
