'use strict';
// The calculation, without anything from the screen, so that test.js can run it.
// EXAMPLE: replace this with the work of the new tool.
const Calc = {
  // rows: a table as Kit.parseCsv returns it, with the column names in the first row.
  summary(rows) {
    const [head = [], ...body] = rows;
    return head.map((name, i) => {
      const filled = body.map((r) => (r[i] ?? '').trim()).filter(Boolean), numbers = filled.map(Kit.number).filter((n) => n !== null);
      const numeric = numbers.length > 0 && numbers.length === filled.length;
      return { name, filled: filled.length, missing: body.length - filled.length,
        min: numeric ? numbers.reduce((a, b) => Math.min(a, b)) : null,
        mean: numeric ? numbers.reduce((a, b) => a + b, 0) / numbers.length : null,
        max: numeric ? numbers.reduce((a, b) => Math.max(a, b)) : null };
    });
  },
};
globalThis.Calc = Calc;
