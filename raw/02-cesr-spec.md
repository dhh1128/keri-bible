# CESR Spec — Doctrine Mining Notes

Primary source: `/home/daniel/code/wot/kswg-cesr-specification`, file `spec/spec-body.md` (ToIP KSWG CESR Specification), remote `upstream` = trustoverip/kswg-cesr-specification. CESR = Composable Event Streaming Representation. Read-only pass. Citations are `file §heading` plus a line hint at a named commit; line hints drift and are hints, not identifiers.

Pinned commits:

- `main` — the standardizing line, marker `[spec]` — at `bad6edd84` (`bad6edd84f928fe1e77a722edbdd829e0878377f`, 2026-08-28, "Merge pull request #174 from kordwarshuis/fix/fixed-spec-up-t-version"). 1,565 lines. Mined 2026-09-15; not re-read on 2026-12-03 (see below).
- `v1.1` — the forward branch, marker `[spec-next]` — at `e6ccca18a` (`e6ccca18aa27d0d5f131bc6bbd09d04877da38b2`, 2026-11-10, Kor Dwarshuis, Revert "Add post-quantum signature primitives (FN-DSA, ML-DSA, SLH-DSA)" (#178)). `main` and `v1.1` remain divergent histories (merge base `7a6adca67`), but at these two tips `git diff bad6edd84 e6ccca18a -- spec/` is empty: `spec/spec-body.md` is byte-identical on both branches. Every difference between the branches at these tips is site tooling (workflows, `docs/`, `snapshots/`, `specs.json`), so `v1.1` currently carries no `[spec-next]` text of its own.
- Open pull requests against `v1.1`, marker `[proposal]`: trustoverip/kswg-cesr-specification#185 at head `0e5530222` (`0e5530222bc083bf7a4afaebb46e856bdfa0041b`, branch `pq-ml-slh`) and #186 at head `63ca9ff4c` (`63ca9ff4cb5aa2e35f088686969efaa61c837938`, branch `pq-indexed`, stacked on #185). Both authored by Daniel Hardman, opened 2026-11-11, no reviews at 2026-12-03. Their `spec/spec-body.md` at those heads was read through the GitHub contents API. In the local clone both commits are on fork-tracking branches (`origin/pq-ml-slh` holds `0e5530222`, `origin/pq-indexed` holds `63ca9ff4c`, `origin` being dhh1128's fork) and on no `upstream` branch; `git show <sha>:spec/spec-body.md` resolves both.

Marker key for this note. Most of this note predates tier marking and its claims are `[spec]` — present on the standardizing line. Where a claim is marked explicitly, the marker is load-bearing. Unmarked claims in sections listed below as re-anchored are `[spec]` at `bad6edd84`; unmarked claims in sections listed as not re-read still carry line hints from the `d35125e` pin (a commit reachable from no ref, see §13b) and should be treated as unverified line numbers with unverified tier, though their substance was not contradicted by anything read since.

## What the 2026-12-03 pass covered

Read at `v1.1` `e6ccca18a`: `spec/spec-body.md` §Code table entry policy (L779–L786), the master code table's four-character rows and variable-size block plus the §Indexed code table (L1000–L1099), and §Post-Quantum Security through the Bibliography heading (L1499–L1512). Negative greps over the whole `e6ccca18a` and `bad6edd84` trees for `FN-DSA|ML-DSA|SLH-DSA` (zero hits in either) and over `e6ccca18a` for `FIPS ?20` and `next key pair` (zero hits). `git diff 65fd7518b e6ccca18a -- spec/spec-body.md` read only to locate what left; `git diff bad6edd84 e6ccca18a -- spec/` read to establish that the spec text is identical. `main` was not otherwise re-read.

Read in GitHub, read-only: #178 (revert PR), #177, #176, #165 (the reverted PR, whole thread), #185 and #186 (bodies, commits, comments, and `spec/spec-body.md` at their heads: #185 L781–L792, L1015–L1050, L1536–L1559; #186 L688–L707, L1576–L1580 and its indexed-table rows), #187, #179, #171, #170, #184. Implementation checks: keripy `740cef879` grep of `src/keri`; signify-ts `22581dd19` `src/keri/core/matter.ts` (read in full); tswg-tsp-specification `ccda6b331` grep of `spec/spec.md`.

Everything else in this note keeps its 2026-09-15 reading at `bad6edd84`, described next.

## What the 2026-09-15 pass covered

**Re-anchored to `main` `bad6edd84`** — these sections were re-read in the source at the commit and their quotes re-verified verbatim, with line hints updated: §Composability (L5, L87), §Conversions / 24-bit alignment (L198), §Stable Framing Codes in the text domain (L202), §Stable value encoding (L216), §Code characters and lead bytes (L232, L234), §Multiple code table approach (L240), §Interleaved non-CESR serializations (L374), §Stream parsing rules (L427, L438), §Compact fixed-size codes (L446), §Code table selectors (L484), §Count Code tables (L581, L591), §Protocol genus/version table and codes (L609, L611, L615, L618, L620, L622), §Universal Code table genus/version codes that allow genus/version override (L812, L816, L818), §Code table entry policy (L783), §Master code table (L865, L866, L874, L926, L949–L1040), §Version String field (L1123, L1125, L1131, L1160), §Self-addressing identifier (SAID) (L1178, L1180, L1182, L1190), §Order-Preserving Data Structures (L1244), §Self-addressing Data (SAD) Path Signatures (L1390, L1393, L1396, L1400, L1404), §Post-Quantum Security (L1501–L1506; re-read 2026-12-03 at `e6ccca18a`, same lines, same text). The table-structure prose at L519, L523, L539, L545, L553, L563, L569 and the `::: issue` block at L559–L560 were also read at the commit.

**Not re-read this pass** — these still carry `d35125e`-era line hints and were not verified at either new pin: §Text Code Size pad-size arithmetic (the L252–L280 block), §Pre-padding worked examples (L286–L358), §Cold start Stream parsing problem and the tritet table (L380–L420), §Small/Large Count Code table row detail (L594–L605), §OpCode tables (L626–L628), §Encoding scheme table and symbols (L640–L676), §Parsing via table design (L718–L778), the universal and KERI/ACDC count-code row inventories (L826–L854, L909–L946), the two-character matter code rows beyond `0S`, the §Examples nested-group walkthrough (L1101–L1126), the Version String part-by-part breakdown (L1132–L1154), the SAID generation/verification steps and worked examples (L1192–L1382), and the SAD Path Language detail (L1408–L1504). Their substance is unchallenged by anything read this pass, but the line numbers will be wrong by roughly the offsets noted in §17.

---

## 1. What CESR fundamentally IS / IS NOT (worldview & design intent)

- **CESR is a dual text-binary encoding format whose defining, "unique property" is text-binary *concatenation composability*.** (§Self-addressing Data (SAD) Path Signatures intro, L1390; §Composability L5 — both re-verified at `main` `bad6edd84`.) This is the root claim from which everything else derives.
- **CESR is NOT limited to cryptographic material.** "The CESR protocol, however, is not limited to merely encoding Cryptographic Primitives but any primary data type (numbers, text, datetimes, lists, maps) may be encoded in a composable way." (§Abstract Domain representations, L11.) It is a *general* primary-datatype encoding, not a crypto-only wire format.
- **CESR was developed FOR KERI.** "CESR was developed for the KERI protocol." (§Self-addressing identifier (SAID), L1180, re-verified — it is the closing sentence of the derivation-code paragraph); "The CESR specification not only provides the definition of the streaming format but also the attachment codes needed for differentiating the types of cryptographic material...used as attachments on all event types for the KERI." (§Self-addressing Data (SAD) Path Signatures, L1390, re-verified.) CESR is the encoding substrate of the KERI/ACDC/TSP stack.
- **The encoding is an EXTERNAL INTEROP CONTRACT, not an implementation detail.** The whole "Composability" contract (L5–7) is that *any compliant implementation* must round-trip *any* set of concatenated primitives T↔B losslessly, en masse. "All compliant encoded Primitives MUST be Composable. All compliant encoded Primitives MUST be self-framing." (L5.) "All compliant implementations MUST support the transformations between all three domains." (L31.) Interop is normative, not best-effort.
- **Design aesthetic: minimally-sufficient strength, no waste.** "there is minimally sufficient cryptographic strength and more cryptographic strength just wastes computation and bandwidth." (§Compact fixed-size codes, L446.) 128 bits of entropy is the accepted floor.
- **Text-first design for human usability; binary purely for compactness.** "A primary design goal of CESR is to select an encoding approach that provides high usability, readability, or human friendliness in the 'T' domain. This type of usability goal simply is not realizable in the 'B' domain. The 'B' domain's purpose is merely to provide convenient compactness at scale." (§Stable Framing Codes, L202.)

---

## 2. The Three Domains (T, B, R) — precise terminology

- **Text domain 'T'** = streamable text; **Binary domain 'B'** = streamable binary; **Raw domain 'R'** = non-streamable binary, represented as a *pair/two-tuple* `(text code, raw binary)` a.k.a. `(code, raw)`. (§Abstract Domain representations, L11.)
- Composability is defined ONLY between T and B. R is special: "The actual use of Cryptographic Primitives happens in the 'R' domain using the raw binary element of the `(code, raw)` pair." (L11.)
- **Six transformations** among three domains, one per direction: `T(B)`, `B(T)`, `T(R)`, `R(T)`, `B(R)`, `R(B)` — each pair is dual. (§Transformations between Domains, L17–31.) Full circuits possible, e.g. `R->T(R)->T->B(T)->B->R(B)->R` (L40).
- Key interop payoff: `T(B)` is naive Base64 *encode*, `B(T)` is naive Base64 *decode* — "CESR Primitives are compatible with existing Base64 (RFC-4648) tooling." Only R↔T and R↔B need new tooling. (§Text Code Size, L266.)
- Notation: `t`, `b`, `r` for a primitive in each domain; `t[k]`, `b[k]`, `r[k]` for indexed members. (L13.)

---

## 3. Composability — the core invariant

- **Definition:** "An encoding has Composability when any set of Self-Framing concatenated Primitives expressed in either the Text domain or Binary domain may be converted as a group to the other Domain and back again without loss." (§Composability, L5.)
- **Formal (concatenation) statement:** `T(B)` and `B(T)` are jointly concatenation composable iff `T(cat(b[k]))=cat(T(b[k]))` and `B(cat(t[k]))=cat(B(t[k]))` for all k. (§Concatenation composability property, L70.) I.e. "the transformation of a set (as a whole) of concatenated Primitives is equal to the concatenation of the set of individually transformed Primitives." (L73.)
- **INVARIANT:** "Each and every Primitive or Count Code group of primitives MUST satisfy the Concatenation Composability property." (L73.) "All Count Code groups...MUST be Composable...MUST be self-framing." (L7.)
- **Self-framing is what enables de-concatenation.** "The self-framing property of the primitives enables de-concatenation." (L87.) A parser reads the first char/byte → index into a lookup table → knows how many remaining chars/bytes to consume. "This makes the Primitive self-framing." (§Examples of pre-padding, L358.)
- **Why naive Base64 fails composability:** standard Base64 pads each individual conversion to a multiple of 4 chars, giving only "one-way composability" (separable but not round-trippable en masse). "standard (naive) Base64 does not provide two-way or true Composability." (§Text Code Size, L252; also L95, L139.) En-masse conversion of concatenated binary can put bits from two adjacent primitives into one text char (L184) — boundaries are lost.
- **CESR does NOT use the `=` pad character for any purpose** "because all CESR-encoded Primitives are composable." (§Concrete Domain representations, L93.)

### 3a. The 24-bit alignment rule (the math backbone)
- **INVARIANT:** "all Primitives MUST be aligned on 24-bit boundaries to satisfy the Composability property." (§Conversions, L198.) 24 = LCM(6,8) = least common multiple of Base64's 6 bits/char and a byte's 8 bits. (L196.)
- Therefore: every B-domain primitive length MUST be an integer multiple of **3 bytes** (min 3); every T-domain primitive length MUST be an integer multiple of **4 Base64 chars** (min 4). (L198.)
- **Pad-size formula:** `ps = (3 - (N mod 3)) mod 3`, where `ps` = pad size and `N` = raw binary length in bytes. (§Text Code Size, L264.) The number of leading pre-pad zero *bytes* equals the number of trailing post-pad *characters* for the same N. (L260.)
- Pad-size → code-size table: pad 0 → code `4•M`; pad 1 → `4•M+1`; pad 2 → `4•M+2`; min code sizes 4,1,2 chars respectively. (§Example of pad size computation, L276–280.)

### 3b. Mid-padding (a "never do" design choice)
- Two ways to hit 24-bit alignment: (1) post-pad trailing `=` chars (naive Base64), or (2) **pre-pad leading zero bytes to the raw before conversion** ("lead bytes"). CESR chose (2). (§Code characters and lead bytes, L220–232.)
- Term "lead bytes" used deliberately instead of "pad" to avoid confusion; # lead bytes (pre-conversion) == # pad chars (post-conversion). (L226.)
- **INVARIANT:** "all CESR primitives MUST employ mid-padding as defined." (L234.) Consequence: any zero padding appears in the *middle* of the primitive — after the type code, before the value. (§Stable value encoding, L214.) This keeps the value right-aligned and readable.

---

## 4. Stable Framing Codes — usability doctrine

- **Stable type coding (INVARIANT):** "The type portion of all compliant prepended Framing Codes MUST be stable in the Text domain." "the leading characters that determine the type do not change when any other portion of the primitive changes." (§Stable type encoding, L202, L206.) Type MUST come first and consume a fixed integral number of T-domain chars (L210). Type never shares information bits with length/value coding in any T-domain char.
- Stability is imposed on the **T domain, not B**, deliberately: binary parsers handle bit-fields/shifts easily, text parsers only whole chars. "This is another reason to impose a stability constraint on the 'T' domain type coding instead of the 'B' domain." (L208.) T→stable type translates to B stable type "except that the type coding portion...MAY or MAY NOT respect byte boundaries."
- **Stable value coding (INVARIANT):** "the value portion of any primitive MUST be right aligned." (§Stable value encoding, L216.) Readable small numbers: decimal `0,1,2` ↔ Base64 `A,B,C` (L214).
- **Each code table is keyed by the first char:** "Each code table MUST be uniquely indicated by the first character of the type code in the 'T' domain." (§Multiple code table approach, L240.) Single integrated parse+conversion table; parsing = read the type selector, then you know how to parse/convert the rest. (L238.)

---

## 5. Multiple code table design + crypto agility (how a new algorithm claims a slot without desync)

- **Rationale for multiple tables:** minimize framing-code size for *popular* codes while supporting a comprehensive/extensible set for all foreseeable future codes. Achieved with multiple tables each optimized differently — not one-size-fits-all. (§Multiple code table approach, L238.)
- **The "sweet spots":** 32-byte raw (pad 1 → 1-char code) and 64-byte raw (pad 2 → 2-char code) are the cryptographic sweet spots (EdDSA/ECDSA keys, digests, signatures). Optimized 1- and 2-char tables target these. (§Compact fixed-size codes, L450–474.)
- **Code table selectors (§Code table selectors, L476–487):** 64 Base64 chars; only 12 needed as table selectors → 52 chars left for 1-char type codes in default table → 13 tables total. Assignment:
  - `-` = Count Code table selector (MUST).
  - `_` = Op Code table selector (MUST, reserved TBD).
  - `[A-Z,a-z]` = single-char type codes (default table, 52 codes, pad size 1).
  - `[0-9]` = selectors for the other 10 tables.
  - "The first character of any Primitive MUST be either a selector or a 1-character code type." (L484.)
- **CRYPTO AGILITY doctrine — how a new algorithm claims an unused slot:** The derivation/type code encodes the crypto suite. "The CESR derivation code enables cryptographic digest algorithm agility in systems that use SAIDs as content addresses. Each serialization may use a different cryptographic digest algorithm as indicated by its derivation code. This provides interoperable future-proofing." (§Self-addressing identifier (SAID), L1180 at `main` `bad6edd84`, re-verified.) A new algorithm = a new *entry* (previously-unused code point) in a table; old parsers that don't know the code simply don't recognize that primitive but the *framing math is unchanged*, so the stream doesn't desync for primitives they DO know.
- **Backward-compat semantics of adding codes `[spec]` (§Protocol genus/version codes, L618–L622 at `main` `bad6edd84`, all three re-verified verbatim and unmoved):** this is the asymmetry the rest of the corpus leans on, and it is the reason the post-quantum codes proposed in §14a would be a minor change rather than a major one, if they land.
  - "Any addition of a new code to the code table is backward-breaking in at least one direction... New implementations with the new codes can accept streams from old implementations, but old ones will break if they receive the new ones." (L618.)
  - **Major change** = "a code's meaning changes" → increment MAJOR version → breaks BOTH directions. (L620.)
  - **Minor change** = "a code is added to a table" → increment MINOR → only breaks new-sender→old-receiver; new receiver still handles old streams. (L622.) More minor room than major deliberately (4096 minor per major).
- **Entry policy `[spec]` (§Code table entry policy, L783 at `main` `bad6edd84`):** first-needed-first-entered; compact tables require ≥128-bit crypto strength — "This precludes the entry of many weak cryptographic suites into the compact tables." — and admit "only best-of-class cryptographic operations along with common non-Cryptographic Primitive types."
  - On post-quantum, both branches say only: "there is the expectation that the National Institute of Standards and Technology (NIST) soon will approve standardized post-quantum resistant cryptographic operations." (§Code table entry policy, L783 @bad6edd84; same line and text @e6ccca18a.) Falcon is named once, as a candidate: "Falcon appears to be among the leading candidates with open-source code already available." (L783 @e6ccca18a.) The wording anticipates NIST approval that landed in August 2024 (FIPS 203–205).
  - Older drafts circulate the phrases "being introduced in successive updates" and "of particular interest to bandwidth-sensitive protocols such as KERI" as CESR text. Neither branch tip has them. They are in `d35125e`, a PR-branch commit reachable from no ref (§13b), and also in `65d5cfd` ("first cut of Falcon support", Daniel Hardman, 2026-03-17), which is in `main`'s history: it put an FN-DSA allocation (`1AAQ` FN-DSA-512 key, one-character `b` to `h`, variable-size `4G`–`6I`) on `main`, and `7a6adca`, whose message says it "was accidentally pushed", removed it eleven minutes later (`spec/spec-body.md` L783, @65d5cfd). `7a6adca` is the merge base of `main` and `v1.1`.

### 5a. Compact-table scarcity as a proposed normative policy `[proposal]` (PR #185 head `0e5530222`, §Code table entry policy, L785–L791)

Neither branch has this text: at `e6ccca18a` the entry policy is the single paragraph at L783 quoted above. Open PR #185 proposes it, carrying over (with changes) the policy that #165 put on `v1.1` and #178 reverted. If merged it would turn an aesthetic preference (§1, "minimally sufficient strength, no waste") into a normative allocation rule for the code-table namespace. It binds nobody today.

- The compact tables as a scarce resource. "The one- and two-character code tables are a scarce resource." (PR #185 spec-body.md > Code table entry policy, L785 @0e5530222.) The paragraph counts 52 one-character and 64 two-character codes against 262,144 per four-character table.
- The admission test for a compact code is relative overhead, not importance. Compact entries "MUST be reserved for Primitives whose raw size is small enough that a longer code would materially increase the size" (L785 @0e5530222). The PR applies the size argument to "Post-quantum signatures and lattice-based public keys" (L785 @0e5530222), smallest the 1,312-byte ML-DSA-44 key, giving "a relative overhead below one quarter of one percent." (L785 @0e5530222).
- Proposed exclusion of PQ from the compact tables: "Post-quantum codes MUST therefore be placed in the four-character fixed tables given by the `1`, `2`, and `3` selectors" (L785 @0e5530222), and the sentence continues "and MUST NOT consume entries in the one- or two-character tables" (L785 @0e5530222).
- Small PQ primitives follow their families, on a different argument. Seeds and SLH-DSA public keys are 32–96 bytes, and the PR concedes "for which the size argument is weaker" (L785 @0e5530222). It places them in the four-character tables anyway because families define many parameter sets and so that "every post-quantum Primitive can then be dispatched through the same tables." (L785 @0e5530222). This is a correction #185 makes to the #165 text, which called every PQ primitive large.
- Which of the three four-character tables a primitive lands in is arithmetic, not design. "Which of the three four-character fixed tables a given Primitive occupies is not a matter of choice." (L787 @0e5530222.) "It is determined by the raw size of the Primitive modulo 3" (L787 @0e5530222). Raw size ≡ 0 mod 3 → 0 lead bytes → selector `1`; ≡ 2 mod 3 → 1 lead byte → selector `2`; ≡ 1 mod 3 → 2 lead bytes → selector `3`. This is the `[spec]` 24-bit alignment rule of §3a, which holds on both branches; only its statement as an allocation rule is proposed.
- Consequence the PR draws out: "the Primitives belonging to a single algorithm are commonly distributed across more than one table" (L787 @0e5530222), by analogy with Ed25519's key at `D` and signature at `0B`. So a selector carries no information about the algorithm, only about raw length mod 3. That inference holds from the `[spec]` alignment rule regardless of whether #185 lands.
- Parameter-set admission. "Admitting every variant of an algorithm invites the use of variants that have received little implementation scrutiny" (L791 @0e5530222). "Only the six `s` parameter sets have entries below." (L791 @0e5530222.) The `f` variants are rejected as "the wrong trade for a protocol whose signatures are transmitted and archived far more often than they are generated" (L791 @0e5530222). The reasoning originates with Sam Smith's review of #165: "There is a saying in crypto. Too much agility is a bad thing. There is a goldilocks amount of agility." (CESR spec GitHub > #165, comment of 2026-03-19, https://github.com/trustoverip/kswg-cesr-specification/pull/165#issuecomment-4086516133) [proposal].
- FN-DSA is deferred, ML-KEM excluded. "ML-KEM is a key-encapsulation mechanism rather than a signature scheme; codes for it are not defined here and are left to a later version." (L789 @0e5530222.) For FN-DSA, "Codes for it are expected to be added once its parameters and encodings are final." (L789 @0e5530222.)

---

## 6. Sizing math — the table taxonomy

Two major raw-primitive types: **fixed-length** and **variable-length**. Plus count-code, genus/version, opcode, and context-specific tables. (§Table types, L493–499.)

### Fixed-length raw-size tables (§L503–531)
- **1-char table** (`[A-Z,a-z]`): 52 codes, pad size 1 (32-byte sweet spot). No selector char per se.
- **2-char table** (selector `0`): 64 codes, pad size 2 (64-byte sweet spot).
- **Large fixed, selectors `1`/`2`/`3`** = 0/1/2 lead bytes (pad 0/1/2); 4-char codes; 3 type chars → 262,144 (`64**3`) codes each. Selector "implicitly encodes the number of lead bytes."

### Variable-length raw-size tables (§L533–577)
- Size measured in **Quadlets** (4 T-chars) / **Triplets** (3 B-bytes) — the 24-bit unit. T count = size×4 chars; B count = size×3 bytes.
- **Small var, selectors `4`/`5`/`6`** (0/1/2 lead bytes): 4-char code = selector + 1 type + 2 size chars. 64 types; size up to 4095 quadlets (`64**2−1`) = 16,380 chars / 12,285 bytes.
- **Large var, selectors `7`/`8`/`9`** (0/1/2 lead bytes): 8-char code = selector + 3 type + 4 size chars. 262,144 types; size up to 16,777,215 quadlets (`64**4−1`) = 67,108,860 chars / 50,331,645 bytes. First 62 entries mirror the small-var types so one type can use the shorter 4-char code when small.

### Encoding Scheme Table (§L640–658) — format symbols
- `*` selector-code char also gives type; `$` type-code char; `%` lead byte; `#` Base64 digit (size/count); `&` value char. (§Encoding scheme symbols, L668–676.) E.g. small-var-0-lead format `*$##&&&&`; large-var-2-lead `*$$$####%%&&`.
- Special fixed-size codes may carry the value *inside* the code's value-size part (compact tags/versions) — raw part MAY be empty. (L660.)

### Parse tables (§L718–778)
- Parser flow: first-char selector → hard-size (`hs`) → extract hard chars → index parse-size table → get remaining sizes → extract/convert. Same table works in B domain (each size = sextets not chars). (L720.)
- Parse part labels (L765–778): `hs` hard size (fixed), `ss` soft size (variable), `os` other size, `ms` main size (`ss−os`), `cs` code size (`hs+ss`), `vs` value size, `fs` full size (`hs+ss+vs`), `ls` lead size (bytes), `ps` pad size, `rs` raw size (from `R(T)`), `bs` binary size (`ls+rs`).

---

## 7. Count / Group Framing Codes (grouping, pipelining)

- **Count Codes (a.k.a. Group Codes) count Quadlets/Triplets in a group, not primitives.** "always counts the number of quadlets/triplets in the group not the number of primitives." (§Count Code tables, L591.) They enable pipelining (multiplex/demultiplex), core-affinity offloading, and hierarchical (group-of-groups) composition. (§Count or Group Framing Codes, L362; §Composability L7.)
- A Count Code is itself a composable Primitive with **no raw value, only its text code**; pad size always 0; length is a multiple of 4 chars / 3 bytes. (L364, L591.)
- **INVARIANT — count is domain-invariant:** because the count is in quadlets/triplets (both = 24 bits), "the count value is invariant between 'T' and 'B' Domains...MUST be the number of Quadlets in the 'T' domain and the number of Triplets in the 'B' domain." (L581.) This lets a parser "extract the number of characters/bytes in a group from the Stream without parsing the group's contents; it is therefore pipeline-able." (L583.)
- **INVARIANT:** "Count Codes MUST NOT have a value component but MUST have only type and size components." "Each element in content of a Count Code group MUST be aligned on a 24-bit boundary. Thus the only elements allowed in the contents of a Count Code group are other primitives or groups." (L591.)
- Nested selectors: first selector always `-`. Second char: letter `[A-Z,a-z]` → single-char count code (52 total); numeral/`-`/`_` → secondary table selector. (L594.)
- **Small Count Code table:** `-` + type letter + 2 size chars = 4 chars; counts 0–4095. (§Small Count Code table, L599.)
- **Large Count Code table:** `--` + 1 type + 5 size chars = 8 chars; 64 types; counts 0–1,073,741,823 (`64**5−1`) → groups up to ~4.29e9 chars / 3.22e9 bytes. (§Large Count Code table, L605.)

---

## 8. Protocol genus/version table (versioning the code tables themselves)

- **The genus/version code does NOT count anything — it MODIFIES which code tables the parser uses.** "A protocol genus and version code itself MUST NOT provide a count of the following Quadlets or triplets but MUST modify the protocol genus and Version of all the following Count Codes." (§Protocol genus/version table, L609.)
- Format: **`-_GGGVVV`** (8 chars) — `-_` selector, `GGG` = 3-char genus (262,144 possible genera), `VVV` = version where first `V` = major, last `VV` = minor. E.g. `CAA` = 2.00, `CAQ` = 2.16. Up to 64 majors × 4096 minors. (§Protocol genus/version codes, L615.)
- **Purpose (twofold):** (1) lets CESR serve different protocols/stacks each with their own code tables; (2) versions the code tables for a given protocol. "The only table that all protocols MUST share (i.e., has identical values) is the protocol genus and version table." All small/large count tables must share the *universal* count codes; everything else MAY vary by protocol. (L611.)
- **Scope/override rule (INVARIANT):** a genus/version code applies to following count codes at top level *until another genus/version code appears*, OR inside a special enclosing count code group. Only THREE universal enclosing count codes allow an embedded genus/version override. (L609.)
- **Override only fires in overrideable universal count codes.** "the parser MUST only treat the genus/version count code, especially as an override, when it appears as the first count code within the framed material of an overrideable universal count code. Otherwise, there MUST be no special override meaning." (Universal genus/version override, L816.) Inside a *list* (universal but non-overrideable), a genus/version code as first element has NO override semantics. (L818.)

---

## 9. Streaming, cold start, and interleaving (the elegant parse formula)

- **Cold-start problem:** after cold start a parser looks for framing info; ambiguity → confusion → forced re-cold-start (TCP: close/reopen; UDP: ack/nack). "Good cold start re-synchronization is essential to robust performant Stream processing." Goal: resync by skipping to next well-defined boundary, not flushing buffers. (§Cold start Stream parsing problem, L380–384.)
- **A CESR parser MUST support three interleaved non-CESR serializations: JSON, CBOR, MGPK.** (§Performant resynchronization, L388.)
- **Unique start-bits doctrine (BOM-analogue):** boundary start bits for interleaved text-CESR, binary-CESR, JSON, CBOR, MGPK "MUST be mutually distinct." (L390.) This gives a UTF-BOM-like ability to tell T vs B domain from the first tritet. (L390, L402.)
- **The 8 starting Tritets (3 bits) — Top-level Stream Starting Tritets table (L411–420):**
  - `0b000` Annotated 'T' domain (whitespace: LF/CR/tab all start `0b000`) (L404)
  - `0b001` CESR 'T' Count Code — char `-`
  - `0b010` CESR 'T' Op Code — char `_`
  - `0b011` JSON — `{` (0x7b)
  - `0b100` MGPK FixMap
  - `0b101` CBOR Map "Major Type 5"
  - `0b110` MGPK Map16/Map32
  - `0b111` CESR 'B' domain Count Code or Op Code
  - Rationale: JSON/CBOR/MGPK map objects consume tritets `011,100,101,110`; the free ones are `000,001,010,111`. Base64 `-`(0x2d, `001`) and `_`(0x5f, `010`) fit for T-domain; their binary forms (positions 62/63 → `0b111`) mark B-domain. (L392–404.)
- **INVARIANT:** "The starting tritet of any cold start (restart) MUST begin with one of eight cases." (L406.) "Each Stream MUST start (restart) with one of eight cases." (§Stream parsing rules, L427.)
- **The parse formula:** examine the first tritet of the first byte → determine which of 8. If Count Code, the rest of the code carries what's needed to parse the group. If JSON/CBOR/MGPK, "the mapping's first field MUST be a Version String" providing type+length for regex extraction. (L438.) "This provides an extremely compact and elegant Stream parsing formula." (L442.)
- **Interleaving rule (INVARIANT):** non-native (JSON/CBOR/MGPK) serializations may be interleaved with native CESR **only at the top level** of a stream. "This is NOT true for non-native serializations nested inside CESR groups." When nested, "a non-native CESR serializations MUST be encoded as a CESR primitive and then enclosed in a special count code for non-native messages." (§Interleaved non-CESR serializations, L374–376.)

---

## 10. Version String (interleaved non-CESR framing)

- **INVARIANT:** interleaved JSON/CBOR/MGPK MUST have a Version String as the first field, label `v` (lowercase). (§Version String field, L1123, L1125 at `main` `bad6edd84`, re-verified.) It's the regex target for serialization type + size.
- **v2 format: `PPPPMmmGggKKKKBBBB.`** — 19 chars, five parts: (L1131, re-verified; the part-by-part breakdown below was *not* re-read)
  - `PPPP` protocol (e.g. `KERI`, `ACDC`)
  - `Mmm` protocol major/minor version (base-64 numeric; `M`=major, `mm`=minor)
  - `Ggg` CESR genus-table version (base-64 numeric)
  - `KKKK` serialization kind: `JSON`|`CBOR`|`MGPK`|`CESR`
  - `BBBB` total serialization length in Base64 (inclusive)
  - `.` terminator (v2). Max size `64**4 = 2**24 = 16,777,216` chars; larger → chain via SAIDs. (L1156.)
- **"base 64 numerical notation" ≠ "string encoded in Base64":** a base-64 *number* where each digit is 0–63 (`A`=0, `_`=63), positionally weighted. (L1152.)
- **CESR-native field maps carry NO embedded version string.** They use `-G##`/`--G#####` count codes for map-ness + size; unique start bits mean no regex version string is needed. A native map has a *protocol version field* (protocol+version, not size/kind). In-memory it may inject a placeholder `v` with kind `CESR` so re-serialization knows to emit native CESR. "there is no normative indication that the in-memory object was deserialized from a CESR native field map." (L1154.)
- **v1 legacy format: `PPPPvvKKKKllllll_`** — 17 chars; `vv` two-char hex major/minor; `llllll` length in lowercase hex; `_` terminator. v2 implementations MUST support v1 to verify 1.XX events. (§Legacy Version 1.XX string field format, L1160 at `main` `bad6edd84`, header and format line re-verified; the parts breakdown through ~L1174 was not re-read.)
- The `.` terminator's purpose: let future versions change the version-string size while preserving regex extractability. (L1158.)

---

## 11. SAID — Self-Addressing Identifier (definition + doctrine)

- **Definition:** "A SAID (Self-Addressing Identifier) is a special type of content-addressable identifier based on an encoded cryptographic digest that is self-referential." (§Self-addressing identifier (SAID), L1178 at `main` `bad6edd84`, re-verified.) It is embedded *inside* the very serialization it identifies.
- **Why a special derivation is needed:** a naive content-address is a digest of the finished content, so it "must not be self-referential" — you can't put a digest inside the thing you're digesting without changing the digest. SAID solves this with a dummy-string derivation protocol. (L1190, L1192.)
- **Root-of-trust claim:** "The primary advantage of a content-addressable identifier is that it is cryptographically bound to the content...thus providing a secure root-of-trust for reasoning about that content. Any sufficiently strong cryptographic commitment to a content-addressable identifier is functionally equivalent to a cryptographic commitment to the content itself." (L1182, re-verified. The two sentences are 24 and 25 words respectively — quote one, not both.)
- **Security argument against non-bound self-referential IDs (anti-pattern):** an identifier that is self-referential but NOT cryptographically bound is "a security vulnerability" — "Anyone can place such an identifier inside some other serialization and claim that the other serialization is the correct serialization." SAID removes the two-identifier ambiguity by being both self-referential AND bound. (L1190, re-verified; this and the immutability claim below are now the same paragraph.)
- **Immutability:** "a SAID will verify if and only if its encompassing serialization has not been mutated, which makes the content immutable." Enables tamper-evident reasoning and reference-by-SAID instead of embedding. (L1190, re-verified.)
- **SAID MUST be a CESR primitive** with a prepended derivation code (crypto agility). (L1180, re-verified; L1192 not re-read.)
- **Verification protocol (INVARIANT sequence, §Generation and Verification Protocols, L1200–1206):**
  1. Copy the embedded SAID.
  2. Replace SAID field value with dummy `#` (ASCII 35/0x23) of same length.
  3. Compute digest of dummied serialization using the algorithm from the copied SAID's derivation code.
  4. CESR-encode the digest → same total length.
  5. Compare; identical → verified.
- **Worked examples:** fixed-field 76-char string → Blake3-256 SAID `ENI2bDYghiu1KYYkFrPofH8tJ5tNiNt8WrTIc4s_5IIH` (44 chars, first char `E`=Blake3-256) (L1210–1237); Python dict `{said,first,last,role}` → `EJymtAC4piy_HkHWRs4JSRv0sb53MZJr8BQ4SMixXIVJ` with `json.dumps(..., separators=(",",":"), ensure_ascii=False)` (L1262–1310); JSON Schema `$id` SAIDification → `EGU_SHY-8ywNBJOqPKHr4sXV9tOtOwpYzYOM63_zUCDW` (L1332–1382).
- **SAD = Self-Addressing Data:** "When a SAID is used for some field map data structure the enclosing data-structure is called self-addressing data (SAD)." (L1385.)

### 11a. Canonicalization / field ordering doctrine
- **Reproducibility requires fixed field ordering & sizing.** "The crucial consideration in SAID generation is reproducibility. This requires the ordering and sizing of fields in the serialization to be fixed." (L1246.)
- **KERI/ACDC uses INSERTION ORDER (field-creation order), NOT lexicographic ordering.** "The natural canonical ordering for such mappings is insertion order." Insertion order lets field presence/absence and priority carry meaning; lexicographic ordering "appears un-natural" and forces "oddly-labeled fields...merely to ensure that the lexicographic ordering matches a given logical ordering." (§Order-Preserving Data Structures, L1244 at `main` `bad6edd84` for the insertion-order sentence, re-verified; the "un-natural" and "oddly-labeled fields" fragments sit later in the section and were *not* re-read this pass.) This is a pointed rejection of JCS-style lexicographic canonicalization.
- Modern languages preserve insertion order natively (Python 3.6+ dict, Ruby 1.9+ Hash, JS ES6 Map / ES11 stringify) → "there is no need for any canonical serialization but natural insertion order." (L1256.)

---

## 12. SAD Path Signatures (transposable nested signatures)

- Extension to CESR for **transposable cryptographic signature attachments on SADs.** A signed SAD embedded in another SAD keeps integrity; the attachment's paths update by changing only the root path. (§Self-addressing Data (SAD) Path Signatures, L1390, L1396, L1400 at `main` `bad6edd84`, re-verified.)
- **Nested partial signatures:** sign any subset(s) of a SAD, up to the whole; grouped under one attachment via a new Count Code + a SAD Path. (§Nested Partial Signatures, L1396, re-verified.)
- **Motivation:** KERI events (`exn`, `rpy`, `exp`) carry embedded SADs; a normally CESR-signed SAD isn't embeddable in JSON/CBOR/MGPK maps, so transposable path-signatures solve it. (§Transposable Signature Attachments, L1400, re-verified.)
- **SAD Path Language (§SAD Path Language, L1402 heading / L1404–L1435 body at `main` `bad6edd84`; heading and opening paragraph re-verified, the detail below *not* re-read):** single reserved char `-` (dash) as path separator (like `/` in URLs), chosen because it's Base64-valid. Root path = `-`. Components are field labels OR integer indices (indices exploit static field ordering → works even when labels aren't Base64-safe). No wildcards. Root context is always a map. Error if a sub-path resolves to non-map/non-array. Chosen over JSONPtr/JSONPath for compactness — "Alternative syntaxes would need to be Base64 encoded...incurring the additional bandwidth cost." (L1504.)
- **CESR encoding:** SAD Paths use small variable-size codes `4A##`/`5A##`/`6A##` (0/1/2 lead bytes), reserved for Base64-only text values; up to 16,380 chars / 12,285 bytes. (L1443.)
- **Worked ACDC example** (Fig 1, L1449–1500) shows paths like `-a-personal` → `4AADA-a-personal`, `-5-3-name` → `6AADAAA-5-3-name`.

---

## 13. Post-Quantum Security (doctrine + pre-rotation link)

### 13a. The hash-firewall doctrine `[spec]`

Present verbatim on both branches at the same lines: §Post-Quantum Security, L1501–L1506 at `main` `bad6edd84` and at `v1.1` `e6ccca18a`. At these tips this section is the whole of what CESR says about post-quantum security.

- Definition: post-quantum / quantum-safe crypto maintains strength against quantum attackers, designed for a future when practical quantum computers exist. (L1502.)
- Hash-based PQ argument (Bernstein): "quantum computation provides no advantage over non-quantum techniques" for collision resistance of hashes. So hiding material behind a digest gives PQ security. (L1502.)
- Pre-rotation as PQ firewall: "Instead of a pre-rotation making a cryptographic pre-commitment to a public key, it makes a pre-commitment to a digest of that public key." (L1504.) A PQ attacker must first invert the digest (non-quantum) before inverting the key (quantum) — so "Pre-quantum cryptographic strength is, therefore, not weakened post-quantum. A surprise quantum capability may no longer be a vulnerability." (L1506.) 256-bit Blake2/Blake3/SHA3 keep 128-bit strength post-quantum. Hiding keys imposes NO extra storage burden (controller must reproduce private keys anyway).
- The firewall protects only keys not yet exposed. When the unexposed pre-rotated keys are hidden in a digest, "the associated private keys are protected from a post-quantum brute force inversion attack" (§Post-Quantum Security, L1504 @e6ccca18a). The spec's scope is the unexposed keys; it says nothing about the currently exposed signing key. The explicit statement of that limit ("protects the next key pair but does not protect the currently exposed one") is on neither branch; it is proposed in #185 (§13c).
- No PQ signature primitive on either branch. At `bad6edd84` and at `e6ccca18a` there is no FN-DSA, ML-DSA or SLH-DSA text anywhere in the repository tree (`git grep -i -E 'FN-DSA|ML-DSA|SLH-DSA'` returns nothing at either commit), and no `FIPS 20x` reference in `spec/spec-body.md`. The four-character `1` table ends at `1AAN`, with `1AAO`/`1AAP` in the variable-size group (L1012–L1015 @e6ccca18a).

### 13b. FN-DSA code assignments a reader will meet outside the spec

Three earlier FN-DSA allocations exist, and none is CESR text at any branch tip or in any open PR. The third, `65d5cfd` on `main`'s own history, was reverted within minutes and is described in §5.

1. One-character `b`, `c`, `d`, `e` plus `1AAQ`/`1AAR`, from `d35125e` ("simplify - only fixed-len sigs, no hash-of-pubkey primitives", Daniel Hardman, 2026-03-18), a commit of PR #165's branch that is reachable from no ref. The one-character table ends at `a` (blinding factor) on both branches.
2. The four-character allocation PR #165 merged into `v1.1` on 2026-08-25 (FN-DSA-512 key and signature at `1AAQ`/`1AAR`, FN-DSA-1024 and FN-DSA seeds at `2AAA`–`2AAD`), which #178 reverted on 2026-11-10. It remains readable in `v1.1`'s history at `65fd7518b`, and signify-ts `main` still frames it (§14b).

FN-DSA has no code in the open proposals either. #185 leaves it out because FIPS 206 is unpublished: "Codes for it are expected to be added once its parameters and encodings are final." (PR #185 spec-body.md > Code table entry policy, L789 @0e5530222.) The FN-DSA-specific rationale #165 carried (sub-MTU signatures, the variable-length side channel, NTRU versus Module-LWE diversity) is in no branch and no open PR.

A note on method that this section exists to keep: a pin that resolves is not a pin that is citable. Run `git branch -a --contains <sha>` on every pin before mining.

### 13c. The proposed post-quantum primitives subsection `[proposal]` (PR #185 head `0e5530222`, §Post-Quantum Cryptographic Primitives, L1545–L1557)

Neither branch has this subsection at `bad6edd84` or `e6ccca18a`. #165 put a three-scheme version (FN-DSA, ML-DSA, SLH-DSA) on `v1.1`; #178 reverted it. Open PR #185 re-proposes a two-scheme version without FN-DSA. Its argumentative shape matters as much as its codes: it opens by naming the limit of the hash firewall rather than by announcing codes.

- The firewall's limit, stated plainly. "Hiding pre-rotated keys behind digests, as described above, protects the next key pair but does not protect the currently exposed one." (PR #185 spec-body.md > Post-Quantum Cryptographic Primitives, L1547 @0e5530222.) If it lands, this is CESR conceding in its own text that pre-rotation alone is not a complete PQ answer. Today the concession is a contributor's proposal, not the specification's.
- The two mechanisms are stacked, not substituted. "The two mechanisms are complementary, not alternatives; pre-rotation continues to provide defense in depth for whichever signature scheme is in use." (L1547 @0e5530222.)
- Two schemes, FN-DSA deferred. Codes for "the NIST post-quantum signature schemes standardized so far: ML-DSA" and SLH-DSA (L1547 @0e5530222).
- Fixed-size signature codes, argued from framing. "every post-quantum signature code defined in this specification is a fixed-size code" (L1549 @0e5530222). "The code alone tells a parser how many bytes to consume and which verification routine to dispatch to" (L1549 @0e5530222), and a signature can occupy a fixed-size field in an enclosing verifiable data structure. This is §3's self-framing property defended by name. The variable-length and side-channel arguments in #165 were about FN-DSA's native encoding and do not appear in #185.
- ML-DSA versus SLH-DSA. ML-DSA is the more compact, "with signatures from 2,420 to 4,627 bytes in the parameter sets defined here" (L1551 @0e5530222). SLH-DSA rests only on its hash function, and its signatures run 7,856 to 29,792 bytes: "That makes it impractical for high-volume streams and appropriate mainly for long-lived, infrequently exercised keys." (L1551 @0e5530222.) The two "rest on unrelated security assumptions, so a weakness found in one does not imply a weakness in the other." (L1551 @0e5530222.)

### 13d. No code for "digest of a post-quantum public key" `[proposal]` (PR #185 head `0e5530222`, L1553)

The clearest statement anywhere in CESR's orbit of the separation between what a primitive is and what it is for, and directly relevant to how an AID over a large PQ key is meant to be built. The principle is Sam Smith's from the #165 review: "The CESR code defines the encoding not the usage semantics." (CESR spec GitHub > #165, comment of 2026-03-19, https://github.com/trustoverip/kswg-cesr-specification/pull/165#issuecomment-4087093269) [proposal]. The spec text that states it is proposed, not merged.

- The rule: "No code in this specification encodes a digest of a post-quantum public key as a distinct Primitive type." (PR #185 spec-body.md > Post-Quantum Cryptographic Primitives, L1553 @0e5530222.) Ordinary digest codes such as `E` apply, and "the context in which the Primitive appears determines whether that digest is a SAID, an AID, a hidden pre-rotation commitment" (L1553 @0e5530222), or a digest of a public key.
- Reason one, layering. Such a code "would mix the semantics of a Primitive's use with the semantics of its cryptographic algorithm" (L1553 @0e5530222). The derivation code names the algorithm; context names the role. Compare §5's crypto-agility doctrine, which is the `[spec]` form of the same separation.
- Reason two: such a code would not buy what it appears to buy. The compact identifier it would offer already exists as one "whose derivation is a digest of an inception event, rather than a digest of a key" (L1553 @0e5530222), which "is exactly as compact, requires no new code, and carries the key itself in an event that is already defined" (L1553 @0e5530222).

### 13e. Open items around post-quantum codes

- trustoverip/kswg-cesr-specification#171, "Indexed signature codes for post-quantum signature schemes", open. #185 carries it as a `::: issue` block (L1555–L1557 @0e5530222); #186 proposes to close it (§14c).
- #170, "Codes for SQIsign and other on-ramp signature candidates", closed 2026-09-03 without codes. #185 drops the `::: issue` link to it.
- #14, "[Post-quantum cryptographic operations]", the older placeholder, sits as a `::: issue` block in §Large Variable-length Raw-size Tables at L559–L560 on both branches (re-read at `e6ccca18a`).

### 13f. Bibliography

At `e6ccca18a` the normative bibliography ends at ref 24 (Blake3) on both branches; no FIPS entry exists. #185 proposes `FIPS203` (ref 25), `FIPS204` (ref 26) and `FIPS205` (ref 27), all NIST, August 2024 (PR #185 spec-body.md > Bibliography, L1585–L1589 @0e5530222). It proposes no `FIPS206` entry, consistent with deferring FN-DSA.

---

## 14. Key code-table entries (KERI/ACDC genus `-_AAACAA`, v2.00)

- **Genus/version codes `[spec]`:** `-_AAABAA` = KERI/ACDC v1.00; `-_AAACAA` = v2.00. (§KERI/ACDC protocol genus version table, L865–L866 at `main` `bad6edd84`, re-verified.) "Hopefully, there will never be a Version 3.00 because 2.00 was designed properly." (L874, re-verified.)
- **Universal count codes (all genera MUST have):** overrideable — `-A`/`--A` generic pipeline, `-B`/`--B` message+attachments, `-C`/`--C` attachments-only. Non-overrideable — `-D` datagram stream segment, `-E` ESSR wrapper signable, `-F` native fixed-field signable, `-G` native field-map signable, `-H` enclosed non-native message, `-I` generic field map mixed types, `-J` generic list mixed types. (L826–854.)
- **KERI/ACDC genus-specific count codes** (L909–L946; row inventory *not* re-read this pass, but the region was spot-checked at `main` `bad6edd84` and `-S#####` still sits at L926): `-K` indexed controller sig group, `-L` indexed witness sig group, `-M` nontransferable receipt couples (pre+sig), `-N` transferable receipt quadruples (pre+snu+dig+sig), `-O` first-seen replay couples (fnu+dt), `-P` pathed material group, `-Q` digest seal singles, `-R` Merkle tree root seal, `-S` issuer/delegator/transaction event seal source couple (snu+dig), `-T` anchoring event seal triple (pre+snu+dig), `-U` last event seal singles (aid+dig), `-V` backer registrar identifier seal couples (brid+dig), `-W` typed digest seal couples (type+dig), `-X` transferable indexed sig group, `-Y` transferable last indexed sig group, `-Z` ESSR/TSP payload, `-a`/`-b`/`-c` blinded state groups.
- **Primitive matter codes (1-char, L951–L985 at `main` `bad6edd84`):** `A` Ed25519 seed, `B` Ed25519 non-transferable prefix pubkey, `C` X25519 enc key, `D` Ed25519 verification key, `E` Blake3-256 digest, `F` Blake2b-256, `G` Blake2s-256, `H` SHA3-256, `I` SHA2-256, `J` secp256k1 seed, `K` Ed448 seed, `L` X448 public encryption key, `O` X25519 private decryption key/seed, `P` X25519 cipher of qb64 seed, `Q` secp256r1 seed. `M/N/R/S/T/U` = various fixed b2 numbers; `V/W` = Label1/Label2; `X/Y/Z` = Tag3/Tag7/Tag11 special values; **`a` blinding factor is the last entry in the table.**
  - `b`, `c`, `d` and `e` are unassigned on both branches: the one-character table ends at `a` on `main` `bad6edd84` (L985) and identically at `e6ccca18a`. Older drafts that assign them to FN-DSA come from `d35125e` (§13b). #185 would forbid any post-quantum code in the one-character table (§5a).
- 2-char (L986–L1005 at `main` `bad6edd84`): `0A` salt/seed/nonce/sn 128-bit, `0B` Ed25519 signature, `0C` secp256k1 sig, `0D` Blake3-512, `0E` Blake2b-512, `0F` SHA3-512, `0G` SHA2-512, `0H` long 4-byte number, `0I` secp256r1 signature, `0J`–`0O` tags, `0P`–`0S` gram heads. Table ends at `0S` on both branches; no PQ entries.
- 4-char fixed, `1` selector (L1000–L1015 at `e6ccca18a`, identical on `main`): `1AAA`–`1AAN` are the existing entries (secp256k1 and Ed448 keys/sigs, Tag4, DateTime, X25519 salt cipher, secp256r1 keys, Null, No, Yes, Tag8). `1AAO` and `1AAP` are consumed by the Variable Raw Size Codes group (escape code; empty value). `1AAQ` onward is unassigned on both branches, and the `2` and `3` fixed tables hold no entries at all.

### 14a. Proposed post-quantum code-table entries `[proposal]` (PR #185 head `0e5530222`, §Master code table for genus/version `-_AAACAA`, L1021–L1049)

These rows are on no branch. #185 proposes 27 codes for ML-DSA and SLH-DSA; FN-DSA has none. The last figure is total qb64 length in characters. Table assignment follows raw size mod 3 per §5a, which is why a single algorithm's key, signature and seed usually land in different tables. #185 numbers them contiguously from the first free entry in each table, so its numbers differ from the reverted #165 allocation; the PR body states that `1AAQ` was kept for the ML-DSA-65 signature because TSP 1.0 already uses it (below).

- Selector `1`, 0 lead bytes (L1021–L1032 @0e5530222): `1AAQ` ML-DSA-65 signature (4416), `1AAR` ML-DSA-87 public verification key (3460), `1AAS`/`1AAT` seeds of SLH-DSA-SHA2-128s / SHAKE-128s (68), `1AAU` SLH-DSA-SHA2-192s public key (68), `1AAV` SLH-DSA-SHA2-192s signature (21636), `1AAW` seed of SLH-DSA-SHA2-192s (100), `1AAX`/`1AAY`/`1AAZ` the same three for SHAKE-192s, `1AAa`/`1AAb` seeds of SLH-DSA-SHA2-256s / SHAKE-256s (132).
- Selector `2`, 1 lead byte (L1034–L1044 @0e5530222): `2AAA` ML-DSA-44 signature (3232), `2AAB` seed of ML-DSA-44 (48), `2AAC` ML-DSA-65 public key (2608), `2AAD`/`2AAE` seeds of ML-DSA-65 / ML-DSA-87 (48), `2AAF`/`2AAG` SLH-DSA-SHA2-128s public key (48) and signature (10480), `2AAH`/`2AAI` the same for SHAKE-128s, `2AAJ`/`2AAK` SLH-DSA-SHA2-256s / SHAKE-256s signatures (39728).
- Selector `3`, 2 lead bytes (L1046–L1049 @0e5530222): `3AAA` ML-DSA-44 public key (1756), `3AAB` ML-DSA-87 signature (6176), `3AAC`/`3AAD` SLH-DSA-SHA2-256s / SHAKE-256s public keys (92). These would be the first entries in the `2` and `3` fixed tables for any algorithm.

### 14b. The same code points mean different things in three places `[code]` `[spec]` `[proposal]`

A reader will meet three incompatible assignments for the four-character PQ range, and the conflict is concrete at `1AAQ`.

- [code] signify-ts `main` at `22581dd19` frames the reverted #165 allocation, all 33 rows, under a comment that says "CESR 1.1 post-quantum codes" (signify-ts src/keri/core/matter.ts, Matter.Sizes, L168 @22581dd19), for example `'1AAQ': new Sizage(4, 0, 1200, 0), // FN-DSA-512 public verification key, 897 B` (L173 @22581dd19). The text that comment cites is not on `v1.1` at `e6ccca18a`.
- [spec] TSP 1.0 encodes its ML-DSA-65 signature as `1AAQ`: "It is identified by the CESR code `1AAQ`, followed by the 3309-byte signature in binary." (TSP spec > ML-DSA-65 Signature, L1401 @ccda6b331.) It calls the code provisional: "The code point 1AAQ is provisional." (L1404 @ccda6b331.)
- [proposal] #185 assigns `1AAQ` to the ML-DSA-65 signature (4416 characters), agreeing with TSP and disagreeing with signify-ts.

So a signify-ts `Matter` reading a TSP ML-DSA-65 signature would take 1,200 characters where 4,416 belong, and misframe the rest of the stream. Inferred from the two size tables, not run. keripy defines none of these codes (below), so it rejects all three as unknown rather than misframing.

- [code] keripy at `740cef879` has no post-quantum code: `git grep -i -E 'ML_DSA|MLDSA|FN_DSA|FNDSA|SLH|falcon|dilithium' 740cef879 -- src/keri` finds only the `falcon` web framework, and `git grep -E '1AAQ|1AAR|2AAA|3AAA'` finds nothing in `src/keri`.

### 14c. Indexed signature codes: none for post-quantum on either branch, proposed in #186

The indexed code table at `e6ccca18a` (§Indexed code table for genus/version `--AAACAA`, L1066–L1087, read in full; identical on `main`) contains only `A#`/`B#` Ed25519, `C#`/`D#` secp256k1, `0A##`/`0B##` Ed448, and the big forms `2A####`–`2D####`, `3A######`/`3B######`. No post-quantum indexed signature code exists, and none for secp256r1 either (§Open questions, #179). The consequence is concrete: KERI's indexed groups — `-K` controller signatures, `-L` witness signatures, `-X`/`-Y` transferable indexed groups — have no code for an ML-DSA or SLH-DSA signature, so a post-quantum key cannot sign a KERI event as a controller or witness through the normal path. This holds for every PQ code proposal, since #185 adds no indexed codes.

[proposal] #186, stacked on #185, would close #171. It adds two indexed schemes, selectors `8` and `9`, eight-character codes with three-character index and ondex and one or two lead bytes, so that with `3` every residue mod 3 is covered (PR #186 spec-body.md > Indexed codes, L692, L705–L706 @63ca9ff4c). "Post-quantum indexed signature codes MUST use these three eight-character schemes and MUST NOT use the two-, four-, or six-character schemes." (L692 @63ca9ff4c.) It defines 18 codes, a dual and a current-only code per ML-DSA and SLH-DSA parameter set: `3C######`–`3H######`, `8A######`–`8J######`, `9A######`/`9B######` (L1129–L1148 @63ca9ff4c). Its stated aim is "so that a post-quantum key can sign through the same path as any other key." (L1579 @63ca9ff4c.)

- Worked nested-group example (§Examples, L1109–1126): `-XBf` TransIndexedSigGroups (Bf quadlets) → AID + sn + SAID + `-KBC` ControllerIdxSigs → indexed sigs `A#`. Shows recursive count-code composition.

---

## 15. Anti-patterns / outsider-tells the spec explicitly corrects

- **Don't reach for naive Base64 with `=` padding.** It gives only "one-way composability" — separable but NOT losslessly round-trippable en masse; CESR forbids `=` entirely. (L93, L139, L252.)
- **Don't assume content-addressable IDs can't be self-referential.** SAID's whole point is a bound *and* embedded identifier; the "naive" view (ID must live outside the content) is precisely what SAID's dummy-derivation transcends. (L1190–1196.)
- **Don't use a self-referential identifier that isn't cryptographically bound** (the W3C-VC / plain-`id` failure mode) — "a security vulnerability" allowing content substitution. (L1194.)
- **Don't use lexicographic canonicalization (JCS-style).** KERI/ACDC canonicalization is *insertion order*; lexicographic ordering is called "un-natural" and criticized for forcing artificial field names. (L1250–1256.)
- **Don't nest raw JSON/CBOR/MGPK inside CESR count-code groups.** Interleaving is a *top-level-only* privilege; nested non-native must be wrapped as a CESR primitive in a special count code. (L374–376.)
- **Don't treat "more crypto strength" as better.** Over-provisioning strength "just wastes computation and bandwidth"; 128 bits is the target floor. Weak suites are excluded from compact tables. (L446, L782.)
- **Don't count primitives — count quadlets/triplets.** A recurring correction: count codes measure 24-bit units, never primitive counts, so they're pipeline-able without parsing contents. (L581, L591.)
- **Blockchain/global-ordering NOT required for immutability** — SAID gives tamper-evident content-addressing and immutability with no ledger/consensus (implicit throughout §SAID). CESR is a streaming format, not a chain.

---

## 16. Notable exact short quotes (<=25 words, with citation)

### 16a. `[spec]` — all re-verified verbatim at `main` `bad6edd84`, line hints current

- "CESR is a dual text-binary encoding format that has the unique property of text-binary concatenation composability." — §Self-addressing Data (SAD) Path Signatures, L1390.
- "All compliant encoded Primitives MUST be Composable. All compliant encoded Primitives MUST be self-framing." — §Composability, L5.
- "all Primitives MUST be aligned on 24-bit boundaries to satisfy the Composability property." — §Conversions, L198.
- "all CESR primitives MUST employ mid-padding as defined." — §Code characters and lead bytes, L234.
- "The type portion of all compliant prepended Framing Codes MUST be stable in the Text domain." — §Stable Framing Codes, L202.
- "the value portion of any primitive MUST be right aligned." — §Stable value encoding, L216.
- "the count value MUST be invariant in either Domain and MUST be the number of Quadlets in the 'T' domain" — §Count Code tables, L581. (Full sentence continues "and the number of Triplets in the 'B' domain" and runs 31 words; the clause above is 20.)
- "New implementations with the new codes can accept streams from old implementations, but old ones will break if they receive the new ones." — §Protocol genus/version codes, L618.
- "The CESR derivation code enables cryptographic digest algorithm agility in systems that use SAIDs as content addresses." — §Self-addressing identifier (SAID), L1180. (The source renders "agility" as the glossary reference `[[ref: agility]]`.)
- "a SAID will verify if and only if its encompassing serialization has not been mutated, which makes the content immutable." — §Self-addressing identifier (SAID), L1190.
- "A SAID (Self-Addressing Identifier) is a special type of content-addressable identifier based on an encoded cryptographic digest that is self-referential." — §Self-addressing identifier (SAID), L1178.
- "The natural canonical ordering for such mappings is insertion order or sometimes called field creation order." — §Order-Preserving Data Structures, L1244.
- "Non-CESR serializations, namely, JSON, CBOR, and MGPK when interleaved in a CESR Stream MUST have a Version String as their first field" — §Version String field, L1125.
- "to clarify, the first character of any Primitive MUST be either a selector or a 1-character code type." — §Code table selectors, L484. (Sentence begins "To clarify".)
- "A minor change occurs when a code is added to a table; this only breaks backward compatibility when a new sender sends to an old receiver" is 26 words, one over — quote instead "A minor change occurs when a code is added to a table" — §Protocol genus/version codes, L622.
- "A Major change occurs when a code's meaning changes. When a Major change occurs, the Major version number MUST be incremented." — §Protocol genus/version codes, L620.
- "the parser MUST only treat the genus/version count code, especially as an override, when it appears as the first count code within the framed material" — §Universal Code table genus/version codes that allow genus/version override, L816.
- "Each Stream MUST start (restart) with one of eight cases." — §Stream parsing rules, L427.
- "The 'B' domain's purpose is merely to provide convenient compactness at scale." — §Stable Framing Codes, L202.
- "there is minimally sufficient cryptographic strength and more cryptographic strength just wastes computation and bandwidth." — §Compact fixed-size codes, L446.

### 16b. `[spec-next]`

None. At `v1.1` `e6ccca18a`, `spec/spec-body.md` is identical to `main` `bad6edd84`, so no sentence is on the forward branch alone.

### 16c. `[proposal]` — PR #185 head `0e5530222` and PR #186 head `63ca9ff4c`, on no branch

- "Post-quantum codes MUST therefore be placed in the four-character fixed tables given by the `1`, `2`, and `3` selectors" (PR #185 spec-body.md > Code table entry policy, L785 @0e5530222). Continues "and MUST NOT consume entries in the one- or two-character tables" (L785 @0e5530222).
- "Which of the three four-character fixed tables a given Primitive occupies is not a matter of choice." (L787 @0e5530222.)
- "The one- and two-character code tables are a scarce resource." (L785 @0e5530222.)
- "Admitting every variant of an algorithm invites the use of variants that have received little implementation scrutiny" (L791 @0e5530222).
- "ML-KEM is a key-encapsulation mechanism rather than a signature scheme; codes for it are not defined here and are left to a later version." (L789 @0e5530222.)
- "Hiding pre-rotated keys behind digests, as described above, protects the next key pair but does not protect the currently exposed one." (PR #185 spec-body.md > Post-Quantum Cryptographic Primitives, L1547 @0e5530222.)
- "The two mechanisms are complementary, not alternatives; pre-rotation continues to provide defense in depth for whichever signature scheme is in use." (L1547 @0e5530222.)
- "No code in this specification encodes a digest of a post-quantum public key as a distinct Primitive type." (L1553 @0e5530222.)
- "would mix the semantics of a Primitive's use with the semantics of its cryptographic algorithm" (L1553 @0e5530222).
- "Post-quantum indexed signature codes MUST use these three eight-character schemes and MUST NOT use the two-, four-, or six-character schemes." (PR #186 spec-body.md > Indexed codes, L692 @63ca9ff4c.)

---

## Gaps / not covered
- This is the **CESR encoding spec only.** It defines the wire/encoding contract but is largely silent on KERI's higher-level *security posture* narrative (survivability-not-invulnerability, duplicity-evidence, witness/watcher/juror/judge roles, zero-trust/malicious-controller stance, local/observer-dependent validity, EGF/IPEX). Those live in the KERI and ACDC specs, not here. Pre-rotation appears ONLY through the PQ-firewall lens (§13), not as a full key-management doctrine.
- No definitions here of AID, KEL/KERL, TEL, witness/backer, watcher, controller-as-root-of-trust as *concepts* — CESR references them only as code-table entry semantics (receipt couples, seals, indexed sigs).
- Op Code table is explicitly **TBD/reserved** (`_` selector, L628, L948) — a whole virtual-machine/stream-processing capability is gestured at but unspecified.
- Large-variable and many context tables are enumerated by structure but not exhaustively populated. No post-quantum algorithm code is on either branch at `bad6edd84` / `e6ccca18a`; ML-DSA and SLH-DSA codes are proposed in #185 and #186, FN-DSA has no proposal, and ML-KEM is deferred even in the proposal (§14a).
- The `::: issue` marker at L559–L560 flags post-quantum operations as an open GitHub issue (#14) — indicates this area is still in flux. Present and unchanged on both branches, re-read at `e6ccca18a`.
- Minor internal inconsistencies noticed (not doctrinal), both present at `main` `bad6edd84`: `6A` table text says "Only raw binaries with a pad size of 0 are encoded with this table" while the same paragraph ends "All are raw binary Primitives with a pad size of 2 that each includes 2 lead bytes" (L553); the `-S#####` large count code appears to be missing a leading `-` (L926). Open PR #184 ("Fix errata in the code tables", Robert Mitwicki, 2026-10-21) proposes fixing both, along with the indexed scheme table's selector `3` code size (6, against its own eight-character format) and the indexed code table heading's genus form.

## Negative results — things looked for and NOT found, at the named commits

Recorded because a reader is entitled to know the difference between "we did not check" and "we checked and it is not there."

- No post-quantum code of any kind on either branch. `git grep -i -E 'FN-DSA|ML-DSA|SLH-DSA'` over the whole tree returns nothing at `main` `bad6edd84` and nothing at `v1.1` `e6ccca18a`; at `e6ccca18a` `FIPS ?20` and "next key pair" also return nothing. "Falcon" occurs once on each branch, at L783, in the entry-policy paragraph, as "among the leading candidates". The fixed four-character `1` table ends at `1AAN`, with `1AAO`/`1AAP` used by the variable-size group; the `2` and `3` fixed tables are empty; the one-character table ends at `a`; the two-character table ends at `0S`.
- No `spec/` difference between the branches. `git diff bad6edd84 e6ccca18a -- spec/` is empty.
- No `ML-KEM` code on either branch or in any open proposal. #185 defers it explicitly: "ML-KEM is a key-encapsulation mechanism rather than a signature scheme; codes for it are not defined here and are left to a later version." (PR #185 spec-body.md > Code table entry policy, L789 @0e5530222.) Every proposed PQ code is a signature, public verification key, or private-key seed. Any chapter claiming CESR has PQ encryption support is wrong.
- No post-quantum or secp256r1 indexed signature code on either branch. The full §Indexed code table was read at `e6ccca18a` (L1066–L1087); the spec text is identical on `main`. See §14c.
- No `b`, `c`, `d` or `e` entry in the one-character matter code table on either branch. See §14.
- No SQIsign code on either branch or in any open PR. Issue #170 is closed without codes.
- No post-quantum code in keripy. At `740cef879`, `git grep -i -E 'ML_DSA|MLDSA|FN_DSA|FNDSA|SLH|falcon|dilithium' -- src/keri` finds only the `falcon` web framework, and `git grep -E '1AAQ|1AAR|2AAA|3AAA' -- src/keri` finds nothing.
- No new section on `main` relative to what this note already covered. The full heading list at `bad6edd84` was read on 2026-09-15 and matches the note's §1–§15 structure.

## Line-hint offsets — `d35125e`-era hints vs `main` `bad6edd84`

For the sections not re-read, use these observed offsets as a starting guess, then confirm by searching the quoted text rather than by trusting the number. Because `spec/spec-body.md` is identical at `bad6edd84` and `e6ccca18a`, every `bad6edd84` line hint holds for `v1.1` as well.

- Everything up to and including §Master code table's one-character rows (roughly L1–L985): **offset 0** at every point checked (L5, L87, L198, L202, L216, L232, L234, L240, L374, L427, L438, L446, L484, L553, L559, L581, L591, L609, L611, L615, L618, L620, L622, L812, L816, L818, L865, L874, L926 all unmoved). The one exception is §Code table entry policy, which moved from L782 to **L783** (+1).
- §Version String field onward: about **−6** (L1131→L1123, L1135→L1125, L1137→L1131, L1164→L1160).
- §SAID and §Order-Preserving: about **−6** (L1184→L1178, L1186→L1180, L1188→L1182, L1250→L1244). The two SAID-discussion hints L1194 and L1196 both now resolve into a single paragraph at **L1190**.
- §SAD Path Signatures onward: about **−6** (L1396→L1390, L1402→L1396, L1406→L1400, L1408→L1404).
- §Post-Quantum Security: −6 (L1508→L1502, L1510→L1504, L1512→L1506).
- PR #185 at `0e5530222` against `e6ccca18a`: offset 0 through the §Code table entry policy heading (L781), +8 from there through the master table (`1AAN` L1012→L1020), +37 after its PQ rows (§Post-Quantum Security L1501→L1538).

## Open questions and unresolved tensions

1. Will PQ codes return to `v1.1`, and through what review? #178 (Kor Dwarshuis, approved and merged by Philip Feairheller 2026-11-10) reverted #165 with the body "Reverts trustoverip/kswg-cesr-specification#165" and no stated reason. The reason is on record only as status: issue #177, "PR's on CESR that should not have been accepted / merged", lists #165 as merged by Kor Dwarshuis on 2026-08-25, and Daniel Hardman confirmed it: "yes, correct" (CESR spec GitHub > #177, comment of 2026-09-21). #165's only reviews are two of state COMMENTED, none APPROVED. The re-proposal's author describes the revert as made "because the final version of #165 was merged before anyone had reviewed it" (CESR spec GitHub > #185, PR body, 2026-11-11). #177 is still open; on 2026-12-01 Henk van Cann asked "under which criteria can this issue be closed, what's the goal?". #176 (branch protection, open) is related governance context and says nothing about #165. Until #185/#186 merge, every PQ code is `[proposal]`; this is the single most likely place for a future refresh to over-claim.
2. Even if #185 lands, `v1.1` is not `main`. The branches are divergent histories. Nothing read states an intent or timetable to merge `v1.1` into `main`. A commenter on #185 (zda, 2026-12-03, not a member) asks when PQ codes could be used in a KEL; nobody has answered.
3. Why is the entry-policy paragraph older than reality? On both branches it still says NIST "soon will approve" post-quantum standards that were finalized in August 2024, and names Falcon as a candidate (L783). #185 would replace it; nothing else proposes to.
4. The `f`-variant exclusion is an argument, not a measurement. #185 L791 rejects the SLH-DSA fast-signing variants because signatures are "transmitted and archived far more often than they are generated" (L791 @0e5530222). That is plausible for KERI's event stream and much less obviously true for a high-frequency signer with constrained CPU. Repeat it as the proposal's reasoning, not as an established fact about deployments.
5. What does a PQ-keyed AID look like end to end? #185 says a compact identifier over a large key is an inception-event digest rather than a key digest (§13d); its PR body adds "an effectively non-transferable AID". A basic non-transferable prefix is the key itself, so an ML-DSA-65 key (2,608 characters under #185's `2AAC`) would be the whole AID. Neither branch nor the PR works this case. Flagged for the KERI-spec and keripy notes.
6. The `1AAQ` collision (§14b). signify-ts `main` frames `1AAQ` as an FN-DSA-512 key (1,200 characters), TSP 1.0 uses it provisionally as an ML-DSA-65 signature (4,416), and #185 agrees with TSP. signify-ts's rows cite a table that is no longer on `v1.1`. Daniel may want to raise removing or renumbering signify-ts's rows himself.
7. #187: ECDSA hash, encoding and canonical S are unspecified (opened 2026-11-12 by Daniel Hardman, open, no comments). The master table gives secp256r1 and secp256k1 codes and sizes, but per the issue the spec does not name the hashed input or the r/s byte layout, and "doesn't say whether a signature with a high S is valid" (CESR spec GitHub > #187, issue body, https://github.com/trustoverip/kswg-cesr-specification/issues/187) [proposal]. The issue reports that keripy accepts high-S signatures and keri-oxidized rejects them, so a secp256r1 witness under keripy would have about half its receipts rejected by keri-oxidized, and that accepting both forms makes the signatures malleable. Those implementation claims were not checked in this pass. Proposal in the issue: SHA-256, r‖s big-endian, low S mandatory.
8. #179: no indexed secp256r1 (P-256) signature codes (Robert Mitwicki, 2026-10-21, open). The indexed table has none (confirmed at `e6ccca18a`, §14c), so a P-256 key cannot sign in a `-K##` or `-L##` group per the spec. Implementations diverge: keripy uses `E#`/`F#`/`2E####`/`2F####` (keripy core/indexing.py, IndexerCodex, L49–L58 @740cef879, e.g. `ECDSA_256r1_Sig: str = "E"  # ECDSA secp256r1 sig appears same in both lists if any.`), while the issue reports cesrox uses `Q#`/`R#`/`2Q####`/`2R####` [practice, cesrox not read]. A commenter reports cesride and signify-ts also use `E#`/`F#` (not checked here). Adopting either set is a code addition under §5's minor-change rule; adopting cesrox's would leave keripy-signed P-256 events unreadable to a conforming parser.
9. `d35125e` is reachable from no ref. It is still readable as an unreferenced object in `/home/daniel/code/wot/kswg-cesr-specification` (`git branch -a --contains d35125e61` is empty) and will disappear on a `git gc` that prunes it. The two phrases it shares with `65d5cfd` stay readable in `main`'s history through that commit (§5 above). This note preserves the claims about it (§13b), not the file.
