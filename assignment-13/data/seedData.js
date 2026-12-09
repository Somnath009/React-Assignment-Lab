export const DEPARTMENTS = ['Computer Science', 'Information Tech', 'Electronics', 'Mechanical'];
export const SEMESTERS = ['1', '2', '3', '4', '5', '6', '7', '8'];
export const SECTIONS = ['A', 'B', 'C'];

export const ATTENDANCE_STATUSES = [
  { code: 'P', label: 'Present', color: '#10b981', bg: 'rgba(16, 185, 129, 0.16)' },
  { code: 'A', label: 'Absent', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.16)' },
  { code: 'L', label: 'Late', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.16)' },
  { code: 'PL', label: 'Internship Placed', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.16)' },
  { code: 'E', label: 'Official Engagement', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.16)' }
];

export const INITIAL_SUBJECTS = [
  'React & Web Engineering',
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Cloud Computing'
];

export const INITIAL_STUDENTS = [
  { id: 'CS-2026-001', name: 'Aarav Sharma', department: 'Computer Science', semester: '6', section: 'A', email: 'aarav.sharma@college.edu' },
  { id: 'CS-2026-002', name: 'Diya Nair', department: 'Computer Science', semester: '6', section: 'A', email: 'diya.nair@college.edu' },
  { id: 'CS-2026-003', name: 'Kabir Verma', department: 'Computer Science', semester: '6', section: 'A', email: 'kabir.verma@college.edu' },
  { id: 'CS-2026-004', name: 'Meera Iyer', department: 'Computer Science', semester: '6', section: 'A', email: 'meera.iyer@college.edu' },
  { id: 'CS-2026-005', name: 'Rohan Das', department: 'Computer Science', semester: '6', section: 'A', email: 'rohan.das@college.edu' },
  { id: 'CS-2026-006', name: 'Sneha Kulkarni', department: 'Computer Science', semester: '6', section: 'B', email: 'sneha.k@college.edu' },
  { id: 'IT-2026-007', name: 'Vikram Joshi', department: 'Information Tech', semester: '6', section: 'A', email: 'vikram.j@college.edu' },
  { id: 'EC-2026-008', name: 'Ananya Roy', department: 'Electronics', semester: '4', section: 'A', email: 'ananya.r@college.edu' }
];

function daysAgoIso(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
}

export function createInitialAttendanceRecords() {
  const d1 = daysAgoIso(4);
  const d2 = daysAgoIso(3);
  const d3 = daysAgoIso(2);
  const d4 = daysAgoIso(1);

  const seed = [
    // Aarav Sharma - high attendance (100%)
    { studentId: 'CS-2026-001', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'P' },
    { studentId: 'CS-2026-001', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'P' },
    { studentId: 'CS-2026-001', subject: 'Data Structures & Algorithms', semester: '6', section: 'A', date: d3, status: 'PL' },
    { studentId: 'CS-2026-001', subject: 'Database Management Systems', semester: '6', section: 'A', date: d4, status: 'P' },
    // Diya Nair - 100% (includes Official Engagement)
    { studentId: 'CS-2026-002', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'P' },
    { studentId: 'CS-2026-002', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'E' },
    { studentId: 'CS-2026-002', subject: 'Data Structures & Algorithms', semester: '6', section: 'A', date: d3, status: 'P' },
    { studentId: 'CS-2026-002', subject: 'Database Management Systems', semester: '6', section: 'A', date: d4, status: 'P' },
    // Kabir Verma - below 45% threshold (25%)
    { studentId: 'CS-2026-003', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'A' },
    { studentId: 'CS-2026-003', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'A' },
    { studentId: 'CS-2026-003', subject: 'Data Structures & Algorithms', semester: '6', section: 'A', date: d3, status: 'P' },
    { studentId: 'CS-2026-003', subject: 'Database Management Systems', semester: '6', section: 'A', date: d4, status: 'A' },
    // Meera Iyer - 75% (includes Late)
    { studentId: 'CS-2026-004', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'P' },
    { studentId: 'CS-2026-004', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'L' },
    { studentId: 'CS-2026-004', subject: 'Data Structures & Algorithms', semester: '6', section: 'A', date: d3, status: 'P' },
    { studentId: 'CS-2026-004', subject: 'Database Management Systems', semester: '6', section: 'A', date: d4, status: 'A' },
    // Rohan Das - below 45% threshold (33%)
    { studentId: 'CS-2026-005', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'A' },
    { studentId: 'CS-2026-005', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'P' },
    { studentId: 'CS-2026-005', subject: 'Data Structures & Algorithms', semester: '6', section: 'A', date: d3, status: 'A' },
    // Vikram Joshi - 100%
    { studentId: 'IT-2026-007', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d1, status: 'P' },
    { studentId: 'IT-2026-007', subject: 'React & Web Engineering', semester: '6', section: 'A', date: d2, status: 'PL' }
  ];

  return seed.map((item) => ({
    ...item,
    id: `${item.studentId}__${item.subject}__${item.date}`
  }));
}

export function exportAttendanceReportCsv(rows, filename = 'attendance-report.csv') {
  const headers = ['Date', 'Student ID', 'Student Name', 'Department', 'Semester', 'Section', 'Subject', 'Status'];
  const escapeCsv = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = rows.map((r) =>
    [
      escapeCsv(r.date),
      escapeCsv(r.studentId),
      escapeCsv(r.studentName),
      escapeCsv(r.department),
      escapeCsv(r.semester),
      escapeCsv(r.section),
      escapeCsv(r.subject),
      escapeCsv(r.status)
    ].join(',')
  );

  const csv = [headers.join(','), ...lines].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
