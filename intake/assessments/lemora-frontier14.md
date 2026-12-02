# Lemora — fourteen-leaf protection classification

**Disposition:** Deferred pending upstream publication-readiness work.  
**Candidate:** `lemora-problems-wolfram-s-combinator-paper-frontier14-protection`  
**Preferred revision:** `423f72506616a8fc3cff4de99e2c99d69003ce14`

## Manuscript

[A certificate-based classification of single-origin protection at fourteen leaves in pure S combinatory logic](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/paper/frontier14-protection.tex), dated December 1, 2026 UTC. The byline currently reads “Lemora research draft.” [Tracked PDF](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/paper/frontier14-protection.pdf) exists; matching build evidence, PDF bytes and rendering have not been independently checked here.

## Scope and arithmetic checks

The claim concerns single-origin inert markings of nonnormalizing erasures at exactly fourteen initial leaves, not all fourteen-leaf marked terms or computational universality. The manuscript reports 742,900 closed binary trees, of which 477,885 have nonnormalizing erasures. The reported marked stratum is 6,690,390; 6,317,434 exposed and 372,956 protected, with zero residual cases. Arithmetic checked: Catalan C13 = 742900; 14 × 477885 = 6690390; 372773 + 183 = 372956; 6317434 + 372956 = 6690390. The ten residual-stage increments 86+13+19+24+15+2+5+7+7+5 = 183. These are consistency checks, not an independent enumeration.

The source distinguishes Rust census, generic Lean soundness and concrete residual theorems. The argument for backward transport uses confluence and persistence of unsafety; it is coherent at the stated level, but theorem-level semantics, normalization algebra and all concrete witnesses have not been independently replayed. No novelty or priority assertion is warranted.

## Admission assessment

| Gate | Finding |
|---|---|
| Identity and scope | Title, date, bounded claim and source pin identified; final personal authorship not confirmed |
| Proof and computation | Arithmetic consistent; full proof-level review and clean-checkout replay outstanding |
| Formal evidence | [Crosswalk audit](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/kernel-batches/local-shards/FRONTIER14_INPUT_CROSSWALK_AUDIT.json) reports 183 distinct verified protection targets, explicitly says remote CI not run; [Foundation.lean](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/Foundation.lean) contains the three named generic declarations. Existence and audit readback are not kernel replay |
| Literature | Six bibliography entries present; statement-level comparison and bibliographic accuracy not checked; manuscript explicitly disclaims novelty |
| AI disclosure | Manuscript says disclosure requires owner review; explicit final disclosure needed |
| Rights | [MIT license](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/LICENSE) covers software and associated documentation, subject to notice; paper-specific rights and contributor attribution still require confirmation |
| PDF integrity | Tracked counterpart exists; source/build correspondence, SHA-256, visual QA and final bibliography not verified |
| Author approval | Pending; batch with other candidates |

## Next action

[Proposed commission](../../commissions/lemora-frontier14-publication.md) routes the missing deliverables upstream. Do not reopen the mathematical frontier or undertake a new proof search in this archive. No PDF admitted. Continue assessing other manuscripts independently.
