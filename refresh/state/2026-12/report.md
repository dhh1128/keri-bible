# Bible refresh 2026-12

Monthly run of 2026-12-03. The headline is two upstream reversals and one new subsystem. The CESR specification's forward branch reverted its post-quantum code table (kswg-cesr-specification #178, merged 2026-11-10), so nothing post-quantum is in any CESR branch; the codes are proposals again, in open PRs #185 and #186. keripy implemented DI2I, I1I and DI1I, moved edge evaluation out of IPEX, made `xip` the opener of IPEX threads, and scoped presentation-registry enforcement to Grantors. Sam added a SAIDed Info Tree (sparse Merkle tree) to keripy, which gets a new note, `raw/22`. The three spec sources errored only because their clones moved; with the path fixed they read normally. `keri-doctrine.md` did not change, so no panel sync is owed.

## 1. Sources advanced

`last_scanned` advanced to 2026-12-03 for every monthly git source; quarterly sources were not due. `last_mined` advanced only where a note re-read the source at the new commit, and each note's header says which files.

| Source | Branch | last_scanned | last_mined |
|---|---|---|---|
| keri-spec | main / v1.1 | fbdd4a615 / 3753f3797 (no change) | unchanged (2026-09-15) |
| cesr-spec | main | bad6edd84 (no change) | unchanged |
| cesr-spec | v1.1 | 65fd7518b → e6ccca18a | 65fd7518b → e6ccca18a (raw/02: entry policy, master tables, PQ section, by full read and negative grep) |
| acdc-spec | main / v1.1 | f0bd097de / 2362e48a1 (no change) | unchanged |
| dossier-spec | main | 6fcf84127 (no change) | unchanged |
| keripy-code | main | 94f5423a3 → 740cef879 | 94f5423a3 → 740cef879 (partial: raw/09, raw/15, raw/16, raw/18, raw/21, raw/22 each name the files read; the manifest caveat lists what was not) |
| keripy-knowledge | knowledge | 9489ac9bd (no change) | unchanged |
| keria | main | 928ce26a4 (no change) | unchanged |
| kept | main | d10cabd → d10cabd88 (same commit, long form) | unchanged |
| signify-ts | main | 6e07dc926 → 22581dd19 | unchanged (only the `1AAQ`/`1AAT` rows of matter.ts re-read) |
| papers | main | 68a5e2f76 → d21414f69 | unchanged (only sda.md §5 and four §7/§8 passages re-read) |
| keri-security-analysis | main | 149fa6c35 (no change) | unchanged |
| smithsamuelm-papers | master | b47f21597 → d96cd9fb8 | unchanged (no watched file changed) |
| tsp-spec | main | ccda6b331 (no change) | unchanged |
| did-webs-spec | main | 2d84ef2b0 (no change) | unchanged |
| kf-witness-hk | main | 48bb46a24 → 126aafa16 | unchanged (no watched path changed; nothing re-read) |
| kf-watcher-hk | main | 9be717f8a → c2becc352 | 9be717f8a → c2becc352 (raw/18 §7: eventing.py in full, negative search re-run) |
| kf-boot | main | ab0e3c296 → fd0d1ee78 | 14c8f616e → fd0d1ee78 (README mailbox section; docs as diff) |
| kf-observer | main | f7d7a8fd2 → 6f5a9bc2a | f7d7a8fd2 → 6f5a9bc2a (README only, re-read in full) |
| kf-registrar | main | 32dcbd712 → 6f7385f3f | 32dcbd712 → 6f7385f3f (README only, re-read in full) |
| keripy-discussions, keripy-prs, keripy-issues, spec-issues-prs | — | `since` → 2026-12-03 | — |

Manifest edits besides pins: `path` corrected `me/` → `wot/` for cesr-spec, acdc-spec and dossier-spec; `raw/22-saided-info-trees.md` added to keripy-code's `feeds`; keripy-code's caveat rewritten for this pass. No reviewed field (`branches`, `chapters`, `check`) was changed.

