# Brief for a phase-3 mining agent, refresh 2026-12

You are updating ONE file under `/home/daniel/code/me/keri-bible/raw/`, named in your prompt. You own that file alone; other agents are editing other notes at the same time. Do not edit any other file in the repo, and do not run any git command that writes (no add, commit, checkout, stash, fetch into keri-bible). Reading other repos with `git -C <repo> show <commit>:<path>`, `git -C <repo> log`, `git -C <repo> diff` is how you read sources at a pinned commit.

## Read first

1. `/home/daniel/code/me/keri-bible/refresh/prompts/standards.md` — binding. Every claim gets a verbatim quote of 25 words or fewer, `file §heading` (or function/class for code), a line hint, and an `@<sha>` stamp in the parenthetical right after the quote.
2. `/home/daniel/code/me/keri-bible/docs/house-style.md` — markers, citation forms, no bold/italics in prose you add, no hard wrapping (each paragraph one line).
3. `/home/daniel/code/me/keri-bible/refresh/state/2026-12/triage.md` — what moved and why your note is on the list.
4. Your note, in full, to learn its register and section layout before changing it.

## Sources and pins

- keripy: `/home/daniel/code/wot/keripy`, remote `upstream`. Old pin `94f5423a3`, new pin `740cef879` (upstream/main, 2026-12-02). Read files with `git -C /home/daniel/code/wot/keripy show 740cef879:src/keri/<path>`. Do NOT check out anything in that repo; other sessions may be using it.
- CESR spec: `/home/daniel/code/wot/kswg-cesr-specification`; `main` bad6edd84 (unchanged), `v1.1` 65fd7518b → e6ccca18a (the #178 revert).
- ACDC spec: `/home/daniel/code/wot/kswg-acdc-specification`; `main` f0bd097de, `v1.1` 2362e48a1, both unchanged.
- KERI spec: `/home/daniel/code/wot/kswg-keri-specification`; `main` fbdd4a615, `v1.1` 3753f3797, both unchanged.
- GitHub threads: read-only via `gh issue view <n> -R <owner/repo> --comments`, `gh pr view <n> -R <owner/repo> --comments`, `gh api repos/<owner>/<repo>/pulls/<n>/comments`. NEVER post, comment, review or edit anything on GitHub. These are WebOfTrust/trustoverip repos and writing to them is forbidden.

## Shell constraints in this session

The sandbox rejects commands containing shell variables, `for` loops, or `$(...)`, and asks for approval on output redirection outside the working directories. Write literal commands, one repo path at a time. Scratch output goes under `/home/daniel/code/me/keri-bible/.ignored/` (gitignored), never `/tmp`. Run any heavy search (`grep -r` over a repo, `git log -S`, big diffs) under `nice -n 19`.

## Method

Open the primary source at the new commit and read the passages that changed, plus enough context to know a quote is not reversed by its surroundings. Never mine from the diff alone; the diff tells you where to look, the file at the commit is what you quote.

Then update the note:

- Header: source, pinned commit, mining date 2026-12-03, and exactly what this pass read (files in full, regions, grep-only). Under-claim. Sections you did not re-read keep their old stamps, and the header says so.
- Add claims in the note's existing register.
- Rewrite superseded claims to say what is true now (standards §3). No strikethrough, no "previously", no "as of the last refresh". A present-tense note is allowed only where a reader will meet the old claim in a source, e.g. the CESR `main` branch or an older keripy release.
- Record negative results at a named commit ("no code in src/keri recognizes X at 740cef879").
- Put unresolved tensions in the note's open-questions section.
- Fix any quote the freshness check lists as broken for your note (your prompt lists them): re-find it at the new commit and re-anchor, or rewrite the claim from the current source, or cut it and say what it supported.
- Markers: `[proposal]` → `[code]` only with the code at the commit, not a merged PR title. `[spec-next]` stands only on text in the v1.1 branch at a named commit.

## Progress

Append one timestamped line per meaningful step to `/home/daniel/code/me/keri-bible/.ignored/subagent-<your-note-number>-status.log` (use the Write/Edit tools or `date >> file` style literal commands). Milestones: M1 sources read, M2 note edited, M3 self-check done.

## Final report (your last message)

Plain text, under 600 words:

1. READ: exactly which files/regions/threads you read and at which commit. This is what the orchestrator uses to decide whether `last_mined` may advance, so be exact and do not over-claim.
2. DOCTRINAL: what a reader of the old note would now say differently, per section.
3. MARKERS: every marker change with its evidence (file, line, commit).
4. RE-ANCHORED: quotes whose locations moved but whose claims did not (count plus examples).
5. CUTS: quotes removed and what each supported.
6. OPEN: unresolved tensions you recorded, and anything Daniel may want to raise upstream himself.
7. CHAPTERS: which `bible/` chapters quote or depend on a claim you changed, with the old wording a chapter would need to drop.
