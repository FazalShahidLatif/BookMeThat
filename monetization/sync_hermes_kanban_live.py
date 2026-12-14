#!/usr/bin/env python3
"""Sync monetization/board.json tasks into the live Hermes Kanban board.

Usage:
  python monetization/sync_hermes_kanban_live.py
  python monetization/sync_hermes_kanban_live.py --limit 5

The live board is bookmethat-monetization-ops (display name:
BookMeThat Monetization). Every task is created with the operator profile
bookmethatops and the repo workspace, then chained in priority order so the
dispatcher runs them one at a time. The map is saved to
monetization/kanban_map.json.
"""
import argparse
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

BASE = Path(__file__).resolve().parent
BOARD_FILE = BASE / "board.json"
MAP_FILE = BASE / "kanban_map.json"
KANBAN_BOARD = "bookmethat-monetization-ops"
TENANT = "monetization"
ASSIGNEE = "bookmethatops"
WORKSPACE = "dir:C:/Users/accts/bookmethat-repo"
PRIORITY = {"high": 1, "medium": 2, "low": 3}

# The order the dispatcher should work through. This Week first, then Backlog.
ORDER = [
    "M-001", "M-002", "M-003", "M-004",
    "M-010", "M-011", "M-012", "M-013", "M-014",
    "M-007", "M-008", "M-009",
    "M-015", "M-016", "M-017",
    "M-005", "M-006",
]


def load_json(path, default):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return default


def save_json(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def now_iso():
    return datetime.now(timezone.utc).isoformat()


def sync_key(task):
    period = task.get("week") or task.get("month") or task.get("quarter") or "once"
    return f"{task['key']}:{period}"


def body_for(task):
    return (
        "BookMeThat monetization card.\n"
        f"Priority: {task.get('priority', 'medium')}\n"
        f"Due: {task.get('due', '')}\n"
        f"Key: {task.get('key', '')}\n"
        f"Repo: C:/Users/accts/bookmethat-repo\n"
        f"Live site: https://bookmethat.com\n\n"
        f"Acceptance: {task.get('acceptance', '')}\n\n"
        f"Notes: {task.get('notes', '')}"
    )


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=180)


def create_task(task, parent=None):
    cmd = [
        "hermes", "kanban", "--board", KANBAN_BOARD, "create",
        task["title"],
        "--body", body_for(task),
        "--priority", str(PRIORITY.get(task.get("priority", "medium"), 2)),
        "--assignee", ASSIGNEE,
        "--workspace", WORKSPACE,
        "--tenant", TENANT,
        "--max-runtime", "2h",
        "--model", "meituan/longcat-2.5-preview:free",
        "--provider", "nous",
        "--idempotency-key", sync_key(task),
        "--created-by", "automation",
        "--json",
    ]
    if parent:
        cmd[5:5] = ["--parent", parent]
    result = run(cmd)
    if result.returncode != 0:
        raise RuntimeError(
            f"kanban create failed for {task['id']}: {result.stderr[-2000:]}"
        )
    return json.loads(result.stdout)


def link(parent, child):
    result = run(
        ["hermes", "kanban", "--board", KANBAN_BOARD, "link", parent, child]
    )
    if result.returncode != 0:
        raise RuntimeError(
            f"kanban link failed {parent} -> {child}: {result.stderr[-2000:]}"
        )


def complete(task_id, summary):
    result = run(
        [
            "hermes", "kanban", "--board", KANBAN_BOARD, "complete",
            task_id, "--summary", summary,
        ]
    )
    if result.returncode != 0:
        raise RuntimeError(
            f"kanban complete failed for {task_id}: {result.stderr[-2000:]}"
        )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--limit", type=int, default=0,
        help="Create at most this many new cards (0 = all missing)",
    )
    parser.add_argument(
        "--mark-done", action="store_true",
        help="Accepted for compatibility; Done cards are completed automatically",
    )
    args = parser.parse_args()

    board = load_json(BOARD_FILE, {"tasks": []})
    by_id = {task["id"]: task for task in board.get("tasks", [])}
    order = [task_id for task_id in ORDER if task_id in by_id]
    order += [task_id for task_id in by_id if task_id not in order]

    mapping = load_json(MAP_FILE, None)
    if not mapping or mapping.get("board") != KANBAN_BOARD:
        backup = MAP_FILE.with_name("kanban_map.backup.json")
        if MAP_FILE.exists():
            backup.write_text(MAP_FILE.read_text(encoding="utf-8"), encoding="utf-8")
        mapping = {"board": KANBAN_BOARD, "chain": [], "tasks": {}}

    mapping.setdefault("chain", [])
    mapping.setdefault("tasks", {})
    created = 0

    for local_id in order:
        task = by_id[local_id]
        key = sync_key(task)
        entry = mapping["tasks"].get(key)
        if entry and entry.get("kanban_id"):
            print(f"SKIP {local_id} -> {entry['kanban_id']} (already synced)")
            continue

        parent = None if task.get("column") == "Done" else (
            mapping["chain"][-1] if mapping["chain"] else None
        )
        data = create_task(task, parent)
        task_id = data.get("id")
        is_done = task.get("column") == "Done"
        entry = {
            "local_id": local_id,
            "kanban_id": task_id,
            "title": task["title"],
            "status": data.get("status"),
            "sync_key": key,
            "done": is_done,
            "in_chain": not is_done,
        }
        mapping["tasks"][key] = entry

        if is_done:
            complete(task_id, task.get("acceptance") or task["title"])
            entry["status"] = "done"
            print(f"CREATED {local_id} -> {task_id} (done)")
        else:
            mapping["chain"].append(task_id)
            print(f"CREATED {local_id} -> {task_id} (parent: {parent or 'none'})")

        entry["status"] = "done" if is_done else data.get("status")
        mapping["updated"] = now_iso()
        save_json(MAP_FILE, mapping)
        created += 1

        if args.limit and created >= args.limit:
            print(f"Reached --limit {args.limit}; stopping.")
            break

    print(
        f"Synced {len(mapping['tasks'])} cards to {KANBAN_BOARD}; "
        f"active chain {len(mapping['chain'])}."
    )


if __name__ == "__main__":
    main()
