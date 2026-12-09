import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_SUBJECTS } from '../data/seedData';

const todayIso = () => new Date().toISOString().split('T')[0];

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    studentSearch: '',
    studentDepartment: 'All',
    studentSemester: 'All',
    studentSection: 'All',
    sessionDate: todayIso(),
    sessionSubject: INITIAL_SUBJECTS[0],
    sessionSemester: '6',
    sessionSection: 'A',
    reportStudentId: 'All',
    reportSubject: 'All',
    reportSemester: 'All',
    reportStartDate: '',
    reportEndDate: '',
    reportMode: 'daily' // 'daily' | 'monthly'
  },
  reducers: {
    setStudentSearch(state, action) { state.studentSearch = action.payload; },
    setStudentDepartment(state, action) { state.studentDepartment = action.payload; },
    setStudentSemester(state, action) { state.studentSemester = action.payload; },
    setStudentSection(state, action) { state.studentSection = action.payload; },
    setSessionDate(state, action) { state.sessionDate = action.payload; },
    setSessionSubject(state, action) { state.sessionSubject = action.payload; },
    setSessionSemester(state, action) { state.sessionSemester = action.payload; },
    setSessionSection(state, action) { state.sessionSection = action.payload; },
    setReportStudentId(state, action) { state.reportStudentId = action.payload; },
    setReportSubject(state, action) { state.reportSubject = action.payload; },
    setReportSemester(state, action) { state.reportSemester = action.payload; },
    setReportStartDate(state, action) { state.reportStartDate = action.payload; },
    setReportEndDate(state, action) { state.reportEndDate = action.payload; },
    setReportMode(state, action) { state.reportMode = action.payload; },
    resetReportFilters(state) {
      state.reportStudentId = 'All';
      state.reportSubject = 'All';
      state.reportSemester = 'All';
      state.reportStartDate = '';
      state.reportEndDate = '';
    }
  }
});

export const {
  setStudentSearch,
  setStudentDepartment,
  setStudentSemester,
  setStudentSection,
  setSessionDate,
  setSessionSubject,
  setSessionSemester,
  setSessionSection,
  setReportStudentId,
  setReportSubject,
  setReportSemester,
  setReportStartDate,
  setReportEndDate,
  setReportMode,
  resetReportFilters
} = filtersSlice.actions;

export default filtersSlice.reducer;
