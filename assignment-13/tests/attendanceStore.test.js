import { describe, it, expect } from 'vitest';
import { createAttendanceStore } from '../store/store';
import { addStudent, updateStudent, deleteStudent } from '../store/studentsSlice';
import {
  markAttendance,
  updateAttendanceRecord,
  setThreshold,
  saveAttendanceAsync
} from '../store/attendanceSlice';
import {
  setStudentSearch,
  setSessionDate,
  setSessionSubject,
  setSessionSemester,
  setSessionSection
} from '../store/filtersSlice';
import {
  selectAllStudents,
  selectFilteredStudents,
  selectSessionSummaryCounts,
  selectStudentAttendanceStats,
  selectBelowThresholdStudents,
  selectAttendanceMeta,
  selectSummaryBySubject
} from '../store/selectors';

describe('Assignment 13: Redux Toolkit Student Attendance Store', () => {
  it('adds, updates, searches, and deletes student records cleanly', () => {
    const store = createAttendanceStore();
    const initialCount = selectAllStudents(store.getState()).length;

    store.dispatch(
      addStudent({
        id: 'CS-2026-999',
        name: 'Kiran Rao',
        department: 'Computer Science',
        semester: '6',
        section: 'A',
        email: 'kiran@college.edu'
      })
    );
    expect(selectAllStudents(store.getState()).length).toBe(initialCount + 1);

    // Duplicate ID prevented
    store.dispatch(
      addStudent({
        id: 'CS-2026-999',
        name: 'Duplicate',
        department: 'Computer Science',
        semester: '6',
        section: 'A',
        email: 'dup@college.edu'
      })
    );
    expect(selectAllStudents(store.getState()).length).toBe(initialCount + 1);

    store.dispatch(updateStudent({ id: 'CS-2026-999', name: 'Kiran Rao Updated' }));
    store.dispatch(setStudentSearch('Kiran'));
    expect(selectFilteredStudents(store.getState())[0].name).toBe('Kiran Rao Updated');

    store.dispatch(deleteStudent('CS-2026-999'));
    expect(selectFilteredStudents(store.getState())).toHaveLength(0);
  });

  it('prevents duplicate attendance entries for same student/subject/date and allows explicit update', () => {
    const store = createAttendanceStore();
    const targetDate = '2026-10-15';
    const subject = 'React & Web Engineering';

    store.dispatch(setSessionDate(targetDate));
    store.dispatch(setSessionSubject(subject));
    store.dispatch(setSessionSemester('6'));
    store.dispatch(setSessionSection('A'));

    store.dispatch(
      markAttendance({
        studentId: 'CS-2026-001',
        subject,
        semester: '6',
        section: 'A',
        date: targetDate,
        status: 'P'
      })
    );
    expect(selectAttendanceMeta(store.getState()).duplicateNotice).toBeNull();

    // Attempting duplicate markAttendance must be blocked
    store.dispatch(
      markAttendance({
        studentId: 'CS-2026-001',
        subject,
        semester: '6',
        section: 'A',
        date: targetDate,
        status: 'A'
      })
    );
    expect(selectAttendanceMeta(store.getState()).duplicateNotice).toContain('Duplicate entry prevented');

    // Explicit update succeeds
    store.dispatch(
      updateAttendanceRecord({
        studentId: 'CS-2026-001',
        subject,
        semester: '6',
        section: 'A',
        date: targetDate,
        status: 'PL'
      })
    );
    const counts = selectSessionSummaryCounts(store.getState());
    expect(counts.internship).toBe(1);
    expect(counts.present).toBe(0);
  });

  it('computes attendance percentages, identifies below-threshold students, and runs saveAttendanceAsync thunk', async () => {
    const store = createAttendanceStore();

    // Default threshold is 45%; seed data has CS-2026-003 (25%) and CS-2026-005 (33%) below 45%
    const lowStudents = selectBelowThresholdStudents(store.getState());
    expect(lowStudents.map((s) => s.id)).toEqual(expect.arrayContaining(['CS-2026-003', 'CS-2026-005']));

    // Raise threshold to 80% -> CS-2026-004 (75%) also falls below
    store.dispatch(setThreshold(80));
    const stats = selectStudentAttendanceStats(store.getState());
    const meera = stats.find((s) => s.id === 'CS-2026-004');
    expect(meera?.percentage).toBe(75);
    expect(selectBelowThresholdStudents(store.getState()).some((s) => s.id === 'CS-2026-004')).toBe(true);

    // Subject summary & async save
    expect(selectSummaryBySubject(store.getState()).length).toBeGreaterThan(0);

    await store.dispatch(
      saveAttendanceAsync([
        { studentId: 'CS-2026-001', subject: 'React & Web Engineering', date: '2026-10-15', status: 'P' }
      ])
    );
    expect(selectAttendanceMeta(store.getState()).saveStatus).toBe('succeeded');
  });
});
