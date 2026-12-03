# Commission: IntegraX exponential approximation release preparation

- Linked candidate: `integrax-exponential-approximation`
- Title: Exponential Approximation as a Lossless Integer Codec: A bounded negative result on enwik9
- Owner: sguzman/integrax; source branch research/exponential-approximation
- Baseline: 19872eab7d03da34e42af6bca820958b9f87f95f
- Authorization/status: in-progress; approved. Approved by owner on 2026-12-02 for the exact preparation scope; see [authorization record](../intake/reconciliation/author-decision-packet.md). Final publication approval remains separate. Use dedicated editorial branches where needed; preserve active research.

## Scope and deliverables

Prepare the existing bounded negative-result computational report. Review cost model, clipped root search, directed interval pruning and exact residual decoding against pinned implementation and records EA02–EA11. Reconcile synthetic controls, corpus acquisition and failed isolation attempt, successful isolated run and hierarchy/factor pilots. Confirm every reported measurement and distinguish exact finite-domain rejection from heuristic search. Review relevant compression/description-length literature and attribution. If material claims cannot be supported, narrow or defer.

The 18 sample rows sum to 31,488 raw bytes, 31,620 IEX1 bytes and 12,976 Zstandard bytes. Samples overlap and are not representative. Preserve the separate EA08 model/base-2–64 restriction of the 2,030-candidate prefix screen; no full-corpus encoding, universal impossibility or contest eligibility claim. Do not expand the experiment to find a win.

## Evidence and acceptance

- Pinned [EA10-E002](https://github.com/sguzman/integrax/blob/8dd4a4196ae21664e843513c5437c248f3d8362b/research/exponential/records/EA10-E002.json) and [successful run 46080789914](https://github.com/sguzman/integrax/actions/runs/46080789914). Existing evidence verified at record/status level; inspect implementation and remaining records. Re-run bounded controls only where necessary to resolve discrepancies; no new full-corpus campaign required. Document any artifact expiry or inability to replay.
- No formal proof in Lean requested: distinguish proof arguments, executable regression and measured observations.
- Confirm author attribution and AI-assistance disclosure; distinguish the approved CC BY 4.0 manuscript licensing policy from the unchanged [competition-restricted source license](https://github.com/sguzman/integrax/blob/19872eab7d03da34e42af6bca820958b9f87f95f/LICENSE) and copyright. No software relicensing; apply CC BY 4.0 to cleared original manuscript content, subject to final artifact approval, preserve applicable notices and identify separately licensed material.
- No tracked PDF at baseline. Provide reproducible LaTeX build, matching source/PDF, SHA-256 and rendering checks; correct bibliography and presentation if needed. Return pinned handoff and limitations. Separate author approval before release.

## Non-goals

No compression search expansion, codec development, contest entry, new universal lower bound, or substantive research on the separate arithmetic-description-length prospect. See [assessment](../intake/assessments/integrax-exponential-approximation.md).

## Execution checkpoint — 2026-12-02

[Editorial source commit](https://github.com/sguzman/integrax/commit/6d233fabc20c8aac2b17df53c510978544a3b88f) verified. Personal byline, disclosure and CC BY manuscript intent prepared. Selected EA02/EA08/EA09 implementation sections and EA02, EA03, EA08, EA11 and hosted record fields reviewed. Full evidence audit, literature review and PDF build remain outstanding. No fresh experiment or software relicensing. Main and original research branch preserved.

## Experimental evidence cross-check

[Audit](../intake/assessments/integrax-evidence-crosscheck.md): 18 corpus rows / 108 numerical cells match pinned record, totals independently recomputed; synthetic and hierarchy records and relevant codec source inspected. No new experiment or full implementation/security audit. Literature and final gates remain.
