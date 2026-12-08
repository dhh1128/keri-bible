# House style {#house-style}

Changes to this file are proposed and argued in their own commit, never folded into a content change.

This file says how the corpus is written. `refresh/prompts/standards.md` says what may be claimed and on what evidence, and it stays the citation contract; where its section 5 talks about form, this file replaces it. CI checks every rule below that a script can check, and each rule says whether it is checked.

The primary reader is a model loading the bible as context for an adversarial review. The second reader is a person on the published site, who arrives from a search or a citation and reads one section. Both need the same things: structure carried by markup a machine can see, and citations that resolve.

## Markup {#markup}

### Logical markup only {#logical-markup}

Structure is carried by headings, lists, tables, block quotes and code spans. Bold and italics are not used. A paragraph that opens with a bold phrase is a heading that has not been written yet, and it becomes one. Emphasis inside a sentence is removed, and if the sentence then reads flat, the sentence is rewritten so the weight falls at its end. Checked: CI rejects `**` and `*`/`_` emphasis outside code spans.

Titles of papers, talks and specifications are written plain, and linked where a URL exists. They are not put in quotation marks, because quotation marks mean a quotation here (see Citations).

### Headings {#headings}

One H1 per chapter: `# NN — Title`, where NN is the two-digit chapter number. H2 is a numbered section, `## N. Title`. H3 is a numbered subsection, `### N.M Title`. An unnumbered heading, used for the units that were bold-led paragraphs (a shibboleth's correction, a named finding), sits one level below its parent: H3 under a section with no numbered subsections, H4 under a numbered subsection. No level is skipped. Checked.

Heading text contains no ampersand; write "and". An ampersand is mangled differently by different slug generators, table-of-contents builders and HTML escapers, so it breaks links in ways that vary by tool. This retitles chapters 04, 05, 06 and 08. Checked.

Every heading carries an explicit, permanent anchor in attribute-list syntax: `## 5. Edges, chaining, and the operator families {#edges}`. The anchor is a short lowercase slug of letters, digits and hyphens, chosen once and never changed, even when the section is renumbered or retitled. Numbers are for reading and anchors are for citing, and keeping them apart is what lets either change without breaking the other. Anchors are unique within a chapter, and a section's full identity is its chapter plus its anchor: on the site, `/05-acdc-and-verifiable-data/#edges`. `build-bible.py` prefixes each anchor with its chapter number in the assembled `keri-bible.md` (`#05-edges`) and rewrites cross-references to match, so the single file stays unambiguous. Checked: every heading has an anchor, anchors are unique within their chapter, and an anchor that existed at the last release may not disappear (it may move, and the old one is kept as an alias).

### Chapter skeleton {#chapter-skeleton}

In order: the H1; `## Thesis {#thesis}`; `## Status {#status}`, only where the chapter covers pre-normative material; the numbered body sections, starting at 1; `## Sources {#sources}`. Every chapter has all of them except Status. Checked.

Chapters carry no marker key and no "how to read" section. The marker legend below is generated once into the assembled `keri-bible.md` (by `build-bible.py`) and onto a legend page of the published site that every page links to, so a reader or model arriving at one chapter cold still has it. A caveat about one source goes in that source's Sources entry; a caveat about how far the whole chapter is from normative goes in Status.

### Length {#length}

A chapter is a distillation that a reviewer loads whole, so its body (everything before Sources) stays within 6,000 words, and the linter fails a chapter whose body passes 7,500. Each claim carries one quotation, the strongest, and each topic lives in one chapter, with other chapters linking to it rather than restating it. A chapter holds only what is true now: no superseded passages, no "added on" or "re-read on" stamps, no account of how the corpus came to believe something (standards section 3). Checked.

### Paragraphs and punctuation {#punctuation}

One line per paragraph, never hard-wrapped, in every markdown file in the repo. Checked.

Em dash with a space each side ( — ), never `--`. US spelling. Dates are ISO, `2026-10-14`. Commits are written as the first nine hex digits in a code span. Checked, except spelling.

The section sign (`§`) is not used in anything the corpus writes, because it cannot be typed on most keyboards. Locators and cross-references use the forms below instead. It survives only inside a quotation whose source uses it.

### Version numbers {#version-numbers}

Four version numbers travel with KERI, and the corpus keeps them apart. A bare "v1" or "v2", or "version 1" and "version 2", always means the protocol version, the one a message's version string carries (1.XX or 2.XX). The genus version is named as such. A specification is named by its branch or tag (`main`, the `v1.1` branch, the `v1.0` tag), never by the "Specification Status" label in its head, which on `main` reads "v1.1" and so collides with the branch of that name. A package version is written as the package states it, `keri==1.2.14` or `2.1.0-dev1`, and never shortened to v1 or v2. Chapter 04's section on which version new work targets defines all four with citations. Not checked.

## Provenance markers {#markers}

A marker says what kind of evidence a claim rests on. Each kind answers a different question, so the markers are not a ranking, and only `[spec]` says what conformance requires. A claim carries the marker of the evidence it actually has and never borrows a stronger kind, even when a specification editor makes it in a discussion; changing a marker needs new evidence at a named commit. Older text sometimes calls a marker's kind its tier. A marker is written plain, with no bold and no code span. This section is the legend that `build-bible.py` and the site generate from.

- `[spec]`, normative. The text is in the line of a specification that the community is actively standardizing, its `main` branch.
- `[spec-next]`, forward branch. The text is in a specification's `v1.1` branch and not in `main`. It is new thinking that is likely, not certain, to become normative, and it binds nobody today.
- `[code]`, implemented. An implementation (keripy unless named otherwise) behaves this way at a named commit. Code is evidence about code, not about what the specification requires.
- `[proposal]`, proposed. A design stated in a discussion, issue, pull request, whitepaper or code on an unmerged branch, and in no specification. However confident its author, it binds nobody.
- `[practice]`, vendor or deployment practice. What one organization's product, service, schema set or deployment does. Evidence of how the doctrine survives contact with practice; never evidence of what KERI is. It covers deployment evidence and applied schema sets such as bakobo/schema.
- `[architect]`, Sam Smith in his own voice outside a specification: keri.one, his conference talks, and personal communications. It carries his intent, which is often exactly what a reviewer needs, and it is not normative.

Unmarked text has one meaning everywhere. A specification citation with no marker is to that specification's standardizing line, and so means `[spec]`. A claim with neither a marker nor a citation is the chapter's own synthesis, the weakest kind of evidence in it.

Code that exists only on an unmerged fork is a proposal made in code, so it is cited as `[proposal]`, with the fork, branch and commit in the locator. Older raw notes call this `[K-fork]`.

## Citations {#citations}

### Citing a source from the bible {#citing-sources}

The quotation is the citation of record, as section 1 of `standards.md` requires, and it sits in straight double quotes. It is followed, in parentheses, by a locator in one fixed form:

`"quoted text" (source > Heading > Subheading, L123 @abcdef012)`

where `source` is the short name defined in the chapter's Sources section (`KERI spec`, `ACDC spec`, `wtbo.md`, `keripy vdr/verifying.py`), and the `>` path names the heading the quote sits under, as deep as needed to be unambiguous. The line number is a hint and may drift; the heading and the quote may not. Code has no headings, so a code locator is `(keripy vdr/verifying.py, Verifier.verifyChain, L455 @80f77b73b)`, naming the function or class.

Conference captions may be quoted. They are cited as the captions read, not as what was said, so the locator says so and gives the time: `"quoted caption text" (KERIConf26 caption, Sam Smith, The Digital Identity Tradespace, 12:34)`. A caption quote is never cited as evidence of a design detail, only of intent and framing, and it is checked against the caption files like any other quote. This amends section 2 of `standards.md`, which currently forbids quoting captions at all.

### Text-fragment links {#text-fragments}

Where the source is published as HTML, the locator also links to it with a text fragment, which makes a browser scroll to the quoted words and highlight them. A fragment is not a fuzzy match, so rather than dropping words, cite a range: the fragment form `#:~:text=start,end` matches from the first occurrence of `start` to the next occurrence of `end`, so a long quotation is linked by its first few words and its last few. Example: `https://trustoverip.github.io/kswg-acdc-specification/#:~:text=the%20more%20general%20goal,exploitation%20of%20data`. Commas, hyphens and ampersands inside the text must be percent-encoded, because they are fragment syntax.

Two limits. A fragment only resolves against rendered HTML, so it supplements the commit-pinned locator and never replaces it. And a fragment that no longer matches fails silently, scrolling nowhere, so a scheduled CI job checks every fragment against the live page the way `freshness.py` checks quotes. How tolerant matching is of case, whitespace and punctuation differences has not been tested here; the site prototype will settle it before the conversion starts writing fragments.

### Citing within the bible {#cross-references}

A cross-reference is a link to the target heading's anchor, whose text names the chapter and section in words: `[chapter 05, section 5.1](05-acdc-and-verifiable-data.md#verifying-ground-truth)`. Not "the presentation chapter", not a bare file path. Checked: every link resolves.

### Citing the bible from outside {#citing-the-bible}

Each section is citable by its anchor URL on the published site, and by a commit-pinned GitHub URL for anyone who needs the exact text. The site footer of every page shows the commit it was built from. A suggested citation form goes on the site's front page.

## Sources sections {#sources-sections}

ACM and similar styles do not fit this corpus: they assume published works with venues and years, and most of its sources are repositories read at a commit. Every chapter's Sources section is a bulleted list, one entry per short name the chapter uses, in this form:

`- KERI spec — Key Event Receipt Infrastructure (KERI) specification, Trust Over IP. trustoverip/kswg-keri-specification, spec/spec-body.md, main @fbdd4a615 (2026-08-28). Mined in raw/01.`

That is: the short name, an em dash, the title and author or body, the location (repository and path, or URL), the pin with its date, and the raw note it was mined in. A source read at two pins gets both, each saying which claims it supports. Entries are sorted by short name. This is the only place pins live.
