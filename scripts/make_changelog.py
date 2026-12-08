"""Writes CHANGELOG.md from versions.json, the one list of Nadaku versions.

    python scripts/make_changelog.py           write the file
    python scripts/make_changelog.py --check   exit 1 when the file is out of step
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def build():
    data = json.loads((ROOT / "versions.json").read_text(encoding="utf-8"))
    lines = ["# Changelog", "", "Generated from `versions.json` by `scripts/make_changelog.py`. Do not edit by hand.", "", data["note"], ""]
    for release in data["releases"]:
        lines.append(f"## v{release['version']} - {release['date']}: {release['title']}")
        lines.append("")
        lines.extend(f"- {change}" for change in release["changes"])
        lines.append("")
    return "\n".join(lines)


def main():
    target = ROOT / "CHANGELOG.md"
    wanted = build()
    if "--check" in sys.argv:
        current = target.read_text(encoding="utf-8").replace("\r\n", "\n") if target.exists() else ""
        if current != wanted:
            print("CHANGELOG.md is out of step with versions.json: run python scripts/make_changelog.py")
            return 1
        print("CHANGELOG.md matches versions.json")
        return 0
    target.write_text(wanted, encoding="utf-8", newline="\n")
    print("CHANGELOG.md written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
