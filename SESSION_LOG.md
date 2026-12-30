# Session log

## 2026-12-30 (Day 26, Transfer form)
**Planned today:**
- [ ] Commit Day 25, then tidy the 3 error messages (spelling)
- [x] Transfer.tsx: useFormik with the four starting values; recipient input + submit button, log the values
- [x] Connect transferSchema; recipient error shows only after touch
- [x] Add account, amount and note, each with label and error
**Done:** Day 26. Checks clean; she saw errors show and submit work.
**Stuck on:** reading `Partial<Record<keyof T, string>>` and the validate loop.
**Next time start with:** fix 3 error message spellings, commit, then Day 27 (submit with useMutation).
**Learned / slips:** schema (runs) vs type (label only); number inputs need `type="number"`.

## 2026-12-30 (Day 25, Zod transfer schema)
**Planned today:**
- [x] New file src/features/transferSchema.ts with recipient, account, amount, note
- [x] A rule and a plain error message for each field
- [x] Export the form type with z.infer
- [x] Try one good and one bad object with safeParse, then remove the test
**Done:** Day 25. Checks clean; good object passes, bad one shows the messages.
**Next time start with:** commit; then Day 26 (Transfer form), recipient input first.
**Learned / slips:** `z.string()` needs a value in quotes; number `.min` checks the value, not digit count. Message spelling still to tidy.

## 2026-12-29 (Day 24, dashboard polish)
**Planned today:**
- [x] SummaryCards.tsx: move cards and their query out of Dashboard
- [x] Empty message in both charts and recent list
- [x] Dashboard.css: flexible columns, remove test borders (written for her)
- [x] Break one URL, confirm the rest of the page stays, then undo
**Done:** Day 24, week 4 (Dashboard) complete.
**Next time start with:** commit; then Day 25 (Zod schema for the transfer form).
**Learned / slips:** `length` is for lists, not objects; each widget fails on its own.

## 2026-12-29 (Day 23, recent transactions)
**Planned today:**
- [x] Mock API sorts by date (written for her)
- [x] RecentTransactions.tsx: useQuery for the latest 5, loading and error
- [x] List shows name, date, amount (with key)
- [x] "View all" link to the Transactions page
- [x] Show it on the dashboard under the charts
**Done:** Day 23, written by her.
**Next time start with:** commit; then Day 24 (dashboard polish: empty and error states, responsive charts).
**Learned / slips:** API list sits in `data.data`; return type fixes implicit any.

## 2026-12-29 (Day 22, category breakdown)
**Planned today:**
- [x] Mock endpoint `/api/dashboard/categories` (written for her)
- [x] CategoryChart.tsx: useQuery, loading and error
- [x] Donut chart with a colour per category (colours, type written for her)
- [x] Tooltip and legend
- [x] Show it in the second chart box
**Done:** Day 22.
**Next time start with:** commit; then Day 23 (recent transactions, limit 5).
**Learned / slips:** one `Pie` draws all slices; `dataKey` is the field name; `%` wraps round.

## 2026-12-28 (Day 21, time-series chart)
**Planned today:**
- [x] spending.json with points for 7d, 30d, 90d (written for her)
- [x] Mock endpoint `/api/dashboard/spending?range=` (written for her)
- [x] SpendingChart fetches with useQuery (range in queryKey), loading and error
- [x] Chart shows in the first chart box
- [x] 7d / 30d / 90d dropdown changes the line (no red in console)
**Done:** Day 21.
**Next time start with:** commit Day 21, then Day 22 (category donut or bar chart).
**Learned / slips:** `${}` needs backticks; return type of a list is `Type[]`.

## 2026-12-28 (Day 20, KPI cards)
**Planned today:**
- [x] Fetch `/api/dashboard/summary` with useQuery, loading and error
- [x] Cards show the fetched numbers
- [x] Change vs previous period in green/red (needs previous values in summary.json)
**Done:** Day 20.
**Next time start with:** commit; Day 21 (line chart with Recharts).
**Learned / slips:** response body read once; await; `===` vs `&&`; unsaved file.

## 2026-12-28 (Day 19, dashboard layout)
**Planned today:**
- [x] Commit Day 18
- [x] Four summary cards with fixed numbers
- [x] Two empty chart boxes below
- [x] CSS grid for both rows
**Done:** Day 19, written by her.
**Next time start with:** commit; then Day 20 (fetch summary with useQuery, loading state).
**Learned / slips:** CSS grid columns; slip: missing `key`.

