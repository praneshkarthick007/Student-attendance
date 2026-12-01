// Page code: reads input, updates tables and saves data in the browser.

const $ = id => document.getElementById(id);

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

let students = load("sam_students", []);
let records = load("sam_records", {});

function save() {
  try {
    localStorage.setItem("sam_students", JSON.stringify(students));
    localStorage.setItem("sam_records", JSON.stringify(records));
    return true;
  } catch {
    showMessage("Could not save data in this browser.", true);
    return false;
  }
}

function showMessage(text, isError = false) {
  $("message").textContent = text;
  $("message").className = isError ? "error" : "";
}

// Local date as YYYY-MM-DD (toISOString would give the UTC date).
function today() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// textContent (not innerHTML) keeps user input from running as code.
function addRow(body, values) {
  const row = body.insertRow();
  for (const value of values) {
    const cell = row.insertCell();
    if (value instanceof Node) cell.appendChild(value);
    else cell.textContent = value;
  }
  return row;
}

function emptyRow(body, columns, text) {
  const cell = body.insertRow().insertCell();
  cell.colSpan = columns;
  cell.textContent = text;
}

function renderMarking() {
  const body = $("markBody");
  body.replaceChildren();
  const day = records[$("date").value] || {};
  for (const s of students) {
    const select = document.createElement("select");
    select.dataset.roll = s.roll;
    select.setAttribute("aria-label", `Status for ${s.name}`);
    select.add(new Option("-- Select --", ""));
    select.add(new Option("Present", "Present"));
    select.add(new Option("Absent", "Absent"));
    select.value = day[s.roll] || "";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "danger";
    button.textContent = "Delete";
    button.addEventListener("click", () => deleteStudent(s.roll));

    addRow(body, [s.roll, s.name, select, button]);
  }
  if (!students.length) emptyRow(body, 4, "No students added yet.");
}

function renderRecords() {
  const body = $("recordBody");
  body.replaceChildren();
  for (const date of Object.keys(records).sort().reverse()) {
    for (const s of students) {
      const status = records[date][s.roll];
      if (!status) continue;
      const row = addRow(body, [date, s.roll, s.name, status]);
      row.cells[3].className = status.toLowerCase();
    }
  }
  if (!body.rows.length) emptyRow(body, 4, "No attendance marked yet.");
}

function renderReport() {
  const body = $("reportBody");
  body.replaceChildren();
  const report = buildReport(students, records);
  for (const r of report) {
    const row = addRow(body, [r.roll, r.name, r.className, r.present, r.absent,
      formatPercentage(r.percentage), r.remark]);
    if (r.remark === "Low attendance") row.cells[6].className = "low";
  }
  if (!report.length) emptyRow(body, 7, "Nothing to report yet.");
  const low = report.filter(r => r.remark === "Low attendance").length;
  $("summary").textContent =
    `Total students: ${report.length} | Below 75%: ${low} | Report date: ${today()}`;
}

function renderAll() {
  renderMarking();
  renderRecords();
  renderReport();
}

function deleteStudent(roll) {
  if (!confirm(`Delete student ${roll} and their attendance?`)) return;
  students = students.filter(s => s.roll !== roll);
  for (const date of Object.keys(records)) {
    delete records[date][roll];
    if (!Object.keys(records[date]).length) delete records[date];
  }
  if (save()) showMessage("Student deleted.");
  renderAll();
}

$("studentForm").addEventListener("submit", event => {
  event.preventDefault();
  try {
    students = addStudent(students, {
      roll: $("roll").value,
      name: $("name").value,
      className: $("className").value
    });
    if (save()) showMessage("Student added.");
    event.target.reset();
    renderAll();
  } catch (error) {
    showMessage(error.message, true);
  }
});

$("saveBtn").addEventListener("click", () => {
  const statuses = {};
  for (const select of document.querySelectorAll("#markBody select")) {
    if (select.value) statuses[select.dataset.roll] = select.value;
  }
  try {
    records = markAttendance(records, $("date").value, statuses);
    if (save()) showMessage(`Attendance saved for ${$("date").value}.`);
    renderAll();
  } catch (error) {
    showMessage(error.message, true);
  }
});

$("date").addEventListener("change", renderMarking);

$("csvBtn").addEventListener("click", () => {
  const csv = toCSV(buildReport(students, records));
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
  link.download = `attendance-report-${today()}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
});

$("printBtn").addEventListener("click", () => window.print());

$("date").value = today();
$("date").max = today();
renderAll();
