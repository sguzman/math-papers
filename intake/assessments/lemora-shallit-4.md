# Lemora — Shorter replacement words and a rank-suffix obstruction in word separation

**Disposition:** Candidate; preliminary source screening, not admitted.  
**Candidate:** `lemora-problems-shallit-4-paper-replacement-and-rank`  
**Source:** [pinned LaTeX](https://github.com/sguzman/lemora/blob/79da86ff9a0c1862ada9d86c0bf7dfca40438ee1/problems/shallit-4/paper/replacement-and-rank.tex)  
**Source blob:** `885f597bf19037ebd79a05b87df503e515f3d09e`

## Scope and editorial findings

Existential universal replacement word length O(N log² N), standard pair-graph minimum-rank word compression, and exponential obstruction for a universal minimum-rank word over all complete binary tables.

Replacement word construction uses averaging across N^(4N+2) table/pair triples; it is not asserted polynomial-time. The lower bound 2^(N−1)+N−2 counts all distinct length-(N−1) substrings required by pattern detector automata. The full common-suffix obstruction need not hold for the restricted variant alphabet. Standard pair-graph reasoning is attributed.

## Limitations and next action

Review endpoint fiber counting, good-block replacement and pattern detector rank equivalence; compare Nicol and Volkov. Overall DFA/NFA separation ratio unchanged. Finite Rust and scalar Lean diagnostics not whole-theorem proofs.

No tracked PDF at the preferred snapshot. Prepare reproducible build in the owning project or reproduce exact pinned source without substantive edits. Final personal authorship, AI-assistance disclosure and redistribution rights require confirmation; preserve applicable license notices. This is selected-section source screening, not independent proof review, fresh execution, or publication approval.