## 2026-12-27 (Day 18, notifications)
**Planned today:**
- [x] Notifications slice + store (she wrote it; tsc, lint, prettier clean)
- [x] "Rows deleted - N" message (she saw it)
- [x] Message after "Mark as completed" (line 139 read)
- [x] Message disappears after 3 s (she wrote it, saw it; dependencies added; tsc, lint, prettier clean)
**Stuck on:** nothing open.
**Next time start with:** commit Day 18; then Day 19 (dashboard grid, static numbers).
**Learned / slips:** slice, reading `state.notify.message`, `onSuccess: (_, ids)`. Slips: dispatched before success; `{ && }` outside JSX.

## 2026-12-27 (Day 17 done)
**Planned today:**
- [x] Bulk status change (tsc, lint, prettier clean; she saw it work)
**Done:** Day 17. She wrote most of `completeMutation`; type fix and button added for her.
**Stuck on:** feeling heavy about code, time, interviews. Keep steps tiny.
**Next time start with:** commit; then one small recall of `useMutation` (NOTES.md). Day 18 only if she wants.

## 2026-12-26 (Day 16, row selection)
**Planned today:**
- [ ] Tidy: move `myFilter.jsx` out of `src/pages`, commit pending files
- [x] Clear filters button (file read; she added it; tsc, lint, prettier clean)
- [x] Day 16 part 1: row checkboxes + `checkedIds` (written for her at her request; tsc, lint, prettier clean; browser check not reported)
- [x] Day 16 select-all + count (she added the count; all browser checks pass)

**Also:** select-all header checkbox finished by me when she asked me to fix a type error (tsc, lint, prettier clean; browser check not reported).
**Done:** Clear filters button; row checkbox and typed `checkedIds` state added by me when she asked.
**Stuck on:** select-all (she was overwhelmed by how much she learned; reassured, plan unchanged).
**Day 17 part 1:** bulk delete works (she wrote the handler and button; `useMutation` shown at her request; she saw it work). Status change left.
**Next time start with:** rewrite `useMutation` delete from a blank file, 10 min; then commit. She felt stressed about needing help and interviews.
**Learned / slips:** Learned: `useState<number[]>`, `row.original.id` vs `cell.id`, toggle with `prev` and `filter`. Slips: untyped `useState([])`, `cell.id` as the row id, checkbox per cell.

## 2026-12-25 (Days 14 and 15, filters)
**Planned today:**
- [x] Day 14b: filters in queryKey (files read; tsc, lint, prettier clean)
- [x] Day 15: dropdowns + date inputs + handler filtering (she saw all filters and Bills work)
- [x] Commit (git log: 8755996, efe760b, tree clean)
- [x] JS 15 min: `myFilter` (ran it: [3,4], [], [] all correct)

**Done:** Days 14 and 15. `myFilter` written by her. Filters flow: dropdown, dispatch, slice, queryKey, URL, mock handler.
**Stuck on:** null vs empty string edge cases; she was frustrated by drip-fed fixes, so one full list worked better.
**Next time start with:** move `myFilter.jsx` out of `src/pages` (scratch file), then a Clear filters button (small, optional), then Day 16 (row selection).
**Learned / slips:** Learned: reject-early filter pattern, `|| ""` default, `onChange` for inputs. Slips: null vs "", `||` vs `&&`, case mismatch in option value, `push[...]` instead of `push(...)`.

## 2026-12-22 (Day 14a, filters slice)
**Planned today:**
- [x] Redux check: store holds value, dispatch asks, reducer changes (walked through; she got 2 and 3 right)
- [x] Day 14a: slice + store (files read; tsc, lint, prettier clean; she saw 4 empty strings in DevTools)
- [ ] Day 14b: read filters in Transactions.tsx and add to queryKey
- [ ] JS 15 min: `myFilter`

**Done:** Day 14a: slice (4 reducers, she wrote 3) + store registration, verified by files, tsc, lint, prettier and DevTools.
**Stuck on:** store vs slice vs reducer names (explained; she answered the export-default check).
**Next time start with:** Day 14b: read filters with `useAppSelector` in Transactions.tsx and add to queryKey. Optional: rename `transactionsReducer` and make store key match slice name; JS `myFilter`.
**Learned / slips:** Learned: state/action/payload, default vs named export, `reducers` vs `reducer`. Slips: created a file with no extension; `Date` type for string inputs; mixed up store and slice.

