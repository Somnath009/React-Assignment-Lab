import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { INITIAL_STUDENTS } from '../data/seedData';

export const STUDENTS_STORAGE_KEY = 'a13_attendance_students_v1';

function loadStudents() {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_STUDENTS;
}

export const fetchStudentsAsync = createAsyncThunk(
  'students/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return loadStudents();
    } catch (err) {
      return rejectWithValue(err?.message || 'Failed to load students.');
    }
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState: {
    list: loadStudents(),
    status: 'succeeded',
    error: null
  },
  reducers: {
    addStudent(state, action) {
      const student = action.payload;
      const exists = state.list.some(
        (s) => s.id.toLowerCase() === String(student.id).trim().toLowerCase()
      );
      if (exists) {
        state.error = `Student ID "${student.id}" already exists.`;
        return;
      }
      state.list.unshift({
        ...student,
        id: String(student.id).trim()
      });
      state.error = null;
    },
    updateStudent(state, action) {
      const updated = action.payload;
      const index = state.list.findIndex((s) => s.id === updated.id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...updated };
      }
      state.error = null;
    },
    deleteStudent(state, action) {
      const id = action.payload;
      state.list = state.list.filter((s) => s.id !== id);
      state.error = null;
    },
    clearStudentError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentsAsync.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchStudentsAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchStudentsAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Unable to fetch students.';
      });
  }
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  clearStudentError
} = studentsSlice.actions;

export default studentsSlice.reducer;
