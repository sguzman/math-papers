# Lemora — Trimming and scalar smoothing barriers for finite Sidon sets

**Disposition:** Candidate; preliminary source screening, not admitted.  
**Candidate:** `lemora-problems-erdos-30-paper-trimming-and-smoothing`  
**Source:** [pinned LaTeX](https://github.com/sguzman/lemora/blob/79da86ff9a0c1862ada9d86c0bf7dfca40438ee1/problems/erdos-30/paper/trimming-and-smoothing.tex)  
**Source blob:** `95a1fb9dd1bb4fb48cc8c9e77789a3a97ba5d555`

## Scope and editorial findings

Cyclic arc variance and deficit bound, scalar smoothing limitations and macroscopic averaging of collisions for integer Sidon sets embedded cyclically.

The collision limit uses k/√N→1 and fixed macroscopic modulus intervals; convolution density (2−s)^3/6 for 1≤s≤2 yields the stated mean [1−(1−η)^4]/(24η). Does not control exceptional moduli or shrinking intervals. The original target requires both signs of the error.

## Limitations and next action

Review arc containment, smoothing limits and weak convergence. Arcs.lean covers scalar arithmetic only; Rust finite tests are regression evidence. No unrestricted exponent improvement.

No tracked PDF at the preferred snapshot. Prepare a reproducible build in the owning project or reproduce exact pinned source in the archive without substantive edits. Personal authorship, AI-assistance disclosure and redistribution rights require final confirmation; preserve applicable license notices. This is selected-section source screening, not independent proof review, fresh computation, or publication approval.
