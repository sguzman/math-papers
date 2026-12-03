# Mathematical research & papers

A research publication headquarters and curated public archive of mathematical research by Salvador Guzman.

**Website:** https://sguzman.github.io/math-papers/

Research remains in its original repositories: [Lemora](https://github.com/sguzman/lemora), [Zetral](https://github.com/sguzman/zetral), and [IntegraX](https://github.com/sguzman/integrax). This repository coordinates discovery, lightweight editorial preparation, publication and corrections of the author's unreviewed preprints. It is not a peer-reviewed journal; deeper verification is separate from routine release preparation. Research, LaTeX and Lean normally remain together in their owning project; this repository hosts released PDFs, citations and precise provenance. Standalone or genuinely cross-project work may be developed here under an explicitly approved exception.

## Research collections

| Project | Focus | Editorial status |
|---|---|---|
| [Lemora](https://github.com/sguzman/lemora) | Combinatory logic and discrete mathematics | 2 preprints in first release; remaining source families in preparation |
| [Zetral](https://github.com/sguzman/zetral) | Analytic number theory and operator theory | 1 preprint in first release; 23 canonical manuscripts remain in preparation |
| [IntegraX](https://github.com/sguzman/integrax) | Arithmetic descriptions and lossless compression | 1 technical report in first release; research prospectus listed |

These are upstream research collections, not counts of released or peer-reviewed papers. See the [public catalogue](https://sguzman.github.io/math-papers/) for admitted releases.

## Editorial workflow

- [Commissioning and handoff workflow](COMMISSIONING.md): coordinate work across source projects.
- [Agent instructions](AGENTS.md): resumption and execution boundaries.
- [Publication policy](EDITORIAL.md): admission criteria, disclosure, evidence and corrections.
- [Forthcoming-work registry](docs/data/forthcoming.json): prospective, planned or draft manuscripts, grounded in upstream records; not publications or promises of release.
- [Lemora reconciliation report](intake/reconciliation/lemora-2026-12-02.md): branch-level manuscript census and preferred sources.
- [Zetral reconciliation report](intake/reconciliation/zetral-2026-12-02.md): canonical manuscript inventory and upstream evidence.
- [Candidate registry](intake/candidates.json): discovered manuscripts awaiting individual assessment. Candidate status does not imply correctness or acceptance.
- [Project state and roadmap](STATE.md): resumable execution.
- [Public catalogue](docs/data/publications.json): only admitted works.

## Hosting

GitHub Pages: Settings → Pages → Deploy from a branch → main → /docs → Save. The site is generated static HTML/CSS with inline, local-only filtering; no runtime catalogue fetch or package manager is required. After changing publication or forthcoming JSON run `node scripts/render-site.mjs`; commit both generated HTML files. CI rejects stale generated pages. The deployed archive smoke check compares live HTML and all released PDF hashes. Test locally with any static HTTP server pointed at docs/ (opening index.html directly also works).

Run `node scripts/validate.mjs` to validate the public catalogue and local PDF integrity. Node is only needed for validation, not serving the site.

The existing repository license is preserved; manuscript redistribution rights must be checked individually before admission. No claim of external peer review or endorsement is made by inclusion.
