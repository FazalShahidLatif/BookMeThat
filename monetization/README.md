# BookMeThat Monetization Kanban

This is the zero-cost kanban board for the monetization plan in `../docs/monetization-plan.md`.

It is a local board with automated weekly task generation, a visual HTML view, a Markdown view, and a Hermes cron reminder. No paid tool or subscription is used.

## Files

- `board.json` — the board: columns and tasks.
- `schedule.json` — recurring weekly, biweekly, monthly, and quarterly tasks.
- `board.py` — the CLI that generates the week, moves cards, and writes the board views.
- `board.md` — generated Markdown board.
- `board.html` — generated visual kanban board. Open it in a browser.
- `weekly_brief.py` — the script the cron job runs.
- `../docs/monetization-plan.md` — the full strategy and roles.
- `../docs/monetization-dashboard.csv` — the weekly numbers log.

## Commands

From the repository root:

```bash
python monetization/board.py init
python monetization/board.py week
python monetization/board.py report
python monetization/board.py move M-001 "In Progress"
python monetization/board.py done M-001
```

- `init` creates the board if it is missing.
- `week` adds the current week's recurring cards, then prints/writes the board.
- `report` prints the board and rewrites `board.md` and `board.html`.
- `move` changes one card's column.
- `done` moves a card to `Done` and records the completion date.

## Columns

`Backlog` → `This Week` → `In Progress` → `Waiting` → `Done`

Use `Waiting` when you are blocked on someone else or on data (for example, affiliate commission numbers). Move it back when the blocker clears.

## How the schedule works

The `week` command adds recurring cards without duplicating them:

- **Weekly:** dashboard update, GSC/affiliate review, one money-page improvement, one internal link, and the action log.
- **Biweekly:** on even ISO weeks, add/upgrade one money page or cluster, refresh the top 10 pages by impressions, and verify affiliate clicks/sitemap.
- **Monthly:** on the first week of the month, revenue/conversion review, offer/commission update, prune/merge review, and plan review.
- **Quarterly:** in January/April/July/October, the first week, the strategy reset.

The first-week cards are already seeded. Run `week` to add the current recurring cards.

## The weekly cron

The Hermes cron job runs every Monday at **18:30 PKT** and runs:

```bash
python monetization/weekly_brief.py
```

Cron job ID: `f7187dc86aa0`. Next run: **2026-12-14 18:30 PKT**. The job regenerates the current week and prints a short board brief (top five active cards). It does not change the website.

The script regenerates the current week and prints the board plus the top three active cards. It does not change the website automatically. The automation keeps the schedule and board current; the implementation work is picked from the top cards.

If the machine is off, the job runs once when the machine returns if `catch_up` is enabled. The user can also run `python monetization/board.py week` manually.

## Moving cards

Use the CLI or ask me to move a card:

```bash
python monetization/board.py move M-001 "In Progress"
python monetization/board.py done M-001
```

The generated `board.html` is a view. The source of truth is `board.json`; move cards with the CLI so the view stays in sync.

## Rules

- Revenue is the priority. Technical cleanup is a means.
- No new page without a money intent.
- Every money page needs a CTA, tracking, and a review date.
- No display ads until 10,000+ sessions/month.
- No fake claims or unverified affiliate promises.
- Changes to the plan go through the monthly review or a documented high-impact exception.
- Log actual affiliate clicks, bookings, commission, and revenue. Do not estimate them as if they were measured.

## Connecting an external board

If you want this on Trello, Notion, or GitHub Projects, give me access or the board link and I will sync the same `board.json` tasks. The local board is the default because it is zero-cost and already versioned in the repo. Do not maintain two separate task lists; pick one source of truth.
