# Student Attendance Manager

A mini-project built with HTML, CSS and JavaScript.

## Features
- Add student details (roll number, name, class) and delete students
- Mark Present / Absent for any date up to today
- View attendance records
- Calculate attendance percentage: `present / (present + absent) x 100`
- Report with low-attendance remark (below 75%), CSV download and print

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design |
| `attendance.js` | Calculations and validation |
| `script.js` | Page interaction and storage |
| `tests.js` | Automated tests |

Data is stored in the browser's `localStorage`. It stays on that device and browser only.

## 1. Setup in VS Code
1. Install VS Code, Git and Node.js (LTS).
2. In VS Code, sign in to GitHub and enable GitHub Copilot (see the Copilot setup option in the status bar).
3. Open this folder using **File > Open Folder**.
4. Open `index.html` in a browser (or use the Live Server extension).

## 2. AI-assisted programming with Copilot
Try these in Copilot Chat. To practise, create a new empty folder, build step by step, and compare with this code. Copilot's answers will differ.

1. "Create an HTML page with a form for roll number, name and class, and tables for attendance and reports."
2. "Write a JavaScript function that adds a student and rejects blank fields and duplicate roll numbers."
3. "Write functions to mark attendance by date without double counting the same day."
4. "Calculate attendance percentage and handle students with no records."
5. "Generate a CSV report and escape quotes correctly."
6. "Write Node.js tests using node:test for attendance.js."

Review every suggestion before accepting it. Ask `/explain` on any code you don't understand.

## 3. Debugging
1. Press **F12** in the browser and check the **Console** for errors.
2. Set breakpoints in the browser's **Sources** tab, or in VS Code with **Run and Debug**.
3. Select the faulty code and ask Copilot: `/fix <paste the error message>`.

Practice exercise (change, observe, fix, then undo):

| Introduce this bug | What you should see |
|---|---|
| In `script.js`, change `$("saveBtn")` to `$("savebtn")` | Console error; page script stops at that line |
| In `attendance.js`, change `present / total` to `absent / total` | Percentage test fails |
| In `script.js`, remove `event.preventDefault();` | Page reloads on adding a student |

Record your own debugging work here for your submission:

| Problem | Copilot prompt used | Fix | Result |
|---|---|---|---|
| | | | |

## 4. Testing
Run in the VS Code terminal:

    node --test tests.js

Manual test cases (fill in the last column):

| # | Action | Expected result | Pass/Fail |
|---|---|---|---|
| 1 | Add a valid student | Appears in marking and report tables | |
| 2 | Add the same roll number again | Error message | |
| 3 | Save with no status selected | Error message | |
| 4 | Mark Present and save | Record shown, 100.00% | |
| 5 | Mark Absent on another date | 50.00%, Low attendance | |
| 6 | Refresh the page | Data remains | |
| 7 | Download CSV | File matches report | |
| 8 | Delete a student | Student and records removed | |

## 5. Publish on GitHub
1. On github.com, create a new **public** repository named `student-attendance` without a README.
2. In the VS Code terminal, inside this folder (replace `YOUR-USERNAME`):

        git init
        git add .
        git commit -m "Add student attendance management app"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/student-attendance.git
        git push -u origin main

    If Git asks who you are, set `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then commit again.
3. In the repository, open **Settings > Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a few minutes the app is live at `https://YOUR-USERNAME.github.io/student-attendance/`.

Use only made-up student data in demos and screenshots.

## Limitations and future scope
No login, no shared database, and no editing of student details. These could be added with a backend.
