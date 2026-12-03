# Refresh delta — 2026-12-03

Checks run: monthly. Previous run: 2026-11.

## Errors — read these first

A source that cannot be read is reported, never skipped. A quiet month and a dead config look identical from the outside, and only one of them is good news.

- **cesr-spec** — not a git checkout: /home/daniel/code/me/kswg-cesr-specification
- **acdc-spec** — not a git checkout: /home/daniel/code/me/kswg-acdc-specification
- **dossier-spec** — not a git checkout: /home/daniel/code/me/kswg-dossier-specification

## Sources

### keri-spec — quiet
Feeds `raw/01-keri-spec.md` → chapters 01, 02, 03, 04, 06, 07, 09.
Caveat: Both lines mined 2026-09-15 and the note now carries its own pins. The branches have DIVERGED — neither commit is an ancestor of the other — so a citation here must name its branch. Note also that spec-head.md reads "Specification Status: v1.1" on BOTH branches, so this corpus's [spec]/[spec-next] split tracks the git line, not the document's own version label.

**main** (standardizing, [spec]) `fbdd4a615` → `fbdd4a615`

**v1.1** (forward, [spec-next]) `3753f3797` → `3753f3797`


### cesr-spec — ERROR

> not a git checkout: /home/daniel/code/me/kswg-cesr-specification

### acdc-spec — ERROR

> not a git checkout: /home/daniel/code/me/kswg-acdc-specification

### dossier-spec — ERROR

> not a git checkout: /home/daniel/code/me/kswg-dossier-specification

### keripy-code — MOVED
Feeds `raw/09-keripy-code.md`, `raw/15-kram.md`, `raw/16-presentation-registries.md`, `raw/17-spac-tsp-privacy.md`, `raw/18-infrastructure-ops.md`, `raw/19-authorization-and-agents.md`, `raw/21-sam-rulings.md` → chapters 03, 04, 05, 08, 09, 10, 11, 12, 13.
Caveat: Mined 2026-11-03 at 94f5423a3, PARTIALLY, and each note's header says which parts: raw/09 read acdc/chaining.py, vdr/verifying.py and acdc/scheming.py in full, acdc/ipexing.py in full except the `apply` builder and the admit/spurn/loadHandlers bodies, the changed regions of vdr/eventing.py and peer/exchanging.py, and only diffs of kering.py, core/eventing.py, counting.py, regeventing.py, registering.py, basing.py and habbing.py; coring.py, indexing.py, helping.py and serdering.py were NOT re-read, and raw/09's sections resting on them keep 80f77b73b or 3a8e01ae stamps. raw/21 read core/eventing.py's out-of-order escrow path and parsing.py's msgProcess drop. raw/15 (KRAM) was not re-read this pass: kraming.py did not change. raw/16's 2026-11 reading is recorded in its header. Version line still 2.1.0-dev1. KERIA consumes keripy 1.2.x (keri==1.2.14), not this line — see raw/10 §11a. raw/17 (spac/, app/forwarding.py, app/keeping.py, peer/exchanging.py, core/counting.py) and raw/18 (app/agenting.py, app/indirecting.py) cite the files they read at 927c0cb87, which is ahead of last_mined; those readings cover only the files named.

**main** (standardizing, [code]) `94f5423a3` → `740cef879`
  -  47 files changed, 12858 insertions(+), 1593 deletions(-)
  - `1d2e51986` 2026-12-02 Samuel M Smith: fixed bug in ._shake and ._trace Added compact PartLeaf format to .shake Added header Treeage to .shake
  - `8019d7e8c` 2026-12-02 Samuel M Smith: some cleanup of adding root field to proofage
  - `eadb097f3` 2026-12-02 Samuel M Smith: Added compact proof format with leading proofage
  - `168acb932` 2026-12-02 Samuel M Smith: added test for tree wide tuid in Siter.verify
  - `cf476405a` 2026-12-02 Samuel M Smith: fixed so that calls to saidify pass in code when used in sayNode sayLeaf and in verify proofs added checks in verify to ensure same code used everywhere in proof.  Added tests
  - `2c551ce92` 2026-12-02 Samuel M Smith: parser now parses TypedStructs groups of TABs typed attribute blocks of serialized namedtuple with tab field that indicates type
  - `9bb58e099` 2026-12-01 Samuel M Smith: Added support to messagize for TABs (typed attribute blocks) using. TypedStructs count code
  - `16bedadd9` 2026-12-01 Samuel M Smith: changed ._exfil to ._infil had the convention backwards infil if for serializing exfil for deserializing
  - `e5c950db5` 2026-12-01 Samuel M Smith: updated the TypedStruct support.  More TABs
  - `0c6574209` 2026-11-30 Samuel M Smith: added comments
  - `7004f7ec7` 2026-11-30 Samuel M Smith: Added Truther Matter subclass for boolean fields. Added more Tabbed TypedStruct classes namely Proofage and Treeage as preambles to either a SIT proof group or a SIT tree of leaves group
  - `2d9b9e89c` 2026-11-30 Samuel M Smith: added Siter.shake method to get leaves via recursive descent depth-first search added verify of opposite kind
  - `191975d39` 2026-11-30 Samuel M Smith: refactor saidage to full
  - `597fedc16` 2026-11-30 Samuel M Smith: refactored sit and siting to use the structor defintions of the associated namedtuples so can use Structor to CESR ser/des proof and leavs for CESr group codes streaming
  - `3d39a9eef` 2026-11-30 Samuel M Smith: tabbed clan  tabbed structors .extract now working with tests
  - `e39324aca` 2026-11-30 Samuel M Smith: got Stuctor.enclose to work with tabbed clans
  - `7347d5a82` 2026-11-30 Samuel M Smith: Refactor kith to tab for TypedAttributeBlock  and TypedStucts and naming
  - `7c0ce9659` 2026-11-28 Samuel M Smith: more work on kithed struscts
  - `5c79a91ba` 2026-11-28 Samuel M Smith: some clean up refactoring. Work on kithed named tuples
  - `27789270b` 2026-11-27 Samuel M Smith: started adding support for TypedStructs  kithed structs  and other structs for SIT
  - …and 109 more

