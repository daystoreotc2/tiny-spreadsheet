# v5 — tiny-spreadsheet-01-run-20261201
v4 + fixes: (1) cycles precomputed by reachability, so #CIRC! beats errors
via ranges; (2) ranges normalised min/max; (3) arity guards -> #VALUE!
instead of crashes (IF 2-3, VLOOKUP 3-4, INDEX 2-3, MATCH 2-3, DATE 3,
YEAR/MONTH/DAY 1, LEFT/RIGHT 1-2, LEN 1).
Source: ~/workspace/makefun/spreadsheet-v5/v5.mjs (8,235 B).
Fuzz v5 vs v1 (30 seeds x 10, 21,893 cells): 0 divergent; edge 52/52 match.
grade-local: 1,000,000/1,000,000, 10/10, 10,000/10,000 checks.