## 2026-12-21 (server-side sort)
**Planned today:**
- [x] Server-side sort (tsc, lint, prettier clean; she confirmed 4 browser checks)
- [x] Commit (git log: 12b5245, tree clean)
- [x] useDebounce drill 3 (file read; logic right first try)
- [x] Day 13: Redux setup (checks clean; she saw sidebar hide/show; Layout written at her request)
- [ ] Commit Day 13

**Done:** server-side sort. She wrote state, URL, queryKey, handler and disabled condition (given to her); I wrote the header-button layout at her request.
**Stuck on:** Redux flow not solid yet (reducer vs state); she will watch a video.
**Next time start with:** her 3 answers from the Redux video (where is the value, what asks for a change, what changes it); commit Day 13; then Day 14 (filter state).
**Learned / slips:** Learned: `&&` to show conditionally, two-part disabled check. Slips: column vs direction mix-up, lost setPage(1).

## 2026-12-20 (Day 12, search resets page)
**Planned today:**
- [x] Browser retest: page 7 then page size 6 (her word: done)
- [x] Day 12: server-side search + page reset (files read; tsc, lint, prettier clean; she saw it work)
- [x] Typo fix: No Transactions Found
- [ ] JS 15 min: `myFilter`
- [x] Commit (git log: 463997c, tree clean, console.log gone)

**Done:** useDebounce drill 2 (3 fixes). Day 12 done: search now runs on the mock server.
**Stuck on:** nothing blocking. Drip-feed Q&A frustrated her: now give one full to-do list, no code, big issues only.
**Next time start with:** server-side sort (see Open items), then Day 13 Redux; drill 3 of useDebounce due 12-22; JS myFilter later.
**Learned / slips:** Learned: queryKey as the label that triggers refetch, server-side search with pagination. Slip: client filter on paginated data.

## 2026-12-16 (Day 10, pagination)
**Planned today:**
- [x] Rewrite drill 1 of 3: `useDebounce` from a blank page (file read; tsc, lint clean; 2026-12-17)
- [x] Day 10a: `page` + `pageSize` state, both in the `queryKey` (file read; tsc, lint, prettier clean; 2026-12-19)
- [x] Day 10b: URL sends page + pageSize, Prev/Next disabled at ends, mock API slices + returns {data, meta}, page size select resets page to 1 (files read; tsc, lint, prettier clean; she saw 3 rows, Next to page 7, no page-7 crash test result for the fix not reported)
- [ ] JS 15 min: `myFilter`
- [ ] Commit

**Done:** 10a + 10b verified by files + checks. 14 more transactions added (20 total). `TransactionsResponse` type added.
**Stuck on:** nothing blocking. Needed many small steps; handler/meta idea was confusing at first.
**Next time start with:** quick browser retest (page 7, switch to 6, expect page 1); empty `<h3></h3>` left near the select; JS myFilter; commit.
**Learned / slips:** Learned: server-side pagination, URL query params, slice formula, `||` vs `??`, reset dependent state. Slips: plain quotes instead of backticks in template string; types pasted inside wrong type; hardcoded last page; `Number(null)` is 0.

## 2026-12-13 (Task A, Transactions page)
**Planned today:**
- [ ] Commit the header work
- [x] A1: useQuery + loading/error + list (file read; tsc, lint, prettier clean; she saw 6 transactions, no errors). Error screen: code read, browser result not reported
- [x] A2: TanStack Table, 5 columns (file read; tsc, lint, prettier clean; she saw one table, 6 rows, no errors)
- [x] A3a: search by name (file read; tsc, lint, prettier clean; she checked match, no match, clear, console; 2026-12-15)
- [x] A3b: own debounce (files read; tsc, lint, prettier clean; she saw rows update after typing stops)
- [x] A3c: sorting with asc/desc buttons (file read; tsc, lint, prettier clean; she checked both directions, disabled state, search after sort, console)

