# Brief for a phase-5 verifier, refresh 2026-12

You did not write any of the text you are checking, and you should assume it contains errors. Your job is to find them. A verifier that confirms everything has probably not looked.

## Scope

Your prompt names a disjoint set of files under `/home/daniel/code/me/keri-bible/`. You may edit only those files, and only to cut or correct quotes and markers as described below. Do not run git commands that write.

For each file, list what changed this run with `git -C /home/daniel/code/me/keri-bible diff -U0 HEAD -- <file>` (or the whole file, if it is untracked and new). Every quote (text inside double quotes or a backtick code quote followed by a citation) on an added or changed line is in scope.

## For every new or changed quote

1. Open the source at the commit the citation names: `git -C <repo> show <sha>:<path>` for git sources (repos are under `/home/daniel/code/wot/` or `/home/daniel/code/me/papers`; the CESR PR heads `0e5530222` and `63ca9ff4c` are fetchable from `/home/daniel/code/wot/kswg-cesr-specification`); `gh api` / `gh issue view --comments` / `gh pr view --comments` READ-ONLY for GitHub threads (never post anything).
2. Confirm the quote is verbatim (modulo markdown emphasis and a removed `#` comment marker or line break, which the corpus allows), that the `§heading` or function named exists, and that the line hint is roughly right.
3. Read enough surrounding text to confirm the source supports the use the quote is put to. A verbatim quote used to claim something its context denies is a failure.
4. If the quote cannot be confirmed: cut it. Rewrite the sentence without the quote if the claim survives on another citation in the same paragraph; otherwise remove the claim or mark it as unsupported in the note's open-questions section. Never reword a quote to make it match.

## Also check

- Every marker change on a changed line against the evidence the standards require (`/home/daniel/code/me/keri-bible/refresh/prompts/standards.md` §2): `[code]` needs code at a named commit, `[spec]` text on a standardizing branch, `[spec-next]` text on v1.1 at a named commit (note: CESR v1.1 at `e6ccca18a` carries no post-quantum text at all), `[proposal]` for PRs/issues/discussions/whitepapers.
- Assertions on changed lines that carry no citation at all. Flag them; add a citation only if you can verify one quickly, otherwise move the claim to open questions (raw notes) or cut it (chapters).
- No bold or italics added, no strikethrough, no "previously"/"as of the last refresh" narration (standards §3).

Shell: the sandbox rejects shell variables, loops and `$(...)`; write literal commands. Scratch goes in `/home/daniel/code/me/keri-bible/.ignored/`. Heavy searches under `nice -n 19`.

## Final report (last message), plain text

1. CHECKED: count of quotes checked per file.
2. CUTS: every quote cut or corrected — file, the quote, what it supported, why it failed.
3. MARKERS: any marker you changed or would challenge.
4. UNCITED: assertions you flagged.
5. JUDGMENT: anything you could not settle.
