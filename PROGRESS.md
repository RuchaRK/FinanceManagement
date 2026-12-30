# Progress

**23 / 48 done · 48% · Current day: next is Day 27 (Transfer submit) · Updated: 2026-12-30**

## Days
| Day | Goal | Status | Date done | Verified how | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Setup | done | 2026-12-03 | Read App.tsx and index.html; tsc and lint clean; HEAD equals origin/main | formatting in App.tsx still untidy |
| S1 | Full React setup | done | 2026-12-06 | Files read; tsc (app + node), lint, prettier --check, vite build all clean; she saw table, toggle, form, chart on /hello with clean console | added 2026-12-02. Hello code for Table, Redux, Formik+Zod, Recharts was written for her and explained |
| A1 | JSON API | done | 2026-12-07 | Files read; tsc and lint clean; JSON parses with matching field names; she saw all 5 /api endpoints return data | added 2026-12-02. She wrote the types and first 2 transactions; rest of data and MSW setup written for her |
| 2 | Routing + layout | done | 2026-12-08 | Layout.tsx and route.tsx read; tsc, lint, prettier clean; she clicked all 6 links, no console errors | revisit nested routes + Outlet |
| 3 | Base styles | in progress | | | colors, font, spacing vars, sidebar, header title done; Task 2 (Figma compare) + icons left |
| C1 | Tokens and type | not started | | | |
| C2 | Buttons and inputs | not started | | | |
| C3 | Display pieces | not started | | | |
| C4 | Structure + icons | not started | | | |
| 4 | Auth Context | not started | | | |
| 5 | Login form | not started | | | |
| 6 | Protected routes + MSW | not started | | | |
| 7 | TanStack Query | done | 2026-12-14 | Transactions.tsx read; tsc, lint, prettier clean; she saw 6 transactions | error screen read in code only |
| 8 | Types + Zod | not started | | | |
| 9 | Table basics | done | 2026-12-14 | file read; tsc, lint, prettier clean; she saw table with 6 rows, no errors | TanStack Table v9 |
| 10 | Pagination | done | 2026-12-19 | Files read; tsc, lint, prettier clean; she saw 3 rows/page, Next to page 7 then disabled, select works | page-reset fix read in code, browser retest not reported; server-side {data, meta} |
| 11 | Sorting | done | 2026-12-16 | file read; tsc, lint, prettier clean; she saw asc/desc buttons work | server-side sort by name/amount added 2026-12-21 (she saw it work across pages with search) |
| 12 | Search | done | 2026-12-20 | Files read; tsc, lint, prettier clean; she saw server-side search work across pages | search moved to the mock server (searchData param, filter then slice, meta.total filtered); page resets to 1 on typing |
| 13 | Redux setup | done | 2026-12-21 | tsc, lint, prettier clean; Layout read; she saw the sidebar hide and show | slice, store, hooks existed from S1; Layout toggle written for her at her request, redux re-explained |
| 14 | Filter state | done | 2026-12-25 | Files read; tsc, lint, prettier clean; slice + store + queryKey; DevTools showed 4 empty strings; she saw filters work | filters sent to the mock API (handlers.ts), page resets to 1; commits 8755996, efe760b |
| 15 | Filter UI | done | 2026-12-25 | Files read; tsc, lint, prettier clean; she saw status, category, dates, Bills work | Clear button for the filters not built yet |
| 16 | Row selection | done | 2026-12-26 | tsc, lint, prettier clean; no console.log; she reported all 3 browser checks pass | select-all written for her at her request; header click clears other pages' ticks (simplified on her request) |
| 17 | Bulk actions | done | 2026-12-27 | tsc, lint, prettier clean; she saw bulk delete and status change work | mock handlers partly written for her; useMutation shown, she wrote most of the status one |
| 18 | Notifications | done | 2026-12-27 | tsc, lint, prettier clean; effect dependencies read; she saw messages show and vanish; explained Query vs Redux | she wrote the slice and the auto-hide effect |
| 19 | Dashboard layout | done | 2026-12-28 | files read; tsc, lint, prettier clean; she saw 4 cards in a row and 2 boxes below | she wrote all of it; key added |
| 20 | KPI cards | done | 2026-12-28 | tsc, lint, prettier clean; she saw 3 green, 1 red | she wrote useQuery and Card; previous values and type added for her; loading is plain text, no skeleton yet |
| 21 | Time-series chart | done | 2026-12-29 | tsc, lint, prettier clean; she saw the line change with the range, no red in console | she wrote useQuery, state and dropdown; mock data, endpoint and the URL backtick fix done for her |
| 22 | Category breakdown | done | 2026-12-29 | tsc, lint, prettier clean; she saw donut, tooltip, legend, no red in console | she wrote useQuery and the basic pie; endpoint, type, colours, tooltip and legend written for her and explained |
| 23 | Recent transactions | done | 2026-12-29 | tsc, lint, prettier clean; she saw 5 rows newest first, View All works, no red | she wrote all of the component; date sort added to the mock API for her |
| 24 | Dashboard polish | done | 2026-12-29 | files read; tsc, lint, prettier clean; she reported all 4 points work | she wrote SummaryCards split and empty states; responsive CSS written for her and explained |
| 25 | Zod transfer schema | done | 2026-12-30 | tsc, lint, prettier clean; schema run with one good object (passes) and one bad (her messages) | she wrote the schema and type; account regex line shown to her |
| 26 | Transfer form | done | 2026-12-30 | tsc, lint, prettier clean; file read; she saw all errors show and submit log values | she wrote the form and error messages; validate line 11 and recipient error block written for her; own validate, no adapter |
| 27 | Transfer submit | not started | | | |
| 28 | Cards page | not started | | | |
| 29 | Add-card modal | not started | | | |
| 30 | Card actions | not started | | | |
| 31 | Reusable DataTable | not started | | | |
| 32 | Invoices list | not started | | | |
| 33 | Invoice details | not started | | | |
| 34 | Insights layout | not started | | | |
| 35 | Insights data | not started | | | |
| 36 | Insight details | not started | | | |
| 37 | Tablet | not started | | | |
| 38 | Mobile | not started | | | |
| 39 | Quality pass | not started | | | |
| 40 | Tests | not started | | | |
| 41 | Deploy + README | not started | | | |
| 42 | Buffer + story | not started | | | |

