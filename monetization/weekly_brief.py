#!/usr/bin/env python3
"""BookMeThat weekly monetization board brief.

Used by the Hermes cron job. It regenerates the current week's cards and prints
the board so the user gets a short, self-contained review every Monday.
"""
import os
import subprocess
import sys

REPO = r"C:\Users\accts\bookmethat-repo"
BOARD = os.path.join(REPO, "monetization", "board.py")
SYNC = os.path.join(REPO, "monetization", "sync_hermes_kanban_live.py")


def main():
    result = subprocess.run(
        [sys.executable, BOARD, "week", "brief"],
        cwd=REPO,
        text=True,
        capture_output=True,
    )
    if result.stdout:
        print(result.stdout)
    if result.stderr:
        print(result.stderr, file=sys.stderr)
    if result.returncode != 0:
        print(f"Board automation failed with exit code {result.returncode}.")
        sys.exit(result.returncode)

    sync = subprocess.run(
        [sys.executable, SYNC, "--limit", "100", "--mark-done"],
        cwd=REPO,
        text=True,
        capture_output=True,
    )
    if sync.stdout:
        lines = [line for line in sync.stdout.splitlines() if line.strip()]
        if lines:
            print("\n".join(lines[-3:]))
    if sync.stderr:
        print(sync.stderr, file=sys.stderr)
    if sync.returncode != 0:
        print("Hermes Kanban sync failed.")
        sys.exit(sync.returncode)

    print(
        "\nHermes Kanban: http://127.0.0.1:9119 "
        "-> Kanban tab -> BookMeThat Monetization"
    )


if __name__ == "__main__":
    main()
