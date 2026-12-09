import { createSelector } from '@reduxjs/toolkit';

export const selectAllStudents = (state) => state.students.list;
export const selectStudentsStatus = (state) => ({
  status: state.students.status,
  error: state.students.error
});
export const selectAllSubjects = (state) => state.subjects.list;
export const selectAllAttendanceRecords = (state) => state.attendance.records;
export const selectAttendanceMeta = (state) => ({
  threshold: state.attendance.threshold,
  saveStatus: state.attendance.saveStatus,
  saveError: state.attendance.saveError,
  lastSavedAt: state.attendance.lastSavedAt,
  duplicateNotice: state.attendance.duplicateNotice
});
export const selectFilters = (state) => state.filters;

const ATTENDED_CODES = new Set(['P', 'PL', 'E', 'L']);

export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) => {
    const q = filters.studentSearch.trim().toLowerCase();
    return students.filter((s) => {
      if (filters.studentDepartment !== 'All' && s.department !== filters.studentDepartment) return false;
      if (filters.studentSemester !== 'All' && s.semester !== filters.studentSemester) return false;
      if (filters.studentSection !== 'All' && s.section !== filters.studentSection) return false;
      if (q) {
        const hay = `${s.id} ${s.name} ${s.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }
);

export const selectClassRegisteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) =>
    students.filter(
      (s) =>
        s.semester === filters.sessionSemester &&
        s.section === filters.sessionSection
    )
);

export const selectSessionRecordsMap = createSelector(
  [selectAllAttendanceRecords, selectFilters],
  (records, filters) => {
    const map = {};
    for (const rec of records) {
      if (
        rec.date === filters.sessionDate &&
        rec.subject === filters.sessionSubject &&
        rec.semester === filters.sessionSemester &&
        rec.section === filters.sessionSection
      ) {
        map[rec.studentId] = rec;
      }
    }
    return map;
  }
);

export const selectSessionSummaryCounts = createSelector(
  [selectClassRegisteredStudents, selectSessionRecordsMap],
  (classStudents, recordsMap) => {
    const counts = {
      totalStudents: classStudents.length,
      markedCount: 0,
      present: 0,
      absent: 0,
      late: 0,
      internship: 0,
      engagement: 0
    };

    for (const student of classStudents) {
      const rec = recordsMap[student.id];
      if (!rec) continue;
      counts.markedCount += 1;
      if (rec.status === 'P') counts.present += 1;
      else if (rec.status === 'A') counts.absent += 1;
      else if (rec.status === 'L') counts.late += 1;
      else if (rec.status === 'PL') counts.internship += 1;
      else if (rec.status === 'E') counts.engagement += 1;
    }

    return counts;
  }
);

export const selectStudentAttendanceStats = createSelector(
  [selectAllStudents, selectAllAttendanceRecords],
  (students, records) => {
    return students.map((student) => {
      const studentRecords = records.filter((r) => r.studentId === student.id);
      const total = studentRecords.length;
      const present = studentRecords.filter((r) => r.status === 'P').length;
      const absent = studentRecords.filter((r) => r.status === 'A').length;
      const late = studentRecords.filter((r) => r.status === 'L').length;
      const internship = studentRecords.filter((r) => r.status === 'PL').length;
      const engagement = studentRecords.filter((r) => r.status === 'E').length;
      const credited = studentRecords.filter((r) => ATTENDED_CODES.has(r.status)).length;
      const percentage = total > 0 ? Math.round((credited / total) * 100) : 100;

      return {
        ...student,
        totalClasses: total,
        present,
        absent,
        late,
        internship,
        engagement,
        credited,
        percentage
      };
    });
  }
);

export const selectBelowThresholdStudents = createSelector(
  [selectStudentAttendanceStats, (state) => state.attendance.threshold],
  (stats, threshold) =>
    stats.filter((s) => s.totalClasses > 0 && s.percentage < threshold)
);

export const selectFilteredReportRecords = createSelector(
  [selectAllAttendanceRecords, selectAllStudents, selectFilters],
  (records, students, filters) => {
    const studentById = {};
    for (const s of students) studentById[s.id] = s;

    return records
      .map((r) => {
        const st = studentById[r.studentId];
        return {
          ...r,
          studentName: st?.name || 'Unknown Student',
          department: st?.department || 'Unknown'
        };
      })
      .filter((r) => {
        if (filters.reportStudentId !== 'All' && r.studentId !== filters.reportStudentId) return false;
        if (filters.reportSubject !== 'All' && r.subject !== filters.reportSubject) return false;
        if (filters.reportSemester !== 'All' && r.semester !== filters.reportSemester) return false;
        if (filters.reportStartDate && r.date < filters.reportStartDate) return false;
        if (filters.reportEndDate && r.date > filters.reportEndDate) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }
);

export const selectSummaryBySubject = createSelector(
  [selectFilteredReportRecords],
  (records) => {
    const map = {};
    for (const r of records) {
      if (!map[r.subject]) {
        map[r.subject] = { subject: r.subject, total: 0, credited: 0, absent: 0, late: 0 };
      }
      map[r.subject].total += 1;
      if (ATTENDED_CODES.has(r.status)) map[r.subject].credited += 1;
      if (r.status === 'A') map[r.subject].absent += 1;
      if (r.status === 'L') map[r.subject].late += 1;
    }
    return Object.values(map).map((item) => ({
      ...item,
      percentage: item.total > 0 ? Math.round((item.credited / item.total) * 100) : 0
    }));
  }
);

export const selectSummaryByDateOrMonth = createSelector(
  [selectFilteredReportRecords, selectFilters],
  (records, filters) => {
    const isMonthly = filters.reportMode === 'monthly';
    const map = {};
    for (const r of records) {
      const bucket = isMonthly ? r.date.slice(0, 7) : r.date;
      if (!map[bucket]) {
        map[bucket] = {
          period: bucket,
          total: 0,
          present: 0,
          absent: 0,
          late: 0,
          internship: 0,
          engagement: 0,
          credited: 0
        };
      }
      map[bucket].total += 1;
      if (r.status === 'P') map[bucket].present += 1;
      else if (r.status === 'A') map[bucket].absent += 1;
      else if (r.status === 'L') map[bucket].late += 1;
      else if (r.status === 'PL') map[bucket].internship += 1;
      else if (r.status === 'E') map[bucket].engagement += 1;
      if (ATTENDED_CODES.has(r.status)) map[bucket].credited += 1;
    }
    return Object.values(map)
      .sort((a, b) => b.period.localeCompare(a.period))
      .map((item) => ({
        ...item,
        percentage: item.total > 0 ? Math.round((item.credited / item.total) * 100) : 0
      }));
  }
);
