# Editorial standards

## Scope
Consider every substantive authored mathematical manuscript in the nominated research repositories. A negative result, finite computation or conditional result may be valuable. Publication is a curated self-hosted release, not journal acceptance. Do not automatically import every TeX file, internal report or worker branch.

## Repository boundary
This is the research publication headquarters: discovery, commissioning, planning, editorial assessment, review coordination, archiving, and presentation. By default original mathematics, experiments, proof reconstruction, LaTeX, Lean and substantive revisions belong in the owning research repository, with one canonical source and a reproducible build. If a defect or missing manuscript is identified, commission or hand it back upstream using [COMMISSIONING.md](COMMISSIONING.md). Recompilation of an exact pinned upstream manuscript for archival reproduction is permitted without source changes. Exception: a standalone or genuinely cross-project mathematical manuscript may be developed here in an isolated `development/<id>/` directory outside the deployed docs tree, only after explicit owner approval of that specific work, its scope, provenance and toolchain. Do not migrate existing sources or duplicate canonical formalizations merely for convenience. Pin dependencies and evidence to exact upstream revisions in all cases.

## Pre-manuscript and forthcoming registry
Record evidence-backed potential manuscripts even before LaTeX exists in `docs/data/forthcoming.json`. This is a public-facing planning index, not a publication count. Distinguish prospective (possible paper), planned (explicit upstream intent), and draft (unfinished manuscript). Each record requires a working title, project, stage, readiness (open, gated), description, outstanding work, pinned upstream record, repository, commit, last evidence check, and publication intent (conditional or intended). "Intended" requires explicit upstream intent; all future inclusion remains subject to editorial admission. Never invent a manuscript, date, claim, guarantee or PDF. Do not surface audit-only/excluded items as forthcoming. Gated prospects must state the blockers prominently. Link an existing candidate id for drafts when applicable, and remove the forthcoming record when admitted or explicitly abandoned; preserve disposition history in the intake ledger. Avoid duplicates with existing manuscript families. Use public-safe information only; both registries are public repositories.

## Intake and disposition
Track one candidate per manuscript family; preserve source revisions and resolve duplicate paths, splits, merges and supersession before admission. Dispositions: candidate (not audited), ready (all gates satisfied), published (PDF and metadata live), deferred (repair required), excluded (outside scope or duplicate), superseded (replacement identified). Record reason, evidence and next action. Do not promote from filename or PDF availability alone.

Public genres: research-paper, research-note, negative-result, computational-report. Featured placement is reserved for the strongest self-contained works; no claim of mathematical importance is implied. Separate genre from evidence and review.

## Admission gates (all required)
1. Confirm actual title, authors, abstract, scope, manuscript family and canonical source revision from source and PDF. No invented authorship or dates.
2. Check definitions, hypotheses, theorem statements and proof logic; assess literature and attribution. If proof-level verification is incomplete, state exactly what was checked and the remaining uncertainty; do not present an unsupported proof as established. Material defects or misleading claims block admission. Computational reports must distinguish observations from proofs and include reproducibility evidence. Negative results must delimit the excluded route.
3. Record independent review separately from internal/AI-assisted audit and formal verification. Never infer peer review from CI or Lean. Formal evidence must link exact statements, source revision, toolchain and axiom assumptions; partial coverage must be labeled partial.
4. Include accurate AI assistance disclosure (including substantial drafting, mathematical exploration or coding where applicable), limitations, and author responsibility. Do not treat AI as author or independent reviewer. Author must confirm attribution and approve the first publication batch.
5. Verify redistribution rights, no private material, and citations. Preserve the source repository's license and do not assume the site's code license applies to papers.
6. Obtain a current compiled PDF from the pinned source or an evidenced matching build. Verify SHA-256, page rendering, typography, bibliography, title and abstract agreement, and absence of unresolved placeholders. Link evidence and source commit. Store actual PDF bytes locally in docs/papers/<project>/<id>/<version>.pdf; never a link masquerading as an archived PDF.
7. Record stable id, version, release date, authors, abstract, project, genre, evidence summary, review status, limitations, AI disclosure, license/rights, source commit URL, PDF checksum and BibTeX citation. Public metadata must not overstate the manuscript. Validate site and PDF before publish.

## Open scholarly licensing

Owner preference recorded 2026-12-02: scholarly publications should be maximally permissive, independently of research software restrictions. Approved default release license for original owner-controlled paper text, figures and mathematical supplements is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), allowing commercial reuse and adaptations with attribution, with manuscript-specific rights clearance and final artifact approval before publication. CC0 is available if explicitly selected. Identify excluded third-party content, preserve applicable prior notices and permissions, and never grant rights the author does not hold. Existing software, Lean code and dependencies retain their licenses; new standalone reproduction code and Lean proofs should use MIT where the owner controls the rights. No automatic relicensing of existing software or third-party material. IntegraX competition restrictions remain on covered software, not on separately CC BY-licensed original manuscript content. Include clear paper-specific license markings in the PDF and catalogue and link the license. Do not treat the repository code license as a blanket paper license.

## Review status
unreviewed: no documented independent review.
independently-reviewed: documented independent mathematical review, not necessarily peer review.
peer-reviewed: documented formal peer review (venue and citation required).
Record evidence links and scope; absence of evidence defaults to unreviewed.

## Versioning and corrections
Never silently replace PDF bytes under an existing version. New versions receive distinct paths and retain earlier versions and checksums. Document substantive corrections and replacement relationships. Withdraw flawed releases with a visible notice and reason; keep a tombstone rather than pretending they never existed. Report errors via repository issues.

## Candidate priorities
Start with the 14-leaf frontier manuscript and the current Zetral obstruction publication collection. Use upstream editorial and coverage records, not obsolete branch versions. Then review the remaining Lemora problem papers, grouped by manuscript family. Prioritize coherent results over volume. Do not expand underlying research without an approved commission, and do not submit to external venues without explicit authorization.
