# Tower attribution audit — 2026-12-02 local

Source inspected: Johannes Waldmann, *The Combinator S*, Information and Computation 159 (2000), 2–21, DOI 10.1006/inco.2000.2874, Example 1, printed p. 2. Accessible text: https://core.ac.uk/download/pdf/82822105.pdf . PDF screenshot retrieval failed; text extraction was legible for the defining formulas. 

Waldmann explicitly attributes Example 1 to Zachos [22]. In Waldmann's notation T = SS, X_0 = STT, X_(n+1) = T X_n. Thus the consolidated Lemora manuscript's B, A, T_n correspond exactly to Waldmann's T, X_0, X_n. The older example concerns infinite reduction of X_0 X_0 and upward/downward tower transitions. The new manuscript must not claim invention of the tower family or its basic downward contraction. Its restricted selector, adapter, frame and iterator claims have distinct endpoints and hypotheses; this comparison is not an exhaustive novelty search.

Original reference: Efstathios Zachos, *Kombinatorische Logik und S-Terme*, 1978, ETH Zürich, Berichte des Instituts für Informatik 26, DOI https://doi.org/10.3929/ethz-a-000136021 . Bibliographic metadata corroborated by indexed ETH Library record and Wolfram bibliography. Direct DOI access failed; original dissertation text not inspected. Cite Zachos via Waldmann Example 1 and qualify the indirect attribution; do not present the dissertation as directly checked.

Next upstream wording: identify the tower correspondence explicitly and distinguish inherited recurrence from the paper's calling-convention derivations. Add original bibliographic entry with indirect-attribution wording. No mathematical claim or release status changed. Fresh Lean/Rust replay and wider overlap review remain outstanding.