**Done:** A1 started: she wrote useQuery with queryFn, loading and error states, and a list. Not verified yet (tsc fails: `trans` is any).
**Stuck on:** nothing blocking. Asked about queryFn, throwing on 404, try/catch, await.
**Next time start with:** rewrite useDebounce from blank (5 min); then commit; JS: myFilter. She felt overloaded and demotivated today: keep next session small.
**Learned / slips:** Learned: useTable (v9), columns, FlexRender, stable empty list. Slip: stray characters in URL string; unsaved file.
**Learned / slips:** Learned: useQuery, fetch doesn't reject on 404, when await is needed. Slips: returned JSX from queryFn; implicit any.

## 2026-12-09 (Day 3, base styles)
**Planned today:**
- [x] Spacing variables in :root (file read; tsc, lint clean)
- [x] Prettier on index.css + index.html (prettier --check clean)
- [x] Sidebar links: unused `Link` removed, hover readable (files read; tsc, lint clean). Padding and active style moved to C4 (her choice)
- [x] Task 1: Header title per page (useLocation + pageTitles map; file read; tsc, lint, prettier clean; she clicked all 6 links, right titles, no console errors; 2026-12-13)
- [ ] Task 2: Compare browser with Figma, list 5 differences, fix the 3 biggest
- [ ] Task 3: Sidebar logo + 6 SVG icon components (pulls part of C4 forward; needs her OK)
- [ ] check, then commit

**Done:** Sidebar task verified: tsc and lint clean, Layout.css read. Prettier verified earlier.
**Stuck on:** nothing. She found the small tasks too easy, so the rest of Day 3 was made bigger (about 30 min each).
**Next time start with:** Task 1 (header). Run `npx prettier --write src/pages/Layout.tsx` first (it still fails the format check). Ask her if Task 3 may pull icons forward from C4.
**Learned / slips:** Learned: calc() needs spaces around + and -, `NavLink`. Slips: unused import, invalid calc with `px` separated, padding only on hover.

## 2026-12-08 (Day 2, routing + layout)
**Planned today:**
- [x] Make 7 simple pages (login, dashboard, transactions, transfer, cards, invoices, insights)
- [x] Add their routes in route.tsx
- [x] Layout with sidebar, header and Outlet (login stays outside it)
- [x] Sidebar links switch pages (browser check)
- [x] Recap: explain nested routes + Outlet in your own words
- [x] Day 3: color variables + body (file read, prettier clean; she saw cream background, dark text)
- [ ] Day 3: Urbanist font
- [ ] Day 3: spacing variables, style sidebar and header

**Done:** Carried over from last time: prettier clean and commit made. 7 pages written by her (files read; tsc, lint, prettier clean). Routes verified (she saw all pages, no console errors). Layout + Outlet verified (files read; tsc, lint clean; she saw /, /cards, /login correct). 5 sidebar links in place; tsc, lint, prettier clean.
Day 3 colors done. Urbanist font works (she saw rounder letters); Prettier not run yet, so unticked. Changes not committed.
**Stuck on:** nothing now. Earlier: nested routes + Outlet. Attempt: Layout has no Outlet; parent path "/layout"; Outlet used as index child. Showed full route/Layout code after her tries; revisit nested routes next session. Dashboard link now added (file read; tsc, lint, prettier clean).
**Next time start with:** `npx prettier --write src/index.css index.html`, `check`, commit, then style the sidebar.
**Learned / slips:** Learned: CSS variables, Google Fonts, nested routes, Outlet, index route, Link vs <a>. Slips: missing `}`, copied page text.

## 2026-12-07 (Day A1, JSON API)
**Planned today:**
- [x] Types: Transaction and Card (src/types/finance.ts)
- [x] Types: Invoice, Insight, dashboard summary
- [x] Sample data as JSON files matching the types
- [x] Serve the 5 endpoints as an API (MSW, /api prefix; she saw 6 transactions; tsc, lint, build clean)
- [x] Browser check: each endpoint returns data

**Done:** `Transaction`, `Card`, `Invoice`, `Insight`, `DashboardSummary` types written by her and verified (finance.ts read, tsc and lint clean).
Sample data in src/mocks/data/: she wrote the first 2 transactions; I added 4 more and the other 4 files. Verified: JSON parses, field names match types, prettier clean.
Day A1 complete: she saw all 5 /api endpoints return data.
**Stuck on:** nothing
**Next time start with:** Day 2: add the page routes in route.tsx, then a layout with sidebar and Outlet. Also run prettier on src/types/finance.ts and commit.
**Learned / slips:** TS union types; JSON rules; types vs runtime validation (her question). Slip: stray capitals in field names.