## Hours log
| Week | Hours |
| --- | --- |

## Slips
- 2026-12-30 (26): mixed up schema `transferSchema` with type `TransferSchemas`; `=` where `:` was needed; number field started as `""`; number input without `type="number"`.
- 2026-12-25 (14/15): `null` vs `""` after a default change; `||` where `&&` was needed; `onClick` on select/input instead of `onChange`; file created with no `.ts` extension; `value="bills"` vs data `"Bills"` (case mismatch); `push[...]` instead of `push(...)`.
- 2026-12-21 (sort): compared sortBy (column) with 'asc' (direction); sorted the original data before filtering; `setPage(1)` on search got lost.
- 2026-12-20 (12): search filtered only the current page's rows in the browser after pagination; moved to server. Also `transactions?.data` on a plain array.
- 2026-12-14 (A1): returned JSX from queryFn instead of throwing; repeat of the 'JSX element returned' slip. Implicit any from untyped response.json().
| Day | Slip | Came back? |
| --- | --- | --- |
| A1 | Stray capital in a field name (`Amount`, then `cardNUmber`) | yes, same day |
| 19 | Missing `key` on a mapped list | watch: known recurring slip |
| 2 | Missing closing `}` (Transfer.tsx) | no |
| 2 | Copied page text not changed (Login.tsx) | no |

- 2026-12-29 (21): URL with `${}` written in normal quotes instead of backticks; `Promise<Type>` where the API returns a list (`Type[]`).

- 2026-12-29 (22): one `Pie` per item with `map`; `dataKey`/`nameKey` given values instead of field names.

- 2026-12-30 (25): `.min`/`.max` on a number used to mean digit count; field spelled `receipient`.

## Open items
- 2026-12-29: Week 4 'range switch updates every widget' not met: only the line chart uses the range. Her call whether to change it.
- 2026-12-20: sort is still client-side, so it only sorts the 3 rows on the current page. Needs server-side sort (sortBy + order in URL, queryKey and handler; manual sorting in TanStack Table). Her call: do it next, before Redux (Day 13, tomorrow). DONE 2026-12-21 (tsc, lint, prettier clean; she confirmed 4 browser checks).
- 2026-12-16: she asked to add interview training to PLAN.md (JavaScript, recall, talk, later problem solving and mocks). Project order unchanged.
- Rewrite drill (her request): write `useDebounce` from a blank page (wait, cancel, repeat) on 2026-12-16, 2026-12-18 and 2026-12-22. Remind her at session start; tick each. [x] 1 done 2026-12-17. [x] 2 done 2026-12-20 (useDebouncePractise.tsx; tsc, lint, prettier clean; needed 3 fixes: cleanup function, types, example as comment). [x] 3 done 2026-12-21 (logic right first try; written as .jsx so no types checked).
- 2026-12-13: her choice: do Task A (Transactions page: Days 7, 9, 11, 12) before the rest of Day 3 and C1–C4, because CSS tasks were killing motivation. Day 3 Task 2 (Figma compare) and icons are parked, not done.
- 2026-12-09: sidebar link padding and active style deferred to SidebarLink in C4 (her choice).
- 2026-12-07: mock API uses MSW with an `/api` prefix (`/api/transactions`, `/api/dashboard/summary`, ...) so API addresses don't clash with page routes. MSW runs in development only for now; enable it for deploy on Day 41.
- 2026-12-02: PLAN.md and PROGRESS.md created from the plan doc (project folder was empty). Payment, Saving Plans, Investments, Inbox, Promos are out of scope for v1.
- 2026-12-02: plan changed at your request: added Day S1 (full React setup) and Day A1 (JSON API) after Day 1. Total is now 48 days.
- 2026-12-02: Figma link added to PLAN.md with a screen-by-screen map. Still to decide: which Insight Details variant is final.
