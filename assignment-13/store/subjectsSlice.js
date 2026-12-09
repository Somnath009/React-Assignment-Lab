import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_SUBJECTS } from '../data/seedData';

export const SUBJECTS_STORAGE_KEY = 'a13_attendance_subjects_v1';

function loadSubjects() {
  try {
    const raw = localStorage.getItem(SUBJECTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_SUBJECTS;
}

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: {
    list: loadSubjects()
  },
  reducers: {
    addSubject(state, action) {
      const name = String(action.payload || '').trim();
      if (name && !state.list.includes(name)) {
        state.list.push(name);
      }
    }
  }
});

export const { addSubject } = subjectsSlice.actions;
export default subjectsSlice.reducer;
