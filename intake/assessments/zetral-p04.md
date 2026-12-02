# Zetral P04 — shift and heat deformations

**Disposition:** Candidate; source screening complete, not admitted.  
**Candidate:** `zetral-papers-obstructions-04-shift-heat-inequivalence-paper`  
**Revision:** `9d394d8963f92dcc3bed8d3863eb2246d3809452`

## Identity and scope

[Shift and Heat Deformations of the Riemann Xi Function: Restricted Inequivalence Results](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/04-shift-heat-inequivalence/paper.tex), working draft 0.3, November 29, 2026; byline “Zetral research project.” The paper compares symmetric imaginary shifts and rescaled heat flow. It is a negative-result manuscript, not an RH proof. The scalar multiplier mismatch and positive-measure obstruction are unconditional; the real-zero pole argument and Herglotz interpretation are RH-conditional. The projective obstruction concerns smooth, constant, near-identity Möbius transformations at the specified time scale. Signed mixtures, general intertwiners and universal zero-set inequivalence are explicitly not excluded.

## Source-level consistency checks

- With x = u², cosh(2ω√x) = 1 + 2ω²x + (2/3)ω⁴x² + O(x³). Squaring and subtracting its value at 2x gives (8/3)ω⁴x² + O(x³), consistent with the stated Cauchy–Schwarz contradiction for positive measures.
- Matching quadratic Fourier coefficients fixes t = 2ω²; quartic coefficients are (2/3)ω⁴ and 2ω⁴, unequal for nonzero shift. The derivative expansion difference 1/24 − 1/8 = −1/12 agrees.
- The alternative moment values yield m₂ − m₁² = −(8/3)ω⁴. The stronger moment hypothesis is explicitly distinguished from the primary argument.
- The local simple-root comparison is conditional on a nonzero coefficient; the order-four example is hypothetical, not a claim of an actual xi multiple zero.
- The stated quotient expansions and cubic obstruction are scope-screened, not independently established by this audit. Full analytic proof and primary-source normalization review remain separate.

## Evidence and admission gates

| Gate | Finding |
|---|---|
| Identity | Title, provisional project byline, date, draft version identified |
| Source and build provenance | Three trees inspected: final source a36f70b2aa664dcc9e9fef9f12986aed8d583d9a, generated-PDF checkpoint 694d1f9ab84ef58ce83dd075c6652b0c6b091454, acceptance snapshot above. Identical TeX blob 910f04afd0fe75d880cff2ba8f87b947b593aa83, PDF blob 5ffde1147edf7feb065295eb6cec341068b31f49 and Lean blob 3ece1dacfb4197cd82a9b9ef4915c8437b78c081 across all three. Blob correspondence does not independently prove build reproducibility. |
| Formal evidence | [Proof.lean](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/04-shift-heat-inequivalence/Proof.lean) contains shift_heat_moment_obstruction, an algebraic real-number contradiction only. [Upstream audit](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/04-shift-heat-inequivalence/AUDIT.md) reports earlier compilation and standard axioms; [final acceptance](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/ACCEPTANCE.md) reports successful final Lean job. No new kernel replay here. Measure, Fourier and analytic sections are not formalized. |
| Literature | Four bibliography entries; upstream audit reports primary-source equation inspection. No independent bibliography/novelty assessment here. |
| AI disclosure | Explicit AI-assisted research under human direction; final personal authorship and contribution attribution unresolved. |
| Rights | [MIT license](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/LICENSE) covers software and associated documentation with notice; confirm manuscript-specific rights and preserve applicable notices. |
| PDF | Tracked blob size 197196 bytes; collection-level final layout QA reported upstream. Archive SHA-256, actual PDF bytes, title/abstract agreement and visual inspection not yet checked here. |
| Review | Explicitly unreviewed; no external endorsement or claim of originality. |

## Next action

Retain as the Zetral publication pilot. Batch personal authorship and rights decisions across the canonical collection; do not silently replace the project byline or misstate Lean coverage. Complete exact PDF staging and inspection after authorization for any necessary upstream source revision. No new mathematics or external submission commissioned. 
