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

# Expanded five-repository raid — 2026-12-04

Owner clarification: finish harvesting paper ideas from Zetral, Lemora, IntegraX, Collatz Research and Zetesis, then park headquarters. This supersedes the initial seven-item scan as the closing inventory. No new proof, experiment, publication or upstream campaign was authorized. The 41 released papers remain unchanged.

## Expanded register (R08–R22)

The following fifteen entries supplement R01–R07. All titles are working titles and all publication decisions are deferred. An existing manuscript can be an expository note rather than a novel theorem. An uninvestigated research question is an idea, not a result.

| ID | Project | Working title / family | Readiness |
|---|---|---|---|
| R08 | Zetesis | Nested Riemann Sums: Local Residual Refinement and Certified Quadrature Error | Existing complete expository draft |
| R09 | Zetesis | Activity-indexed issuance: split neutrality and observation indistinguishability | Completed bounded campaign |
| R10 | Zetesis | Fixed digit kernels for factoring synthetic semiprimes: a bounded negative result | Completed bounded campaign |
| R11 | Zetesis | Iterated function algebra: corrected identities and failed operation-rank transfers | Historical manuscript plus counterexamples |
| R12 | Zetesis | Truth as Process: historical philosophical essay | Historical text; non-theorem genre |
| R13 | Lemora | Composite-fiber CRT capacity bounds for distinct odd covering systems | Restricted deductive result and finite diagnostics |
| R14 | Lemora | Prime-cofactor constructions for divisor-count inequalities: the finite-window gap | Short negative note, low priority |
| R15 | IntegraX | From integer-expression grammars to contextual arithmetic codecs: a reproducible enwik9 benchmark history | Verified experimental records; engineering report |
| R16 | IntegraX | Whole-integer multiplicative reconnaissance: fixed-base and Lucas exclusion tests | Completed negative experiments |
| R17 | IntegraX | Cost barriers across bounded arithmetic representation families | Comparative negative results; consolidate with R03 or published exponential note if overlap |
| R18 | Zetral | Relative-metric and moving-block obstructions to finite-matrix spectral transfer | Completed conditional/negative audit |
| R19 | Collatz Research | Dyadic phase, orbit statistics and stochastic-model tests | Active C04; wait for results |
| R20 | Collatz Research / Zetesis | Analytic parity selectors, absorbing orbit-length operators and their limits | Recovered historical ideas; research needed |
| R21 | Zetesis | Real-valued conditional operators under restricted arithmetic primitives | Intake-only idea |
| R22 | Zetesis | DNA-backed digital storage architecture: medium/controller/interface tradeoffs | Intake-only engineering idea |

## R08 — Nested quadrature (highest existing-draft readiness)

[Manuscript](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0014/paper/main.tex), [campaign closure](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0014/results/A06.md), [project state](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/STATUS.md). Source proves the signed local residual correction equals the refined left-endpoint rule, derives a sharp Lipschitz error radius L(b-a)^2/(2N), and supplies a finite-sample noncertification argument for unrestricted continuous functions. It explicitly describes standard quadrature principles, not a new integration algorithm. State records eleven checked Lean declarations, twelve rational fixtures and a five-page draft, hosted artifact 15769375490. Future task: reproduce exact source/PDF, inspect audit evidence, preserve partial formal coverage and expository framing; original owner already requested later math-papers editorial handling. No fresh checking here.

## R09 — Currency issuance and observation boundaries

[Final campaign A report](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0068/results/A06.md). A-v1 defines fixed-budget largest-remainder issuance and linear issuance on synthetic counts; 40 evaluator tests reported passing, seven conditional arguments, 7,670 finite comparisons (3,750 split tests: 385 gains, 224 losses, 3,141 unchanged). Largest remainder is not universally split-neutral; linear issuance is additive but permits supply growth. Identical observable transcripts can hide different underlying activity. Future task: consolidate exact model, proofs, counterexamples and observable/actual activity distinction. No consensus, security, economic viability, environmental, value, legal or deployment claim. B–G parked roadmap is not evidence. No new financial recommendation or real currency action.

## R10 — Factoring kernels

