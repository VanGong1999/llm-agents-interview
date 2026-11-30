#!/usr/bin/env python3
"""Generate the site-registration snippets for a published series.

The site keeps its data in two files:

  src/data/documents.js  — collection key -> docs/ directory (walked for .md)
  src/data/content.js    — the collection card shown in the library

Both need to agree with what publish_docs.py actually wrote, so this reads
_published.json and prints ready-to-paste snippets instead of leaving the
filenames to be copied by hand.

    python3 register_site.py --series ../stanford-agent-engineering \
        --id stanford-agent-engineering-course \
        --target docs/01-course-packs/斯坦福Agent工程课 \
        --topic agent --diagram loop --type 课程资料集 --level 进阶 \
        --title "斯坦福 Agent 工程课" --source-people "斯坦福大学"
"""
import os
import json
import argparse


def js_str(value):
    """A JSON string is a valid JS string literal."""
    return json.dumps(value, ensure_ascii=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--series", required=True)
    ap.add_argument("--id", required=True, help="collection key (documents.js + content.js)")
    ap.add_argument("--target", required=True, help="docs/ directory, relative to the repo root")
    ap.add_argument("--title", required=True)
    ap.add_argument("--summary", required=True)
    ap.add_argument("--topic", required=True)
    ap.add_argument("--topic-ids", default="")
    ap.add_argument("--tags", default="")
    ap.add_argument("--type", default="微信文章资料集")
    ap.add_argument("--level", default="进阶")
    ap.add_argument("--diagram", default="loop")
    ap.add_argument("--source-people", default="")
    ap.add_argument("--source-period", default="")
    ap.add_argument("--reference", action="append", default=[],
                    help="label=url, repeatable")
    args = ap.parse_args()

    series = os.path.abspath(args.series)
    rows = json.load(open(os.path.join(series, "_published.json")))

    files = [r["file"] for r in rows]
    pub = [r["published"] for r in rows if r["published"]]
    period = args.source_period
    if not period and pub:
        period = f"{min(pub)}—{max(pub)}"

    topic_ids = [t for t in args.topic_ids.split(",") if t]
    tags = [t for t in args.tags.split(",") if t]
    refs = [tuple(r.split("=", 1)) for r in args.reference]

    print(f"// ---- src/data/documents.js ----")
    print(f"  '{args.id}': '{args.target}',")

    print(f"\n// ---- src/data/content.js ----")
    src_files = ", ".join(js_str(f) for f in files)
    print(f"  ,collection({{id:{js_str(args.id)},"
          f"title:{js_str(args.title)},"
          f"summary:{js_str(args.summary)},"
          f"topic:{js_str(args.topic)},"
          f"topicIds:{json.dumps(topic_ids, ensure_ascii=False)},"
          f"tags:{json.dumps(tags, ensure_ascii=False)},"
          f"type:{js_str(args.type)},"
          f"level:{js_str(args.level)},"
          f"sourceCount:{len(files) + 1},"
          f"sourcePath:{js_str(args.target)},"
          f"sourceFiles:[{src_files}, 'README.md'],"
          f"sourcePeriod:{js_str(period)},"
          f"sourcePeople:{js_str(args.source_people)},"
          f"references:{json.dumps([list(r) for r in refs], ensure_ascii=False)},"
          f"diagram:{js_str(args.diagram)}}})")

    print(f"\n// sourceCount={len(files) + 1} "
          f"({len(files)} articles + README), period={period}")


if __name__ == "__main__":
    main()
