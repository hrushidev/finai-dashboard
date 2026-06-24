# finai-dashboard

Sundar Group — small-business dashboard for a ready-mix / building-materials
business. Built from the approved **Indigo Punch** designs (Vite + React + TS).

## Screens

- **Start Here** (`/`) — landing page linking to the web app and mobile app
- **Desktop workspace** (sidebar shell):
  - `/overview` — KPIs, money-flow (receivables → balance → payables), action plan, attention, movers
  - `/sales` — revenue trend, top customers, item mix, slipping customers, insights
  - `/inventory` — stock KPIs, reorder list, cycle health, fastest/slowest movers
  - `/purchase` — spend KPIs, purchase-vs-sales line chart, top items & suppliers
  - `/payments` — receivables KPIs, aging, collections, overdue chase list
- **Mobile app** (`/mobile`) — the same five screens in a phone frame with a bottom tab bar

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run typecheck  # type-check only
```

## Structure

- `src/theme.css` — Indigo Punch design tokens (CSS variables) + base styles
- `src/data.ts` — all demo figures and shared chart/badge helpers
- `src/components/` — `Sidebar`, `DashboardLayout`, shared `ui` primitives
- `src/screens/` — the five desktop screens + `StartHere` landing
- `src/mobile/MobileApp.tsx` — phone-framed mobile experience

All amounts in INR. Demo data only.
