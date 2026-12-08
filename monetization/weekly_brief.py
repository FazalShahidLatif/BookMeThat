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


if __name__ == "__main__":
    main()
