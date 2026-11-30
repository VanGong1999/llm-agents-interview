#!/usr/bin/env python3
"""Split one fetched series into several per-topic series.

A single plan.md may mix several unrelated article series.  This takes the
snapshots of an already-fetched series and redistributes them into one
directory per topic, renumbering the articles inside each topic so that
extract.py can keep working on a single-series directory.

    python3 split_series.py --src ../tmp-batch --groups ../groups.json

The group file maps a series directory name to the list of source article
numbers (1-based, as printed by fetch.py) it should receive, in the order
they should be numbered in the new series.

    {
      "stanford-agent-engineering": [43, 42, 41],
      "orange-lab-essays":         [7, 37]
    }
"""
import os
import re
import json
import shutil
import argparse


def load_groups(path):
    raw = open(path, encoding="utf-8").read()
    # tolerate a .py-style file with comments
    raw = re.sub(r"^\s*//.*$", "", raw, flags=re.M)
    return json.loads(raw)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True, help="fetched series directory to split")
    ap.add_argument("--groups", required=True, help="JSON file: series name -> article numbers")
    ap.add_argument("--out-dir", default=None,
                    help="parent directory for the new series (default: the src's parent)")
    ap.add_argument("--move", action="store_true",
                    help="move the source snapshots instead of copying them")
    args = ap.parse_args()

    src = os.path.abspath(args.src)
    out_dir = os.path.abspath(args.out_dir or os.path.dirname(src))
    groups = load_groups(args.groups)

    urls = json.load(open(os.path.join(src, "_urls.json")))["urls"]

    # every source article must be claimed exactly once
    claimed = [n for nums in groups.values() for n in nums]
    dupes = {n for n in claimed if claimed.count(n) > 1}
    if dupes:
        raise SystemExit(f"article numbers claimed twice: {sorted(dupes)}")
    missing = sorted(set(range(1, len(urls) + 1)) - set(claimed))
    if missing:
        raise SystemExit(f"articles not assigned to any group: {missing}")

    for name, nums in groups.items():
        dst = os.path.join(out_dir, name)
        html_dst = os.path.join(dst, "html")
        os.makedirs(html_dst, exist_ok=True)
        for new_n, old_n in enumerate(nums, 1):
            name_old = f"art{old_n}.html.gz"
            name_new = f"art{new_n}.html.gz"
            s = os.path.join(src, "html", name_old)
            d = os.path.join(html_dst, name_new)
            if not os.path.exists(s):
                raise SystemExit(f"{name}: missing snapshot {name_old}")
            if os.path.exists(d):
                os.remove(d)
            if args.move:
                shutil.move(s, d)
            else:
                shutil.copy2(s, d)
        json.dump({"urls": [urls[n - 1] for n in nums], "errors": []},
                  open(os.path.join(dst, "_urls.json"), "w"),
                  ensure_ascii=False, indent=1)
        print(f"{name}: {len(nums)} articles -> {dst}")

    print(f"\n{len(groups)} series, {len(claimed)} articles total")


if __name__ == "__main__":
    main()
