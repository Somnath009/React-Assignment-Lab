import { configureStore } from '@reduxjs/toolkit';
import studentsReducer from './studentsSlice';
import subjectsReducer from './subjectsSlice';
import attendanceReducer from './attendanceSlice';
import filtersReducer from './filtersSlice';
import { logsReducer, createAttendanceMiddleware } from './middleware';

export function createAttendanceStore(preloadedState) {
  return configureStore({
    reducer: {
      students: studentsReducer,
      subjects: subjectsReducer,
      attendance: attendanceReducer,
      filters: filtersReducer,
      logs: logsReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(createAttendanceMiddleware())
  });
}

export const store = createAttendanceStore();
