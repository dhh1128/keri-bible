# Doctrine Mining: SAIDed Info Trees (SIT) and TypedStructs

Source: keripy, `src/keri/sit/` and the TypedStructs framing in `src/keri/core/`, repo `~/code/wot/keripy`, remote `upstream` (WebOfTrust/keripy). Every "code does X" claim carries a quote and a line hint at a named commit. Read-only pass; nothing in keripy was modified and nothing was posted anywhere.

## Pin and coverage {#pin}

Pinned commit: `740cef879` (`main`, 2026-12-02, the merge of PR #1798). Mining date 2026-12-03. First mining of this topic; there are no older stamps. The subsystem did not exist at the previous corpus pin `94f5423a3`: `git diff --stat 94f5423a3 740cef879` shows `src/keri/sit/` as four new files (`design.md` 706 lines, `siting.py` 2081, `parting.py` 26, `__init__.py` 12) and `tests/sit/test_siting.py` as new (2172 lines).

### What was read at `740cef879` {#read-at-pin}

Read in full: `sit/design.md`, `sit/parting.py`, `sit/__init__.py`.

Read in part, `sit/siting.py`: L1–160 (module header, the `Siter` class docstring, `saidify`), L156–270 (`rightAtSpanInt`, `twigAtSpanInt`, `twigAtSpan`, `fitLeafNodeInt`), L370–760 (`fullize`, `verify`, `_verify`, `__init__`, `fullify`), L760–870 (`partify`, `say`, `sayNode`, `sayLeaf`), L1223–1345 (`leafFromLeafer`, `leafFromInfoer`, `insert`), L1464–1545 (`delete`), L1637–1745 (`prove`), L1844–2000 (`shake`, `_shake`, `trace` and the start of `_trace`). Not read: the storage accessors L866–1147 beyond their names, `updateNode`/`forkNode` L1148–1222, the bodies of `_insert` (L1345–1463), `_delete` (L1543–1636) and `_prove` (L1740–1843), and `_trace`/`_showtwig` after L2000. Claims about insertion and deletion mechanics therefore rest on docstrings and `design.md`, not on the recursive bodies.

Read in the changed regions only, `core/structing.py`: the `Sealage`/`SealKinds` block (L20–32), the `Nodage` and `Leafage` docstrings (L160–215), `SaidedTupleBase` and the `Tabage`/`Tabs` block through `Infoage` (L257–600), `TabClanDom`, `TabCastDom`, `TabClanToCodens` and `TabToClans` (L840–945), and `Structor.enclose`, `_infilTab`, `_infil` and `extract` (L1255–1470). `core/counting.py`: whole diff (5 lines). `core/parsing.py`: the `Methods` table (L160–180), the `_TypedStructs` handler (L2504–2556), located from the diff. `core/coring.py`: the `Truther` class (L2458–2545) and the `No`/`Yes` code rows (L290–291). `core/eventing.py`: the `tabs` branch of `messagize` (L1560–1600, L1868–1905).

`tests/sit/test_siting.py`: test names, the `Siter(...)` constructions and digest codes used, `test_prove_verify` L1759–1870 and L1928–1960, and the order-independence region L1330–1425.

Greps at `740cef879`: `SealKinds`, `Sealage`, `Siter`, `keri.sit`, `tabs` and `TypedStructs` across `src` and `tests`; `1098|age|predicate|salt|blind|ACDC|registry|watcher|exclusion|SEDI` in `design.md`.

GitHub, read-only: keripy issues #1787 and #1788 (bodies and comments) and PRs #1797 and #1798 (bodies, commit lists, conversation and review comments; both have zero review comments). The other PRs in the series (#1761, #1773, #1775–#1778, #1780–#1782, #1789, #1790; #1783, #1785, #1791, #1794–#1796) were not opened; their titles are the triage's, and this note cites the code they produced, not them.

Specifications, grep only: CESR `spec/` at `v1.1` `e6ccca18a` and `main` `bad6edd84`; ACDC `spec/` at `v1.1` `2362e48a1` and `main` `f0bd097de`, with the bulk-issuance SMT section of ACDC `main` read in full (L2897–2932) and its bibliography entries 61–68.

### A note on quote form {#quote-form}

keripy wraps docstrings and `design.md` at about 80 columns. Where a quote spans source lines, the words are verbatim and only line breaks are removed; the hint names the range. Sam's spelling is kept as written ("stucture", "collison", "committment").

---

## 0. Provenance and status — read before citing {#provenance}

### Nothing here is released or specified {#not-released}

keripy at `740cef879` is the 2.1 development line (`__version__ = '2.1.0-dev1'`, per [raw/09](09-keripy-code.md#scope)). No release carries `sit/` or the TypedStructs group. Neither CESR specification branch nor either ACDC specification branch mentions a SIT, TypedStructs, typed attribute blocks or the `-d` code (section 6).

### Authorship {#authorship}

Every commit touching `sit/` and `core/structing.py` between the two pins is Samuel M Smith's (74 commits by `git log --format=%an`). `design.md` was written in ten commits from `de607bca7` ("renamed to SAIDed Info Tree or SIT", 2026-11-01) to `58c1a4b4b` ("updated design doc with references", 2026-11-24). It was not touched by the fixes merged on 2026-12-02, so where code and document disagree the code is the later word, not necessarily the intended one.

Issues #1787 and #1788 were filed by Daniel Hardman, the corpus's author, on 2026-11-30. Sam closed both on 2026-12-02 with PR #1797. Their text is an interested party's reading of the code; this note re-checks each claim against the code at `740cef879` and cites the code, not the issues.

### Which marker each source earns {#markers}

`siting.py`, `structing.py`, `parsing.py`, `counting.py` and the tests are `[code]` at `740cef879` for what they do. Docstrings are cited as `[code]` only where the code beside them was read and agrees.

`design.md` is a design document by Sam, merged into keripy `main` but not a specification and not executed. House style gives `[architect]` to "Sam Smith in his own voice outside a specification", and that is the marker for its statements of intent, rationale and comparison (why the tree is shaped this way, why it beats Nervos and Jellyfish, what security it claims). Where `design.md` describes a design that keripy does not implement — the info-SAID store, the KERI and SEDI use cases, anchoring — the marker is `[proposal]`, because house style's `[proposal]` covers a design "stated in a discussion, issue, pull request, whitepaper", and a design document is that kind of statement. Where `design.md` describes a mechanism the code implements, the claim is cited to the code and marked `[code]`, with `design.md` quoted for intent only.

---

## 1. What a SIT is and what it is for {#what-a-sit-is}

### A tree of SAIDs {#tree-of-saids}

[architect] The SIT is framed as the SAID idea applied to a verifiable map: "When the tree structure is itself digested to form the digests (hashes) in the tree then the Tree is itself a tree of SAIDs" (`design.md` > Introduction, L12–13 @`740cef879`). It is "A SAIDed Info Tree (SIT) is a shallow verifiable Map" (L5), and the shape claim that carries the rest is that "the same set of leaves always results in the same root digest no matter the insertion order of the leaves" (L28–30).

[code] The class states the same goal: "Siter manages a SAIDed Info Tree (SIT) that implements a compact optimized sparse Merkle tree compatible with the KERI CESR cryptographically agile serializations." (keripy `sit/siting.py`, `Siter` docstring, L26–28 @`740cef879`).

### What a node and a leaf hash over {#part-hashes}

[code] Each node's SAID is computed over a typed struct whose fields are "saided data = tab+tuid+saiddummy+span+limb+left+right" (keripy `core/structing.py`, `FullNode` docstring, L367 @`740cef879`); a leaf's is the same without children (`FullLeaf`, `tab tuid said span limb`, L399). `Siter.saidify` concatenates the `.qb64b` of every field with the SAID field dummied, then digests (`siting.py`, `saidify`, L136–151). So every part hash commits to:

- the part type, through the `tab` tag (`'nod'` or `'lea'`, `Tabs`, `structing.py` L328);
- the tree, through the TUID;
- its position, through `span` (prefix length) and `limb` (the 256-bit path);
- for a node, the SAIDs of both children.

[architect] Each element is there to partition the hash input space. Part type "partitions the hash input space to improve collison resistance between node hashes and leaf hashes" (`design.md` > Introduction, L51–52 @`740cef879`); "The TUID partitions the digest input space per tree" (L56). The security summary: "including each node's structure in its hash (digest), especially its height and path, ensures that the nodes of a given tree cannot be rearranged" (`design.md` > Design Logic > Security, L542–544), which "forces an attacker at the very least to perform a successful collision attack on at least one or more hashes." (L547–548). The cited basis is the Efficient Sparse Merkle Trees paper, `https://eprint.iacr.org/2016/683.pdf` (L41).

### Why prefixes in nodes: the shallow tree {#shallow-tree}

[architect] A conventional SMT has height 256. A SIT stores each node's prefix (`span` bits of `limb`), so it holds only forking nodes and skips the empty "ghost" nodes between them. Sam's cost claim: "the number of hashes to update the root is only the depth of real nodes from leaf to root not 256" (`design.md` > Design Logic, L300–302 @`740cef879`), with average depth approaching log2(L) for L leaves. He credits the idea to Nervos — "SIT was inspired by this feature of Nervos, namely, storing the node prefix with the node" (L339–340) — and claims as differences "full cryptographic agility, simpler logic, stronger security, and KERI/ACDC friendly." (L342–343). The security difference is that "Nervos only hashes a leaf's key with the leaf. It does not hash the node prefix with the node." (L358–360). These are Sam's comparisons; this note has not checked Nervos, Jellyfish, Aergo or Trillian against them.

[code] The structural invariants appear in the code as checks a verifier applies, not only as prose: the root must have span 0 (`if top.span.num != 0:`, `siting.py` `verify`, L515 @`740cef879`), and a child node's span must exceed its parent's (`if child.span.num <= node.span.num:`, `_verify`, L678). [architect] "All other nodes (not the root) always have two non-empty children." (`design.md` > Children, L153), and "Once a node has been inserted it prefix (limb and span) does not change." (L159).

### Crypto agility: one tree code, any info code {#crypto-agility}

[architect] "We use CESR encodings throughout the tree for the cryptographic digests. This provides both cryptographic agility and increased collision resistance." (`design.md` > Introduction, L18–19 @`740cef879`). One digest algorithm per tree "ensures that only digest using the same algorithm are ever used to generate the root digest (hash)." (L46–48), while the information a leaf stands for may use any algorithm: "the actual leaf said is computed using the tree wide digest algorithm not the information specific algorithm." (L81–82).

[code] The tree code is fixed at construction and must be a digest code (`if self.code not in DigDex:`, `siting.py` `__init__`, L697 @`740cef879`). A leaf's limb is the tree-code digest of the info SAID's raw bytes: `leafer = Noncer(ser=infoer.raw, code=self.code)  # limb for leaf` (`leafFromInfoer`, L1256). Node and leaf SAIDs use the tree code: `full = self.saidify(full, code=self.code)` (`sayNode` L839, `sayLeaf` L862). That last line is the fix #1797 made for #1788 (commit `cf476405a`); before it, `sayNode` and `sayLeaf` used the class default `Code = MtrDex.Blake3_256` (L115) whatever the tree code. Section 7 records a later regression in `verify` that PR #1798 introduced.

### The info store is outside the tree {#info-store}

[proposal] `design.md` says that "a separate conventional database key value store is used to store the mapping between leaf SAID and its info SAID" (`design.md` > Introduction, L73–75 @`740cef879`). [code] `Siter` keeps no such map; commit `52e202c54` ("removed .infos from Siter. These mapping of indices should happen outside Siter") took it out, and nothing in `src/keri` supplies one at `740cef879`. An `Infoage` struct (`tab info`) exists for serializing an info SAID (`structing.py` L594), but no code in `sit/` constructs one.

[code] Storage is in memory: `self.nodes = dict()` (`siting.py` `__init__`, L699 @`740cef879`), and the class docstring's to-do asks for an interface "that supports either in-memory and disk based storage" (L112). A SIT does not persist across process restarts at this commit.

### What it is for, in Sam's words {#use-cases}

[proposal] "The KERI and SEDI use cases (registry bulk update, issuance bulk anchoring,  age range proofs, watcher bulk updates) all require a verifiable map." (`design.md` > Comparison to Other SMTs, L618–620 @`740cef879`). This is the only passage in `design.md` that names a use. [code] No code outside `sit/` and its tests imports `Siter` or the `keri.sit` package at `740cef879` (grep across `src` and `tests`), so none of the four uses is wired.

---

## 2. Proofs {#proofs}

### Shape: self-contained branches {#proof-shape}

[architect] "In SIT a proof is fully self-contained." (`design.md` > Inclusion and Exclusion Proofs, L226 @`740cef879`). A proof is the branch from the root down, and in both kinds its last element is the target leaf, so "A verifier can confirm what the proof is proving given the root at the front of the list and the target leaf at the end." (L240–241). An exclusion branch bottoms out at "either a non-matching leaf with respect to the target leaf or a node whose prefix is not common to the limb of the target leaf" (L233–235), with the target leaf appended after it.

[code] `prove` implements that shape: an exclusion proof ends with the bottom of the branch and then "the target leaf is attached at the end" (`siting.py` `prove` docstring, L1661 @`740cef879`). An exclusion is also proven when the target's side of the root is empty: `return True  # valid exclusion when empty child of root` (`_verify`, L584).

### Full and compact forms {#proof-forms}

[code] `prove(..., full=True)` returns `FullNode`/`FullLeaf` parts, each carrying tab, TUID and SAID. `full=False` returns `PartNode`/`PartLeaf` parts, which drop the TUID and SAID, and prepends one header: `if kind is not None and not full:  # compact so prepend Proofage` (`siting.py` `prove`, L1727 @`740cef879`). The header is `Proofage = namedtuple("Proofage", "tab tuid code kind root")` (`structing.py` L493): the tree's TUID, its digest code as a tag, the proof kind as a `Truther`, and the root SAID. The compact form was added by PR #1798 (`eadb097f3`, `8019d7e8c`). A verifier recomputes every compact part's SAID from the header's TUID and code (`fullize`, `siting.py` L375–409).

### What `verify` checks {#verify}

[code] `Siter.verify(proof, kind, root, leaf)` is a static method, so a verifier needs no tree. It returns three values, documented as "True if proof verifies of kind for leaf", "False if proof does not verify as kind for leaf" and "None if problem with proof verification" (`siting.py` `verify` docstring, L416–418 @`740cef879`). At each step `_verify` recomputes the part's SAID, requires the tree-wide TUID (`if child.tuid.qb64 != tuid:`, L594) and the tree-wide code on every limb, requires the child's SAID to equal the link in its parent, requires spans to increase down the branch (L678), and chooses left or right by the target limb's bit at the parent's span plus one.

[code] Malformed input now returns `None` rather than raising. A span outside the valid range raises inside `rightAtSpanInt` (`raise ValueError(f"Invalid span, not 0<{span=}<={MaxSpan}")`, L178) or `twigAtSpanInt`, and `_verify` turns that into `return None  # badly formed Node or Limb span` (L560); `verify` also wraps the whole descent in `except Exception` (L524–526). This is #1797's fix for #1787, and the test `test_prove_verify` pins it with a node of span 256 whose parent was re-saidified to link to it (`assert Siter.verify(badproof, kind) is None`, `tests/sit/test_siting.py` L1839–1848 @`740cef879`), followed by bad-root-span, wrong-TUID and wrong-code cases (L1850–1926).

### The root is the verifier's to supply {#root-trust}

[code] With no `root` argument, `verify` trusts the proof's own top: "None means assume top node of proof is valid root" (`siting.py` `verify` docstring, L428 @`740cef879`). With a compact proof it takes the `Proofage`'s root (`root = proofage.root if root is None else root  # prefer arg root`, L459). Either way a proof verified without a caller-supplied root shows only that the branch is internally consistent, not that the tree is anyone's. A root acquires authority only from somewhere else — a seal in a KEL or TEL — and nothing in keripy anchors a SIT root at `740cef879` (section 6).

---

## 3. Mutation and traversal {#mutation}

### Insert and delete {#insert-delete}

[code] `insert(info=None, leaf=None)` takes an info SAID (or a limb directly), derives the leaf, and returns the leaf as a `Partage` or `None`; inserting a leaf already present returns `None` (`return None  # already inserted`, `siting.py` L1333 @`740cef879`). `delete(info=None, leaf=None, strict=False)` returns the deleted leaf or `None` (L1464–1541). Both accept an info SAID whose code differs from the tree's: "The infoer (said) digest code may differ from .code." (L1275).

[architect] The insertion rule, from `design.md` > Insertion Logic (L449–465 @`740cef879`): descend while the node's limb is a prefix of the leaf's; on meeting a non-matching node or a leaf, interpose a new forking node whose prefix is their longest common span. Order independence is the property claimed. The recursive `_insert` and `_delete` bodies were not read for this note (see Pin and coverage).

[code] The tests check order independence on small sets, forward against reverse (`test_insert_logic`, from the comment "Test if trees are equal despite different order of adding leafs", `tests/sit/test_siting.py` L1034 @`740cef879`, through L1221). A later 1024-leaf check in `test_insert` (L1378–1390) builds four trees from one `random.sample` permutation drawn once before the loop, so it shows determinism for that order, not independence across orders. The same test asserts the node count is one less than the leaf count (`assert len(siter.nodes) == count - 1`, L1344) and that 1024 sequential-info leaves give an average depth of about 10.3 (L1410–1416).

### Shake and trace {#shake-trace}

[code] `shake(top=None, full=True)` returns the leaves under a node by depth-first traversal, "Useful for consistency testing of leaves in tree vs. leaves in database" (`siting.py` `shake` docstring, L1848 @`740cef879`). It prepends a `Treeage` header (`tab tuid code root`, `structing.py` L520) so that a leaf set can be shipped with the root it claims to produce. `trace(terse=True, leafive=True)` returns a printable branch for each leaf plus depth metrics (L1927–1962) and is a debugging aid.

---

## 4. TypedStructs and TABs on the wire {#typed-structs}

### The count code {#count-code}

[code] CESR v2 in keripy gains `TypedStructs: str = '-d'` and `BigTypedStructs: str = '--d'` (keripy `core/counting.py`, L260–261 @`740cef879`). [raw/09](09-keripy-code.md#typed-structs) records the code rows and the parser and `messagize` wiring; this section records what the group carries.

### A typed attribute block {#tab}

[code] A TAB (typed attribute block) is a namedtuple whose first field, `tab`, is a tag that names the struct type: "A TABs first field is named 'tab' and has a Matter tag (Tagger) instance value" (`core/structing.py`, `Tabage` docstring, L312 @`740cef879`). Seven are defined, all for the SIT: `Tabs = Tabage(node='nod', leaf="lea", proof="prf", tree="tre", pnode='pnd', pleaf='plf', info='ifo')` (L328–329), mapping to `FullNode`, `FullLeaf`, `Proofage`, `Treeage`, `PartNode`, `PartLeaf` and `Infoage`. All seven map to the one group code (`TabClanToCodens`, L927–933).

[code] Unlike the earlier v2 groups (`-a` blinded state, `-b` bound state, `-c` typed media), where one count code means one fixed tuple shape, a `-d` group mixes shapes. The group "can mix any tabbed clan type" (`Structor._infilTab` docstring, L1357), and decoding peeks at each member's tag to pick its shape (`tagger = Tagger(qb64b=qb64b)  # peek at tagger no strip`, `Structor.extract`, L1430). The parser does the same: an unknown tag is an error (`if tagger.tag not in TabToClans:`, `core/parsing.py` `_TypedStructs`, L2538), and each group lands as one list in `exts.tabs` (L2552). Sending is through v2 `messagize`'s `tabs` argument, which rejects any struct whose class is not a TAB (`if (structor.clan not in TClanDom):`, `core/eventing.py` L1900).

[code] A SIT proof on the wire is therefore one `-d` group whose first member is a `Proofage` and whose remaining members are the branch; a leaf set is a `-d` group led by a `Treeage`. The docstrings say so: a `Proofage` "is the first tabbed struct in a TypedStructs group" for a proof "made from the set of nodes and leaves that follow in the remainder of the group." (`structing.py` L469–471 @`740cef879`).

### Truther {#truther}

[code] `Truther` is a new `Matter` subclass for booleans, encoded with the existing `MtrDex` codes `1AAL` (`No`) and `1AAM` (`Yes`) (`core/coring.py`, L290–291 @`740cef879`, rows unchanged since `94f5423a3`; the class at L2458–2545). Its only use at this pin is the `kind` field of `Proofage`.

### A seal kind for SIT roots {#seal-kind}

[code] `structing.py` now defines `SealKinds = Sealage(sit="SIT_", kjf="KJF_")` (L32 @`740cef879`, absent at `94f5423a3`), documented as types for typed seals: "sit= 'SIT_' is for the sit Saided Info Tree library" and "kjf= 'KJF_' is for the sparse-kerkle-tree library impl of the JellyFish algorithm" (L28–29). Read with the typed digest seal `SealKind` (`t d`, L103), this is the hook by which a KEL event could anchor a SIT root and say which SMT algorithm produced it. Nothing at `740cef879` uses `SealKinds` (grep across `src` and `tests`), and the `KJF_` entry names a Jellyfish implementation that does not exist in keripy.

---

## 5. Relation to ACDC selective disclosure, bulk issuance and #1098 {#relation-to-acdc}

### The ACDC specification already calls for an SMT {#acdc-spec-smt}

[spec] ACDC `main` describes an issuer that amalgamates its bulk-issued registries' transaction event seals into one tree: "Using an optimized SMT algorithm enables an Issuer to provide efficient inclusion proofs for an amalgamated SMT of all transaction update events across all Registries" (ACDC spec > Annex > Independent Registry Bulk-Issued ACDCs > Independent Registry Transaction Event Seals Using Merkle Tree Roots, L2920 @`f0bd097de`). It requires "appropriate second-pre-image attack protection of interior branch nodes" (L2932) and observes that "KERI key events seal types include a Merkle root seal or a typed seal." (L2918). Its optimized-SMT references include "Optimized Compact Sparse Merkle Tree" (Nervos, Bibliography, L5252) and the Efficient Sparse Merkle Trees paper (L5250) — the two works `design.md` builds on. The same text is in `v1.1` @`2362e48a1` (L3117–3133). [raw/03](03-acdc-spec.md) records the herd-privacy argument.

Interpretive: the SIT reads as an implementation of the "optimized SMT algorithm" this section leaves unnamed. `design.md`'s "registry bulk update" and "issuance bulk anchoring" (L619) match its use case; its part-type partition (section 1) is a domain-separation defense against the second-preimage attack the section warns of; and the `SIT_` seal kind matches its "typed seal". Neither document cites the other. `design.md` does not mention ACDC bulk issuance, and the ACDC spec names no algorithm.

### Selective disclosure inside an ACDC remains a list {#selective-disclosure}

[spec] For the aggregate `A` of selectively disclosable attributes, ACDC `main` mentions a Merkle tree only as a future option: "This approach is beyond the scope of this version of the ACDC specification." (ACDC spec > Aggregate Section, L686 @`f0bd097de`). Nothing in `sit/` refers to `A`, and nothing in `vdr/` or `acdc/` calls `Siter` (section 6).

### #1098, the static age predicate {#discussion-1098}

[raw/11](11-credentials.md) (section 4, "sedi-age: the aggregate, now Sam's") records keripy discussion #1098, Sam's proposal that an age credential carry an SMT root as an attribute, with a salted leaf for each date on which a predicate holds and proof by inclusion; [chapter 05](../bible/05-acdc-and-verifiable-data.md#age-smt-proposal) carries it as `[proposal]`.

Negative result at `740cef879`: `design.md` does not cite #1098, and does not mention proof of age, predicates, birth dates, per-leaf salting or blinding. The one connection is the phrase "age range proofs" among the use cases (L619). So the evidence supports only this: the SIT is a general verifiable map that Sam lists age range proofs among its uses. Whether it is the mechanism #1098 anticipated is not stated in anything read. Interpretive: #1098's blinding would have to live in the leaf's info (a salted SAID), since a SIT leaf's limb is a digest of an info SAID and carries no salt of its own; the per-tree TUID "can embed name spacing components in addition a salty-nonce component" (`design.md` L55), but that separates trees, not leaves.

---

## 6. Negative results, each at a named commit {#negative-results}

- No code in `src/keri` outside `sit/` imports `Siter` or the `keri.sit` package at keripy `740cef879` (grep). Nothing builds, stores, anchors or verifies a SIT in KEL, TEL, IPEX or registry processing.
- `SealKinds` (`SIT_`, `KJF_`) is defined and used nowhere at `740cef879` (grep across `src` and `tests`).
- No message handler reads `exts.tabs` at `740cef879`. Beyond the parser and `messagize`, `tabs` appears in `core/eventing.py` only in docstrings (L4411, L4643, L4896).
- `Siter` has no persistent storage at `740cef879`; `nodes` and `leaves` are dicts.
- CESR spec: no `-d##` row, and no "TypedStruct", "typed attribute", "sparse" or "SAIDed Info" at `v1.1` `e6ccca18a` or `main` `bad6edd84` in `spec/` (grep). The lowercase v2 rows end at `-c##` (L945–946 on both). The only Merkle text is the `-R##` "Merkle Tree Root seal singles `rdig`" row (L923).
- ACDC spec: no "SIT", "SAIDed Info", "TypedStruct" or "typed attribute" at `v1.1` `2362e48a1` or `main` `f0bd097de` (grep). Sparse Merkle trees appear only in the bulk-issuance annex text of section 5.
- `design.md` does not mention #1098, proof of age, predicates or salted leaves at `740cef879` (grep).
- No test in `tests/sit/test_siting.py` at `740cef879` builds a tree with any code but `DigDex.Blake3_256` (every `code =` in the file is that value, L608, L646, L1312, L1428, L1553, L1761) and verifies a proof from it.

---

## 7. Open questions {#open-questions}

1. Full-form proofs of a non-Blake3 tree. When a proof carries no `Proofage`, `verify` starts with `code = None` (`siting.py` L449 @`740cef879`) and checks the top node with `node = Siter.saidify(full=top, code=code)` (L471), which falls back to the class default Blake3-256. The tree's code is taken from the root only afterwards (`code = rooter.code`, L495). On this reading, a full-form proof from a tree built with SHA3-256 or Blake2b-256 fails the top check and returns `None`, even when it is valid. `prove(full=True)` is the default and never prepends a `Proofage` (L1727). The compact form is unaffected. No test exercises it (section 6). It is not residue that #1797 missed: at #1797's merge (`2b5620746`) `verify` set `code = rooter.code` before checking the top node with `Siter.saidify(full=top, code=code)`, and PR #1798's commit `eadb097f3` ("Added compact proof format with leading proofage") moved the top check ahead of that assignment. The phase-5 verifier confirmed both readings with a read-only run of archived source (no install, no checkout): at `740cef879`, a full-form proof verifies `True` for a Blake3-256 tree and `None` for SHA3-256 and Blake2b-256 trees, while the compact form verifies `True` for all three; at `2b5620746`, the full form verifies `True` for all three.
2. The info-code binding. A limb digests the info SAID's raw bytes (`Noncer(ser=infoer.raw, code=self.code)`, L1256), so the info SAID's own derivation code is not committed into the tree. `design.md` argues the tree must refuse mixed algorithms "in order to avoid a collison attack using two different digest algorithms" (L77–80) but does not discuss the info side. Whether binding raw bytes alone is intended is not stated.
3. `design.md` still carries "Open question does order of insertion of a set of leaves matter to the root digest" and a question about "rebalance" moves (`design.md` > Security, L554–559 @`740cef879`). The same document states order independence as settled (L28–30), and the code has no rebalancing step. The passage reads as a leftover; only Sam can say.
4. `design.md` > Inclusion and Exclusion Proofs says "For non-exclusion proofs the target leaf is appended to the end of the list after the bottom of the branch." (L235–236). The code appends for exclusion proofs. "Non-exclusion" looks like a slip for "exclusion".
5. `shake`'s docstring ties the `Treeage` header to the compact form ("False means use the more compact PartLeaf for leaves with a header Treeage", `siting.py` L1857–1858), but the code prepends it unconditionally (L1870). Harmless, but a consumer reading the docstring will expect a bare list.
6. `design.md` > Comparison to Other SMTs calls the successor to Trillian "Tessera" and links `https://tesseralabs.ai/download/Tessera-EnterpriseAI-Whitepaper.pdf` (L625–626). The ACDC spec's reference for the same name is "Trillian Tessera, Tiled Transparency Logs" at `https://github.com/transparency-dev/tessera` (Bibliography, L5248 @`f0bd097de`). The `design.md` URL's path names a different product; the link was not fetched.
7. No specification text exists for `-d`, the seven TAB tags, `Proofage`, `Treeage` or the `SIT_` seal kind. Another implementation cannot interoperate with keripy's SIT proofs on anything but this code. The tag values (`'nod'`, `'prf'`, and so on) and the field orders are de facto wire format at `740cef879`.

Items 1, 2, 4 and 6 are the kind Daniel might raise upstream himself; item 1 is the only one with a functional effect.

---

## 8. Which chapters this should feed (proposal) {#chapters}

A refresh may not create a chapter; these are proposals for existing ones.

- [chapter 04](../bible/04-cesr-and-the-wire.md#count-codes), section 7: one subsection beside 7.1 on `-d` TypedStructs as the first v2 group whose members are self-typed by a leading tag, `[code]` ahead of any spec, with the SIT proof as its only payload.
- [chapter 05](../bible/05-acdc-and-verifiable-data.md#age-smt-proposal): one sentence after the #1098 paragraph saying that keripy now has a general SMT (the SIT) whose design document lists age range proofs among its uses but does not implement or cite #1098, so "nothing read says which design is the plan" still holds. The bulk-issuance SMT passage in chapter 05's privacy section could cite the SIT as the candidate "optimized SMT algorithm", marked interpretive.
- [chapter 10](../bible/10-presentation-registries.md) and chapter 11 need nothing until a SIT root is anchored somewhere.

If the subsystem gets wired into registries or KELs, it will outgrow a subsection, and a chapter on verifiable maps would be the structural proposal to make then.
