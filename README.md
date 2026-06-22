# RuralMap

Every Home. Mapped. — a household registry and mapping app for rural communities, built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Screens

- `/` — Marketing landing page with feature overview and live dashboard preview
- `/dashboard` — Mobile dashboard: stats, quick actions
- `/register` — Register Household form (GPS capture + photo placeholders)
- `/map` — Map View with map/list toggle and household pins
- `/household/[id]` — Household Details (digital address, GPS, directions/share)
- `/search` — Search Household by surname, house number, or digital address
- `/reports` — Reports list
- `/profile` — Field agent profile / settings
- `/admin` — Desktop admin Overview dashboard (sidebar, charts, recent registrations)

## Structure

```
app/                Next.js routes (one folder per screen)
components/          Reusable UI: PhoneFrame, ScreenHeader, BottomNav, StatCard,
                     StatusBadge, QuickAction, DigitalAddressStamp, HouseholdListItem,
                     FormField, StepperField, MapView, LineChart, DonutChart, AdminSidebar
lib/mockData.ts      Mock household dataset + types, shared by every screen
```

All data is mocked in `lib/mockData.ts` — swap in real API calls (e.g. a `/api/households`
route backed by a database) to go to production. The map is a stylised SVG mock; replace
`components/MapView.tsx` with Google Maps / Mapbox once you have an API key.
