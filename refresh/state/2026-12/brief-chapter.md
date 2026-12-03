# Brief for a phase-4 synthesis agent, refresh 2026-12

You are updating ONE chapter under `/home/daniel/code/me/keri-bible/bible/`, named in your prompt. You own that file alone; other agents edit other chapters at the same time. Do not edit any other file. Do not run git commands that write.

## Read first

1. `/home/daniel/code/me/keri-bible/refresh/prompts/standards.md` — binding.
2. `/home/daniel/code/me/keri-bible/docs/house-style.md` — chapter skeleton, markers and their key, citation locator forms, permanent heading anchors, no bold or italics, no hard wrapping.
3. `/home/daniel/code/me/keri-bible/refresh/state/2026-12/triage.md` — what moved this month.
4. Your chapter in full, then the `raw/` notes your prompt names. Those notes were updated in phase 3 this run; they are your evidence. The miners' summaries in your prompt tell you where to look, but the note text is what you cite, and where a chapter quotes a primary source directly, check the quote against the source at the pin the note gives (`git -C <repo> show <sha>:<path>`), not against the note.

## What to do

- Bring every claim that rests on a changed note into line with what the note now says. Rewrite superseded claims to say what is true now (standards §3): no strikethrough, no "previously", no "as of the last refresh". A present-tense note is allowed only where a reader will meet the old claim in a source.
- Re-evaluate markers against the new pins: `[proposal]` → `[code]` needs code at a named commit; `[spec-next]` needs text in the v1.1 branch at a named commit; a claim whose only support left a spec branch drops to whatever its remaining evidence supports, or is cut.
- Update `@<commit>` stamps for every citation you re-checked, and any status paragraph. Add `[spec-next]` (or any marker newly used) to the chapter's marker key if the chapter now uses it; drop a marker from the key if the chapter no longer uses it.
- Fix each broken quote your prompt lists: re-anchor to the current source text, rewrite the claim from the current source, or cut it. Record every cut in your final report with what it supported.
- Update the chapter's Sources section pins; never drop a pin entry.
- Keep the chapter's shape: thesis, status, numbered sections, Sources. Keep heading anchors stable. Do not add a new top-level section unless the prompt says to; add material inside the section it belongs to.
- Do not touch `keri-doctrine.md`; if you think a load-bearing claim there moved, say so in your report.

Shell constraints: the sandbox rejects commands with shell variables, loops or `$(...)`, and output redirection outside the working directories. Write literal commands. Scratch goes under `/home/daniel/code/me/keri-bible/.ignored/`. Run heavy searches under `nice -n 19`. To check your quotes: `nice -n 19 python3 /home/daniel/code/me/keri-bible/refresh/freshness.py > /home/daniel/code/me/keri-bible/.ignored/fresh-chNN.txt 2>&1` then grep that file for your chapter's filename (it takes about a minute; run it once at the end, not per edit).

## Final report (your last message), plain text under 500 words

1. DOCTRINAL: what a reader of the old chapter would now say differently.
2. MARKERS: every marker change, with the evidence (note section, source, commit).
3. RE-ANCHORED: count of citations whose locations moved but claims did not.
4. CUTS: each quote removed and what it supported.
5. DOCTRINE: whether any keri-doctrine.md load-bearing claim is affected, and how.
6. SHIBBOLETHS: any shibboleth created, retired or sharpened (for chapter 07's owner).
7. LEFT OPEN: anything you could not settle.
