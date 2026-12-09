# Assignment 13: Student Attendance Management System (Redux Toolkit)

## Redux Toolkit Architecture
- **`configureStore()`** ([store.js](store/store.js)): Centralized store combining `students`, `subjects`, `attendance`, `filters`, and `logs` slices with custom persistence/logging middleware.
- **Multiple Slices**:
  - [studentsSlice.js](store/studentsSlice.js): Student CRUD (`addStudent`, `updateStudent`, `deleteStudent`) and `fetchStudentsAsync` thunk.
  - [attendanceSlice.js](store/attendanceSlice.js): Attendance marking (`P`, `A`, `L`, `PL`, `E`), duplicate prevention for `(studentId, subject, date)`, explicit record updates, configurable threshold, and `saveAttendanceAsync` thunk.
  - [filtersSlice.js](store/filtersSlice.js) & [subjectsSlice.js](store/subjectsSlice.js): Search/class/report filters and subject management.
- **Memoized Selectors (`createSelector`)** ([selectors.js](store/selectors.js)): Computes session counts, individual student percentages, below-threshold alerts (e.g., `< 45%`), and subject/daily/monthly summaries.
- **Charts & CSV Export**: Recharts attendance percentage bar chart (with threshold reference line), status distribution pie chart, and CSV report export.
- **Automated Tests**: Vitest unit tests covering reducers, duplicate prevention, selectors, and async thunks (`npm test`).