[Campaign A closure](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0071/CAMPAIGN-A-REPORT.md), [Campaign B checkpoint](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0071/campaign-b/B01-CHECKPOINT.md). Two deterministic realizations, 4,608 rows each; factor-disjoint within realization, cross-realization overlap recorded. Primary paired loss differences negative in matched/unseen groups and replication; all p/q cluster intervals negative. All 27,648 timed searches checked the exact smaller divisor, with kernel/trial mean runtime ratios 4.54, 1.86, 4.58 and 1.83. Both specified acceptance gates failed. Future task: freeze Campaign A artifacts and owner transcripts, distinguish sample sizes and cost accounting, check baseline/holdout methodology and limited literature; preserve lack of toolchain/CPU details and owner-host-only outputs. No universal factorization, convolution or cryptographic impossibility theorem. Campaign B inverse discovery remains separate active research, not part of completed negative result.

## R11 — Iterated function algebra

[Counterexample ledger](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0002/ASSESSMENT.md), [unaltered historical source](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0002/sources/index.tex). Ledger reports correct affine and positive-domain monomial iteration identities, a quadratic formula failure (third iterate of x² at 2 is 256, not 64), a specified tetration rank-transfer failure (256 versus 65,536), and noncommutativity of add-one and double. Future task: preserve historical wording, distinguish corrections and conventional identities from any original contribution, clarify operation hierarchy and scope. Consider a historical correction note rather than a new general theorem. No proof audit or prior-art claim.

## R12 — Truth as Process

[Original 2021 essay](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0001/sources/truth-as-process.org). A historical philosophical discussion of computation and truth. The opening explanation of the halting problem attributes difficulty to shared execution context, which is not a valid mathematical account of undecidability. If owner later selects it, treat as a historical essay with explanatory editorial notes, not a refutation of the halting theorem or a mathematical result. Genre and inclusion in math-papers require decision; do not automatically publish.

## R13 — Composite-fiber coverage obstruction

