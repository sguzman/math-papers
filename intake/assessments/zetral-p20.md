# Zetral P20 — Certified compressed arithmetic moments and boundary singularity corrections

**Disposition:** Candidate; preliminary source screening, not admitted.  
**Candidate:** `zetral-papers-obstructions-20-certified-arithmetic-moments-paper`  
**Preferred source:** [9d394d8963f92dcc3bed8d3863eb2246d3809452](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/20-certified-arithmetic-moments/paper.tex)

## Scope and editorial findings

Physical compressed moment enclosures, singularity-subtracted action, block residual errors, coercive complement requirements and conditional heat-matrix depth bounds. The manuscript reports historical outward-rounded arithmetic runs, not full spectral sign certification.

The historical N=32 restored second-moment interval is [0.142693286914523747, 0.147673233083609410]. The approximately 94.8% reported improvement is enclosure width, not eigenvalue error or speed. Both restored two-cell residual intervals cross zero despite positive Ritz diagonals. The heat-matrix result needs an independently coercive exact splitting; no executed heat-matrix benchmark is claimed. The final upstream P20 audit explicitly supersedes its earlier lack of separate-process replay: all five pinned programs matched full historical parsed JSON in separate Node processes, and final acceptance records a repeated successful check.

## Limitations and follow-up

Audit the interval arithmetic and directed rounding independently, primary-form normalization, singularity bounds, residual errors and complementary coercivity before asserting any stronger certificate. Same-source replay is not independent rounding validation. Distinguish dated manuscript wording about original runs from later replay in archival metadata. No dedicated abstract environment; prepare accurate public abstract.

No whole-paper formalization claimed. See [P20 audit](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/20-certified-arithmetic-moments/AUDIT.md) and [replay workflow](https://github.com/sguzman/Zetral/actions/runs/46798257499). This is internal screening of selected source sections and scope, not independent mathematical review or a new computational/kernel replay. AI assistance is disclosed in the source.

## Pinned artifacts

| Artifact | Git blob |
|---|---|
| [AUDIT.md](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/20-certified-arithmetic-moments/AUDIT.md) | `76c3d98ebb97f1f7db1c4ee6fe5adfc3745d760f` |
| [paper.pdf](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/20-certified-arithmetic-moments/paper.pdf) | `4d115a62cdfe6658d206eab42a2b45be16295800` |
| [paper.tex](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/20-certified-arithmetic-moments/paper.tex) | `7f570731547de6d7f1ea6196a235eef05ca697cf` |

The upstream [acceptance report](https://github.com/sguzman/zetral/blob/9d394d8963f92dcc3bed8d3863eb2246d3809452/papers/obstructions/ACCEPTANCE.md) records successful collection-level build and layout checks. Tracked PDF size: 229572 bytes; archive byte/hash and visual checks outstanding. Final personal authorship, rights and applicable MIT notice require confirmation. No independent novelty or external review claim. No release approved.
