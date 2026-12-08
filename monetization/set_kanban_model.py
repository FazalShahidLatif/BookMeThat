#!/usr/bin/env python3
"""Pin every active BookMeThat Kanban card to a reliable free Nous model.

The cloned profile still defaults to the local Gemma 4B model, which is too
weak for the monetization cards. This script sets a per-task override to
upstage/solar-mini4:free via the Nous provider. New cards created by
sync_hermes_kanban_live.py already carry the same override.
"""
import json
import subprocess
import sys

BOARD = "bookmethat-monetization-ops"
MODEL = "upstage/solar-mini4:free"
PROVIDER = "nous"


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=180)


def main():
    result = run(["hermes", "kanban", "--board", BOARD, "list", "--json"])
    if result.returncode != 0:
        print(result.stderr[-2000:])
        return 1
    tasks = json.loads(result.stdout)
    set_count = 0
    failures = 0
    for task in tasks:
        if task["status"] == "done":
            continue
        if (
            task.get("model_override") == MODEL
            and task.get("provider_override") == PROVIDER
        ):
            print(f"SKIP {task['id']} (already on {MODEL})")
            continue
        result = run(
            [
                "hermes", "kanban", "--board", BOARD, "set-model",
                "--provider", PROVIDER, task["id"], MODEL,
            ]
        )
        if result.returncode != 0:
            failures += 1
            print(f"FAIL {task['id']} {task['title']}: {result.stderr[-1000:]}")
        else:
            set_count += 1
            print(f"SET {task['id']} {task['title']}")
    print(f"Set {set_count} cards to {MODEL} via {PROVIDER}; failures={failures}.")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