[Composite fibers](https://github.com/sguzman/lemora/blob/79da86ff9a0c1862ada9d86c0bf7dfca40438ee1/problems/erdos-7/COMPOSITE_FIBERS.md), [milestone index](https://github.com/sguzman/lemora/blob/79da86ff9a0c1862ada9d86c0bf7dfca40438ee1/research/MILESTONE_INDEX.md). General CRT fiber count necessary inequality for an assumed covering; reported JS period sample of odd multiples of 45 through one million: 1,529 density passes, 217 prime-screen passes, 109 composite-screen passes, 108 additional rejections. Example L=10395, q=9 has capacity 5196 versus requirement 5238. Future task: inspect previous prime-fiber derivation, extension to divisor sets, finite verification records and prior CRT/matching literature. No odd covering system construction/nonexistence theorem, no general exclusion beyond stated screen; Rust regression was pending in note.

## R14 — Divisor-count finite-window gap

[Constructive audit](https://github.com/sguzman/lemora/blob/79da86ff9a0c1862ada9d86c0bf7dfca40438ee1/problems/erdos-647/CONSTRUCTIVE_AUDIT.md). Under simultaneous prime cofactor hypotheses n=Lt, n-k=k((L/k)t-1), the first K divisor-count tests follow. Local admissibility does not ensure simultaneous primality. Example n=30 with K=1 passes the first test but tau(28)=6 exceeds 4 at k=2. Trivial square-root tail bound fails to bridge K=20 example. Future task: compare Hughes's prior conditional construction, retain counterexample to finite-window inference; combine as short audit with distinct evidence, not claim a new solution or full obstruction. May be too elementary for standalone; retain as low-priority note.

## R15 — Benchmark history of context/grammar compression

[Campaign registry](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/README.md), [C04](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-04-CLOSURE.md), [C07](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-07-CLOSURE.md), [C10](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-10-CLOSURE.md), [C11](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-11-CLOSURE.md), [C13](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-13-CLOSURE.md), [C14](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-14-CLOSURE.md), [C19](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-19.md). Historical verified full-corpus records include F0002 487,166,368 B, F0005 383,314,419 B, F0010 236,272,025 B and F0012 217,045,597 B; F0013 232,493,451 B is a distinct whole-stream track. C19 mode8 independently verified on 30 frames, not accepted as full-corpus result. Future task: distinguish formats/tracks, cost accounting, matched tests, isolated replay and prior art for grammar/BWT/MTF/context models. Engineering/reproducibility report, not invented new algebraic theorem or contest claim. Clarification to R03: its lack of verified net compression concerns the tested C20 arithmetic factor-root archive, not every IntegraX codec or earlier verified frontier.

## R16 — Whole-integer factor exclusion

[C15 closure](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-15-CLOSURE.md), [C16 closure](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-16-CLOSURE.md), [C17 closure](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-17-CLOSURE.md). Source reports N=32Q with Q coprime to every prime <=997, gcd(N,2^k-1)=1 at three tested k up to 232792560, and gcd(N,V_720720-2)=32. None finds a new useful factor. Future task: audit exact integer/corpus definitions, Lucas recurrence, independent replay provenance, times and cost; freeze bounded families. Does not show Q prime, rule out larger factors or establish general complexity/compression impossibility. Keep separate from R03's hierarchical reuse investigation.

## R17 — Bounded arithmetic representation comparisons

All eighteen closed IntegraX campaign summaries were read in this raid. [C02](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-02-CLOSURE.md), [C03](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-03-CLOSURE.md), [C05](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-05-CLOSURE.md), [C06](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-06-CLOSURE.md), [C08](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-08-CLOSURE.md), [C09](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-09-CLOSURE.md), [C12](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-12-CLOSURE.md), [C18](https://github.com/sguzman/integrax/blob/e26a2799a7e90689c9c5997bb8022a866511c19b/research/CAMPAIGN-18-CLOSURE.md). Recurring evidence: constructed synthetic controls compress but authentic slices often choose raw; recurrence-plane gains arise from constant bits; tested reversible nonidentity transforms all worsen gzip; sparse correction and affine subspace gains small and restricted. Future task: compare exact costs and common cohorts; preserve corrected xorshift fixture interpretation; separate sample protocols and avoid pooling overlapping slices. The published exponential paper covers near-power and some factor-assisted/ hierarchical pilots, so C01 and duplicate negative controls are not separate papers. Prefer one comparative methods review if distinct contribution remains. No universal incompressibility conclusion.

## R18 — Relative-metric spectral transfer

[Campaign 93 closure](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/CAMPAIGN-93-CLOSURE.md), [Campaign 94 closure](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/CAMPAIGN-94-CLOSURE.md), [paper pipeline](https://github.com/sguzman/zetral/blob/fb90958c11cb50605d7df77a865f9ff3dfd4c89b/research/PAPER-PIPELINE.md). Source reports two-dimensional countermodels for degeneration of relative metrics and low-corner convergence with nonvanishing weighted coupling; conditional fixed-low corner limits and sufficient moving-block weighted Schur targets; abstract close-pair example shows coarse zero-count and sine separation alone cannot control inverse metric sum. Future task: consolidate HP-01/02 derivations, exact source formula hypotheses and overlap with existing P03/P11/P13A. Original pipeline treats fixed-low Schur as supporting appendix material; promote to standalone only if sufficiently distinct. No actual zeta-gap counterexample, arithmetic estimate, RH proof, new operator limit or fresh proof check.

## R19 — Collatz dyadic statistics

[C04 metric reconstruction](https://github.com/sguzman/collatz-research/blob/fc0d654213e79a8fbf64ef577cf9580dbde8af67/campaigns/C04/01-metrics.md), [status](https://github.com/sguzman/collatz-research/blob/fc0d654213e79a8fbf64ef577cf9580dbde8af67/STATUS.md). Historical fractional log phase, parity-window tallies, ambiguous bucket ratio, wavelet/entropy experiments and random-even idea recovered. The exact phase is invariant under even halving; wrapped phase difference is not unwrapped growth. C04-01 reopened eight sources; no fresh orbit computations yet at this pin. Future task: wait for C04's authorized completion, then assess exact definitions, matched stochastic tests, censoring, shared-tail dependence and results. No claim of Markov law or termination.

## R20 — Collatz operator and analytic-selector family

[Historical synthesis](https://github.com/sguzman/collatz-research/blob/fc0d654213e79a8fbf64ef577cf9580dbde8af67/archive/B0-16-historical-synthesis.md), [approach registry](https://github.com/sguzman/collatz-research/blob/fc0d654213e79a8fbf64ef577cf9580dbde8af67/registry/approaches.md), [ZET-0006](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0006/PROBLEM.md). Crosswalk Collatz H001/H002/H009–H014 with ZET-0006 rather than duplicate projects. Recovered correct and reversed parity selectors, Fourier/Mellin/Dirichlet/generating transform attempts and absorbing map. Proposed composition operator and survival-sum identity reformulate stopping times; integer agreement alone does not establish real/complex extension behavior. Future task: explicit map, spaces, domains and convergence; no assumed universal termination. Historical sources are proposals, not established research findings; no campaign commissioned.

## R21 — Arithmetic if operators

[ZET-0079](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0079/PROBLEM.md). Owner's recorded question: real-valued conditional selection and predicates. Standard Boolean selector and indicators are background; possible restricted question depends on continuity, differentiability, allowed primitives and exact versus approximate semantics. Future paper only after defining a substantive restricted model, obtaining research authorization and comparing prior art. Intake only; no result or novelty claim.

## R22 — DNA-backed storage systems

[ZET-0080](https://github.com/sguzman/zetesis/blob/a72cd0ccee7264ad40438916bc7492ea14a145cd/problems/ZET-0080/PROBLEM.md). Candidate engineering article on host-facing digital interface, controller/buffer, coding and error management, read/write instrument boundary and molecular archive. Define workloads, bit-exact recovery and measurable latency/cost/reliability before any simulation; no technology or feasibility outcome selected. Future concept/design paper only after owner commissions research. No hardware purchase, experiment, biological sequence design or fabrication.

## Coverage and reconciliation

- Zetral: pinned fb90958c11cb50605d7df77a865f9ff3dfd4c89b; read research root tree, state heading families, prior paper pipeline and closure summaries for C75,78–82,85–88,93–94, plus R01/R02 operator notes. C75 belongs to gated R07; C78/C85 overlap published P05; C79–82 overlap P08B/P21; C86/C88 overlap P04/P07; C87 overlaps P10. C93/94 retained together. Recursive whole-tree request failed; first branch page (100 names) inspected, worker/backup branches not semantically exhausted. Treat remaining detailed notes as unreviewed, not absent. No blanket declaration all 95 campaigns have been read.
- Lemora: pinned main 79da86ff9a0c1862ada9d86c0bf7dfca40438ee1; nontruncated tree 314 blobs; milestone index, distinct #7/#647 notes and active frontier branch state/draft examined. Existing 16 releases cover the primary manuscript families; reproduction-only #128 notes remain excluded, historical tower splits remain consolidated. Other branches enumerated but not exhaustively read.
- IntegraX: pinned e26a2799a7e90689c9c5997bb8022a866511c19b; nontruncated tree 6824 blobs; all 18 closed campaign summaries, C19 and selected C20 evidence read. No raw multi-GB inventory copied; no corpus experiment rerun. Existing exponential release excluded from duplicate candidates.
- Collatz Research: updated pin fc0d654213e79a8fbf64ef577cf9580dbde8af67; nontruncated 71-blob tree; completed C01–03 evidence from prior scan, current C04 metrics, registry of 19 historical approaches and synthesis of 286 historical paths reviewed. No legacy execution. C02 verification infrastructure supports R04 rather than a standalone novelty paper. C05/C06 proposals are not results.
- Zetesis: pinned a72cd0ccee7264ad40438916bc7492ea14a145cd; nontruncated 573-blob tree; all 80 registry rows screened by title and lifecycle, all three substantive campaign families selected (ZET-0014,0068,0071), historical source/assessment and selected parked ideas reopened. Most entries are intake-only; registry is retained as the broader idea pool, not 80 manuscripts. Historical excavation already indexed in upstream audit; no repeated original-source audit here. The paper reserve contains selected leads, not an exhaustive semantic assessment of 80 individual dossiers.
- Cross-project: compare R03/R15/R17 and published IntegraX exponential paper before new commissions; R04/R06/R19/R20 overlap historical Collatz material; R20 and ZET-0006 are one family. R10 concerns inference from digits, not R16's fixed-base factor exclusions. R05 must be reconciled with published Lemora tower and regular-separators. R08 is expository, R12 historical essay, R21/R22 concepts only.

## Final disposition

22 provisional families total (R01–R22), including two existing prospective records and multiple consolidation/idea-only entries. These are not 22 completed papers. Prioritize R08, R10, R04, R09, R01–R03 and R13 on resumption; R05/R19 await stable upstream milestones. All source links pinned, no manuscript or numerical work initiated by this raid. The inventory is complete at the bounded registry/campaign-summary and selected-evidence level described above, not exhaustive down to every file, branch or theorem. Park headquarters; revisit only by owner direction. Keep public catalogue at 41 and do not convert prospective ideas into published entries.

