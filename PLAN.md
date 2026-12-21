# Finance Dashboard: 7-week plan (46 working days, 2.5–3 h/day)

Source: https://claude.ai/artifact/XsWwSvqGy54bKjBYtpBJV8
Figma: https://www.figma.com/design/Rp6ivGqKXxTKKzXBLcmVkK/Finance-Management-System-Animated-Dashboard-UI?node-id=1-3028 (see Figma map at the bottom)
Tokens, fonts, components: see DESIGN_REFERENCE.md
Stack: React, TypeScript, Vite, React Router, TanStack Query + Table, Redux Toolkit, Formik + Zod, Recharts, MSW mock API.
Order: Days 1–3, then C1–C4, then Days 4–42. One rest day a week (not counted). Bad night = shift one day, don't skip.
Rule: server data lives in TanStack Query only. UI state lives in Redux.

## Week 1: setup, layout, login
- [x] **Day 1, setup:** Vite React TS project, clean template, folders (components, pages, features, hooks, lib, mocks), push to GitHub. Done when: page titled "Finance Dashboard".                    
- [x] **Day S1, full React setup (added):** Vite + React + TS plus the tools: React Router, TanStack Query + Table, Redux Toolkit, Formik + Zod, Recharts, ESLint/Prettier, path alias `@/`. Each tool installed and proven with a tiny "hello" use. Done when: `npm run dev`, `tsc --noEmit` and `npm run lint` all pass.
- [x] **Day A1, JSON API (added):** design the data (you decide the structure first), write it as JSON files, serve it as an API. Done when: `GET /transactions`, `/cards`, `/invoices`, `/insights` and `/dashboard/summary` return data in the browser. (Replaces the MSW seed in Day 6; mock login stays there.)
- [x] **Day 2, routing:** routes for login, dashboard, transactions, transfer, cards, invoices, insights. Layout with sidebar + header, page in the middle. Done when: sidebar links switch pages.
- [ ] **Day 3, base styles:** Figma colors, fonts, spacing as CSS variables. Style sidebar and header to match desktop frame.

> 2026-12-13: Transactions page (Days 7, 9, 11, 12) comes next; rest of Day 3 and C1–C4 are parked for later.

## Component library
- [ ] **Day C1, tokens and type:** all 18 colors, heading/body/button styles, font loaded, `/components` page showing them.
- [ ] **Day C2, buttons and inputs:** Button (primary, secondary, icon, group, disabled, loading), Input, SearchInput, Checkbox, Toggle. Typed props, all states on `/components`.
- [ ] **Day C3, display pieces:** Badge (status versions), Chips, Avatar, Card (base, statistic), segmented button.
- [ ] **Day C4, structure:** Table shell and Pagination (props only), finish sidebar/header/footer, 15–20 SVG icons as components.
Done when: `/components` shows every piece in all states; later pages only import from the library.

## Week 1 part 2
- [ ] **Day 4, auth Context:** AuthContext (user, login, logout) in localStorage, `useAuth` hook; user shows in header.
- [ ] **Day 5, login form:** Formik form with own Button/Input, validation messages, mock login, redirect to dashboard.
- [ ] **Day 6, protected routes + mock API:** redirect to login if no user, logout button, MSW with login endpoint and 200 seeded transactions. Refresh keeps you logged in.
Done when: log in, log out, and a direct visit to a protected page redirects to login.

## Week 2: Transactions table
- [x] **Day 7, TanStack Query:** provider, fetch transactions with `useQuery`, raw rows, loading and error states.
- [ ] **Day 8, types and Zod:** `Transaction` type + Zod schema, parse API response, clear error on bad data.
- [x] **Day 9, table basics:** TanStack Table with date, name, category, amount, status.
- [x] **Day 10, pagination:** `page`, `pageSize` in query key; API returns `{ data, meta }`; Prev/Next + page size select.
- [x] **Day 11, sorting:** header click sends `sortBy`, `sortOrder`; old rows stay while new load.
- [x] **Day 12, search:** debounced search (own debounce), resets to page 1.
Done when: page, size, sort, search each trigger one API call; no crash on empty result.

## Week 3: filters, bulk actions, Redux
- [x] **Day 13, Redux setup:** store + `ui` slice (sidebar open/closed); header toggle works.
- [ ] **Day 14, filter state:** `transactionFilters` slice (status, category, dateFrom, dateTo) feeding the query key.
- [ ] **Day 15, filter UI:** dropdowns, two date inputs, Clear button.
- [ ] **Day 16, row selection:** checkboxes, select-all for current page, selected count.
- [ ] **Day 17, bulk actions:** bulk delete and status change with `useMutation`, invalidate query.
- [ ] **Day 18, notifications:** `notifications` slice, toasts for success/error. Review week.
Done when: filter, select, bulk action, see a message. Explain TanStack Query vs Redux.

