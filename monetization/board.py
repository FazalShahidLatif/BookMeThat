#!/usr/bin/env python3
"""BookMeThat monetization kanban board.

Commands:
  python monetization/board.py init
  python monetization/board.py week
  python monetization/board.py move M-001 "In Progress"
  python monetization/board.py done M-001
  python monetization/board.py report
"""
import html
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path

BASE = Path(__file__).resolve().parent
BOARD = BASE / "board.json"
SCHEDULE = BASE / "schedule.json"
MD = BASE / "board.md"
HTML = BASE / "board.html"

COLUMNS = ["Backlog", "This Week", "In Progress", "Waiting", "Done"]
PRIORITY_RANK = {"high": 0, "medium": 1, "low": 2}


def load_json(path, default=None):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return default


def save_json(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def now():
    return datetime.now()


def week_start(d):
    return d - timedelta(days=d.weekday())


def next_id(board):
    numbers = []
    for task in board["tasks"]:
        try:
            numbers.append(int(str(task["id"]).split("-")[-1]))
        except (ValueError, KeyError):
            pass
    return f"M-{max(numbers, default=0) + 1:03d}"


def add_task(board, title, column, priority, key, acceptance, notes="", cadence="",
             week=None, month=None, quarter=None, due=None):
    task = {
        "id": next_id(board),
        "title": title,
        "column": column,
        "priority": priority,
        "key": key,
        "cadence": cadence,
        "acceptance": acceptance,
        "notes": notes,
        "created": now().strftime("%Y-%m-%d"),
        "due": due or (now().date() + timedelta(days=7)).isoformat(),
    }
    if week:
        task["week"] = week
    if month:
        task["month"] = month
    if quarter:
        task["quarter"] = quarter
    board["tasks"].append(task)
    return task


def existing_task(board, key, week=None, month=None, quarter=None):
    for task in board["tasks"]:
        if task.get("key") != key:
            continue
        if week is not None and task.get("week") == week:
            return task
        if month is not None and task.get("month") == month:
            return task
        if quarter is not None and task.get("quarter") == quarter:
            return task
    return None


def seed():
    board = {"columns": COLUMNS, "tasks": []}
    add_task(
        board,
        "Baseline dashboard and tracking",
        "This Week",
        "high",
        "baseline",
        "Dashboard has Tier 1/2 pages; GA4 affiliate_click verified; sitemap 75 URLs submitted.",
        "First 7-day checklist from monetization-plan.md.",
        cadence="first-week",
        due="2026-12-09",
    )
    add_task(
        board,
        "Test one affiliate click in GA4 DebugView/Realtime",
        "This Week",
        "high",
        "test-click",
        "affiliate_click event appears with partner and page_path after a real click.",
        "Click a Localrent/EconomyBookings link on the car rental hub or Localrent review.",
        cadence="first-week",
        due="2026-12-09",
    )
    add_task(
        board,
        "Add CTAs to next two Tier 2 pages",
        "This Week",
        "high",
        "tier2-ctas",
        "Georgia review and Montenegro checklist have a relevant CTA/table; pages 200/canonical; links live.",
        "Use the eSIM quick-verdict pattern.",
        cadence="first-week",
        due="2026-12-11",
    )
    add_task(
        board,
        "Add one internal link per money page",
        "This Week",
        "medium",
        "internal-links",
        "Each Tier 1 page has at least one internal link from a related page; links live.",
        "Use the existing hub/article related blocks.",
        cadence="first-week",
        due="2026-12-11",
    )
    add_task(
        board,
        "Set weekly review reminder",
        "This Week",
        "medium",
        "reminder",
        "Calendar or Hermes cron reminder at 18:30 PKT weekly.",
        "User action: block 30-45 minutes.",
        cadence="first-week",
        due="2026-12-09",
    )
    add_task(
        board,
        "Verify sitemap and money-page status",
        "This Week",
        "medium",
        "verify-status",
        "Sitemap 75 URLs; Tier 1 pages 200/canonical/in sitemap; no broken affiliate links.",
        "Run after the deployment.",
        cadence="first-week",
        due="2026-12-09",
    )
    add_task(
        board,
        "Add quick-verdict table to Localrent Georgia review",
        "Backlog",
        "high",
        "georgia-table",
        "Georgia review has a quick-verdict table with Localrent/EconomyBookings and a CTA.",
        "Use the eSIM/Localrent review pattern.",
        cadence="backlog",
        due="2026-12-15",
    )
    add_task(
        board,
        "Add CTAs to eSIM Europe/USA/Italy pages",
        "Backlog",
        "high",
        "esim-tier2",
        "Each page has Saily/Airalo/Yesim CTAs and a quick-verdict table; 200/canonical.",
        "Use the eSIM Japan page as the template.",
        cadence="backlog",
        due="2026-12-18",
    )
    add_task(
        board,
        "Add affiliate links to flight-compensation pages",
        "Backlog",
        "medium",
        "flight-affiliates",
        "Main compensation guide has relevant AirHelp/Compensair CTAs and tracking.",
        "Do this after the eSIM/car-rental money pages are stable.",
        cadence="backlog",
        due="2026-12-31",
    )
    return board


def generate(board, today=None):
    today = today or now().date()
    ws = week_start(today)
    week_key = ws.isoformat()
    month_key = f"{today.year:04d}-{today.month:02d}"
    quarter = (today.month - 1) // 3 + 1
    quarter_key = f"{today.year:04d}-Q{quarter}"

    schedule = load_json(SCHEDULE, {"weekly": [], "biweekly": [], "monthly": [], "quarterly": []})

    for item in schedule.get("weekly", []):
        if existing_task(board, item["key"], week=week_key):
            continue
        add_task(
            board,
            item["title"],
            item.get("column", "This Week"),
            item.get("priority", "medium"),
            item["key"],
            item.get("acceptance", ""),
            item.get("notes", ""),
            cadence="weekly",
            week=week_key,
            due=(ws + timedelta(days=6)).isoformat(),
        )

    # Biweekly: even ISO weeks only. Change to `iso_week % 2 == 1` to flip.
    iso_week = ws.isocalendar().week
    if iso_week % 2 == 0:
        for item in schedule.get("biweekly", []):
            if existing_task(board, item["key"], week=week_key):
                continue
            add_task(
                board,
                item["title"],
                item.get("column", "Backlog"),
                item.get("priority", "medium"),
                item["key"],
                item.get("acceptance", ""),
                item.get("notes", ""),
                cadence="biweekly",
                week=week_key,
                due=(ws + timedelta(days=6)).isoformat(),
            )

    # Monthly: first week of the month.
    if today.day <= 7:
        for item in schedule.get("monthly", []):
            if existing_task(board, item["key"], month=month_key):
                continue
            add_task(
                board,
                item["title"],
                item.get("column", "Backlog"),
                item.get("priority", "medium"),
                item["key"],
                item.get("acceptance", ""),
                item.get("notes", ""),
                cadence="monthly",
                month=month_key,
                due=(ws + timedelta(days=6)).isoformat(),
            )

    # Quarterly: Jan/Apr/Jul/Oct, first week.
    if today.month in (1, 4, 7, 10) and today.day <= 7:
        for item in schedule.get("quarterly", []):
            if existing_task(board, item["key"], quarter=quarter_key):
                continue
            add_task(
                board,
                item["title"],
                item.get("column", "Backlog"),
                item.get("priority", "medium"),
                item["key"],
                item.get("acceptance", ""),
                item.get("notes", ""),
                cadence="quarterly",
                quarter=quarter_key,
                due=(ws + timedelta(days=6)).isoformat(),
            )

    save_json(BOARD, board)
    return board


def move(board, task_id, column):
    if column not in COLUMNS:
        raise SystemExit(f"Unknown column: {column}. Choose: {', '.join(COLUMNS)}")
    for task in board["tasks"]:
        if task["id"] == task_id:
            task["column"] = column
            if column == "Done":
                task["completed"] = now().strftime("%Y-%m-%d")
            save_json(BOARD, board)
            return task
    raise SystemExit(f"Task not found: {task_id}")


def done(board, task_id):
    return move(board, task_id, "Done")


def sorted_tasks(tasks):
    return sorted(
        tasks,
        key=lambda t: (
            PRIORITY_RANK.get(t.get("priority", "medium"), 1),
            str(t.get("due", "")),
        ),
    )


def write_md(board, today, ws):
    lines = [
        "# BookMeThat Monetization Board",
        "",
        f"Generated: {today.isoformat()}  ",
        f"Week: {ws.isoformat()}  ",
        "",
    ]
    for column in board["columns"]:
        lines.append(f"## {column}")
        lines.append("")
        tasks = sorted_tasks([t for t in board["tasks"] if t["column"] == column])
        if not tasks:
            lines.append("_None._")
        for task in tasks:
            lines.append(
                f"- **[{task['id']}]** {task['title']} "
                f"({task.get('priority', 'medium')}, due {task.get('due', '—')})"
            )
            if task.get("acceptance"):
                lines.append(f"  - Acceptance: {task['acceptance']}")
        lines.append("")
    MD.write_text("\n".join(lines), encoding="utf-8")


def write_html(board, today, ws):
    def esc(value):
        return html.escape(str(value))

    columns_html = ""
    for column in board["columns"]:
        tasks = sorted_tasks([t for t in board["tasks"] if t["column"] == column])
        cards = ""
        for task in tasks:
            cards += f"""
            <div class="card">
              <div class="card-top">
                <span class="id">{esc(task['id'])}</span>
                <span class="pri {esc(task.get('priority', 'medium'))}">{esc(task.get('priority', 'medium'))}</span>
              </div>
              <div class="title">{esc(task['title'])}</div>
              <div class="meta">Due {esc(task.get('due', '—'))}</div>
              <details>
                <summary>Acceptance</summary>
                <p>{esc(task.get('acceptance', ''))}</p>
              </details>
            </div>"""
        if not cards:
            cards = '<div class="empty">Empty</div>'
        columns_html += f"""
        <section class="col">
          <h2>{esc(column)} <span>{len(tasks)}</span></h2>
          {cards}
        </section>"""

    doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BookMeThat Monetization Board</title>
<style>
  :root {{
    --ink: #111827;
    --muted: #6b7280;
    --line: #e5e7eb;
    --bg: #f9fafb;
    --card: #ffffff;
    --high: #b91c1c;
    --medium: #b45309;
    --low: #047857;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  }}
  header {{
    background: #111827;
    color: #fff;
    padding: 22px 28px;
  }}
  header h1 {{ margin: 0 0 4px; font-size: 22px; }}
  header p {{ margin: 0; color: #d1d5db; font-size: 13px; }}
  .board {{
    display: grid;
    grid-template-columns: repeat(5, minmax(220px, 1fr));
    gap: 16px;
    padding: 22px;
    align-items: start;
  }}
  .col {{
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 12px;
    min-height: 180px;
  }}
  .col h2 {{
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: .06em;
    color: var(--muted);
    margin: 0 0 10px;
    display: flex;
    justify-content: space-between;
  }}
  .col h2 span {{
    background: #f3f4f6;
    color: var(--ink);
    border-radius: 999px;
    padding: 1px 8px;
    font-size: 12px;
  }}
  .card {{
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 10px;
    margin: 8px 0;
    background: var(--card);
  }}
  .card-top {{
    display: flex;
    justify-content: space-between;
    gap: 8px;
    align-items: center;
    margin-bottom: 6px;
  }}
  .id {{
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 11px;
    color: var(--muted);
  }}
  .pri {{
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: .04em;
    padding: 1px 7px;
    border-radius: 999px;
    white-space: nowrap;
  }}
  .pri.high {{ background: #fee2e2; color: var(--high); }}
  .pri.medium {{ background: #fef3c7; color: var(--medium); }}
  .pri.low {{ background: #d1fae5; color: var(--low); }}
  .title {{ font-size: 14px; font-weight: 600; line-height: 1.35; }}
  .meta {{ font-size: 12px; color: var(--muted); margin-top: 4px; }}
  details {{ margin-top: 8px; }}
  summary {{
    cursor: pointer;
    font-size: 12px;
    color: #1d4ed8;
  }}
  details p {{
    font-size: 12px;
    line-height: 1.45;
    color: #374151;
    margin: 6px 0 0;
  }}
  .empty {{
    font-size: 12px;
    color: var(--muted);
    border: 1px dashed var(--line);
    border-radius: 10px;
    padding: 14px;
    text-align: center;
  }}
  footer {{
    padding: 0 28px 28px;
    color: var(--muted);
    font-size: 12px;
  }}
  @media (max-width: 1100px) {{
    .board {{ grid-template-columns: repeat(2, minmax(220px, 1fr)); }}
  }}
  @media (max-width: 620px) {{
    .board {{ grid-template-columns: 1fr; }}
  }}
</style>
</head>
<body>
<header>
  <h1>BookMeThat Monetization Board</h1>
  <p>Week of {esc(ws.isoformat())} &middot; Generated {esc(today.isoformat())} &middot; Move cards with <code>board.py move &lt;ID&gt; "&lt;Column&gt;"</code></p>
</header>
<main class="board">
{columns_html}
</main>
<footer>BookMeThat monetization plan: docs/monetization-plan.md &middot; Dashboard: docs/monetization-dashboard.csv</footer>
</body>
</html>
"""
    HTML.write_text(doc, encoding="utf-8")


def report(board):
    today = now().date()
    ws = week_start(today)
    print(f"BookMeThat Monetization Board — week of {ws.isoformat()} ({today.isoformat()})")
    print(f"Columns: {', '.join(board['columns'])}")
    print()
    for column in board["columns"]:
        tasks = sorted_tasks([t for t in board["tasks"] if t["column"] == column])
        print(f"## {column} ({len(tasks)})")
        if not tasks:
            print("  (empty)")
        for task in tasks:
            print(
                f"  [{task['id']}] ({task.get('priority', 'medium')}) {task['title']} "
                f"— due {task.get('due', '')}"
            )
            if task.get("acceptance"):
                print(f"      Acceptance: {task['acceptance']}")
        print()

    active = [
        t
        for t in board["tasks"]
        if t["column"] in ("This Week", "In Progress")
    ]
    active = sorted_tasks(active)
    print("Top 3")
    for task in active[:3]:
        print(f"  [{task['id']}] {task['title']} — {task['column']}")

    write_md(board, today, ws)
    write_html(board, today, ws)
    print(f"\nUpdated {MD.name} and {HTML.name}")


def brief(board):
    today = now().date()
    ws = week_start(today)
    counts = {column: len([t for t in board["tasks"] if t["column"] == column]) for column in board["columns"]}
    active = sorted_tasks(
        [t for t in board["tasks"] if t["column"] in ("This Week", "In Progress")]
    )
    print(f"BookMeThat Monetization Board — week of {ws.isoformat()}")
    print(
        f"Backlog {counts.get('Backlog', 0)} | "
        f"This Week {counts.get('This Week', 0)} | "
        f"In Progress {counts.get('In Progress', 0)} | "
        f"Waiting {counts.get('Waiting', 0)} | "
        f"Done {counts.get('Done', 0)}"
    )
    print("Top 5")
    for task in active[:5]:
        print(
            f"  [{task['id']}] ({task.get('priority', 'medium')}) {task['title']} "
            f"— {task['column']} — due {task.get('due', '')}"
        )
    print("\nFull board: monetization/board.html or monetization/board.md")


def main():
    if len(sys.argv) < 2:
        print("Usage: board.py init|week [brief]|move|done|report")
        return

    board = load_json(BOARD, None)
    if board is None:
        board = seed()

    command = sys.argv[1]
    if command == "init":
        save_json(BOARD, board)
        print("Board initialized.")
    elif command == "week":
        generate(board)
        if len(sys.argv) > 2 and sys.argv[2] == "brief":
            brief(board)
        else:
            report(board)
    elif command == "move":
        if len(sys.argv) < 4:
            raise SystemExit('Usage: board.py move M-001 "In Progress"')
        move(board, sys.argv[2], sys.argv[3])
        report(board)
    elif command == "done":
        if len(sys.argv) < 3:
            raise SystemExit("Usage: board.py done M-001")
        done(board, sys.argv[2])
        report(board)
    elif command == "report":
        report(board)
    else:
        print(f"Unknown command: {command}")


if __name__ == "__main__":
    main()
