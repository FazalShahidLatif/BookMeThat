#!/usr/bin/env python3
"""Sync monetization/board.json tasks into the Hermes Kanban board.

Usage:
  python monetization/sync_hermes_kanban.py
  python monetization/sync_hermes_kanban.py --ids M-001 M-002
  python monetization/sync_hermes_kanban.py --limit 6 --mark-done

The Kanban board is bookmethat-monetization. Each local task is keyed by its
stable `key` so reruns never create duplicates. The mapping is saved to
monetization/kanban_map.json.
"""
import argparse
import json
import subprocess
from pathlib import Path

BASE = Path(__file__).resolve().parent
BOARD_FILE = BASE / "board.json"
MAP_FILE = BASE / "kanban_map.json"
KANBAN_BOARD = "bookmethat-monetization"
TENANT = "monetization"
PRIORITY = {"high": 1, "medium": 2, "low": 3}


def load_json(path, default):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return default


def save_json(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def body_for(task):
    return (
        "BookMeThat monetization card.\n"
        f"Priority: {task.get('priority', 'medium')}\n"
        f"Due: {task.get('due', '')}\n"
        f"Key: {task.get('key', '')}\n\n"
        f"Acceptance: {task.get('acceptance', '')}\n\n"
        f"Notes: {task.get('notes', '')}"
    )


def create_task(task):
    cmd = [
        "hermes", "kanban", "--board", KANBAN_BOARD, "create",
        task["title"],
        "--body", body_for(task),
        "--priority", str(PRIORITY.get(task.get("priority", "medium"), 2)),
        "--tenant", TENANT,
        "--idempotency-key", task["key"],
        "--json",
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if result.returncode != 0:
        raise RuntimeError(
            f"kanban create failed for {task['id']}: {result.stderr[-2000:]}"
        )
    return json.loads(result.stdout)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--ids", nargs="*", help="Only these local task IDs")
    parser.add_argument("--limit", type=int, default=0, help="Only the first N tasks")
    parser.add_argument("--mark-done", action="store_true", help="Complete local Done tasks")
    args = parser.parse_args()

    board = load_json(BOARD_FILE, {"tasks": []})
    tasks = board.get("tasks", [])
    if args.ids:
        wanted = set(args.ids)
        tasks = [task for task in tasks if task["id"] in wanted]
    elif args.limit:
        tasks = tasks[: args.limit]

    mapping = load_json(MAP_FILE, {})
    for task in tasks:
        key = task.get("key") or task["id"]
        if key in mapping:
            print(f"SKIP {task['id']} -> {mapping[key].get('kanban_id')} (already synced)")
            continue

        data = create_task(task)
        task_id = data.get("id")
        mapping[key] = {
            "local_id": task["id"],
            "kanban_id": task_id,
            "title": task["title"],
            "status": data.get("status"),
        }
        save_json(MAP_FILE, mapping)
        print(f"CREATED {task['id']} -> {task_id} ({task['title']})")

        if args.mark_done and task.get("column") == "Done":
            complete = subprocess.run(
                [
                    "hermes", "kanban", "--board", KANBAN_BOARD, "complete",
                    task_id,
                    "--summary", task.get("acceptance") or task["title"],
                ],
                capture_output=True,
                text=True,
                timeout=120,
            )
            if complete.returncode == 0:
                print(f"  DONE {task_id}")
                mapping[key]["status"] = "done"
                save_json(MAP_FILE, mapping)
            else:
                print(f"  WARN complete failed for {task_id}: {complete.stderr[-1000:]}")

    print(f"Synced {len(mapping)} cards to Hermes Kanban '{KANBAN_BOARD}'.")


if __name__ == "__main__":
    main()