- **Untracked branch** `webbaser` (2026-11-25) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.
- **Untracked branch** `v1.2.15` (2026-11-13) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.

### keripy-knowledge — MOVED
Feeds `raw/08-keripy-kb.md` → chapters 03, 04, 07.
Caveat: A git worktree of dhh1128/keripy on branch `knowledge`, not a separate repo. Already-distilled doctrine — its own scope tags ([protocol] vs [2.0-code]/[2.0-wire]) must survive mining, since a 2.0 code detail is not an eternal protocol truth. Re-mined 2026-09-15 at 9489ac9bd, whose tip is dated 2026-07-02. The previously recorded mining date of 2026-06-05 cannot have been right; raw/08 records why.

**knowledge** (standardizing, [code]) `9489ac9bd` → `9489ac9bd`

- **Untracked branch** `fix/rot-validate-next-before-log` (2026-11-16) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.
- **Untracked branch** `kram-staged-gap` (2026-11-13) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.
- **Untracked branch** `feat/pq-signatures` (2026-11-12) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.
- **Untracked branch** `fix-hidden-agg-registry` (2026-11-05) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.

### keria — quiet
Feeds `raw/10-keria-signify.md` → chapters 03, 06, 12.
Caveat: First anchoring, 2026-09-15; the pin was `unknown` before. Upstream renamed `development` to `main`, which is why a bare `git fetch upstream` failed here until the refspec was made explicit.

**main** (standardizing, [code]) `928ce26a4` → `928ce26a4`


### kept — quiet
Feeds `raw/17-spac-tsp-privacy.md` → chapters 12.
Caveat: healthKERI's ESSR-over-TCP library, first mined 2026-11-03 (raw/17 section 12a). Only the ESSR encode, server handler, client handler and healthKERI API client files were read.

**main** (standardizing, [code]) `d10cabd` → `d10cabd88`


### signify-ts — MOVED
Feeds `raw/10-keria-signify.md` → chapters 03, 06, 12.
Caveat: RETARGETED 2026-09-15, development -> main, by hand after the refresh flagged it. `development` is a real branch and genuinely the head of that name, but it has not moved since 2024-04-12; the project develops on `main`. A pin on a dormant branch is the failure this manifest exists to prevent, wearing a valid commit hash. last_mined 6e07dc926 covers ONLY src/keri/core/parsing.ts (in full), matter.ts's code tables and the exports.ts change (raw/10 §12); the rest of signify-ts remains mined at ffba8406e (spot-checked, not fully re-read) or 5a174b545. The CESR 1.1 post-quantum code table (sizes only, no PQ signing or verification) and a v1/v2 CESR stream parser (exported, not called internally) are on upstream main; no tag contains them yet. The codes are [spec-next] in CESR, and kswg-cesr-specification#178 proposes reverting them from v1.1.

