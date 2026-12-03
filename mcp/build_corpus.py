#!/usr/bin/env python3
"""build_corpus.py — turn the packaged skill into the JSON the MCP Worker serves.

Usage:  python3 mcp/build_corpus.py [--out mcp/src/corpus.json]

The Worker serves exactly what the skill carries. This script runs skill/build_skill.py's own
build_folder into a scratch directory and reads the result back, so the chapters, the doctrine,
the marker legend and the stamp are the skill's, byte for byte, and there is one section parser
rather than two that can drift.

Relative links between corpus files (`bible/02-…md#anchor`, `05-…md#anchor`) are rewritten to the
published site's URLs, because an MCP client has no file tree to resolve them against.

The stamp needs history: it names the last commit that touched the skill's inputs. A shallow clone
(Cloudflare's build may make one) is deepened with `git fetch --unshallow` first; if that fails the
build stops rather than publishing a wrong stamp.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "skill"))
import build_skill  # noqa: E402

SITE = build_skill.SITE
LINK = re.compile(r"\]\((?:\.\./)?(?:bible/)?(\d\d-[a-z0-9-]+)\.md(#[a-z0-9-]+)?\)")
FRAGMENT = re.compile(r"\]\((#[a-z0-9-]+)\)")
DOCTRINE_LINK = re.compile(r"\]\((?:\.\./)?keri-doctrine\.md(#[a-z0-9-]+)?\)")


def ensure_history() -> None:
    shallow = subprocess.run(
        ["git", "-C", str(ROOT), "rev-parse", "--is-shallow-repository"],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    if shallow == "true":
        subprocess.run(["git", "-C", str(ROOT), "fetch", "--unshallow", "--quiet"], check=True)


def publish_links(text: str, page: str) -> str:
    """Rewrite links to other corpus files, and bare `#anchor` links to `page`, as published URLs."""
    text = FRAGMENT.sub(lambda m: f"]({page}{m.group(1)})", text)
    text = LINK.sub(lambda m: f"]({SITE}bible/{m.group(1)}/{m.group(2) or ''})", text)
    return DOCTRINE_LINK.sub(lambda m: f"]({SITE}keri-doctrine/{m.group(1) or ''})", text)


def split_sections(text: str) -> list[dict]:
    """Each anchored heading with the text up to the next anchored heading at any level.

    Subsections are separate entries; get_section stitches a section back together with its
    subsections when asked, using the level.
    """
    out: list[dict] = []
    fence = False
    for line in text.split("\n"):
        if line.startswith("```"):
            fence = not fence
        m = None if fence else build_skill.HEADING.match(line)
        if m:
            out.append({"level": len(m.group(1)), "title": m.group(2), "anchor": m.group(3), "lines": [line]})
        elif out:
            out[-1]["lines"].append(line)
    for s in out:
        body = "\n".join(s.pop("lines")).rstrip("\n")
        s["markers"] = sorted(set(build_skill.MARKER.findall(body)))
        s["text"] = body
    return out


def build(out: Path) -> None:
    ensure_history()
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp) / build_skill.NAME
        build_skill.build_folder(folder)
        refs = folder / "references"
        stamp = build_skill.stamp()
        chapters = []
        for path in sorted((refs / "bible").glob("*.md")):
            url = f"{SITE}bible/{path.stem}/"
            secs = split_sections(publish_links(path.read_text(encoding="utf-8"), url))
            head = secs[0]
            chapters.append({
                "id": path.stem[:2],
                "file": path.name,
                "slug": path.stem,
                "title": head["title"],
                "url": url,
                "sections": secs,
            })
        corpus = {
            "stamp": stamp,
            "site": SITE,
            "doctrine": publish_links((refs / "keri-doctrine.md").read_text(encoding="utf-8"), f"{SITE}keri-doctrine/"),
            "markers": (refs / "markers.md").read_text(encoding="utf-8"),
            "index": (refs / "index.md").read_text(encoding="utf-8"),
            "instructions": (HERE / "INSTRUCTIONS.md").read_text(encoding="utf-8").replace("{{STAMP}}", stamp),
            "chapters": chapters,
        }
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(corpus, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "src" / "corpus.json"))
    build(Path(ap.parse_args().out))


if __name__ == "__main__":
    main()
