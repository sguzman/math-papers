# Future manuscript reserve — 2026-12-04

**Status: parked; prospective only.** The original publication campaign is complete (41 live-verified papers: 24 Zetral, 16 Lemora, 1 IntegraX). This is an evidence-backed closing inventory, not a new publication campaign, proof audit, novelty assessment, or authorization to run experiments or commission new research. No existing public catalogue or candidate dispositions are changed. Negative results are welcome when their hypotheses, evidence, and limits support a useful manuscript.

## Ranked opportunities

| ID | Project | Provisional working title | Type | Priority / readiness |
|---|---|---|---|---|
| R01 | Zetral | Strong-dual synthesis and quantitative profiles for theta-null zero jets | Restricted theorem / methods | High; consolidate existing derivations |
| R02 | Zetral | A non-L² Sonine obstruction in a candidate dilation-operator construction | Exact obstruction / conditional extension | High; consolidate existing derivations |
| R03 | IntegraX | Hierarchical arithmetic compression of enwik9: factor reuse, search costs and serialized archive bounds | Bounded negative computational result | High; existing prospectus; freeze verified cohort |
| R04 | Collatz | Grammar compression of Collatz parity words: counterexamples and a first-rule cost barrier | Bounded negative result / exact lemmas | High; completed C03 evidence |
| R05 | Lemora | Archived tower increments and pure-S dispatch macros | Formal restricted results / bounded failure | Medium; draft exists; active upstream work |
| R06 | Collatz | Finite-word admissibility and historical parity-axiom failures in Collatz dynamics | Expository reconstruction / counterexamples | Medium; combine with R04 unless distinct contribution emerges |
| R07 | Zetral | Arithmetic certification methods (P16) | Methods / gated | Deferred; existing prospective record |

These are five newly identified manuscript families and two previously registered prospects, not seven promised publications. R06 may merge into R04, and R07 remains gated. No result has been independently proved or replayed by this inventory.

## R01 — theta-null synthesis and profiles

- Baseline: Zetral fb90958c11cb50605d7df77a865f9ff3dfd4c89b.
- Evidence: [HP-03.62.189](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/operators/HP03-62-tempered-null-strong-synthesis.md), [HP-03.62.194](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/operators/HP03-62-complex-polynomial-zero-jet-profile.md), [state](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/STATE.md).
- Source reports strong-dual approximation of tempered theta-null distributions by finite real-zero jets via frequency cutoffs, without RH. For bounded-order complex zero-jet series with polynomially bounded coefficients, it derives a weighted step profile O(b^(-1/4)(1+log(2/b))^(J+1)) and vanishing expanding-window residuals for each fixed 0<kappa<1. The earlier RH-conditional profile is subsumed in the broader discussion, not a separate paper.
- Future author task: collect definitions of the LF test space, strong topology, cutoff and coefficient-control dependencies; reproduce the proof boundaries and check classical spectral synthesis overlap. Compare with published Zetral P02/P05/P06A and other related papers before admission.
- Boundary: no representation theorem for all non-tempered nulls, no general predual synthesis, no operator correspondence or RH. Source is a manual derivation, not Lean or independent review.

## R02 — Sonine regularity obstruction

- Baseline: same Zetral snapshot.
- Evidence: [HP-95.155](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/operators/HP95-155-burnol-sonine-hypothesis-audit.md), [HP-95.157](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/operators/HP95-157-conditional-polynomial-Hardy-quotient.md), [state](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/STATE.md).
- Source derives non-L² regularity of the endpoint-cleared cosine-even Sonine distribution under the recorded operator/domain identities, thereby ruling out direct application of Burnol's L² Sonine-function theorems. The polynomial-Hardy extension and the conditional quotient bound (type at most log(1/a), assuming full divisor inclusion for 0<a<1) provide a coherent sequel within the same paper. Symmetric nonconstant factors show that the type/center constraints alone cannot contradict the divisor condition.
- Future author task: collect HP-95.12/.136/.139/.151–157 dependencies, audit domains, scales, and Burnol attribution; compare with the published domain-obstruction and spectral papers.
- Boundary: not a universal obstruction to Sonine methods; no divisor inclusion, spectral correspondence or RH. No fresh proof validation.

## R03 — hierarchical arithmetic compression

- Baseline: IntegraX e26a2799a7e90689c9c5997bb8022a866511c19b.
- Evidence: [C20 campaign](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-20.md), [E0155 exact archive pricing](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/experiments/records/E0155.json), [E0156](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/experiments/records/E0156.json), [state](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/STATE.md).
- Existing forthcoming record: integrax-arithmetic-description-length. Retain that identity; this is an updated scope suggestion, not a duplicate commission. Distinct from the published bounded exponential approximation study.
- The recorded census includes 379,135,343 candidate nodes. E0155 exhaustively prices all 64 subsets of six candidate factorized roots, selects zero, and reports exact standalone decode of a 1,000,000,024-byte archive for the 1,000,000,000-byte corpus (+24 bytes; decoder source separately charged). E0156 reports matched flat/tree snapshots and an 8.27x slower tree search on its cohort; its 1,490,631,014-byte cumulative JSON inventory is research side information, not a compressed archive.
- Future author task: freeze a verified experiment cutoff, reconcile lexical census conventions, exact congruence conditions for child-factor reuse, cohort selection, overlapping residual savings, serialized costs, and matched controls. E0157 is incomplete at the pinned snapshot and must not be treated as accepted evidence. Preserve corpus and competition-license restrictions; distinguish owner manuscript rights from data/software licenses.
- Boundary: no universal incompressibility theorem, no measured winning corpus codec, no contest claim. Report bounded negative evidence, including successful factor reuse that does not yield net savings.

## R04 — Collatz grammar compression

