# Triage, refresh 2026-12

Phase 2 output. Each candidate in `delta.md` gets one class and a one-line reason, then the work list maps items to the `raw/` note they change and the `bible/` chapters that depend on it.

## Before triage: the three spec errors were a moved checkout

`cesr-spec`, `acdc-spec` and `dossier-spec` reported "not a git checkout" because the clones moved from `~/code/me/` to `~/code/wot/` (per `~/code/repos.yaml`). The manifest `path` field was corrected (it is not one of the reviewed fields). With the path fixed and the discussions snapshotted, freshness fell from 1402 new misses to 103. After fetching `upstream`:

- cesr-spec `main` bad6edd84 (unchanged); `v1.1` 65fd7518b → e6ccca18a, one commit: `e6ccca1` 2026-11-10 Kor Dwarshuis, Revert "Add post-quantum signature primitives (FN-DSA, ML-DSA, SLH-DSA)" (#178), 70 lines out of spec-body.md.
- acdc-spec `main` f0bd097de, `v1.1` 2362e48a1: both unchanged.
- dossier-spec `main` 6fcf84127: unchanged.

## Classification

### Specifications

| Item | Class | Reason |
|---|---|---|
| keri-spec main, v1.1 | noise | No commits. |
| cesr-spec v1.1 e6ccca1 (revert of PQ codes, #178) | doctrinal | The PQ signature code tables and their rationale leave the forward line; every `[spec-next]` PQ claim in raw/02 and ch04/06/07 is now unsupported at the v1.1 head. |
| cesr-spec #185, #186 (PQ codes re-proposed as PRs, open) | doctrinal | The PQ codes are now `[proposal]`, carried by open PRs, not by a branch. |
| cesr-spec #187, #179 (ECDSA unspecified detail; missing P-256 indexed codes) | doctrinal | Open spec gaps; belong in raw/02 open questions. |
| cesr #176/#177, acdc #211/#217, keri #314 (branch protection; "PRs that should not have been merged") | corroborative | Governance context for the #178 revert; recorded in raw/02 and raw/21 as status, not doctrine. |
| acdc-spec, dossier-spec | noise | No commits. |

### keripy main 94f5423a3 → 740cef879

| Item | Class | Reason |
|---|---|---|
| #1564 DI2I edge operator (merged 2026-11-04) | marker change | DI2I `[proposal]` → `[code]`; raw/09 §10 and raw/11 record it as recognized but unimplemented. |
| #1757 I1I and DI1I SEDI operators; `acdc/evaluating.py` separates edge and schema evaluation from IPEX | marker change + doctrinal | SEDI unary operators `[proposal]` → `[code]`; the two-evaluator picture in raw/09 §6 moves. |
| #1744 XIP opens IPEX transactions; kraming.py gains XIP support | doctrinal | raw/15's "Stub: KERI v2 exchange transaction" claim and raw/09 §7b's IPEX machine move. |
| #1750 registry proof requirements for grantors; #1762 escrow grants when the presentation TEL is behind; #1749 refuse an issuer registry hidden in an aggregate entry | doctrinal | Presentation-registry verification in `vdr/verifying.py` and `acdc/ipexing.py` moved; quotes in raw/16 and ch07/08/10 no longer resolve. |
| `sit/` (SAIDed Info Tree, #1761 → #1798) with `sit/design.md` | doctrinal | A new subsystem by Sam: a crypto-agile sparse Merkle tree with inclusion/exclusion proofs. No note covers it. New note raw/22. |
| TypedStructs / TABs (typed attribute blocks), new count codes, Truther (structing.py, parsing.py, counting.py, coring.py) | doctrinal | New CESR group framing in code ahead of any spec text; serves SIT proofs. Mined in raw/22. |
| #1763 witness list read off key state; #1770 rotation n/nt checked before logging | corroborative | Eventing hardening; re-anchor raw/09 §2–3 and confirm the pre-rotation claims still hold. |
| #1752/#1784 witness publisher lifecycle; #1774 mailbox fd leak; #1747/#1756 Receiptor catchup; #1751 HTTPMessenger CESR | noise | Operational fixes; re-anchor raw/17/18 quotes in agenting.py/forwarding.py only if they broke. |
| #1732 persisted signer lookup; #1755 docs; others | noise | Unrelated to doctrine. |
| untracked branches `webbaser`, `v1.2.15` | judgment | Proposed in report; not retargeted. |

### Other code and papers

| Item | Class | Reason |
|---|---|---|
| keripy-knowledge | noise | No commits. Untracked branches go to judgment. |
| keria, kept, did-webs, tsp-spec, keri-security-analysis, smithsamuelm-papers (watched files) | noise | No watched-path change. |
| signify-ts 22581dd deversify fix (Daniel) | re-anchor | Touches the parser raw/10 §12 read; check its quotes. |
| papers d21414f69 (eMudhra citations, Faces and Name Tags, Wash and the Water, SPAC primer 1.1/1.2, Shape of Delegated Authority 1.3) | corroborative / re-anchor | Daniel's framing; raw/05 and raw/19 each have one broken quote. |
| kf-witness-hk | noise | No watched-path change. |
| kf-watcher-hk query fixes (watcher routing, controller threshold, KSN attribution) | corroborative | raw/18 §7.3's negative result must be re-checked when the pin moves. |
| kf-boot f325a46 mailboxes via kf-mailbox | corroborative | raw/18 §9.3 mailbox topology. |
| kf-observer, kf-registrar src changes | corroborative | raw/18 reads READMEs only; check whether the README moved. |
| bakobo-schema (quarterly, not due) | judgment | raw/11 has 8 new misses although the source is not checked this month. |

### Conversations

| Item | Class | Reason |
|---|---|---|
| keripy-discussions | noise | No items since 2026-11-03; 19 snapshots, 0 drifted. |
| keripy #1685 witness metadata (Sam in thread, 7 comments) | doctrinal | Ruling candidate; raw/21 and raw/18. |
| keripy #1787, #1788 Siter issues | doctrinal | raw/22 open questions. |
| keripy #1764 superseding recovery br/ba; #1786 shared-registry bulk issuance; #1739 delegated rotations as duplicates | corroborative | raw/21 checks for Sam rulings. |
| keripy Sam PRs #1773–#1798 | doctrinal via raw/22 | Titles only; the code is the source. |
| keripy #1792, #1793, #1772, #1745, #1753 | noise | OOBI and escrow plumbing. |
| keri #327 out-of-order escrow (Sam) | doctrinal | raw/21. |
| keri #331/#332 (F < M bound), #329, #320 | corroborative | Open proposals; raw/21 §12 tracks unlanded items. |
| acdc #204 (bulk issuance PR, 7 comments), #220, #221, #222, #223 | doctrinal | raw/21. |

## Work list

| Note | Owner | Chapters |
|---|---|---|
| raw/09-keripy-code.md | miner | 03, 04, 05, 08, 09, 10 |
| raw/02-cesr-spec.md | miner | 04, 06, 07 |
| raw/21-sam-rulings.md | miner | 03, 04, 05, 08, 09 |
| raw/16-presentation-registries.md | miner | 07, 08, 10 |
| raw/22-saided-info-trees.md (new) | miner | proposed: 04, 05 |
| raw/18-infrastructure-ops.md | miner | 11 |
| raw/11-credentials.md | miner | 05, 13, 14 |
| raw/15-kram.md | miner | 09 |
| raw/05, raw/19, raw/17, raw/08, raw/10 | small re-anchors | 02, 12, 13, 03 |
