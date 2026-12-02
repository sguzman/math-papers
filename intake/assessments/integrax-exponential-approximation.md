# IntegraX — Exponential Approximation as a Lossless Integer Codec

**Subtitle:** A bounded negative result on enwik9  
**Disposition:** Candidate; negative-result computational report, not admitted.  
**Source:** [pinned LaTeX](https://github.com/sguzman/integrax/blob/19872eab7d03da34e42af6bca820958b9f87f95f/research/exponential/paper/integrax-exponential.tex)  
**Source blob:** `44a10d4ca152b7736b4cfc20c60c096684a2822e`

## Scope and evidence

Exact cost accounting for arithmetic expression plus residual coding, bounded cost-aware root search, outward-rounded prefix screening, synthetic witnesses, and real-corpus sample comparisons. All 18 selected overlapping frames fall back to raw mode. This is a useful bounded failure, not a universal arithmetic-description lower bound.

Read the pinned [EA10-E002 record](https://github.com/sguzman/integrax/blob/8dd4a4196ae21664e843513c5437c248f3d8362b/research/exponential/records/EA10-E002.json), recomputed the sums across all 18 rows and confirmed all screen statuses raw-certified. Checked [run 46080789914](https://github.com/sguzman/integrax/actions/runs/46080789914) conclusion success; the record reports 18 isolated hash matches. No new corpus execution or artifact-byte verification.

| Format | Sum of selected frame bytes |
|---|---:|
| width | 31488 |
| arithmetic_bytes | 31620 |
| gzip_bytes | 13130 |
| xz_bytes | 14288 |
| zstd_bytes | 12976 |

The IEX1 overhead is 132 bytes (0.42%); Zstandard saves 58.79% on this overlapping aggregate only. The 32-byte prefix screen rejects 2,030 candidates in the EA08 single-power model with bases 2–64; it is not a full corpus round trip or an exhaustive expression search. The 15-byte near-power control is deliberately constructed. The reported unsuccessful initial acquisition and isolation attempts are kept distinct from the successful repeat.

## Remaining gates

- Check other pinned EA02–EA11 records and cost/pruning implementation, decode isolation evidence and comparative literature; no independent mathematical or implementation audit here.
- Preserve finite-domain limits, decoder-executable exclusion, biased synthetic controls and nonrepresentative overlapping samples. No contest eligibility or whole-corpus compression claim.
- Source discloses AI assistance and pending human review; final author identity and responsibility require confirmation.
- [Source license](https://github.com/sguzman/integrax/blob/19872eab7d03da34e42af6bca820958b9f87f95f/LICENSE) explicitly permits ordinary research publication but retains competition-use restriction, copyright and notice requirements. Preserve exact license with any distributed manuscript; confirm owner rights and avoid conflicting downstream permissions. Do not silently relicense.
- No tracked PDF. Reproduce exact source or commission upstream presentation corrections, verify bytes/hash and rendered pages.
- Keep prospective arithmetic-description-length paper distinct from this bounded exponential campaign; resolve overlap when that prospect becomes a manuscript.

No release authorized.