- Baseline: Collatz Research 83f84a15fb6debe249837d8efcae10697a820f5c.
- Evidence: [C03 result](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C03/RESULT.md), [historical comparisons](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C03/03A-results.md), [learned comparisons](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C03/03B-results.md), [C02 substrate](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C02/RESULT.md).
- C03 reports six non-short counterexamples to a reconstructed compressed suffix hypothesis (5,16,21,64,2006,2007), with the original exact Out[55] unresolved. A/B gave an estimated 8.60% held-out bit reduction but increased training cost. The empty learned dictionary is explained by a fixed-width first-rule cost barrier: replacing disjoint raw binary pairs with a third symbol requires two bits/token, so payload cannot decrease and positive dictionary cost forces loss. Affine descent and compression gain are separate objectives.
- Future author task: present exact word conventions, historical provenance, counterexamples, the objective-specific barrier and arithmetic macro composition; reconcile estimated payload versus actual complete encoded bytes. Use C02 as reproducibility support rather than a standalone novelty claim (102,718 matched paired records reported, with cache savings in physical transitions rather than measured speed).
- Boundary: falsification is of the reconstructed hypothesis, not an unavailable original notebook output. No universal grammar-learning impossibility, independence of shared tails, or Collatz proof. No new computation authorized.

## R05 — pure-S archived dispatch

- Baseline: Lemora research/frontier14-proof-resume; inspected draft checkpoint 4f1f12268c025c484eeaf3f8878de754626a9283. Branch head at inspection 9b84951207d35b4851daaf5ebae7009973851715.
- Evidence: [two-page source](https://github.com/sguzman/lemora/blob/4f1f12268c025c484eeaf3f8878de754626a9283/problems/wolfram-s-combinator/paper/b06-archive-dispatch.tex), [tracked PDF](https://github.com/sguzman/lemora/blob/4f1f12268c025c484eeaf3f8878de754626a9283/problems/wolfram-s-combinator/paper/b06-archive-dispatch.pdf), [B06 evidence](https://github.com/sguzman/lemora/blob/4f1f12268c025c484eeaf3f8878de754626a9283/problems/wolfram-s-combinator/B06_ARCHIVE_DISPATCH.md), [checkpoint state](https://github.com/sguzman/lemora/blob/4f1f12268c025c484eeaf3f8878de754626a9283/STATE.md).
- Draft reports formalized archived adjacent-value tower increment, selected-LO dispatch and suffix-preserving relays, unary countdown, and exact restricted frame re-entry obstruction. Its bounded 16-input dispatcher closure probe finds no return to the tested spine within 64 further strict-LO steps. The 3,405-control tree probe reports a 15-address common prefix and a first observed split at the 16th address for Q=B.
- Future author task: wait for a stable B06 milestone; reconcile historical Lean audits and Rust regressions, compare with already published lemora-tower and lemora-regular-separators, isolate post-tower contributions, and consolidate rather than duplicating previous work. Preserve the recorded proof/experiment distinction.
- Boundary: selected paths, finite closure failures and strategy metadata do not establish intrinsic readout, arbitrary-reduction safety, arbitrary-control theorem, machine closure or universality. No interruption of active Lemora research.

## R06 — historical Collatz finite words and counterexamples

- Baseline: same Collatz snapshot.
- Evidence: [C01 result](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C01/RESULT.md), [inverse and parity-axiom audit](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/campaigns/C01/02-inverse-cycles-axioms.md), [historical synthesis](https://github.com/sguzman/collatz-research/blob/83f84a15fb6debe249837d8efcae10697a820f5c/archive/B0-16-historical-synthesis.md).
- C01 reconstructs exact affine word composition, admissibility congruences, inverse edges and positive cycle criteria. Historical axioms include false modular statements (e.g. 1·0+1=0 mod 2) and the audit distinguishes a cached proof of one conjunct from a false second conjunct. A graph-admissible finite parity word need not yield a positive integer cycle.
- Future author task: treat conventional identities as background rather than original theorems; isolate a useful, reproducible correction to historical approaches or merge with R04. Historical source coverage is not exhaustive semantic reconstruction.
- Boundary: elementary deductive exposition and bounded checks only; no global cycle exclusion or novelty established.

## R07 — gated arithmetic certification methods

- Existing prospective record: zetral-p16-arithmetic-certification in docs/data/forthcoming.json.
- Evidence: [canonical acceptance audit](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/ACCEPTANCE.md).
- Retain the existing gate: identification of direct entry formula with closed form and independently complete outward-rounded 52-by-52 parity matrices remain unresolved in that acceptance record. No new audit performed; do not elevate to candidate or claim positivity. A narrower negative/methods note would need a separately defined evidence-backed scope.

## Resume policy

1. Resume only on owner direction. Select a family, refresh the exact upstream pin and assess changes since this inventory. Consult existing commissions and public catalogue before adding anything.
2. Prepare a bounded upstream manuscript commission under COMMISSIONING.md; new mathematical research or numerical budgets require separate authorization. Existing proof/experiment evidence can support a bounded note without a new campaign.
3. Keep classical results, conditional reductions, computational counterexamples, failed searches and new theorems distinct. Require precise scope, attribution, reproducible evidence and honest review status. A negative result need not resolve the parent conjecture, but a budget exhaustion alone is not a proof.
4. Do not reopen the 41 accepted releases absent a concrete defect. Do not resurrect the six superseded or two excluded registry records without materially new evidence.

Coverage: focused source-backed scan of four pinned repository heads, one active Lemora branch and the existing 41-paper catalogue plus two prospective records. Not an exhaustive search across every branch, file or historic revision. No upstream changes, new computations, manuscripts, public catalogue additions or external submissions made. This reserve is for future work, not a guarantee of publishability or independent novelty.
