import { createSlice } from '@reduxjs/toolkit';
import { STUDENTS_STORAGE_KEY } from './studentsSlice';
import { SUBJECTS_STORAGE_KEY } from './subjectsSlice';
import { ATTENDANCE_STORAGE_KEY, THRESHOLD_STORAGE_KEY } from './attendanceSlice';

const logsSlice = createSlice({
  name: 'logs',
  initialState: {
    entries: []
  },
  reducers: {
    addLogEntry(state, action) {
      state.entries.unshift(action.payload);
      if (state.entries.length > 40) state.entries.length = 40;
    },
    clearLogEntries(state) {
      state.entries = [];
    }
  }
});

export const { addLogEntry, clearLogEntries } = logsSlice.actions;
export const logsReducer = logsSlice.reducer;
export const selectAttendanceLogs = (state) => state.logs.entries;

export const createAttendanceMiddleware = () => {
  return (storeApi) => (next) => (action) => {
    const result = next(action);

    if (action?.type && !action.type.startsWith('logs/')) {
      storeApi.dispatch(
        addLogEntry({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: action.type,
          timestamp: new Date().toLocaleTimeString()
        })
      );
    }

    try {
      const state = storeApi.getState();
      if (action.type?.startsWith('students/')) {
        localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(state.students.list));
      }
      if (action.type?.startsWith('subjects/')) {
        localStorage.setItem(SUBJECTS_STORAGE_KEY, JSON.stringify(state.subjects.list));
      }
      if (action.type?.startsWith('attendance/')) {
        localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(state.attendance.records));
        localStorage.setItem(THRESHOLD_STORAGE_KEY, String(state.attendance.threshold));
      }
    } catch {
      // Ignore storage quota errors
    }

    return result;
  };
};