## Week 4: Dashboard
- [ ] **Day 19, layout:** grid from Figma (cards top, charts below), static numbers.
- [ ] **Day 20, KPI cards:** fetch summary, skeleton while loading, change vs previous period in green/red.
- [ ] **Day 21, time-series chart:** Recharts line/area, 7d/30d/90d toggle changes query key.
- [ ] **Day 22, category breakdown:** donut or bar with tooltip and legend, Figma colors.
- [ ] **Day 23, recent transactions:** reuse query with limit 5, link to full page.
- [ ] **Day 24, polish:** empty + error state per widget, responsive charts, review week.
Done when: range switch updates every widget; one failing request doesn't break the page.

## Week 5: Transfer and Cards forms
- [ ] **Day 25, Zod schema:** recipient, account, amount > 0, note; form type via `z.infer`.
- [ ] **Day 26, Transfer form:** Formik + Zod, errors after touch. Check current Formik/Zod adapter before installing.
- [ ] **Day 27, submit:** `useMutation`, disabled button while sending, Redux toast, refresh transactions.
- [ ] **Day 28, Cards page:** fetch cards, Figma card style.
- [ ] **Day 29, add-card modal:** Formik + Zod (number, expiry, name); closes on Escape and outside click; no background scroll.
- [ ] **Day 30, card actions:** selected card in Redux, freeze and delete mutations. Review week.
Done when: both forms reject bad input, show server errors, update lists on success.

## Week 6: Invoices and Insights
- [ ] **Day 31, reusable table:** extract generic `DataTable` (columns, data, pagination props). Transactions still works.
- [ ] **Day 32, Invoices list:** `DataTable`, status badge column, status filter.
- [ ] **Day 33, invoice details:** `/invoices/:id` with `useParams`, fetch one, back link.
- [ ] **Day 34, Insights layout:** page + right-hand panel from Figma.
- [ ] **Day 35, Insights data:** queries + reuse chart components.
- [ ] **Day 36, insight details:** `/insights/:id`, not-found message for bad id. Review week.
Done when: Invoices and Transactions share one table; wrong id shows a friendly message.

## Week 7: responsive, tests, deploy
- [ ] **Day 37, tablet:** sidebar collapses to icons.
- [ ] **Day 38, mobile:** sidebar becomes drawer; tables scroll sideways or become cards. Check at 393 px.
- [ ] **Day 39, quality pass:** error boundary, 404 page, consistent loading/empty states, labels on inputs.
- [ ] **Day 40, tests:** 3–5 Vitest + Testing Library tests (Zod schema, login validation, table rows).
- [ ] **Day 41, deploy:** Vercel/Netlify with mock API working; README with screenshots, features, stack, decisions.
- [ ] **Day 42, buffer and story:** finish slipped work; practice a 2-minute talk.
Done when: a stranger can open the link on a phone, log in, and use the table.

## Interview training (added 2026-12-16, alongside the project)
Goal: ready for frontend interviews at product companies. She tries first; hints next; code only if still stuck.

| Track | What | How often |
|---|---|---|
| Build | the finance dashboard, then deploy it | 3 sessions a week |
| JavaScript | map, filter, closures, promises, event loop | 3 x 15 min a week |
| Recall | rewrite something from a blank page | 5 min at session start |
| Talk | explain one thing built, in 2 minutes | once a week |
| Problem solving | easy array and string problems | from Feb 2027, twice a week |
| Design and mocks | "how would you build this screen?", mock interviews | from Mar 2027 |

First exercise: `myFilter(array, test)` with a `for` loop, no `.filter`.

## If you fall behind (cut in this order)
1. Week 7 tests down to two (Zod schema, login form)
2. Insights page (and its details route)
3. Invoice details route
4. Mobile layout (keep tablet)
5. Charts down to one on Dashboard

Do not cut: login, Transactions table, one Formik + Zod form, Redux for UI state, deploy.

## Interview talking points
| Week | Say |
| --- | --- |
| 1 | Why Context for auth; how protected routes work |
| 2 | Server-side pagination, query keys, why debounce search |
| 3 | Server state (TanStack Query) vs UI state (Redux) |
| 4 | Loading and error per widget |
| 5 | Schema-first validation: one Zod schema for form and type |
| 6 | Extracting a reusable DataTable from a working page |
| 7 | Responsive decisions, tests, what I'd improve |

## Figma map
File: Finance Management System, page "Interface" (node 1:3028). Every screen has three frames: Desktop 1440, Tablet 800, Mobile 393. Sidebar is 192px on desktop, 72px on tablet; mobile uses a top Navbar.

| Screen | Frames | In v1? | Plan days |
|---|---|---|---|
| Login / Sign up / Forgot password / Password | 1920 desktop, 800 tablet, 393 mobile | yes | 3, 5 |
| Dashboard (v1 and v2) | 01-06 | yes | 19-24 |
| Transfer | 07-09 | yes | 25-27 |
| Transactions | 13-15 | yes | 7-18 |
| Invoices | 16-18 | yes | see plan |
| Cards | 19-21 | yes | 28-29 |
| Insights, Insight Details | 37-42 | yes | 34+ |
| Payment, Saving Plans, Investments, Inbox, Promos, Promo Details | 10-12, 22-36 | out of v1 | postponed |
| Sidebar, notification toast | components | yes | C4, 18 |

Start desktop first, then tablet, then mobile. Two Insight Details variants exist (frames 40 and 41 each appear twice): ask which is final before building.
