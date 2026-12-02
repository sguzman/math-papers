# Commissioning and upstream handoff

The headquarters owns editorial coordination, not a second copy of each research project. Commissioning connects a prospective paper or candidate to its canonical upstream development.

## Workflow
1. Discover evidence-backed paper opportunities. Reconcile manuscript families and existing upstream plans before creating a commission.
2. Define a bounded work specification in commissions/<id>.md using the template below. Record target repo/branch, source baseline, candidate id, scope, exclusions and acceptance checks. A proposed commission does not authorize editing the source repo; record the owner's authorization before executing.
3. Work in the owning repository, on an appropriate existing or dedicated branch. Read its own agent instructions and state first. Keep LaTeX, proofs, scripts, experiments and evidence together. Do not overwrite or duplicate an existing active campaign.
4. Return a handoff with exact source commit, manuscript path, matching PDF and checksum, evidence links, Lean statement coverage/toolchain/axioms where applicable, CI and numerical replay results, rendering checks, limitations, authorship and AI-assistance disclosure, redistribution rights and remaining independent-review needs.
5. Headquarters assesses the handoff using EDITORIAL.md. Defects return upstream; accepted manuscripts become versioned archive releases after the applicable author gate. Record revisions and corrections.
6. Close the commission when the specified deliverables are verified, or record a clear blocked/deferred disposition. Do not keep expanding the research.

## Commission template

- ID / linked candidate or prospective record:
- Working title / paper family:
- Owning repository and branch:
- Pinned source baseline:
- Authorization: proposed | approved (record owner decision)
- Scope and non-goals:
- Manuscript deliverable and intended bounded claims:
- Lean targets, numerical evidence and justified exclusions:
- Acceptance checks and release/rights requirements:
- Status: proposed | approved | in-progress | handed-off | deferred | closed
- Handoff: source commit, artifacts, checks, limitations, next action

## Exceptional central development

For a standalone or genuinely cross-project manuscript, obtain specific owner approval and record why no existing project is the natural home. Use development/<id>/ for canonical LaTeX, Lean, pinned environment, evidence and build instructions. Keep research artifacts out of the public docs tree until admitted. Do not copy entire upstream research trees or silently migrate existing canonical sources. Apply the same publication gates.

No new commission is authorized solely by this document. The current iteration is inventory reconciliation and editorial assessment of existing manuscripts; proposed upstream work can be batched for owner approval.
