# Teacher dashboard — Overview page (proposal)

**Status:** proposal, not built. FE repo `app-dev`, branch `dev-teacher-dashboard`.
**Follows:** #40–#44 (teacher shell, sessions, session detail, earnings, invoices).

## What

One new page for the teacher area: an at-a-glance summary of money and teaching
load for the current pay period plus a 12-period trend. Read-only, same rules as
the existing teacher area — no teacher write path.

## Where it sits

`/teacher` today redirects to `/teacher/sessions`. Make the new page `Overview`
at `/teacher` instead, and add it as the first nav item:

> Overview · Sessions · Earnings · Invoices

A summary tab placed after Invoices is a tab nobody opens. As the landing page it
is the reason a teacher logs in.

## Content

Aggregates only. No row tables on this page — every block links out to
Sessions / Earnings / Invoices for the rows. Without that rule the page is an
80% duplicate of Earnings, which is the way this feature goes wrong.

| Block | Shows | Source today |
| :--- | :--- | :--- |
| This period | Invoiced/paid total for the period, the provisional estimate beside it (existing badge), paid vs still-invoiced, and one line vs the previous period (`+12% vs Oct`) | `GET /teacher/invoices`, `GET /teacher/earnings` |
| Last 12 periods | Bar or line of period totals, current period marked provisional | `GET /teacher/invoices` (already returns every period total, unpaginated) |
| Teaching load | Sessions taught, hours taught, and the next 7 days (`3 sessions, 2 classes`) | `GET /teacher/sessions` (`scope=past` / `upcoming`, `start_datetime`–`end_datetime`) |
| Class health | Fill rate (booked ÷ `capacity`), no-show rate, then per class: sessions, hours, earnings | `capacity` is on the session row; **booked and attendance counts are not on the wire today** |

Headline the invoiced/paid figure. A provisional number must never read as a
promise of payout — the estimate sits beside it, not in the headline.

## Out of scope for v1

Per-student attendance tables (privacy; `/admin/report/teacher` already owns
that), custom date ranges, exports, forecasts, radar/heatmap charts. None of
them answer a decision a teacher makes before a class.

## What we need from `backoffice-be`

### Tier 1 — recommended, almost free

Add three fields to each row of `GET /teacher/sessions`:

- `booked_count`
- `attended_count`
- `no_show_count`

Everything else the page needs is already on the wire (`capacity`, session
start/end, and the full period list from `/teacher/invoices`). With these three
fields the page is frontend-only: no new route, no new auth surface, contract
tests cover three added fields.

### Tier 2 — only if tier 1 proves too slow

The 12-month trend and hours-taught would page through `scope=past` (100/page)
on mobile. If that is too slow, one endpoint:

`GET /teacher/summary?period=YYYY-MM` (default: current period), scoped to
`instructor_id = caller` like the rest of `/teacher/*`:

```json
{
  "period": { "period": "2026-11", "period_label": "Nov 2026", "period_start": "...", "period_end": "...", "source": "invoice|cache", "provisional": true },
  "earnings": { "period_total": 0, "previous_period_total": 0, "lifetime_total": 0 },
  "trend": [{ "period": "2026-10", "total": 0, "status": "paid|invoiced|none", "provisional": false }],
  "load": { "sessions_taught": 0, "hours_taught": 0, "upcoming_7d": { "sessions": 0, "classes": 0 } },
  "attendance": { "booked": 0, "capacity": 0, "attended": 0, "no_show": 0 },
  "by_class": [{ "class_name": "...", "sessions": 0, "hours": 0, "earnings": 0 }]
}
```

### Questions for BE, in this order

1. The payment report RPC (`get_teacher_payment_report_data`) is already one row
   per booking — does it carry `bookings.attendance_status` and the session
   `capacity`? If yes, both tiers are a cheap `group by` on data already read.
2. Which session `status` counts as "taught" — completed only, or something
   else? FE and BE must agree or the numbers contradict Sessions.
3. Is the stored report total trustworthy for closed periods (trend), and must
   the current open period come from the cache rows rather than an invoice?
   `/teacher/earnings` already implements this precedence (`invoice` wins,
   `cache` when absent) — confirm it holds for the whole trend.

## Acceptance

- [ ] `/teacher` lands on Overview; nav shows Overview / Sessions / Earnings / Invoices
- [ ] Current period figure matches Earnings for the same period, to the cent
- [ ] Provisional periods are visibly marked wherever they appear
- [ ] Every block links to the matching tab; no row tables on Overview
- [ ] A teacher with no sessions and no invoices gets a useful empty state, not zeros
- [ ] No write affordances anywhere on the page

## Suggested split

- `app-dev` ticket: Overview page on tier 1 data, `lib`-level summary helpers + one test each for fill rate, no-show rate, hours, trend ordering.
- `backoffice-be` ticket: the three count fields on `/teacher/sessions` (tier 2 only if it comes to that).
