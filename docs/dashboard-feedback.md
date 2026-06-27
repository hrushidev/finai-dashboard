# Dashboard v2 — Feedback & Action Items

Source: `Dashboard-Page.docx` (review doc with 7 annotated screens). This captures
the next-iteration spec on top of the initial Indigo Punch build.

Legend: ✅ built · ⚠️ exists but needs change · ❌ new

> **v2 status:** all action items below have been implemented (commits on the
> `dashboard-v2` branch). The table reflects the original review state.

## Global (across all screens)

| # | Feedback | Status | Action |
|---|---|---|---|
| G1 | Top-bar date-range selector (Today / Yesterday / This Week / This Month / This Quarter / This FY + custom) | ⚠️ | Shared header date-range control |
| G2 | Filters + Export buttons in each screen header | ❌ | Add to `ScreenHeader` |
| G3 | Search box on Inventory and AR&AP | ❌ | Add search inputs |
| G4 | New sidebar items: Reports, Settings | ❌ | Extend `navItems` + stub routes |
| G5 | Consistent "View Details" / "View all" links on cards | ⚠️ | Apply consistently |

## Overview

| # | Feedback | Status | Action |
|---|---|---|---|
| O1 | Profitability Table (MTD) with Item-wise / Party-wise tabs (Qty, Sales, Purchase, Gross Profit, GP %, Expense Allocation, Net Profit, NP Ratio %) | ❌ | Build profitability table (shared with D1/D2) |
| O2 | Sales / Purchase / CA Message cards, Surplus-Deficiency, Needs Attention, This Week Movers | ✅ | Keep |

## Sales

| # | Feedback | Status | Action |
|---|---|---|---|
| S1 | Add Gross Profit (MTD) card → 4 KPIs (Revenue, Gross Profit, Active Customers, Top Item) | ⚠️ | Add Gross Profit card |
| S2 | Revenue Trend, Top Customers, Item Mix, Slipping Customers, Insights | ✅ | Keep |

## Purchase

| # | Feedback | Status | Action |
|---|---|---|---|
| P1 | Third card → Top Suppliers / Top 10 Expenses (₹18.4L) instead of Cost per Tonne | ⚠️ | Swap third KPI card |
| P2 | Purchase vs Sales as grouped BAR chart (not line) | ⚠️ | Convert line → grouped bars |
| P3 | Top Items, Top Suppliers, Insights | ✅ | Keep |

## Inventory

| # | Feedback | Status | Action |
|---|---|---|---|
| I1 | Search box added | ❌ | Add search |
| I2 | Cycle Health as donut/gauge (62%) with Healthy/Fast/Slow legend | ⚠️ | Replace bar meters with donut |
| I3 | KPIs, Reorder, Fastest/Slowest, Insights | ✅ | Keep |

## AR & AP (renamed from "Payments")

| # | Feedback | Status | Action |
|---|---|---|---|
| A1 | Rename Payments → AR & AP (nav, title, route) | ⚠️ | Rename across nav/route/screen |
| A2 | Search Receivables/Payables box | ❌ | Add search |
| A3 | KPIs, Aging, Collections, Chase list, Insights retained | ✅ | Keep |

## New detail screens

| # | Feedback | Status | Action |
|---|---|---|---|
| D1 | Item-wise Profitability table (by grade) + totals | ❌ | New component |
| D2 | Customer-wise Profitability table (Top 10 by sales) + totals | ❌ | New component |

## Suggested order

1. Quick wins: AR&AP rename, Sales Gross Profit card, Purchase third card, line→bar chart
2. Header controls: Filters/Export, date-range selector, search boxes
3. Nav: Reports + Settings stubs
4. Inventory donut cycle-health
5. Profitability tables (Overview tabs + Item-wise + Customer-wise detail views)
