import json
import subprocess
import sys
from collections import Counter

board = sys.argv[1] if len(sys.argv) > 1 else "bookmethat-monetization-ops"
cmd = [
    "hermes", "kanban", "--board", board,
    "list", "--json",
]
result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
if result.returncode != 0:
    print("ERR", result.stderr[-2000:])
    raise SystemExit(result.returncode)

tasks = json.loads(result.stdout)
print("count", len(tasks))
print("status", dict(Counter(t["status"] for t in tasks)))
print("assignee", dict(Counter(t.get("assignee") or "<none>" for t in tasks)))
print()
for task in sorted(
    tasks,
    key=lambda t: (
        t["status"],
        t.get("priority") or 0,
        t["title"],
    ),
):
    print(
        f"{task['id']}\t{task['status']}\t{task.get('assignee') or '-'}\t"
        f"{task.get('priority')}\t{task['title']}"
    )
