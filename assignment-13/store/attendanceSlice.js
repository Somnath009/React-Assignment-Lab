import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createInitialAttendanceRecords } from '../data/seedData';

export const ATTENDANCE_STORAGE_KEY = 'a13_attendance_records_v1';
export const THRESHOLD_STORAGE_KEY = 'a13_attendance_threshold_v1';

function loadRecords() {
  try {
    const raw = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return createInitialAttendanceRecords();
}

function loadThreshold() {
  try {
    const raw = localStorage.getItem(THRESHOLD_STORAGE_KEY);
    const num = Number(raw);
    if (!Number.isNaN(num) && num >= 0 && num <= 100) return num;
  } catch {
    // Ignore
  }
  return 45;
}

export function buildAttendanceId(studentId, subject, date) {
  return `${studentId}__${subject}__${date}`;
}

export const saveAttendanceAsync = createAsyncThunk(
  'attendance/saveAttendance',
  async (recordsBatch, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      if (!Array.isArray(recordsBatch) || recordsBatch.length === 0) {
        return rejectWithValue('No attendance entries to save.');
      }
      return {
        savedCount: recordsBatch.length,
        savedAt: new Date().toISOString()
      };
    } catch (err) {
      return rejectWithValue(err?.message || 'Failed to save attendance.');
    }
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: {
    records: loadRecords(),
    threshold: loadThreshold(),
    saveStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    saveError: null,
    lastSavedAt: null,
    duplicateNotice: null
  },
  reducers: {
    /**
     * Adds a new attendance entry while strictly preventing duplicate entries
     * for the same (studentId, subject, date).
     */
    markAttendance(state, action) {
      const { studentId, subject, semester, section, date, status } = action.payload;
      const key = buildAttendanceId(studentId, subject, date);
      const existing = state.records.find((r) => r.id === key);

      if (existing) {
        state.duplicateNotice = `Duplicate entry prevented for ${studentId} in ${subject} on ${date}. Use Update to change existing status.`;
        return;
      }

      state.records.push({
        id: key,
        studentId,
        subject,
        semester,
        section,
        date,
        status
      });
      state.duplicateNotice = null;
    },
    /**
     * Upserts/updates an attendance entry for (studentId, subject, date).
     */
    updateAttendanceRecord(state, action) {
      const { studentId, subject, semester, section, date, status } = action.payload;
      const key = buildAttendanceId(studentId, subject, date);
      const existingIndex = state.records.findIndex((r) => r.id === key);

      if (existingIndex !== -1) {
        state.records[existingIndex] = {
          ...state.records[existingIndex],
          semester,
          section,
          status
        };
      } else {
        state.records.push({
          id: key,
          studentId,
          subject,
          semester,
          section,
          date,
          status
        });
      }
      state.duplicateNotice = null;
    },
    setThreshold(state, action) {
      const num = Math.max(0, Math.min(100, Number(action.payload) || 0));
      state.threshold = num;
    },
    clearDuplicateNotice(state) {
      state.duplicateNotice = null;
    },
    resetSaveStatus(state) {
      state.saveStatus = 'idle';
      state.saveError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveAttendanceAsync.pending, (state) => {
        state.saveStatus = 'loading';
        state.saveError = null;
      })
      .addCase(saveAttendanceAsync.fulfilled, (state, action) => {
        state.saveStatus = 'succeeded';
        state.lastSavedAt = action.payload.savedAt;
        state.saveError = null;
      })
      .addCase(saveAttendanceAsync.rejected, (state, action) => {
        state.saveStatus = 'failed';
        state.saveError = action.payload || 'Failed to save attendance records.';
      });
  }
});

export const {
  markAttendance,
  updateAttendanceRecord,
  setThreshold,
  clearDuplicateNotice,
  resetSaveStatus
} = attendanceSlice.actions;

export default attendanceSlice.reducer;
