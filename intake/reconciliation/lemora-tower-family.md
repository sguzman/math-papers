# Pure-S tower calling conventions — family reconciliation

Pinned branch: [frontier14-proof-resume at 423f72506616a8fc3cff4de99e2c99d69003ce14](https://github.com/sguzman/lemora/tree/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator).

**Editorial recommendation:** one coherent manuscript, not three independent releases. Keep all three source records until a real replacement exists. This is a proposal, not a change of upstream source or an assertion that a merged paper already exists.

| Source | Distinct contribution |
|---|---|
| A01 | Symbolic zero/positive head paths, substitution, unequal arity and marker duplication |
| A02 | Closed adapter, passive register frame, normal-register LO lifting, syntactic decoder |
| B02 | Arbitrary-term strict LO iterator, equal-arity dispatch, active-frontier push, retained trailing branch |

The pinned [A02 calling convention record](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/A02_CALLING_CONVENTION.md) explicitly presents the iterator as a continuation of A02 and identifies restricted calling convention as verified, not machine simulation. All three use [A01Selector.lean](https://github.com/sguzman/lemora/blob/423f72506616a8fc3cff4de99e2c99d69003ce14/problems/wolfram-s-combinator/A01Selector.lean), blob 5b63df203de96f2ecbdfd1253f8c3abb9e5fc536; source declarations and audit commands exist, not freshly replayed. This supports consolidation, not double-counted verification.

A02's apparent strategy discrepancy can be resolved by distinguishing the proved strict-LO macro for normal registers from the unproved general machine correspondence. Portable reproduction instructions replace machine-specific absolute paths upstream. The finite failed adapter searches are optional bounded negative evidence, not universal impossibility.

## Separate regular-event family

The main regular-separators source (79da86ff9a0c1862ada9d86c0bf7dfca40438ee1) has twelve sections including thirteen-leaf results; the frontier branch version is longer and adds a fourteen-leaf section and additional external controller discussion. Do not silently replace the main version with the longer one or duplicate the separate frontier14 classification. Review the revisions and partition the general regular-event results from the finite classification before release. The separate frontier14 commission remains deferred.

See [proposed tower commission](../../commissions/lemora-tower-calling-conventions.md). No change to candidate disposition counts until a verified replacement exists.
