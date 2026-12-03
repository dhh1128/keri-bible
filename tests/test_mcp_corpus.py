"""Unit tests for mcp/build_corpus.py, the step that turns the packaged skill into the MCP Worker's corpus."""
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "mcp"))

import build_corpus  # noqa: E402

SITE = build_corpus.SITE
PAGE = f"{SITE}bible/04-cesr-and-the-wire/"


class PublishLinks(unittest.TestCase):
    """An MCP client has no file tree, so every corpus link must become a published URL."""

    def test_cross_chapter_links(self):
        self.assertEqual(
            build_corpus.publish_links("[x](05-acdc-and-verifiable-data.md#saids)", PAGE),
            f"[x]({SITE}bible/05-acdc-and-verifiable-data/#saids)",
        )
        self.assertEqual(
            build_corpus.publish_links("[x](bible/01-foundations-and-worldview.md#root-of-trust)", PAGE),
            f"[x]({SITE}bible/01-foundations-and-worldview/#root-of-trust)",
        )

    def test_same_page_fragment(self):
        self.assertEqual(build_corpus.publish_links("[s](#genus-version)", PAGE), f"[s]({PAGE}#genus-version)")

    def test_doctrine_link(self):
        self.assertEqual(
            build_corpus.publish_links("[d](../keri-doctrine.md#x)", PAGE), f"[d]({SITE}keri-doctrine/#x)"
        )

    def test_external_links_untouched(self):
        text = "[pr](https://github.com/WebOfTrust/keripy/pull/1519#issuecomment-1)"
        self.assertEqual(build_corpus.publish_links(text, PAGE), text)


class SplitSections(unittest.TestCase):
    def test_headings_in_code_fences_are_not_sections(self):
        text = "# T {#t}\n\nintro [spec]\n\n```\n## not a heading {#nope}\n```\n\n## A {#a}\n\nbody [code]\n"
        secs = build_corpus.split_sections(text)
        self.assertEqual([s["anchor"] for s in secs], ["t", "a"])
        self.assertEqual(secs[0]["markers"], ["spec"])
        self.assertIn("## not a heading", secs[0]["text"])
        self.assertEqual(secs[1]["markers"], ["code"])


if __name__ == "__main__":
    unittest.main()
