# Mathematical research & papers

A curated public archive of mathematical research by Salvador Guzman.

**Website:** https://sguzman.github.io/math-papers/ (requires Pages activation)

Research remains in its original repositories: [Lemora](https://github.com/sguzman/lemora) and [Zetral](https://github.com/sguzman/zetral). This repository hosts selected, versioned manuscripts, citations and precise provenance, not research development itself.

## Editorial workflow

- [Publication policy](EDITORIAL.md): admission criteria, disclosure, evidence and corrections.
- [Candidate registry](intake/candidates.json): discovered manuscripts awaiting individual assessment. Candidate status does not imply correctness or acceptance.
- [Project state and roadmap](STATE.md): resumable execution.
- [Public catalogue](docs/data/publications.json): only admitted works.

## Hosting

GitHub Pages: Settings → Pages → Deploy from a branch → main → /docs → Save. The site is static HTML/CSS/JavaScript; no package manager or build step is required. Test locally with any static HTTP server pointed at docs/ (opening index.html directly does not support JSON fetch reliably).

Run `node scripts/validate.mjs` to validate the public catalogue and local PDF integrity. Node is only needed for validation, not serving the site.

The existing repository license is preserved; manuscript redistribution rights must be checked individually before admission. No claim of external peer review or endorsement is made by inclusion.