## 2. Doctrinal changes

- Chapter 02. The CESR concession that pre-rotation "protects the next key pair but does not protect the currently exposed one" is now an open PR's sentence, not forward-branch text. Both keripy edge evaluators refuse an operator they cannot evaluate; the chapter no longer says one fails open.
- Chapter 03. Sam edited his KERI #327 ruling in place: a signed early event "is still potentially verifiable so it goes to out-of-order escrow", an unsigned one is malformed and dropped. keripy checks a rotation's own `n`/`nt` before logging it (#1770). DI2I is implemented at any depth, bounded only by Do Not Delegate.
- Chapter 04. Nothing post-quantum is in either CESR branch; `v1.1` at `e6ccca18a` is byte-identical to `main` in spec-body.md. FN-DSA has no codes anywhere. `1AAQ` has three meanings (signify-ts: FN-DSA-512 key; TSP: provisional ML-DSA-65 signature; #185: agrees with TSP). New section 7.2: keripy's `-d`/`--d` TypedStructs count code, in code with no spec row.
- Chapter 05. DI2I is implemented on both evaluators; I1I and DI1I on the v2 path only, so a SEDI edge `["E1E","DI1I","NI2I"]` passes a v2 grant and fails v1 credential processing. Edge evaluation now lives in `acdc/evaluating.py`, the layer Sam asked for (R-080). keripy has a sparse Merkle tree that neither cites nor implements discussion #1098. New Sam rulings R-081, R-082, R-083 added.
- Chapter 06. CESR `v1.1` equals `main`; the PQ allocation rules are a proposal. A status-only account of how #165 merged without an approving review and #178 reverted it. R-082: a Registrar operating "under the auspices" of the Issuer is not phone-home; isolation is at the Observer.
- Chapter 08. IPEX threads open with `xip` and continue with `exn`. The grant walk is open: an omitted far node that decides the verdict makes the grant refused, not escrowed. Every verified endorser is a Grantor, so endorsing adds obligations.
- Chapter 09. `xip` is processed: it opens an exchange (KRAM keys it by its own SAID) and reaches the Exchanger. `pro` and `bar` remain stubs.
- Chapter 10. Presentation-registry enforcement covers Grantors only (#1750): the sender, verified endorsers, and the origin's Issuee. An issuance skips every recipient-targeted declaration, on any node. A hidden issuer registry in an aggregate entry is refused (#1749). A grant escrows when the Issuee's TEL is behind its KEL seal (#1762), and nothing yet answers that escrow's request. Code and #1613 now disagree only at the origin's Issuee.
- Chapter 11. The open watcher still exchanges nothing with other watchers; it now enforces one controller, that controller's signing threshold, and `q.src`. Mailboxes move to a standalone kf-mailbox, one operator AID for all recipients. Observers answer a fork with HTTP 409 and keep old events; an introduction "does not grant access". keripy's catchup sends a witness added by rotation the whole KEL. PR #1685 (witness metadata) recorded as an open proposal; Sam has not commented on it.
- Chapter 12. The `1AAQ` collision is now a code-versus-proposal disagreement, not a forward-branch one.
- Chapter 13. DI2I is implemented. `sda.md` 1.3 replaced "liable party" with "answerable party" and says answerable is not liable; the chapter follows it.
- New note `raw/22-saided-info-trees.md` (no chapter): SIT, its proofs, TypedStructs on the wire, and negative results (no spec text; nothing outside `sit/` uses it; no code anchors a SIT root).

## 3. Marker change

- DI2I: `[proposal]` → `[code]` in chapters 05, 13 and notes raw/09, raw/11, raw/21. Evidence: keripy `vdr/verifying.py` L891-932 and `acdc/evaluating.py` L510-537 @`740cef879`, merged as #1564 (`84301a9ff`).
- I1I and DI1I: `[proposal]` → `[proposal]` plus `[code]` on the v2 path only. Evidence: `acdc/evaluating.py` L17-19, L539-570 @`740cef879`, merged as #1757 (`06196826d`). The v1 verifier's `UnaryOps` (L67) still lacks them.
- Every CESR post-quantum claim: `[spec-next]` → `[proposal]` (chapters 02, 03, 04, 06; notes raw/02, raw/05, raw/10, raw/17, raw/21). This is a downgrade, and it is a statement that something stopped being forward-branch text: #178 removed the post-quantum section and tables from `v1.1` at `e6ccca18a`. The proposal evidence is PR #185 head `0e5530222` and #186 head `63ca9ff4c`. FN-DSA claims lost all support and were cut.
- `xip` processing: stub → `[code]` (raw/15, chapter 09). Evidence: `core/eventing.py` `Kevery.processMsg` L4994 and `core/kraming.py` L1090-1091 @`740cef879`.
- No `[spec-next]` → `[spec]` upgrade happened this month: no spec branch advanced into its standardizing line.

## 4. Re-anchored only

- keripy citations restamped from `94f5423a3`/`80f77b73b`/`927c0cb87` to `740cef879` with unchanged claims: about 100 in raw/09, 60 in raw/16, 7 in raw/21, 15 in raw/18; about 10 in chapter 03, 40 in chapter 05, 31 in chapter 08, 30 in chapter 10 and 21 in chapter 11 (chapter 11's count includes the watcher-hk and kf-* repins).
- sda.md line hints in chapter 13 moved to version 1.3 at `d21414f69` (six citations).
- CESR ESSR count-code hints in chapter 12 moved to `v1.1` @`e6ccca18a`; chapter 04 moved 8 CESR, keripy and signify-ts hints.
- With the spec paths fixed and the cited discussions snapshotted, freshness new misses fell from 1402 to 103 before any editing.
- Phase 5 freshness after all edits: 4738 live / 1230 missing of 5968 quotes; 96 healed since the old baseline and 197 new misses, every one hand-classified as a checker limit rather than a moved source. They are 77 quotes of the CESR PQ text that now lives only on PR heads `0e5530222` (#185) and `63ca9ff4c` (#186), which sit on fork branches freshness does not read (V1 confirmed the text at those heads); GitHub issue, PR and commit text (R-081 to R-084, #327's edited wording, keripy and kf-* PR titles), which the corpus does not hold; keripy comments that span two `#` lines (raw/09 §8, raw/16), which the normalizer does not join; TSP quotes at the 0.2 tag `5599b4556` and An 2001 ePrint quotes, both off the tracked refs; and kf-mailbox and kf-witness-hk text from refs no source tracks. Baseline rewritten with `--update-baseline` (1230 known misses).
- `snapshot-discussions.py` re-run after editing: 19 snapshots, 0 drifted, 0 errors. `keri-bible.md` rebuilt.

## 5. Reviewed and dismissed

Counts by class (full table in `refresh/state/2026-12/triage.md`): doctrinal 14, marker change 2, corroborative 9, re-anchor 1, noise 20 (most of keripy's 130 commits fall into the SIT/TypedStructs series or operational fixes, counted as a few items).

Things a reader might expect to have mattered:
- keripy's witness publisher and messenger lifecycle fixes (#1752, #1784), the mailbox fd leak (#1774) and HTTPMessenger CESR streams (#1751): operational, no doctrinal claim rests on them.
- signify-ts `22581dd` (deversify no longer mutates `Vrsn_1_0`): a correctness fix in files no note cites.
- KERI spec #331/#332 (the F < M bound) and #320 (backer-list edge cases): open proposals with no new Sam text; raw/21 lists them as unanswered.
- keripy PR #1786 (shared-registry bulk issuance): recorded as R-081 because Sam ruled on it; the PR itself is unmerged.
- smithsamuelm-papers moved, but only unwatched PDFs and `AF_IPEX.md` changed (see JUDGMENT NEEDED).
- keripy-discussions: no thread updated since 2026-11-03; 19 snapshots, 0 drifted.

## 6. Cuts

Each cut is a quote or claim that no longer holds at the current pin and could not be re-anchored as written. Replacements are named where one was made.

- raw/02, ch04, ch06, ch07: every `[spec-next]` claim that CESR `v1.1` defines post-quantum codes, including "about 33 primitives", the FN-DSA placements (`1AAQ`/`1AAR`/`2AAA`–`2AAD`), "matching v1.1 row for row", "a pull request reverting the table from v1.1 is open", "reaching past the standardizing line to a forward branch", and all `65fd7518b` locators except one Sources pin in ch03 that supports nothing. The surviving rules are re-quoted from #185/#186 as `[proposal]`.
- ch04: "Every post-quantum signature code defined in this specification encodes a signature of fixed raw size" and "A variable-length encoding obliges the parser…" (no current source); a §3.2 heading written as a quote, "never do it the other way", that is in no source; the #178 body quote in Sources.
- raw/09 and ch05: "The disclosed graph is digest-linked and so cannot contain a cycle" (replaced by the evaluating.py L318 memo docstring); "The far node is validated against every pin" (replaced by evaluating.py L577); "would let a pin be satisfied by the far node asserting its own type"; "A group's own pin is added…"; "every carried nest must still be part of the root-reachable disclosed graph"; "a bare edge is not an unconstrained edge."; "refactored challenge so its a digest"; the sentence that every prose account of DI2I behaviour "has no machine behind it" (DI2I is now implemented).
- raw/09, raw/16, ch07, ch08, ch10: "Verify every presentation registry declared for this disclosure." (replaced by "Verify every registry declared for a Grantor in this disclosure.", ipexing.py L786); "Only the origin being issued is exempt." (replaced by the direct-issuance comment at L1711–1712); "Omitting the child's declared registry must not be excused…"; "Merely appearing in an ACDC does not assign that role." (@`8a7f33e0c`).
- ch08: "Grant fails closed on dangling references" (replaced by "Grant is incomplete and external evidence cannot repair it.", ipexing.py L755); the `_, _, extraSeals = evidence` quote (replaced by L781's comment); "No such layer exists at 94f5423a3", which is false at `740cef879`.
- ch03: "from the event body itself", which was raw/09's own words presented as a quote (replaced by Kever.incept L2361); KERI #327's pre-edit wording ("there is no way to verify the signature", "unverifiable so is dropped"), replaced by Sam's text as edited 2026-11-07.
- ch12 and raw/10: "main never had post-quantum codes" (false: `65d5cfd` put FN-DSA codes on main and `7a6adca` reverted them); rewritten to say so.
- The verifiers cut nothing beyond these. V1 split one raw/17 quote that ran over 25 words.

## 7. JUDGMENT NEEDED

Manifest and sources:

- The three spec sources errored because their clones moved from `~/code/me/` to `~/code/wot/`. The run corrected `path` for `cesr-spec`, `acdc-spec` and `dossier-spec` in `refresh/sources.yaml` (not a reviewed field). Confirm that is wanted.
- Sam added `whitepapers/AF_IPEX.md` (Authentication Factors in IPEX, v1.1 2026/08/15, which says it supersedes discussion #1555) and several decks (`SEDI_ACDCs_IIW_2026B.pdf`, `SEDSummitI_ACDCs.pdf`, `SurvivabilityEngineeringKeri.pdf`, `KeriMiniConf_*.pdf`, `CyberAIResistantSecurity_IIW2026B.pdf`) to `SmithSamuelM/Papers` in paths the manifest does not watch. Proposed: add `whitepapers/AF_IPEX.md` to `smithsamuelm-papers.watch`, feeding raw/16 and raw/09.
- bakobo/schema (quarterly, not due) moved to GCD work around `f657b67` (2026-11-19) and 8 raw/11 quotes from it no longer resolve. Not re-mined this run; the January run is due to.
- signify-ts still sizes `1AAQ` as an FN-DSA-512 verification key (matter.ts L173 @`22581dd19`), a row from the reverted CESR `v1.1` table, while TSP and the open CESR PR #185 both put the ML-DSA-65 signature at `1AAQ`. Worth raising in signify-ts; Daniel's call.
- `provenant/public-schema` and `provenant/origin-platform` are not cloned anywhere under `~/code` on this box, so freshness skipped them. Clone them or mark them unavailable here.
- kf-mailbox (`keri-foundation/kf-mailbox`) is a new component that raw/18 and ch11 now describe from its README and PR titles, but no source tracks it. Proposed: add it as a monthly git source feeding raw/18.
- Untracked branches carrying candidate doctrine, proposed for `branches` (a reviewed field, so not changed here): keripy `webbaser` and `v1.2.15`; keripy-knowledge `fix/rot-validate-next-before-log`, `kram-staged-gap`, `feat/pq-signatures` and `fix-hidden-agg-registry`; kf-boot `new-deployment-guide`; kf-observer `observer-replay-fixes`; kf-registrar `observer-introductions`. Tracking the dhh1128 fork branches `pq-ml-slh` and `pq-indexed` on cesr-spec would let freshness check the 77 PQ quotes that now miss by construction.
- Pins not advanced because they were not re-read: signify-ts, smithsamuelm-papers, kf-witness-hk and the KERI, ACDC and dossier spec branches keep their old `last_mined`. `since` was advanced to 2026-12-03 on every gh-* source.

Markers and method:
- TSP is cited `[spec]`, but it is a ToIP draft whose `1AAQ` row is explicitly provisional. A verifier challenged the marker; it was left unchanged because markers are not changed without a decision. `[spec-next]` or `[proposal]` would be more accurate.
- Sam's GitHub comments in raw/02 were moved from `[architect]` to `[proposal]` where they argue for an unmerged change (#165 thread). The line between the two for his PR comments is not written down anywhere; decide it once.
- Chapter lengths are over the 6,000-word target: ch04 about 7,280, ch05 about 7,390, ch07 7,351, ch08 7,351, ch10 7,388, ch11 6,453. No content was cut for length.
- ch07's chapter agent replaced old Sources pins instead of keeping them alongside the new ones, unlike the other chapters. Harmless, but inconsistent.
- raw/21 cross-references to chapter line numbers (bible/08:128, bible/02:67, bible/07:263) went stale in the rewrites and were updated by hand; line-number cross-references between notes and chapters will keep doing this.
- raw/17's An 2001 ePrint quotes cannot be rechecked because `.ignored/sources` is gone. They are unchanged and unverified this run.
- ch10's open question Q9 (where the origin-Issuee registry rule belongs: in the implementer's hands or in ACDC PR #1613) is Daniel's decision.

Upstream, for Daniel to raise himself if he chooses:
- SIT regression in keripy: PR #1798's commit `eadb097f3` moved the top-node check above `code = rooter.code` in `Siter.verify`, so at `740cef879` full-form proofs without a Proofage from SHA3-256 and Blake2b trees verify `None`, undoing part of #1797's fix for #1788. Compact proofs verify for all three codes. V3 reproduced this with read-only scripts (`.ignored/v5/check1788.py`, `check1797.py`). Recorded in raw/22 and raw/21 R-084.
- ACDC #222 needs a text fix (the serialization list should say CESR, per Sam's own comment); ACDC #221's model may conflict with keripy #1762's grant escrow, since that escrow relies on keripy sealing TEL events as `{i,s,d}` while the spec couple is `{s,d}`; CESR has no spec row for keripy's `-d`/`--d` TypedStruct count codes; the #175 Ed448 fix is still open.
- Questions to Sam still unanswered: ACDC #204 (should SIT replace the dense bulk tree?), keripy #1764, KERI #331/#332 (the F < M bound) and #320 (backer-list overlap).

No load-bearing claim in `keri-doctrine.md` moved, so it was not edited and no panel sync is owed. `budget check` could not be run in this sandbox; the run treated the budget as unknown and kept to four concurrent subagents.
