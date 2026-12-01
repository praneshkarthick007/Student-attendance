const test = require("node:test");
const assert = require("node:assert");
const a = require("./attendance.js");

const input = { roll: "r1", name: "Asha", className: "CSE-A" };

test("adds a student", () => {
  assert.strictEqual(a.addStudent([], input)[0].roll, "R1");
});

test("rejects duplicate roll numbers", () => {
  const list = a.addStudent([], input);
  assert.throws(() => a.addStudent(list, { ...input, roll: " R1 " }), /already exists/);
});

test("rejects blank fields", () => {
  assert.throws(() => a.addStudent([], { ...input, name: "  " }), /required/);
});

test("rejects missing date, empty marks and bad status", () => {
  assert.throws(() => a.markAttendance({}, "", { R1: "Present" }));
  assert.throws(() => a.markAttendance({}, "2026-12-01", {}));
  assert.throws(() => a.markAttendance({}, "2026-12-01", { R1: "Late" }));
});

test("calculates percentage", () => {
  let r = a.markAttendance({}, "2026-11-28", { R1: "Present" });
  r = a.markAttendance(r, "2026-11-30", { R1: "Present" });
  r = a.markAttendance(r, "2026-12-01", { R1: "Absent" });
  assert.strictEqual(a.formatPercentage(a.getStats(r, "R1").percentage), "66.67%");
});

test("re-saving a date does not double count", () => {
  let r = a.markAttendance({}, "2026-12-01", { R1: "Absent" });
  r = a.markAttendance(r, "2026-12-01", { R1: "Present" });
  assert.strictEqual(a.getStats(r, "R1").total, 1);
  assert.strictEqual(a.getStats(r, "R1").percentage, 100);
});

test("report remarks, including the 75% boundary", () => {
  const students = a.addStudent([], input);
  assert.strictEqual(a.buildReport(students, {})[0].remark, "No data");
  const r = {};
  ["Present", "Present", "Present", "Absent"].forEach((s, i) => (r[`2026-11-0${i + 1}`] = { R1: s }));
  assert.strictEqual(a.buildReport(students, r)[0].remark, "Satisfactory");
});

test("CSV escapes quotes and formulas", () => {
  const students = a.addStudent([], { ...input, name: '=A "B"' });
  assert.ok(a.toCSV(a.buildReport(students, {})).includes(`"'=A ""B"""`));
});
