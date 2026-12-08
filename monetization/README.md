# BookMeThat Monetization Kanban

This is the zero-cost schedule generator for the monetization plan in `../docs/monetization-plan.md`. The **live visual board** is the Hermes Kanban board **BookMeThat Monetization**; this folder generates the schedule and can push cards into Hermes Kanban. No paid tool or subscription is used.

## Where to see the live board

- **Hermes desktop app:** open the **Kanban** page (left sidebar, or press `Cmd`/`Ctrl+K` and type `Kanban`). At the top, use the **Board** switcher and choose **BookMeThat Monetization**.
- **Web dashboard:** run `hermes dashboard`; it opens `http://127.0.0.1:9119`. Click **Kanban** in the left nav, then choose **BookMeThat Monetization**. Sign in with your Hermes account if prompted.
- **Current state:** 17 cards — 2 Done, 15 Ready. Each card body contains the task, acceptance criteria, priority, due date, and notes.

## Files

- `board.json` — the board: columns and tasks.
- `schedule.json` — recurring weekly, biweekly, monthly, and quarterly tasks.
- `board.py` — the CLI that generates the week, moves cards, and writes the board views.
- `board.md` — generated Markdown board.
- `board.html` — generated visual kanban board. Open it in a browser.
- `kanban_map.json` — maps each local task ID to its Hermes Kanban card ID.
- `sync_hermes_kanban_live.py` — pushes local cards into the live Hermes Kanban board.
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

Cron job ID: `f7187dc86aa0`. Next run: **2026-12-14 18:30 PKT**. The job regenerates the current week, syncs the cards to the Hermes Kanban board, and prints a short board brief plus the Kanban URL. It does not change the website.

The script is `monetization/weekly_brief.py`. It runs `board.py week brief`, then `sync_hermes_kanban_live.py --limit 100 --mark-done`. The sync uses the stable `key` on each card, so reruns never duplicate. The live work queue is Hermes Kanban; the local board is the generator and backup.

If the machine is off, the job runs once when the machine returns if `catch_up` is enabled. The user can also run `python monetization/weekly_brief.py` manually.

## How to carry out a card

Click a card to open its drawer. The body contains the acceptance criteria and notes. Move it to **In progress** when you start, then **Done** when finished. The two Done cards are M-005 (weekly reminder) and M-006 (sitemap/page check). The top five ready cards are M-001, M-002, M-003, M-010, and M-011.

## Source of truth

The Hermes Kanban board **BookMeThat Monetization** is the live work queue. This local board is the schedule generator and backup. The weekly cron generates the current week and syncs new cards into Hermes Kanban; `kanban_map.json` maps each local task to its Hermes card ID.

Do not maintain a second task list in Trello, Notion, or GitHub Projects unless you explicitly choose to. Use Hermes Kanban for the work; use this folder to regenerate and inspect the schedule.

## Moving cards

In the **Hermes Kanban** UI, click a card and move it between columns. That is the live status. To make the same change on the local schedule generator, use:

```bash
python monetization/board.py move M-001 "In Progress"
python monetization/board.py done M-001
```

The sync script imports new cards; it does not overwrite live progress in Hermes Kanban. The local `board.html` and `board.md` are the schedule view and backup.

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