**main** (standardizing, [code]) `6e07dc926` → `22581dd19`
  -  2 files changed, 14 insertions(+), 7 deletions(-)
  - `22581dd` 2026-12-02 Daniel Hardman: fix(core): stop deversify mutating Vrsn_1_0 and read its version digits as hex (#424)


### papers — MOVED
Feeds `raw/05-papers-priority.md`, `raw/06-papers-di-drift.md`, `raw/19-authorization-and-agents.md` → chapters 01, 02, 03, 04, 05, 06, 07.
Caveat: Daniel's own framing. Marker [spec] is wrong here in the specification sense — these are authored positions, not normative text. Chapters cite them as the author's framing and should keep doing so; the marker field is unused for this source.

**main** (standardizing, [spec]) `68a5e2f76` → `d21414f69`
  -  15 files changed, 716 insertions(+), 267 deletions(-)
  - `d21414f` 2026-11-21 Daniel Hardman: Revise "Why X509 Certs Should Be Secondary Evidence of Org Identity" to 1.6: eMudhra
  - `aff75ec` 2026-11-21 Daniel Hardman: Cite the eMudhra weak-key incident in four papers
  - `d31478d` 2026-11-21 Daniel Hardman: Add "Faces and Name Tags: Two Kinds of Trust" (CC-PRI-261103)
  - `4343393` 2026-11-20 Daniel Hardman: Revise "The Wash and the Water" to 1.1: soften opening sentence
  - `e18cbcf` 2026-11-20 Daniel Hardman: Add "The Wash and the Water" (CC-POS-261102)
  - `55e5da9` 2026-11-20 Daniel Hardman: Revise "What Does Telco Need?" to 1.2: Provenant authorship
  - `a5a5e94` 2026-11-20 Daniel Hardman: Point VVP references at provenant-dev.github.io/vvp
  - `aecc8ce` 2026-11-20 Daniel Hardman: Revise "Progressive Assurance" to 0.12: add Randy Warshaw as co-author
  - `6b64bf8` 2026-11-19 Daniel Hardman: Revise "The Shape of Delegated Authority" to 1.3
  - `bd34739` 2026-11-06 Daniel Hardman: Cite Brown, Hardeman & Grubbs STIR/SHAKEN critique in three papers
  - `786e043` 2026-11-04 Daniel Hardman: Revise "A Primer on SPAC and TSP" to 1.2
  - `6cf3d09` 2026-11-05 Daniel Hardman: Revise "A Primer on SPAC and TSP" to 1.1
  - `6b318ae` 2026-11-04 Daniel Hardman: Cite Fujie & Suzuki VC pipeline security analysis in four papers
  - `276fe04` 2026-11-04 Daniel Hardman: Publish A Primer on SPAC and TSP (CC-PRI-261101) as 1.0


### keri-security-analysis — quiet
Feeds `raw/07-security-analysis.md` → chapters 01, 02, 07.
Caveat: Carries the assumption catalog A1-A13 and the survivability framing that keri-doctrine.md's load-bearing claims 2, 3 and 5 rest on. A change here moves doctrine, not just a chapter. The `unknown` pin was RESOLVED rather than re-mined on 2026-09-15: the repo has exactly one commit, 149fa6c35 (2026-04-23), so the content read on 2026-07-17 is necessarily that commit. last_mined keeps the original reading date because no re-reading happened.

**main** (standardizing, [spec]) `149fa6c35` → `149fa6c35`


### smithsamuelm-papers — quiet
Feeds `raw/15-kram.md`, `raw/17-spac-tsp-privacy.md`, `raw/18-infrastructure-ops.md`, `raw/19-authorization-and-agents.md`, `raw/20-identity-theory-reputation-sedi.md` → chapters 01, 02, 05, 06, 07, 08, 09, 11, 12, 13, 14.
Caveat: Sam Smith's whitepapers and decks: the author's positions, never normative, all [proposal]; several are co-authored (raw/20 §0.4). last_mined b47f21597 covers the files raw/17-20 read. kram.md is the exception: raw/15 read it at 67550b477 (2026-09-15), kram.md changes after that (8 insertions, 4 deletions by b47f21597), and raw/15 is not re-read against the change. WebOfTrust/kram's README is an earlier, shorter subset of kram.md; cite the Papers version. PDFs are read as `pdftotext -layout` renders them, so cite a page or slide rather than a line, and expect the extractor to split a sentence or drop fi/ff ligatures. keridemlia.pdf has a broken text layer, so raw/18 quotes it from OCR and freshness cannot match those quotes. The open-reputation papers are read for their headers only, so treat them as unread. UniversalIdentifierTheory.pdf and IdentifierTheory_web.pdf are the same blob. SPAC_Message.md's version string (0.5.3) does not track its content; cite by commit. Revocation.md states a TEL transfer event in the present tense that is in neither ACDC branch. SPAC_Strawman, TSPSlides20230208 and SustainablePrivacySlides are superseded by the decks watched here and are not watched. ManyCubed.md, KERI_AlphaOmega and the DAD architecture deck (raw/19) and KERI_PAC_Theorem (raw/17) are read in part, for lineage or for named pages, and are watched because chapters 12 and 13 quote them.

**master** (standardizing, [proposal]) `b47f21597` → `d96cd9fb8`


### tsp-spec — quiet
Feeds `raw/17-spac-tsp-privacy.md` → chapters 04, 06, 07, 12.
Caveat: Trust Spanning Protocol, status line "Release 1.0" (spec.md L4 @ccda6b331, committed 2026-10-21), wire version 1.0 (`YTSP-BAA`). The repository records no ToIP approval or release date, and the text still carries a "Latest Draft:" label, a placeholder contributor list, an HPKE Internet-Draft as a normative reference and a provisional ML-DSA code; describe it as the editors' Release 1.0, not as ToIP-approved. [spec] means present in the line ToIP is standardizing. Only spec/spec.md is rendered (specs.json markdown_paths); the other spec/*.md files are template residue. The test-vector appendix is not mined. The local `main` in this clone sat at 5599b4556 on 2026-11-03. freshness.py reads a local branch only when its remote-tracking ref is absent, so origin/main is what quotes are checked against.

**main** (standardizing, [spec]) `ccda6b331` → `ccda6b331`


### did-webs-spec — quiet
Feeds `raw/20-identity-theory-reputation-sedi.md` → chapters 01, 06, 14.
Caveat: ToIP KSWG did:webs method specification, v0.10.3 at this pin. It is on its own standards track, separate from the KERI suite lines the [spec] marker names, so its text carries [proposal] here. raw/20 mines it for its framing only: last_mined covers header.md and the body.md passages raw/20 cites, and the delegation, versionId, BADA and multisig rules are unread. The local clone also has a `fork` remote (dhh1128); `origin` is the trustoverip repo.

**main** (standardizing, [proposal]) `2d84ef2b0` → `2d84ef2b0`


### kf-witness-hk — quiet
Feeds `raw/18-infrastructure-ops.md` → chapters 11.
Caveat: Vendor code donated by healthKERI. [code] holds only for what raw/18 read in src/; README claims are [practice]. At this pin it bundles a mailbox with each witness (raw/18 §9.3).

**main** (standardizing, [code]) `48bb46a24` → `126aafa16`


### kf-watcher-hk — MOVED
Feeds `raw/18-infrastructure-ops.md` → chapters 11.
Caveat: raw/18 §7.3 finds no watcher-to-watcher sharing at this pin, by a negative search; re-check it whenever the pin moves.

**main** (standardizing, [code]) `9be717f8a` → `c2becc352`
  -  4 files changed, 164 insertions(+), 110 deletions(-)
  - `80b5cbc` 2026-10-14 Jay-Alexander Elliot: fix(query): validate watcher routing and clean up tests
  - `6ff3765` 2026-10-14 Jay-Alexander Elliot: fix(query): enforce verified controller signing threshold
  - `59d369f` 2026-10-05 Jay-Alexander Elliot: refactor(query): address review cleanup
  - `50bf0d1` 2026-09-22 Jay-Alexander Elliot: fix(query): attribute ksn replies to the watcher AID
  - `e4c6218` 2026-09-21 Jay-Alexander Elliot: test: drop duplicate teardown and refresh module map
  - `e908cf3` 2026-09-21 Jay-Alexander Elliot: fix(query): share Keripy query processing across transports
  - `843b698` 2026-09-04 Jay-Alexander Elliot: fix(query): support f4b9 V2 processMsg dispatch


### kf-boot — MOVED
Feeds `raw/18-infrastructure-ops.md` → chapters 11.
Caveat: Its product rules (1-of-1 or 3-of-4 witnesses, one hosted watcher) are vendor policy, not doctrine.

**main** (standardizing, [practice]) `ab0e3c296` → `fd0d1ee78`
  -  2 files changed, 101 insertions(+), 10 deletions(-)
  - `f325a46` 2026-10-30 Evan Asakawa: Manage account mailboxes through kf-mailbox

- **Untracked branch** `new-deployment-guide` (2026-11-16) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.

### kf-observer — MOVED
Feeds `raw/18-infrastructure-ops.md`, `raw/14-kericonf-2026.md` → chapters 10, 11.
Caveat: Created October 2026 and moving fast. raw/18 reads the README, not the code, so last_mined covers README.md only. It is not the older keri-foundation/observer repo, which is a placeholder; raw/14 §5's "placeholder" status refers to that one.

**main** (standardizing, [practice]) `f7d7a8fd2` → `6f5a9bc2a`
  -  4 files changed, 304 insertions(+), 144 deletions(-)
  - `4bf681b` 2026-11-13 Evan Asakawa: Retain conflicting registry updates and recover verified history
  - `b5702e1` 2026-11-05 Evan Asakawa: Synchronize verified issuer histories independently of wallet queries
  - `9b973f3` 2026-11-05 Evan Asakawa: Load persisted sender state before KRAM query authentication
  - `469caff` 2026-10-30 Evan Asakawa: Fix registry replay and introduction handling

- **Untracked branch** `observer-replay-fixes` (2026-11-13) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.

### kf-registrar — MOVED
Feeds `raw/18-infrastructure-ops.md`, `raw/14-kericonf-2026.md` → chapters 10, 11.
Caveat: Created October 2026 and moving fast. raw/18 reads the README, not the code, so last_mined covers README.md only. It is not the older keri-foundation/registrar repo, which is a placeholder; raw/14 §5's "placeholder" status refers to that one.

**main** (standardizing, [practice]) `32dcbd712` → `6f7385f3f`
  -  3 files changed, 112 insertions(+), 6 deletions(-)
  - `53936d1` 2026-11-05 Evan Asakawa: Include accepted issuer evidence in registrar bulk synchronization
  - `269c8c0` 2026-10-30 Evan Asakawa: Allow observers to introduce public key history

- **Untracked branch** `observer-introductions` (2026-11-13) is newer than anything tracked here. Propose adding it in the PR body; do not retarget automatically.

### keripy-discussions — quiet
Feeds `raw/15-kram.md`, `raw/16-presentation-registries.md`, `raw/08-keripy-kb.md`, `raw/21-sam-rulings.md` → chapters 03, 05, 06, 07, 08, 09, 10, 12, 13, 14.
Caveat: The most doctrinally live source in the corpus and the one least visible to any local check. Sam edits posts in place — #1095 and #1613 both show "last edited" — so a quote can drift with no commit anywhere. Snapshotting (refresh/snapshot-discussions.py) is what makes those quotes re-verifiable. Watch BOTH vocabularies for a topic: "presentation registry" misses #1095, which invents the idea under the name "issuee usage registry". #1515, #1550, #1566, #1570, #1573, #1574 and #1598 carry delegation, registry and bulk-issuance rulings (raw/21), and the #1512 body is stale against its own later comments (raw/21 R-027).


### keripy-prs — MOVED
Caveat: Merged PRs are the signal that a [proposal] became [code]. They feed triage rather than a note of their own; the note that moves is whichever one carries the design they implement.

- [#1798](https://github.com/WebOfTrust/keripy/pull/1798) Added support for more compact representations of proofs and leaf sets for streaming as TypedSTructs groups — SmithSamuelM, 2026-12-03
- [#1797](https://github.com/WebOfTrust/keripy/pull/1797) Fixes Siter to ensure the tree wide digest code is enforced when using .verify not the default class var  — SmithSamuelM, 2026-12-02
- [#1796](https://github.com/WebOfTrust/keripy/pull/1796) parser now parses TypedStructs groups of TABs typed attribute blocks … — SmithSamuelM, 2026-12-02
- [#1795](https://github.com/WebOfTrust/keripy/pull/1795) Added support to messagize for TABs (typed attribute blocks) using. T… — SmithSamuelM, 2026-12-02
- [#1794](https://github.com/WebOfTrust/keripy/pull/1794) changed ._exfil to ._infil had the convention backwards infil if for … — SmithSamuelM, 2026-12-01
- [#1791](https://github.com/WebOfTrust/keripy/pull/1791) updated the TypedStruct support.  More TABs — SmithSamuelM, 2026-12-01
- [#1790](https://github.com/WebOfTrust/keripy/pull/1790) Added Truther Matter subclass for truthy/falsey fields.  Added more TypedStruct namedtuple for serializing SIT proof and tree — SmithSamuelM, 2026-12-01
- [#1789](https://github.com/WebOfTrust/keripy/pull/1789) Added support for TypedStructs with Structor and then leveraged for SIT. Added Siter.shake method — SmithSamuelM, 2026-12-01
- [#1785](https://github.com/WebOfTrust/keripy/pull/1785) changed IlkedStructs to TypedStructs more consistent — SmithSamuelM, 2026-11-24
- [#1784](https://github.com/WebOfTrust/keripy/pull/1784)  Fix witness publisher and messenger lifecycle — KeaxD, 2026-11-30
- [#1783](https://github.com/WebOfTrust/keripy/pull/1783) Added code -d and --d or IlkedStructs group to support typed struct d… — SmithSamuelM, 2026-11-24
- [#1782](https://github.com/WebOfTrust/keripy/pull/1782) Updated Siter.trace() method to be more informative — SmithSamuelM, 2026-11-24
- [#1781](https://github.com/WebOfTrust/keripy/pull/1781) updated design doc with references updated doc strings — SmithSamuelM, 2026-11-24
- [#1780](https://github.com/WebOfTrust/keripy/pull/1780) SMT  crypto agile KERI CESR friendly Saided Info Tree (shallow Merkle Tree) full functionality Insert Delete Proof and  Verify Inclusion Exclusion — SmithSamuelM, 2026-11-24
- [#1779](https://github.com/WebOfTrust/keripy/pull/1779) Merge main into webbaser for V2 IPEX in Pyodide — evanja57, 2026-11-25
- [#1778](https://github.com/WebOfTrust/keripy/pull/1778) Preliminary functionality for inclusion/exclusion proof creation — SmithSamuelM, 2026-11-22
- [#1777](https://github.com/WebOfTrust/keripy/pull/1777) Added .delete functionality to Siter. Updated design docs — SmithSamuelM, 2026-11-22
- [#1776](https://github.com/WebOfTrust/keripy/pull/1776) More refinement of Siter Saided Info Tree — SmithSamuelM, 2026-11-20
- [#1775](https://github.com/WebOfTrust/keripy/pull/1775) Siter.insert with tests. The core functionality of building tree via insert now working — SmithSamuelM, 2026-11-20
- [#1774](https://github.com/WebOfTrust/keripy/pull/1774) fix fd leak in mailbox forwarding — evanja57, 2026-11-18
- [#1773](https://github.com/WebOfTrust/keripy/pull/1773) Revised insert algo for Saided Info Trees now working with large leaf tests — SmithSamuelM, 2026-11-18
- [#1770](https://github.com/WebOfTrust/keripy/pull/1770) Check a rotation's n and nt before logging it — dhh1128, 2026-11-20
- [#1763](https://github.com/WebOfTrust/keripy/pull/1763) Read a receipt's witness list off key state instead of walking the KEL — dhh1128, 2026-11-13
- [#1762](https://github.com/WebOfTrust/keripy/pull/1762) Escrow IPEX grants when presentation TEL is behind — KeaxD, 2026-11-12
- [#1761](https://github.com/WebOfTrust/keripy/pull/1761) Some prelim work on SAIDed Info Tree (sparse merkle tree) — SmithSamuelM, 2026-11-11
- [#1757](https://github.com/WebOfTrust/keripy/pull/1757) Add SEDI operators I1I and DI1I and separate Edge and Schema evaluation from IPEX — KeaxD, 2026-11-13
- [#1756](https://github.com/WebOfTrust/keripy/pull/1756) Consume responses during Receiptor catchup — kentbull, 2026-11-13
- [#1752](https://github.com/WebOfTrust/keripy/pull/1752) Fix witness publisher lifecycle — jaelliot, 2026-11-30
- [#1751](https://github.com/WebOfTrust/keripy/pull/1751) Handle native CESR streams in HTTPMessenger — evanja57, 2026-11-06
- [#1750](https://github.com/WebOfTrust/keripy/pull/1750) Fix: Registry Proof requirements for IPEX Grantors — KeaxD, 2026-11-04
- [#1749](https://github.com/WebOfTrust/keripy/pull/1749) Refuse an issuer registry hidden in an aggregate entry — dhh1128, 2026-11-05
- [#1747](https://github.com/WebOfTrust/keripy/pull/1747) fix: consume responses in Receiptor.catchup() so the full KEL is sent — zeta17eu, 2026-11-20
- [#1744](https://github.com/WebOfTrust/keripy/pull/1744) Fix: Use XIP messages to open IPEX transactions — KeaxD, 2026-11-04
- [#1737](https://github.com/WebOfTrust/keripy/pull/1737) Treat accepted delegated rotations as duplicate events (v1.2.15) — kentbull, 2026-11-04
- [#1732](https://github.com/WebOfTrust/keripy/pull/1732) Fix persisted signer lookup after restart — jaelliot, 2026-11-20
- [#1564](https://github.com/WebOfTrust/keripy/pull/1564) Implement the DI2I edge operator — dhh1128, 2026-11-04

### keripy-issues — MOVED
Feeds `raw/21-sam-rulings.md` → chapters 03, 04, 05, 08, 09.
Caveat: Sam's rulings in issue and pull-request comment threads, which neither keripy-discussions nor keripy-prs (merged-PR titles) captures. A thread is flagged when an `involves:` search finds him in it; whether GitHub counts a PR review comment as involvement is unverified. Rulings reverse within days (raw/21 §11), so a scan reads the whole thread, not the first reply. Invisible to freshness.py.

- [#1685](https://github.com/WebOfTrust/keripy/pull/1685) let witnesses serve some declared metadata to aid discovery — dhh1128, 2026-12-03 ⭐primary
- [#1798](https://github.com/WebOfTrust/keripy/pull/1798) Added support for more compact representations of proofs and leaf sets for streaming as TypedSTructs groups — SmithSamuelM, 2026-12-03 ⭐primary
- [#1787](https://github.com/WebOfTrust/keripy/issues/1787) Siter.verify raises ValueError on a proof whose node span is 256 or more — dhh1128, 2026-12-02 ⭐primary
- [#1797](https://github.com/WebOfTrust/keripy/pull/1797) Fixes Siter to ensure the tree wide digest code is enforced when using .verify not the default class var  — SmithSamuelM, 2026-12-02 ⭐primary
- [#1796](https://github.com/WebOfTrust/keripy/pull/1796) parser now parses TypedStructs groups of TABs typed attribute blocks … — SmithSamuelM, 2026-12-02 ⭐primary
- [#1795](https://github.com/WebOfTrust/keripy/pull/1795) Added support to messagize for TABs (typed attribute blocks) using. T… — SmithSamuelM, 2026-12-02 ⭐primary
- [#1794](https://github.com/WebOfTrust/keripy/pull/1794) changed ._exfil to ._infil had the convention backwards infil if for … — SmithSamuelM, 2026-12-01 ⭐primary
- [#1791](https://github.com/WebOfTrust/keripy/pull/1791) updated the TypedStruct support.  More TABs — SmithSamuelM, 2026-12-01 ⭐primary
- [#1790](https://github.com/WebOfTrust/keripy/pull/1790) Added Truther Matter subclass for truthy/falsey fields.  Added more TypedStruct namedtuple for serializing SIT proof and tree — SmithSamuelM, 2026-12-01 ⭐primary
- [#1789](https://github.com/WebOfTrust/keripy/pull/1789) Added support for TypedStructs with Structor and then leveraged for SIT. Added Siter.shake method — SmithSamuelM, 2026-12-01 ⭐primary
- [#1785](https://github.com/WebOfTrust/keripy/pull/1785) changed IlkedStructs to TypedStructs more consistent — SmithSamuelM, 2026-11-24 ⭐primary
- [#1783](https://github.com/WebOfTrust/keripy/pull/1783) Added code -d and --d or IlkedStructs group to support typed struct d… — SmithSamuelM, 2026-11-24 ⭐primary
- [#1782](https://github.com/WebOfTrust/keripy/pull/1782) Updated Siter.trace() method to be more informative — SmithSamuelM, 2026-11-24 ⭐primary
- [#1781](https://github.com/WebOfTrust/keripy/pull/1781) updated design doc with references updated doc strings — SmithSamuelM, 2026-11-24 ⭐primary
- [#1780](https://github.com/WebOfTrust/keripy/pull/1780) SMT  crypto agile KERI CESR friendly Saided Info Tree (shallow Merkle Tree) full functionality Insert Delete Proof and  Verify Inclusion Exclusion — SmithSamuelM, 2026-11-24 ⭐primary
- [#1778](https://github.com/WebOfTrust/keripy/pull/1778) Preliminary functionality for inclusion/exclusion proof creation — SmithSamuelM, 2026-11-22 ⭐primary
- [#1777](https://github.com/WebOfTrust/keripy/pull/1777) Added .delete functionality to Siter. Updated design docs — SmithSamuelM, 2026-11-22 ⭐primary
- [#1732](https://github.com/WebOfTrust/keripy/pull/1732) Fix persisted signer lookup after restart — jaelliot, 2026-11-20 ⭐primary
- [#1776](https://github.com/WebOfTrust/keripy/pull/1776) More refinement of Siter Saided Info Tree — SmithSamuelM, 2026-11-20 ⭐primary
- [#1775](https://github.com/WebOfTrust/keripy/pull/1775) Siter.insert with tests. The core functionality of building tree via insert now working — SmithSamuelM, 2026-11-20 ⭐primary
- [#1773](https://github.com/WebOfTrust/keripy/pull/1773) Revised insert algo for Saided Info Trees now working with large leaf tests — SmithSamuelM, 2026-11-18 ⭐primary
- [#1761](https://github.com/WebOfTrust/keripy/pull/1761) Some prelim work on SAIDed Info Tree (sparse merkle tree) — SmithSamuelM, 2026-11-11 ⭐primary
- [#1744](https://github.com/WebOfTrust/keripy/pull/1744) Fix: Use XIP messages to open IPEX transactions — KeaxD, 2026-11-04 ⭐primary
- [#1559](https://github.com/WebOfTrust/keripy/issues/1559) Implement the DI2I edge operator: delegated-subgroup issuance and constraints — dhh1128, 2026-11-04 ⭐primary
- [#1564](https://github.com/WebOfTrust/keripy/pull/1564) Implement the DI2I edge operator — dhh1128, 2026-11-04 ⭐primary
- [#1788](https://github.com/WebOfTrust/keripy/issues/1788) Siter tree code: node and leaf SAIDs are always Blake3-256, which differs from design.md — dhh1128, 2026-12-02
- [#1793](https://github.com/WebOfTrust/keripy/issues/1793) Kevery escrow processing can't be limited to one AID — dhh1128, 2026-12-01
- [#1792](https://github.com/WebOfTrust/keripy/issues/1792) An OOBI answered 404 is retried every 30 seconds and never gets a verdict — dhh1128, 2026-12-01
- [#1772](https://github.com/WebOfTrust/keripy/pull/1772) Fail an OOBI whose answer resolves nothing, and scope a genus code to one answer — dhh1128, 2026-12-01
- [#1752](https://github.com/WebOfTrust/keripy/pull/1752) Fix witness publisher lifecycle — jaelliot, 2026-11-30
- [#1784](https://github.com/WebOfTrust/keripy/pull/1784)  Fix witness publisher and messenger lifecycle — KeaxD, 2026-11-30
- [#1764](https://github.com/WebOfTrust/keripy/issues/1764) Should a superseding recovery rotation apply its br and ba? — dhh1128, 2026-11-30
- [#1786](https://github.com/WebOfTrust/keripy/pull/1786) Add shared-registry bulk ACDC issuance — KeaxD, 2026-11-28
- [#1779](https://github.com/WebOfTrust/keripy/pull/1779) Merge main into webbaser for V2 IPEX in Pyodide — evanja57, 2026-11-25
- [#1739](https://github.com/WebOfTrust/keripy/pull/1739) Treat accepted delegated rotations as duplicate events — kentbull, 2026-11-23
- [#1745](https://github.com/WebOfTrust/keripy/issues/1745) `Receiptor.catchup()` removes the HTTP client before the remaining KEL events are sent — zeta17eu, 2026-11-20
- [#1747](https://github.com/WebOfTrust/keripy/pull/1747) fix: consume responses in Receiptor.catchup() so the full KEL is sent — zeta17eu, 2026-11-20
- [#1770](https://github.com/WebOfTrust/keripy/pull/1770) Check a rotation's n and nt before logging it — dhh1128, 2026-11-20
- [#1753](https://github.com/WebOfTrust/keripy/pull/1753) Validate OOBI lists before persistence — jaelliot, 2026-11-20
- [#1755](https://github.com/WebOfTrust/keripy/pull/1755) Correct out-of-order escrow parameter documentation — jaelliot, 2026-11-19
- …and 22 more, none of them by a primary author

### spec-issues-prs — MOVED
Feeds `raw/21-sam-rulings.md` → chapters 03, 04, 05, 08.
Caveat: Editor rulings that forecast spec text: ACDC #205 (default operator), #204 (bulk issuance normative), #200 (bulk B derivation, landed), #191 (unique entropy, landed in v1.1); CESR #165 (PQ codes, landed in v1.1), #175 (Ed448 seed, open). A ruling here is [proposal] until the text is in a branch at a named commit; raw/21 §12 lists the ones that have not landed. The spec repos' discussions carry no Sam rulings, which is why they have no source of their own.

- [#327](https://github.com/trustoverip/kswg-keri-specification/issues/327) is out-of-order escrow valid? — dhh1128, 2026-11-07 ⭐primary
- [#222](https://github.com/trustoverip/kswg-acdc-specification/issues/222) Is the message type field `t` required in a JSON, CBOR or MGPK `acm` message? — dhh1128, 2026-12-02 ⭐primary
- [#204](https://github.com/trustoverip/kswg-acdc-specification/pull/204) (on v1.1) Specify independent Registry bulk issuance in §15.4, and pin the derivation-path index radix — dhh1128, 2026-12-01 ⭐primary
- [#220](https://github.com/trustoverip/kswg-acdc-specification/issues/220) Does a Registrar really operate "under the auspices" of an issuer, or could it be "in service of"? — dhh1128, 2026-11-21 ⭐primary
- [#314](https://github.com/trustoverip/kswg-keri-specification/issues/314) Branch Protection Rule may cause problem — kordwarshuis, 2026-12-01
- [#320](https://github.com/trustoverip/kswg-keri-specification/issues/320) Backer list edge cases — mitfik, 2026-11-30
- [#332](https://github.com/trustoverip/kswg-keri-specification/pull/332) Immunity and Availability: state the bound on M, not just F < M — dhh1128, 2026-11-20
- [#331](https://github.com/trustoverip/kswg-keri-specification/issues/331) Immunity and Availability: "F < M" is not enough to guarantee one agreement — dhh1128, 2026-11-20
- [#329](https://github.com/trustoverip/kswg-keri-specification/issues/329) Let a witness AID be the SAID of a non-transferable inception — dhh1128, 2026-11-12
- [#328](https://github.com/trustoverip/kswg-keri-specification/pull/328) fix a typo — davidchaiken, 2026-11-11
- [#223](https://github.com/trustoverip/kswg-acdc-specification/pull/223) Finish the UUID to unique-entropy rename in the pathing section — dhh1128, 2026-12-02
- [#211](https://github.com/trustoverip/kswg-acdc-specification/issues/211) Branch Protection Rule may cause problem — kordwarshuis, 2026-12-01
- [#217](https://github.com/trustoverip/kswg-acdc-specification/issues/217) PR's on ACDC that should not have been accepted / merged — kordwarshuis, 2026-12-01
- [#221](https://github.com/trustoverip/kswg-acdc-specification/issues/221) Transaction event seals: how does a Validator learn that a registry update was withheld? — dhh1128, 2026-12-01
- [#176](https://github.com/trustoverip/kswg-cesr-specification/issues/176) Branch Protection Rule may cause problem — kordwarshuis, 2026-12-01
- [#177](https://github.com/trustoverip/kswg-cesr-specification/issues/177) PR's on CESR that should not have been accepted / merged — kordwarshuis, 2026-12-01
- [#187](https://github.com/trustoverip/kswg-cesr-specification/issues/187) ECDSA signatures: hash, encoding and canonical (low) S are unspecified — dhh1128, 2026-11-12
- [#185](https://github.com/trustoverip/kswg-cesr-specification/pull/185) Add ML-DSA and SLH-DSA signature primitive codes — dhh1128, 2026-12-03
- [#186](https://github.com/trustoverip/kswg-cesr-specification/pull/186) Add indexed signature codes for ML-DSA and SLH-DSA — dhh1128, 2026-11-11
- [#178](https://github.com/trustoverip/kswg-cesr-specification/pull/178) Revert "Add post-quantum signature primitives" — kordwarshuis, 2026-11-10
- [#179](https://github.com/trustoverip/kswg-cesr-specification/issues/179) Indexed signature codes for ECDSA secp256r1 (P-256) are missing — mitfik, 2026-11-04

## Quote freshness

3205 live / 2510 missing of 5715 quotes checked, of which **1402 are new** since the baseline in `refresh/freshness-baseline.json`. The standing backlog is a known quantity and mixes three classes — illustrative quotes that were never citations, sources with no local checkout, and real drift nobody has re-anchored. The new ones are the signal: a source moved under a citation since last month.

- [01-foundations-and-worldview.md] there is minimally sufficient cryptographic strength and more cryptographic strength just wastes computation and bandwidth
- [01-foundations-and-worldview.md] a dual text-binary encoding format that has the unique property of text-binary concatenation composability
- [01-foundations-and-worldview.md] was developed for the KERI protocol
- [01-foundations-and-worldview.md] not limited to merely encoding Cryptographic Primitives
- [01-foundations-and-worldview.md] old ones will break if they receive the new ones
- [01-foundations-and-worldview.md] fragments of a globally distributed property graph
- [01-foundations-and-worldview.md] No shared or trusted relationship between the Controllers and Verifiers is REQUIRED
- [01-foundations-and-worldview.md] a special type of content-addressable identifier based on an encoded cryptographic digest that is self-referential
- [01-foundations-and-worldview.md] Any sufficiently strong cryptographic commitment to a content-addressable identifier is functionally equivalent to a cryptographic commitment to the content itself
- [01-foundations-and-worldview.md] a SAID will verify if and only if its encompassing serialization has not been mutated, which makes the content immutable
- [01-foundations-and-worldview.md] The natural canonical ordering for such mappings is insertion order
- [02-security-model-and-threat-posture.md] protects the next key pair but does not protect the currently exposed one
- [03-key-management-and-identifier-lifecycle.md] complementary, not alternatives
- [03-key-management-and-identifier-lifecycle.md] Yeah, putting DID in a plain, non-delegated ICP, as an example, was an oversight.
- [03-key-management-and-identifier-lifecycle.md] THE DID sits in a Delegatee Inception event.
- [03-key-management-and-identifier-lifecycle.md] Delegated AIDs should work without there being an ACDC.
- [03-key-management-and-identifier-lifecycle.md] Because the custodian is a different controller, then DID is not used.
- [03-key-management-and-identifier-lifecycle.md] Because they are the same and the controller wants the world to know they are the same, then the controller uses DID.
- [03-key-management-and-identifier-lifecycle.md] This then allows reputation to be transitive across a delegation relationship.
- [03-key-management-and-identifier-lifecycle.md] What a second party does with this declaration of controller equivalence between two AIDs (delegator and delegate) is up to the second party.
- [04-cesr-and-the-wire.md] is not limited to merely encoding Cryptographic Primitives but any primary data type (numbers, text, datetimes, lists, maps) may be encoded in a composable way
- [04-cesr-and-the-wire.md] because all CESR-encoded Primitives are composable
- [04-cesr-and-the-wire.md] All compliant encoded Primitives MUST be Composable. All compliant encoded Primitives MUST be self-framing
- [04-cesr-and-the-wire.md] there is minimally sufficient cryptographic strength and more cryptographic strength just wastes computation and bandwidth
- [04-cesr-and-the-wire.md] A primary design goal of CESR is to select an encoding approach that provides high usability, readability, or human friendliness in the 'T' domain
- [04-cesr-and-the-wire.md] CESR Primitives are compatible with existing Base64 (RFC-4648) tooling
- [04-cesr-and-the-wire.md] An encoding has Composability when any set of Self-Framing concatenated Primitives expressed in either the Text domain or Binary domain may be converted as a group to the other Domain and back again without loss
- [04-cesr-and-the-wire.md] The self-framing property of the primitives enables de-concatenation
- [04-cesr-and-the-wire.md] all Primitives MUST be aligned on 24-bit boundaries to satisfy the Composability property
- [04-cesr-and-the-wire.md] The type portion of all compliant prepended Framing Codes MUST be stable in the Text domain
- [04-cesr-and-the-wire.md] the leading characters that determine the type do not change when any other portion of the primitive changes
- [04-cesr-and-the-wire.md] the value portion of any primitive MUST be right aligned
- [04-cesr-and-the-wire.md] Each code table MUST be uniquely indicated by the first character of the type code in the 'T' domain
- [04-cesr-and-the-wire.md] The first character of any Primitive MUST be either a selector or a 1-character code type
- [04-cesr-and-the-wire.md] Each serialization may use a different cryptographic digest algorithm as indicated by its derivation code. This provides interoperable future-proofing
- [04-cesr-and-the-wire.md] select a given code table and indicate the number of remaining characters in the text code
- [04-cesr-and-the-wire.md] the last two characters provide the size of the value as a Base64 encoded integer
- [04-cesr-and-the-wire.md] old ones will break if they receive the new ones
- [04-cesr-and-the-wire.md] New implementations with the new codes can accept streams from old implementations, but old ones will break if they receive the new ones
- [04-cesr-and-the-wire.md] MUST be reserved for Primitives whose raw size is small enough that a longer code would materially increase the size of the encoded Primitive
