# Agent instructions

Read STATE.md, EDITORIAL.md and COMMISSIONING.md before executing. The approved architecture is federated development and centralized publication management.

- Resume the latest approved publication-first plan in STATE.md. The owner's 2026-12-03 clarification supersedes earlier deep-audit tasks: perform basic proofreading, fact/format checks, byline, disclosure and generous accurate attribution. Existing Lean targets may be freshly replayed as optional, bounded work; never wait for them before release. No proof reconstruction, full experimental replication or exhaustive novelty review unless separately authorized.
- Use the owning repository for research, Lean, LaTeX and substantive revisions. Preserve existing branches and active agents' work. The owner authorizes routine minimal editorial preparation across the nominated collection (byline, disclosure, citations, proofreading, formatting and matching PDF build) on dedicated upstream editorial branches. Record each batch scope before writing; substantive research or claim changes still require separate approval.
- Standalone/cross-project exceptions require separate explicit owner approval; keep development outside docs/ and use pinned upstream dependencies.
- Keep stable candidate identities, immutable release PDFs, precise source commits, reproducibility evidence and explicit uncertainty. Never equate CI, automated audits or partial Lean verification with peer review.
- Record blockers, dispositions, evidence and next action in durable state. Verify commits by readback and distinguish queued jobs from successful runs.
- Batch author approval and browser QA; stop at acceptance criteria. Do not submit to external venues without explicit approval.
- Prefer Medium for routine publication batches; use High for substantial architecture decisions. Deep review is optional follow-up, not a publication gate. Maintain independent public statuses for deep checks, Lean coverage/replay, and review.

## Presentation and organization
Keep the README concise, professional and reader-facing; put execution logs, reconciliation evidence and working records in STATE.md or appropriate intake/ subdirectories. Update the public website and catalogue whenever an externally relevant collection, forthcoming record or release changes. Distinguish upstream manuscript counts from actual archive publications; never expose internal agent bookkeeping as scholarly claims. Keep filenames and directories consistent, and avoid clutter or unverified badges.

- After any catalogue or forthcoming JSON change, regenerate both static HTML pages with `node scripts/render-site.mjs`; CI checks exact synchronization. Publication visibility must not depend on JS, fetch, or external assets. Verify actual live HTML and PDF hashes, not just Pages success.
