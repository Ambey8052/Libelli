# Libelli website (MERN)

React 19 + Vite 8 + Tailwind CSS 4 + Three.js on the front, Express 5 + MongoDB (Mongoose 9) on the back.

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
│       │   ├── common/          SectionHead, ui (Arrow, BrandIcon, CountUp)
│       │   └── three/           Scene3D (hero icons, 3D logo, mascot), Cards3D (service +
│       │                        pricing scenes), Lazy3D (loader), Heart, brand (colours, pointer)
│       ├── context/content.tsx  loads /api/content, falls back to bundled copy
│       ├── services/api.ts      fetch wrapper: getContent, sendLead
│       ├── hooks/useWebGL.ts
│       ├── data/content.ts      bundled copy + contact settings (fill CONTACT)
│       ├── lib/constants.ts
│       └── types.ts             shared shapes (mirrored by the Mongoose models)
└── server/                      Express API
    └── src/
        ├── server.js            connect DB, start listening
        ├── app.js               middleware, /api routes, serves client/dist in production
        ├── config/              env.js, db.js
        ├── models/              Lead, Service, Plan, Faq, Niche        (M)
        ├── controllers/         leadController, contentController      (C)
        ├── routes/              index, leadRoutes, contentRoutes
        ├── middleware/          validateLead, requireAdmin, requireDb, errorHandler
        ├── utils/asyncHandler.js
        └── seed/                seed.js + content.json
```

## Run it

Needs Node 22+ and MongoDB (local `mongod`, or a free MongoDB Atlas cluster).

```bash
npm run install:all            # root, client and server packages
cp server/.env.example server/.env   # set MONGODB_URI and ADMIN_KEY
npm run seed                   # put services, plans, FAQs and niches in the database
npm run dev                    # API on :5050, site on http://localhost:5174
```

Run `npm run lint` inside `client/` to lint. Production: `npm run build` then `npm start` (Express serves the built site and the API on one port).

## API

| Method | Path | Who | What |
|---|---|---|---|
| GET | `/api/health` | anyone | server and database status |
| GET | `/api/content` | anyone | services, plans, jobs, FAQs, niches for the page |
| GET | `/api/content/plans?kind=monthly\|job` | anyone | plans only |
| POST | `/api/leads` | the booking form | saves a call request (validated, rate limited) |
| GET | `/api/leads?status=new&page=1` | admin (`x-admin-key`) | list requests |
| PATCH | `/api/leads/:id` | admin | set status: new, contacted, won, lost |

If the database is down, the site still renders from the copy bundled in `client/src/data/content.ts`; only the form needs the API.

## Still to fill in

- `client/src/data/content.ts` → `CONTACT`: email, WhatsApp number, Instagram, LinkedIn, Upwork, Fiverr.
- `server/.env`: a real `MONGODB_URI` and a long random `ADMIN_KEY`.
- Real client work and testimonials (not invented, so not on the page yet).
