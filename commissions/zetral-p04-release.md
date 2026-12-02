# Commission: Zetral P04 release preparation

- Linked candidate: `zetral-papers-obstructions-04-shift-heat-inequivalence-paper`
- Title: Shift and Heat Deformations of the Riemann Xi Function: Restricted Inequivalence Results
- Owner: sguzman/zetral; source branch research/obstruction-papers
- Baseline: 9d394d8963f92dcc3bed8d3863eb2246d3809452
- Authorization/status: in-progress; approved. Approved by owner on 2026-12-02 for the exact preparation scope; see [authorization record](../intake/reconciliation/author-decision-packet.md). Final publication approval remains separate. Use dedicated editorial branches where needed; preserve active research.

## Scope and deliverables

Prepare the existing P04 manuscript for a clearly labeled unreviewed preprint/negative-result release. Check the full source proofs, Fourier normalization, hypotheses of the positive-measure argument, RH-conditional pole/Herglotz statements and restricted projective transformations. Compare cited primary sources and distinguish established background from the manuscript's deductions. Correct material defects or defer; do not broaden the conclusions.

Confirm personal author attribution, contribution credit, AI-assisted mathematical exploration/drafting/coding as applicable, and manuscript rights. Preserve applicable MIT copyright and license notices. Retain an accurate source-matched title and abstract.

## Evidence and acceptance

- Existing TeX blob 910f04afd0fe75d880cff2ba8f87b947b593aa83; existing PDF blob 5ffde1147edf7feb065295eb6cec341068b31f49. Verify actual bytes, SHA-256, matching build provenance and visual rendering. If byline or content changes, produce a matching new PDF.
- Audit exact theorem shift_heat_moment_obstruction in Proof.lean with pinned toolchain and axiom report; existing collection evidence at [workflow 46801223952](https://github.com/sguzman/zetral/actions/runs/46801223952). Scope is scalar moment contradiction only, not the Fourier/measure/analytic paper. Prefer existing exact matching CI evidence where sufficient; replay if mismatch or unsupported coverage.
- Record proof-review scope, unresolved uncertainty and citations; no independent-review label without evidence.
- Return source commit, PDF hash, build/render log, statement-level formal evidence, disclosure and rights record. Admission and release require separate author approval.

## Non-goals

No new RH work, stronger intertwiner theorem, additional campaign, collection-wide reworking or external submission. No independent novelty or peer-review claim. See [assessment](../intake/assessments/zetral-p04.md).

## Execution checkpoint — 2026-12-02

Dedicated [editorial branch](https://github.com/sguzman/zetral/tree/editorial/p04-release), source commit [1299db72dd37598ad251b8a9ce3fa18deafaa81c](https://github.com/sguzman/zetral/commit/1299db72dd37598ad251b8a9ce3fa18deafaa81c) verified remotely. Author attribution, disclosure, manuscript license intent and logarithmic derivative clarification prepared. Existing proof file unchanged; historical exact axiom output verified from final Lean job 143202008382. Polymath normalization inspected directly; Suzuki primary equation recheck incomplete. Isolated PDF workflow added, not yet verified successful. Prior tracked PDF is stale for the edited source. No final release approval.

## Hosted reproduction checkpoint

Run [46942119210](https://github.com/sguzman/math-papers/actions/runs/46942119210) installed the compiler, verified pinned P04 source and compiled twice, then rejected a 13.55528pt overfull line in the corollary (130–133). Wording-only fix at fb87d511e9e3b3ab91bbd14e45016756f4d31d0b; repeat build pending. No accepted PDF.
