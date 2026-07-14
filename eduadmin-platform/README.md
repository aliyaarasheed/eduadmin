# EduAdmin — Institution Management Platform

A single-page admin platform styled after ETLAB/CampuSoft — the KTU-style college ERP portal — covering admissions, batches, attendance, tests, timetable, and communication.

## Run it
No build step needed — it's a single static file using React (CDN) + Tailwind (CDN).

- **Quickest:** open `index.html` directly in a browser.
- **Live Server (VS Code):** install the "Live Server" extension, right-click `index.html` → "Open with Live Server".
- **Deploy:** drag the folder into [app.netlify.com/drop](https://app.netlify.com/drop) for an instant public URL.

## Modules
1. **Dashboard** — real-time stats, attendance trend, fee-status split, batch capacity, recent test results
2. **Courses & Batches** — course catalogue with fee/duration, batch capacity tracking, create-batch flow
3. **Student Management** — admission approval, search/filter, per-student profile (attendance, internal marks, fee status)
4. **Attendance** — daily per-batch marking (Present / Absent / Late / OD), auto absentee-notification queue, weekly trend
5. **Tests & Study Materials** — test bank with average scores, materials library (PDF/Video/Assignment), AI question-generation flow (simulated)
6. **Class Timetable** — weekly grid with faculty and room assignments
7. **Communication** — broadcast composer (audience + channel), live notification feed

## Design notes
- Visual language deliberately mirrors ETLAB: navy-blue top navbar with institute branding, plain-text left sidebar menu, breadcrumb trail, striped/bordered data tables, and flat Bootstrap-era buttons.
- Attendance follows the **75% minimum eligibility rule** (the KTU/ETLAB convention familiar from Kerala engineering colleges) — students below the threshold are flagged for condonation.
- "OD" (On Duty) is included as a distinct attendance state alongside Present/Absent/Late.
- All data is in-memory mock data (seeded on load) so every action — approving a student, marking attendance, creating a batch/test, sending a broadcast — updates the UI live via React state.

## Stack
React 18 (UMD/CDN), Tailwind CSS (CDN), Recharts for charts. No backend — this is a frontend-only demo; swap the mock data functions for real API calls (FastAPI/Express + MySQL/MongoDB) to make it production-ready.
