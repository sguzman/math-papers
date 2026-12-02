# Execution state

## Approved goal
Bootstrap a professional, public mathematical-paper archive on GitHub Pages; systematically select, audit and host manuscripts from Lemora and Zetral. No external journal submissions, research-repository changes or new mathematical claims.

## Bootstrap
- Static site, editorial policy, candidate registry, public catalogue and validation script introduced.
- Original license and gitignore retained.
- Initial source-tree screening: 47 unique repository/path records (21 Lemora, 26 Zetral); 25 have a same-path PDF at one or more scanned snapshots. These are not approved paper counts.
- Zetral upstream intake index reports 235 editorial entries across 95 campaigns, 22 editorial dispositions; use the existing intake, coverage and state files.
- Public catalogue intentionally empty. No admission gate or mathematical review is claimed completed.
- GitHub Pages must be configured to deploy main:/docs; verify live site separately. CI and browser QA pending until observed.

## Next unfinished work (in order)
1. Inventory reconciliation: inspect upstream Lemora paper branch alternatives (including frontier branches) and Zetral publication STATE/COVERAGE/catalogue; check other relevant branches only where manuscript-bearing. Resolve versions, archived drafts and families. Record candidate reasons and exact source revisions.
2. Pilot the Lemora frontier14 paper: inspect current source, PDF and evidence; verify the exact bounded claim, limitations, authorship, references, AI disclosure, rights and rendering. Record pass/fail and proposed metadata; do not admit if defects remain.
3. Pilot Zetral: reconcile upstream readiness and remaining integrity gates; choose one self-contained manuscript; apply same checklist.
4. Batch candidate assessment by family, grouping overlapping results and recording deferrals. Build source-only PDFs reproducibly upstream or in an isolated staging environment; avoid altering upstream repositories without authorization.
5. Batch author QA/approval of initial releases, then copy actual versioned PDFs with hashes, metadata and citations into this repository. Validate and publish.
6. Verify Pages, desktop/mobile accessibility and PDF downloads, links, filters, and correction/version workflow.
7. Stop when all nominated candidate families have documented dispositions and approved releases are hosted; do not endlessly expand research.

## Resume instructions
Read EDITORIAL.md, this file and intake/candidates.json first. Record every disposition and evidence link durably. Update state after each meaningful batch. Work in the archive only. Human intervention: Pages source configuration if not already enabled, and initial author approval. No invented evidence, test outcomes or progress.