## 2026-12-06 (Day S1, continued)
**Planned today:**
- [x] Delete old src/pages/uiSlice.tsx and store.tsx; tsc and lint clean
- [x] Redux: toggle on /hello flips open/closed (browser check)
- [x] Formik + Zod: install, tiny hello use
- [x] Recharts: one tiny chart
- [x] ESLint/Prettier + `@/` alias; tsc and lint pass

**Done:** Day S1 complete. Prettier + `@/` alias verified (vite.config.ts, tsconfig.app.json, Hello.tsx read; tsc, lint, prettier --check, vite build clean; /hello fine, console clean).
Recharts verified (SpendingChart.tsx read, tsc and lint clean, she saw the chart on /hello). Code written for her and explained.
Redux verified (files read, tsc and lint clean, she saw the toggle flip, console clean). Code was written for her; I explained the slice exports (line 21).
Formik + Zod verified (NameForm.tsx read, tsc and lint clean, she saw the form work on /hello). Code written for her; I explained where useFormik values/errors/touched come from. No adapter package: safeParse + own validate.
**Stuck on:** nothing
**Next time start with:** Day A1: on paper, write the shape of one transaction, card, invoice and insight as TypeScript types (e.g. src/types/), share for review.
**Learned / slips:** Learned: store/slice/action flow, Formik values/errors/touched, path alias in both Vite and TS. No new slips. Note: reading docs is hard with a toddler, so she prefers code written for her, then explained.

## 2026-12-04 (Day S1, session 2)
**Planned today:**
- [ ] TanStack Table exercise: 3rd row (Juice, 300) + "Category" column, then `check`
- [ ] Redux Toolkit: install, tiny store
- [ ] Formik + Zod: install, tiny hello use
- [ ] Recharts: one tiny chart
- [ ] ESLint/Prettier + `@/` alias; tsc and lint pass

**Done:**
**Stuck on:**
**Next time start with:**
**Learned / slips:**

## 2026-12-04 (Day S1, continued)
**Planned today:**
- [x] TanStack Table: verify 2-row table on /hello
- [ ] Redux Toolkit: install, tiny store
- [ ] Formik + Zod: install, tiny hello use
- [ ] Recharts: one tiny chart
- [ ] ESLint/Prettier + `@/` alias; tsc and lint pass

**Done:** TanStack Table verified (Hello.tsx read, tsc and lint clean, she saw the 2-row table with clean console). Code was written for her earlier; I explained it line by line.
**Stuck on:** nothing
**Next time start with:** Table exercise: add a 3rd row (Juice, 300) and a "Category" column on /hello, then `check`. After that Redux Toolkit.
**Learned / slips:** none new. Note: ask what she wrote herself vs what was written for her before assuming.

## 2026-12-03 (Day S1, full React setup)
**Planned today:**
- [x] React Router: install, one hello route
- [ ] TanStack Query + Table: install, tiny hello use
- [ ] Redux Toolkit: install, tiny store
- [ ] Formik + Zod: install, tiny hello use
- [ ] Recharts: one tiny chart
- [ ] ESLint/Prettier + `@/` alias; tsc and lint pass

**Done:** React Router verified (files read, tsc and lint clean, she saw "hello world" at /hello)
TanStack Query half verified (provider in main.tsx, useQuery in Hello.tsx with key, tsc and lint clean, no console warnings per her).
**Stuck on:** 
**Next time start with:** (superseded by 2026-12-06) TanStack Table half (v9: check migration guide for hook name), 2-row table on /hello
**Learned / slips:** missing `key` in list (caught and fixed)
**Learned / slips:** 

## 2026-12-02
**Planned today (Day 1, setup):**
- [x] Create a Vite + React + TypeScript project
- [x] Clean the template (remove demo code and assets)
- [x] Make folders: components, pages, features, hooks, lib, mocks
- [x] Set the page title to "Finance Dashboard"
- [x] Push to GitHub

**Done:** Day 1 verified (tsc, lint, title, pushed) on 2026-12-03
**Stuck on:** nothing
**Next time start with:** Day S1, install React Router and prove it with a hello route
**Learned / slips:** none yet
