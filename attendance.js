// Core logic only (no page code), so it can be tested with Node.js.

const MINIMUM_PERCENTAGE = 75;

// Returns a new student list; throws if the input is invalid.
function addStudent(students, { roll, name, className }) {
  const student = {
    roll: String(roll).trim().toUpperCase(),
    name: String(name).trim(),
    className: String(className).trim()
  };
  if (!student.roll || !student.name || !student.className) {
    throw new Error("All fields are required.");
  }
  if (students.some(s => s.roll === student.roll)) {
    throw new Error("Roll number already exists.");
  }
  return [...students, student];
}

// records format: { "2026-12-01": { "R1": "Present" } }
// Saving the same date again updates it, so days are never counted twice.
function markAttendance(records, date, statuses) {
  if (!date) throw new Error("Please select a date.");
  const entries = Object.entries(statuses);
  if (entries.length === 0) throw new Error("Select Present or Absent for at least one student.");
  if (entries.some(([, status]) => status !== "Present" && status !== "Absent")) {
    throw new Error("Status must be Present or Absent.");
  }
  return { ...records, [date]: { ...records[date], ...statuses } };
}

function getStats(records, roll) {
  let present = 0;
  let absent = 0;
  for (const day of Object.values(records)) {
    if (day[roll] === "Present") present++;
    if (day[roll] === "Absent") absent++;
  }
  const total = present + absent;
  // null means "no data yet", which is different from 0%.
  const percentage = total === 0 ? null : (present / total) * 100;
  return { present, absent, total, percentage };
}

function buildReport(students, records) {
  return students.map(student => {
    const stats = getStats(records, student.roll);
    let remark = "No data";
    if (stats.percentage !== null) {
      remark = stats.percentage >= MINIMUM_PERCENTAGE ? "Satisfactory" : "Low attendance";
    }
    return { ...student, ...stats, remark };
  });
}

function formatPercentage(value) {
  return value === null ? "-" : value.toFixed(2) + "%";
}

function toCSV(report) {
  const escape = value => {
    let text = String(value);
    if (/^[=+\-@]/.test(text) && text !== "-") text = "'" + text; // stop spreadsheet formulas
    return '"' + text.replace(/"/g, '""') + '"';
  };
  const header = ["Roll No", "Name", "Class", "Present", "Absent", "Percentage", "Remark"];
  const rows = report.map(r =>
    [r.roll, r.name, r.className, r.present, r.absent, formatPercentage(r.percentage), r.remark]);
  return [header, ...rows].map(row => row.map(escape).join(",")).join("\n");
}

if (typeof module !== "undefined") {
  module.exports = { addStudent, markAttendance, getStats, buildReport, formatPercentage, toCSV };
}
