# Build log — tiny-spreadsheet-01-run-20261201

Entry: thunk-based spreadsheet evaluator, own code from SPEC.md + sheet.mjs.
Files: main.ts (240 B loader), p.br (Brotli-11 of the evaluator source), LICENSE (starter MIT).
Source kept at ~/workspace/makefun/dev/eval-src.ts (not submitted); earlier interpreter version backed up at /tmp/interp-main.ts.
Design: parse to AST, compile each formula to a JS thunk via new Function (lazy G cell getter, R range objects, V arg values), cycles by reachability (cell reaches itself), exact SPEC coercions/errors/dates.
Grades (kit grade-local, --driver process): practice 1,000,000/1,000,000, 10/10 answered, valid, ~0.13 s/run. Baseline plain-eval: 300,000. Differential vs sheet.mjs: 1,200/1,200 random workbooks exact.

NOTE 2026-12-02: p.br repacked as base64 text (p.b64) + loader decodes it, so the repo is pure UTF-8 for the GitHub connector push. Evaluator bytes unchanged; re-graded after repack.
