# Commission: pure-S tower selectors, frames and iterators

- ID: lemora-tower-calling-conventions
- Linked candidates: `lemora-problems-wolfram-s-combinator-paper-a01-tower-selector`, `lemora-problems-wolfram-s-combinator-paper-a02-framed-selector`, `lemora-problems-wolfram-s-combinator-paper-b02-tower-iterator`
- Working title: Exact tower selectors, passive frames and iterator traces in pure S
- Owner: sguzman/lemora; source branch research/frontier14-proof-resume; use a dedicated editorial branch from the pinned baseline, after checking upstream active work.
- Baseline: 423f72506616a8fc3cff4de99e2c99d69003ce14
- Authorization/status: in-progress; approved. Approved by owner on 2026-12-02 for the exact preparation scope; see [authorization record](../intake/reconciliation/author-decision-packet.md). Final publication approval remains separate. Use dedicated editorial branches where needed; preserve active research.

## Scope

Prepare one coherent LaTeX manuscript preserving A01 head-path semantics and unequal-arity limitation, A02 restricted normal-register LO lifting and decoder, and B02 arbitrary-term iterator and equal-arity dispatch. Distinguish syntactic retention, duplication, and garbage activation. Credit Zachos tower background and appropriate primary sources. Correct contradictory strategy wording, absolute paths, informal code formatting and missing AI disclosure/byline. Preserve original notes and source provenance.

## Verification targets

Use existing A01Selector.lean definitions and pinned proof environment; audit exact statements of selector_zero_trace, selector_positive_trace, substitution and occurrence/signature lemmas, selector_zero_adapter_framed_lo_trace, selector_positive_adapter_framed_lo_trace, framed_adapter_config_injective, tower_positive_iterator_lo, tower_zero_iterator_lo, tower_positive_s_dispatch_residual_lo, tower_zero_s_dispatch_residual_lo, tower_positive_s_control_push_lo, tower_zero_s_control_push_lo and tower_ss_lo_iterates. Include their necessary dependencies; distinguish exact trace-length evidence from relation reachability if the relation does not encode lengths. Re-run portable pinned Lean and relevant Rust tests; record axiom reports and exact finite coverage, no forbidden axioms. Do not assert new coverage from merely reading declarations.

## Acceptance

One canonical source with a matching compiled PDF, bibliography, accurate disclosure, explicit non-universality scope, portable commands and pinned proof/test evidence. Verify source and PDF hashes and rendering; confirm author and rights. Mark original records superseded only after replacement is handed off and verified.

## Non-goals

No new instruction synthesis, universality proof, register-machine simulation, expanded census, frontier15, prize claim or external submission. No substantive new research required. Separate regular-event and frontier14 papers are outside this commission.

## Execution checkpoint — 2026-12-02

[Consolidated editorial draft](https://github.com/sguzman/lemora/blob/dc40f382de9cf12ea396369e7d5a5ddcdfddefb0/problems/wolfram-s-combinator/paper/tower-calling-conventions.tex) and theorem mapping committed and verified remotely. Original three notes retained. Unindexed Lean reachability distinguished from explicit contraction counts; normal-register LO macro gap distinguished from machine-level open problems. Final formula/primary-source checks, clean Lean/Rust replay, PDF and rights clearance outstanding. No supersession or release.

## Formula audit checkpoint

[Verified commit](https://github.com/sguzman/lemora/commit/3d486c09e51127c7104c0e7ea82cbd9e25355ba0): exact adapter and orbit definitions compared, 45 finite strict-LO JavaScript checks passed (including repeated zero controls). No Lean or Rust replay. Primary-source attribution and compilation remain pending.

## Attribution audit checkpoint

[Source comparison](../intake/assessments/lemora-tower-attribution.md) verifies the exact tower family in Waldmann Example 1, explicitly credited to Zachos. Original 1978 dissertation bibliographic identity established, direct text unavailable. Revise upstream attribution with explicit indirect citation; broader literature and fresh replay remain pending.

## Attribution revision

Upstream commit [06d9ab37277922480954a3823aa9abb2a9e37997](https://github.com/sguzman/lemora/commit/06d9ab37277922480954a3823aa9abb2a9e37997) explicitly credits the inherited tower family via Waldmann Example 1, gives the exact notation correspondence, adds the Zachos reference and qualifies indirect access. No change to mathematical results. Updated reproduction pin; earlier archived PDF is provisional and superseded for preparation purposes only. Fresh build and remaining evidence gates pending.
